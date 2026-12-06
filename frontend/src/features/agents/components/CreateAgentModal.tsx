import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Bot, Check } from 'lucide-react';
import { AgentCategory, AgentDefinition } from '../types/agent';
import { useUIStore } from '@/store/uiStore';

interface CreateAgentModalProps {
  open: boolean;
  onClose: () => void;
  onCreateAgent: (newAgent: AgentDefinition) => void;
}

const AVAILABLE_TOOLS = [
  'Vector Search (ChromaDB)',
  'BM25 Keyword Search',
  'Python 3.11 Sandbox',
  'Pandas Dataframe',
  'Scikit-learn Regressor',
  'Cross-Encoder Re-ranker',
  'LLM Context Manager',
  'Document Structure Parser',
];

export const CreateAgentModal: React.FC<CreateAgentModalProps> = ({
  open,
  onClose,
  onCreateAgent,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<AgentCategory>('Knowledge Retrieval');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState('');
  const [selectedTools, setSelectedTools] = useState<string[]>([
    'Vector Search (ChromaDB)',
  ]);
  const [temperature, setTemperature] = useState(0.2);
  const { setToast } = useUIStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const toggleTool = (tool: string) => {
    if (selectedTools.includes(tool)) {
      setSelectedTools(selectedTools.filter((t) => t !== tool));
    } else {
      setSelectedTools([...selectedTools, tool]);
    }
  };

  const handleSave = () => {
    if (!name.trim()) return;

    const newAgent: AgentDefinition = {
      id: `agent_${Date.now()}`,
      name: name.trim(),
      category: category,
      description: description.trim() || 'Custom user-configured reasoning agent.',
      longDescription: instructions.trim() || 'Executes customized domain tasks according to system instructions.',
      role: 'Custom Autonomous Agent',
      instructions: instructions.trim(),
      tools: selectedTools,
      status: 'active',
      iconName: 'Bot',
      accentColor: '#8B7CFF',
      modelName: 'Gemini 1.5 Pro (Simulated)',
      temperature: temperature,
      totalInvocations: 0,
      avgLatencyMs: 140,
      executionHistory: [],
      isCustom: true,
    };

    onCreateAgent(newAgent);
    setToast(`Agent "${newAgent.name}" created in local workspace.`);
    setName('');
    setDescription('');
    setInstructions('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-layra-surface border border-layra-border rounded-2xl shadow-2xl overflow-hidden glass-panel-elevated flex flex-col max-h-[92dvh]"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-layra-border flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="p-2 rounded-lg bg-layra-primary/10 text-layra-primary border border-layra-primary/20 flex-shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white truncate">Create Custom AI Agent</h3>
                  <p className="text-[11px] text-layra-muted truncate">Configure role, tools, and execution prompt</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-layra-muted hover:text-white rounded-lg hover:bg-layra-elevated transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-mono uppercase text-layra-muted mb-1">
                  Agent Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Clinical Trial Synthesizer"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-layra-elevated border border-layra-border rounded-lg px-3 py-2 text-xs text-layra-text placeholder:text-layra-muted focus:outline-none focus:border-layra-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-layra-muted mb-1">
                    Domain Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as AgentCategory)}
                    className="w-full bg-layra-elevated border border-layra-border rounded-lg px-3 py-2 text-xs text-layra-text focus:outline-none"
                  >
                    <option value="Knowledge Retrieval">Knowledge Retrieval</option>
                    <option value="Data Analysis">Data Analysis</option>
                    <option value="Predictive Intelligence">Predictive Intelligence</option>
                    <option value="Response Generation">Response Generation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-layra-muted mb-1">
                    Temperature ({temperature})
                  </label>
                  <input
                    type="range"
                    min="0.0"
                    max="1.0"
                    step="0.05"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="w-full mt-2 accent-layra-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-layra-muted mb-1">
                  Short Description
                </label>
                <input
                  type="text"
                  placeholder="What this agent specializes in..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-layra-elevated border border-layra-border rounded-lg px-3 py-2 text-xs text-layra-text placeholder:text-layra-muted focus:outline-none focus:border-layra-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-layra-muted mb-1">
                  System Instructions & Prompting
                </label>
                <textarea
                  rows={3}
                  placeholder="Specify the strict logic, constraints, and synthesis behaviors..."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full bg-layra-elevated border border-layra-border rounded-lg px-3 py-2 text-xs text-layra-text placeholder:text-layra-muted focus:outline-none focus:border-layra-primary leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-layra-muted mb-2">
                  Select Connected Capabilities
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {AVAILABLE_TOOLS.map((tool) => {
                    const isSelected = selectedTools.includes(tool);
                    return (
                      <div
                        key={tool}
                        onClick={() => toggleTool(tool)}
                        className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-layra-primary/10 border-layra-primary/40 text-white'
                            : 'bg-layra-elevated/40 border-layra-border text-layra-muted hover:text-white'
                        }`}
                      >
                        <div
                          className={`w-3.5 h-3.5 rounded border flex items-center justify-center flex-shrink-0 ${
                            isSelected
                              ? 'bg-layra-primary border-layra-primary text-white'
                              : 'border-layra-border'
                          }`}
                        >
                          {isSelected && <Check className="w-2.5 h-2.5" />}
                        </div>
                        <span className="truncate">{tool}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-4 border-t border-layra-border bg-layra-elevated/40 flex items-center justify-end gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-layra-muted hover:text-white rounded-lg hover:bg-layra-surface transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={!name.trim()}
                className="px-4 py-2 text-xs font-medium text-white bg-layra-primary hover:bg-layra-primary-hover rounded-lg transition-all shadow-glow-primary disabled:opacity-50 active:scale-95"
              >
                Create Agent
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
