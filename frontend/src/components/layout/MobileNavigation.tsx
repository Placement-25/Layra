import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageSquareText,
  Database,
  Bot,
  GitFork,
  X,
  Settings,
  HelpCircle,
} from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { useUIStore } from '@/store/uiStore';
import { useAppStore } from '@/store/appStore';
import { cn } from '@/lib/utils';

export const MobileNavigation: React.FC = () => {
  const { mobileMenuOpen, setMobileMenuOpen, setToast } = useUIStore();
  const { currentUser } = useAppStore();

  const navigationItems = [
    { name: 'AI Workspace', path: '/workspace', icon: MessageSquareText },
    { name: 'Knowledge Base', path: '/knowledge', icon: Database },
    { name: 'AI Agents', path: '/agents', icon: Bot },
    { name: 'Workflows', path: '/workflows', icon: GitFork },
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed inset-y-0 left-0 w-[min(19rem,85vw)] bg-layra-sidebar border-r border-layra-border p-4 pb-safe flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-layra-border">
                <Logo size="md" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-layra-muted hover:text-white rounded-lg hover:bg-layra-surface transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 mb-2 px-2 text-[11px] font-mono uppercase tracking-wider text-layra-muted/60">
                Intelligence Core
              </div>

              <nav className="space-y-1">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors',
                          isActive
                            ? 'text-white bg-layra-surface border border-layra-border-light shadow-sm'
                            : 'text-layra-muted hover:text-white hover:bg-layra-surface/50'
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={cn(
                              'w-5 h-5',
                              isActive ? 'text-layra-primary' : 'text-layra-muted'
                            )}
                          />
                          <span>{item.name}</span>
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3 pt-4 border-t border-layra-border/60">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setToast('Settings: Demo workspace settings and model routing preferences.');
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-layra-surface/60 border border-layra-border text-xs text-layra-muted hover:text-white transition-colors"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Settings</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setToast('Help & Docs: Architecture blueprints & LangGraph integration guide.');
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-layra-surface/60 border border-layra-border text-xs text-layra-muted hover:text-white transition-colors"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Help</span>
                </button>
              </div>

              <div className="flex items-center gap-3 p-2.5 bg-layra-surface/50 rounded-xl border border-layra-border/50">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-layra-primary to-layra-secondary flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  EV
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium text-layra-text truncate">{currentUser.name}</div>
                  <div className="text-[10px] text-layra-muted font-mono truncate">{currentUser.tier}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
