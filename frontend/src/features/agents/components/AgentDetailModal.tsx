import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Bot,
  Cpu,
  Clock,
  Sparkles,
  Sliders,
  Activity,
  ShieldCheck,
} from 'lucide-react';
import { AgentDefinition } from '../types/agent';
import { StatusIndicator } from '@/components/common/StatusIndicator';
import { useUIStore } from '@/store/uiStore';

interface AgentDetailModalProps {
  agent: AgentDefinition | null;
  open: boolean;
  onClose: () => void;
  onUpdateAgent?: (updated: AgentDefinition) => void;
}

export const AgentDetailModal: React.FC<AgentDetailModalProps> = ({
  agent,
  open,
  onClose,
}) => {
  const { setToast } = useUIStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && agent && (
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
            className="w-full max-w-2xl bg-layra-surface border border-layra-border rounded-2xl shadow-2xl overflow-hidden glass-panel-elevated flex flex-col max-h-[90dvh]"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-layra-border flex items-center justify-between flex-shrink-0 gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-10 h-10 rounded-xl bg-layra-elevated border border-layra-border flex items-center justify-center flex-shrink-0"
                  style={{ color: agent.accentColor }}
                >
                  <Bot className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm sm:text-base font-semibold text-white truncate">{agent.name}</h3>
                    <StatusIndicator status={agent.status} label={agent.status} />
                  </div>
                  <span className="text-xs font-mono text-layra-muted truncate block">{agent.category}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-layra-muted hover:text-white rounded-lg hover:bg-layra-elevated transition-colors flex-shrink-0"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
              <div className="p-2.5 rounded-lg bg-layra-primary/10 border border-layra-primary/20 flex items-start gap-2 text-xs text-layra-muted">
                <Sparkles className="w-4 h-4 text-layra-primary flex-shrink-0 mt-0.5" />
                <span>
                  Demonstration agent configuration. Ready to bind directly with Python LangGraph multi-agent teams on backend connection.
                </span>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-layra-text uppercase tracking-wider font-mono mb-2">
                  Mission & Role
                </h4>
                <p className="text-xs text-layra-muted leading-relaxed bg-layra-bg/40 p-3 rounded-lg border border-layra-border">
                  {agent.longDescription}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-layra-text uppercase tracking-wider font-mono mb-3 flex items-center gap-2">
                  <Sliders className="w-3.5 h-3.5 text-layra-primary" />
                  <span>Model Routing & Hyperparameters</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-layra-surface border border-layra-border">
                    <span className="text-layra-muted text-[11px] block mb-1">Target Engine</span>
                    <span className="font-mono text-white font-medium">{agent.modelName}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-layra-surface border border-layra-border">
                    <span className="text-layra-muted text-[11px] block mb-1">Temperature</span>
                    <span className="font-mono text-white font-medium">{agent.temperature} (Focused)</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-layra-text uppercase tracking-wider font-mono mb-2 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-layra-secondary" />
                  <span>Active Agent Tools</span>
                </h4>
                <div className="space-y-2">
                  {agent.tools.map((tool, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-layra-surface border border-layra-border text-xs gap-2"
                    >
                      <div className="flex items-center gap-2 text-white font-medium min-w-0">
                        <ShieldCheck className="w-4 h-4 text-layra-success flex-shrink-0" />
                        <span className="truncate">{tool}</span>
                      </div>
                      <span className="text-[10px] font-mono text-layra-muted flex-shrink-0">Ready</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-layra-text uppercase tracking-wider font-mono mb-2 flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-layra-warning" />
                  <span>Execution Log Activity ({agent.executionHistory.length})</span>
                </h4>
                {agent.executionHistory.length === 0 ? (
                  <div className="p-4 rounded-lg bg-layra-surface/40 border border-dashed border-layra-border text-center text-xs text-layra-muted">
                    No execution traces recorded yet.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {agent.executionHistory.map((log) => (
                      <div
                        key={log.id}
                        className="p-3 rounded-lg bg-layra-surface border border-layra-border text-xs"
                      >
                        <div className="flex items-center justify-between mb-1 gap-2">
                          <span className="font-medium text-white truncate">{log.action}</span>
                          <span className="text-[10px] font-mono text-layra-muted flex items-center gap-1 flex-shrink-0">
                            <Clock className="w-2.5 h-2.5" />
                            {log.durationMs}ms
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-layra-primary/90 bg-layra-bg/70 px-2 py-1 rounded border border-layra-border/60 overflow-x-auto">
                          {log.querySample}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-4 border-t border-layra-border bg-layra-elevated/40 flex items-center justify-between gap-2 flex-shrink-0">
              <span className="text-xs text-layra-muted font-mono">
                Total Invocations: {agent.totalInvocations}
              </span>
              <button
                type="button"
                onClick={() => {
                  setToast(`Agent ${agent.name} parameters synchronized locally.`);
                  onClose();
                }}
                className="px-4 py-2 text-xs font-medium text-white bg-layra-primary hover:bg-layra-primary-hover rounded-lg transition-all shadow-glow-primary active:scale-95"
              >
                Save Configuration
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
