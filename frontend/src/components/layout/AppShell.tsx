import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { MobileNavigation } from './MobileNavigation';
import { AnimatedBackground } from '@/components/common/AnimatedBackground';
import { CommandPalette } from '@/components/common/CommandPalette';
import { useUIStore } from '@/store/uiStore';
import { CheckCircle2, X } from 'lucide-react';

export const AppShell: React.FC = () => {
  const { toastMessage, setToast } = useUIStore();

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage, setToast]);

  return (
    <div className="relative flex h-[100dvh] w-full overflow-hidden bg-layra-bg text-layra-text font-sans">
      <AnimatedBackground />

      {/* Main Persistent Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Navigation Drawer */}
      <MobileNavigation />

      {/* Global Command Palette */}
      <CommandPalette />

      {/* Right Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative z-10 overflow-hidden">
        <Topbar />

        <main className="flex-1 overflow-y-auto overflow-x-hidden relative">
          <Outlet />
        </main>
      </div>

      {/* Animated Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="layra-toast"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 left-4 sm:left-auto sm:max-w-sm z-50 flex items-center gap-3 px-4 py-3 bg-layra-surface border border-layra-primary/40 rounded-xl shadow-2xl glass-panel-elevated"
          >
            <CheckCircle2 className="w-4 h-4 text-layra-secondary flex-shrink-0" />
            <span className="text-xs text-layra-text font-medium flex-1 leading-snug">
              {toastMessage}
            </span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="p-1 text-layra-muted hover:text-white rounded transition-colors flex-shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
