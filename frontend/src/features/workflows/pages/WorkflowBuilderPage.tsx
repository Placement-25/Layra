import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ReactFlow,
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  Node,
  Edge,
  Connection,
  NodeChange,
  EdgeChange,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import {
  ArrowLeft,
  Play,
  Save,
  Plus,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { INITIAL_WORKFLOWS } from '../data/mockWorkflows';
import { WorkflowItem, WorkflowNodeType, WorkflowNodeData } from '../types/workflow';
import { CustomWorkflowNode } from '../components/CustomWorkflowNode';
import { NodePropertiesPanel } from '../components/NodePropertiesPanel';
import { AddNodeMenu } from '../components/AddNodeMenu';
import { useUIStore } from '@/store/uiStore';

export const WorkflowBuilderPage: React.FC = () => {
  const { workflowId } = useParams<{ workflowId: string }>();
  const navigate = useNavigate();
  const { setToast } = useUIStore();

  const [workflows, setWorkflows] = useState<WorkflowItem[]>(() => {
    const saved = localStorage.getItem('layra_workflows');
    return saved ? JSON.parse(saved) : INITIAL_WORKFLOWS;
  });

  const currentWorkflow = workflows.find((w) => w.id === workflowId) || workflows[0];

  const [nodes, setNodes] = useState<Node[]>(currentWorkflow?.nodes || []);
  const [edges, setEdges] = useState<Edge[]>(currentWorkflow?.edges || []);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [isRunningSim, setIsRunningSim] = useState(false);
  const simIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (currentWorkflow) {
      setNodes(currentWorkflow.nodes || []);
      setEdges(currentWorkflow.edges || []);
      setSelectedNodeId(null);
      setIsRunningSim(false);
    }
    return () => {
      if (simIntervalRef.current) {
        window.clearInterval(simIntervalRef.current);
      }
    };
  }, [workflowId]);

  const nodeTypes = useMemo(() => ({ custom: CustomWorkflowNode }), []);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: false }, eds)),
    []
  );

  const onNodeClick = (_: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
  };

  const handlePaneClick = () => {
    setSelectedNodeId(null);
  };

  const selectedNode = selectedNodeId
    ? (nodes.find((n) => n.id === selectedNodeId) as unknown as { id: string; data: WorkflowNodeData } | null)
    : null;

  const handleAddNode = (type: WorkflowNodeType, label: string, description: string) => {
    const newId = `node_${Date.now()}`;
    const newNode: Node = {
      id: newId,
      type: 'custom',
      position: { x: 220 + Math.random() * 80, y: 140 + Math.random() * 80 },
      data: {
        label,
        type,
        description,
        status: 'idle',
      },
    };
    setNodes((nds) => [...nds, newNode]);
    setSelectedNodeId(newId);
    setToast(`Added node: ${label}`);
  };

  const handleDeleteNode = (id: string) => {
    setNodes((nds) => nds.filter((n) => n.id !== id));
    setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
    setSelectedNodeId(null);
    setToast('Node removed from canvas.');
  };

  const handleUpdateLabel = (id: string, newLabel: string) => {
    setNodes((nds) =>
      nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, label: newLabel } } : n))
    );
  };

  const handleUpdateDescription = (id: string, newDesc: string) => {
    setNodes((nds) =>
      nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, description: newDesc } } : n))
    );
  };

  const handleSave = () => {
    const updated = workflows.map((w) =>
      w.id === currentWorkflow.id
        ? {
            ...w,
            nodes,
            edges,
            nodesCount: nodes.length,
            updatedAt: new Date().toISOString(),
          }
        : w
    );
    setWorkflows(updated);
    localStorage.setItem('layra_workflows', JSON.stringify(updated));
    setToast('Workflow pipeline saved locally.');
  };

  const handleRunSimulation = () => {
    if (isRunningSim || nodes.length === 0) return;
    setIsRunningSim(true);
    setToast('Simulating workflow execution pipeline...');

    let step = 0;
    const totalNodes = nodes.length;

    simIntervalRef.current = window.setInterval(() => {
      if (step < totalNodes) {
        const activeNodeId = nodes[step]?.id;
        setNodes((nds) =>
          nds.map((n, idx) => {
            if (idx === step) {
              return { ...n, data: { ...n.data, status: 'running' } };
            } else if (idx < step) {
              return { ...n, data: { ...n.data, status: 'success' } };
            }
            return { ...n, data: { ...n.data, status: 'idle' } };
          })
        );
        setEdges((eds) =>
          eds.map((e) => ({
            ...e,
            animated: e.source === activeNodeId || e.target === activeNodeId,
          }))
        );
        step++;
      } else {
        if (simIntervalRef.current) {
          window.clearInterval(simIntervalRef.current);
          simIntervalRef.current = null;
        }
        setNodes((nds) =>
          nds.map((n) => ({ ...n, data: { ...n.data, status: 'success' } }))
        );
        setEdges((eds) => eds.map((e) => ({ ...e, animated: false })));
        setIsRunningSim(false);
        setToast('Simulation complete: All nodes executed successfully.');
      }
    }, 750);
  };

  const handleResetSimulation = () => {
    if (simIntervalRef.current) {
      window.clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
    setIsRunningSim(false);
    setNodes((nds) =>
      nds.map((n) => ({ ...n, data: { ...n.data, status: 'idle' } }))
    );
    setEdges((eds) => eds.map((e) => ({ ...e, animated: false })));
  };

  return (
    <div className="flex flex-col h-full w-full relative overflow-hidden bg-layra-bg select-none">
      {/* Top Workflow Builder Bar */}
      <div className="min-h-[3.5rem] border-b border-layra-border px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 bg-layra-sidebar z-20 flex-shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => navigate('/workflows')}
            className="p-1.5 text-layra-muted hover:text-white rounded-lg hover:bg-layra-surface transition-colors flex-shrink-0"
            title="Back to Workflows"
            aria-label="Back to Workflows"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <h2 className="text-xs sm:text-sm font-semibold text-white truncate max-w-[160px] sm:max-w-xs md:max-w-md">
                {currentWorkflow?.name}
              </h2>
              <span className="hidden xs:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-layra-elevated text-layra-secondary border border-layra-secondary/20 flex-shrink-0">
                Builder
              </span>
            </div>
            <span className="text-[10px] text-layra-muted font-mono block">
              {nodes.length} Steps • {edges.length} Connections
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <div className="relative">
            <button
              type="button"
              onClick={() => setAddMenuOpen(!addMenuOpen)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-layra-surface border border-layra-border hover:bg-layra-elevated text-white text-xs font-medium rounded-lg active:scale-95 transition-all"
            >
              <Plus className="w-3.5 h-3.5 text-layra-primary" />
              <span>Add Step</span>
            </button>

            <AddNodeMenu
              open={addMenuOpen}
              onClose={() => setAddMenuOpen(false)}
              onAddNode={handleAddNode}
            />
          </div>

          <button
            type="button"
            onClick={handleRunSimulation}
            disabled={isRunningSim}
            className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 bg-layra-secondary text-layra-bg hover:bg-layra-secondary-hover text-xs font-semibold rounded-lg transition-all shadow-glow-secondary disabled:opacity-50 active:scale-95"
          >
            <Play className={`w-3.5 h-3.5 fill-current ${isRunningSim ? 'animate-spin' : ''}`} />
            <span>{isRunningSim ? 'Running...' : 'Run'}</span>
            <span className="hidden sm:inline">{isRunningSim ? '' : 'Pipeline'}</span>
          </button>

          <button
            type="button"
            onClick={handleResetSimulation}
            className="p-1.5 text-layra-muted hover:text-white bg-layra-surface border border-layra-border rounded-lg active:scale-95 transition-all"
            title="Reset Simulation State"
            aria-label="Reset Simulation State"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-layra-primary hover:bg-layra-primary-hover text-white text-xs font-medium rounded-lg transition-all shadow-glow-primary active:scale-95"
          >
            <Save className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Save</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Canvas Area */}
      <div className="flex-1 flex relative overflow-hidden">
        <div className="flex-1 h-full w-full">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={handlePaneClick}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.3 }}
            attributionPosition="bottom-right"
          >
            <Background color="#1B2335" gap={20} size={1.5} />
            <Controls className="!bg-layra-surface !border-layra-border !rounded-lg overflow-hidden shadow-xl" />
          </ReactFlow>
        </div>

        {/* Desktop Inline Node Properties Drawer (lg+) */}
        <AnimatePresence>
          {selectedNode && (
            <motion.div
              key="desktop-node-props"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 288, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:flex h-full overflow-hidden flex-shrink-0"
            >
              <NodePropertiesPanel
                selectedNode={selectedNode}
                onClose={() => setSelectedNodeId(null)}
                onUpdateLabel={handleUpdateLabel}
                onUpdateDescription={handleUpdateDescription}
                onDeleteNode={handleDeleteNode}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile/Tablet Slide-over Node Properties Drawer (< lg) */}
        <AnimatePresence>
          {selectedNode && (
            <div className="fixed inset-0 z-40 lg:hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setSelectedNodeId(null)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                className="fixed inset-y-0 right-0 z-50 w-[min(20rem,90vw)] h-full shadow-2xl"
              >
                <NodePropertiesPanel
                  selectedNode={selectedNode}
                  onClose={() => setSelectedNodeId(null)}
                  onUpdateLabel={handleUpdateLabel}
                  onUpdateDescription={handleUpdateDescription}
                  onDeleteNode={handleDeleteNode}
                  className="w-full"
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Simulation Info Pill on Bottom Left (hidden on small screens so Controls remain clear) */}
      <div className="hidden md:flex absolute bottom-4 left-16 z-10 p-2 px-3 rounded-lg bg-layra-surface/90 border border-layra-border text-[11px] text-layra-muted items-center gap-2 backdrop-blur-md shadow-lg pointer-events-none">
        <Sparkles className="w-3.5 h-3.5 text-layra-primary" />
        <span>Canvas interactive: Drag nodes, connect ports, tap any step to edit.</span>
      </div>
    </div>
  );
};
