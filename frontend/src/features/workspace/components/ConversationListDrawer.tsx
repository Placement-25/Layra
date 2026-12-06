import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, MessageSquare, Trash2, X } from 'lucide-react';
import { Conversation } from '../types/workspace';
import { cn } from '@/lib/utils';

interface ConversationListDrawerProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  open: boolean;
  onClose: () => void;
}

export const ConversationListDrawer: React.FC<ConversationListDrawerProps> = ({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  open,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="absolute inset-0 z-30">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-xs"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="absolute inset-y-0 left-0 w-[min(18rem,85vw)] bg-layra-sidebar border-r border-layra-border shadow-2xl flex flex-col"
          >
            <div className="p-4 border-b border-layra-border flex items-center justify-between">
              <h3 className="text-xs font-semibold text-layra-text uppercase tracking-wider font-mono">
                Session History
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-layra-muted hover:text-white rounded-lg hover:bg-layra-surface transition-colors"
                aria-label="Close session history"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3">
              <button
                type="button"
                onClick={() => {
                  onNew();
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-layra-primary text-white text-xs font-medium hover:bg-layra-primary-hover active:scale-[0.98] transition-all shadow-glow-primary"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Reasoning Session</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 pb-safe">
              {conversations.length === 0 ? (
                <div className="py-8 text-center text-xs text-layra-muted">
                  No saved sessions yet.
                </div>
              ) : (
                conversations.map((c) => {
                  const isActive = c.id === activeId;
                  return (
                    <div
                      key={c.id}
                      onClick={() => {
                        onSelect(c.id);
                        onClose();
                      }}
                      className={cn(
                        'group flex items-center justify-between p-2.5 rounded-lg text-xs cursor-pointer transition-colors gap-2',
                        isActive
                          ? 'bg-layra-surface border border-layra-border text-white'
                          : 'text-layra-muted hover:text-layra-text hover:bg-layra-surface/50'
                      )}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <MessageSquare className="w-3.5 h-3.5 text-layra-primary flex-shrink-0" />
                        <span className="truncate">{c.title}</span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(c.id);
                        }}
                        className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 p-1.5 text-layra-muted hover:text-layra-danger transition-all flex-shrink-0"
                        title="Delete session"
                        aria-label={`Delete ${c.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
