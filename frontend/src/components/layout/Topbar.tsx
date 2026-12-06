import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  Menu,
  Bell,
  Search,
  Sparkles,
  Command,
} from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAppStore } from '@/store/appStore';

export const Topbar: React.FC = () => {
  const location = useLocation();
  const { setMobileMenuOpen, setCommandPaletteOpen, setToast } = useUIStore();
  const { currentUser } = useAppStore();

  const getBreadcrumb = () => {
    const path = location.pathname;
    if (path.startsWith('/workspace')) return { module: 'AI Workspace', sub: 'Reasoning Engine' };
    if (path.startsWith('/knowledge')) return { module: 'Knowledge Base', sub: 'Vector & Document Corpus' };
    if (path.startsWith('/agents')) return { module: 'AI Agents', sub: 'Specialized Multi-Agent Ecosystem' };
    if (path.startsWith('/workflows')) return { module: 'Workflows', sub: 'Visual Logic Pipelines' };
    return { module: 'LAYRA', sub: 'Beyond Retrieval, Into Reasoning' };
  };

  const breadcrumb = getBreadcrumb();

  return (
    <header className="h-14 sm:h-16 border-b border-layra-border bg-layra-bg/80 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between px-3 sm:px-4 lg:px-6 gap-2 select-none flex-shrink-0">
      {/* Left: Mobile trigger & Breadcrumb */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden p-2 text-layra-muted hover:text-white rounded-lg hover:bg-layra-surface active:scale-95 transition-all flex-shrink-0"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-mono text-layra-primary font-medium tracking-wide uppercase truncate">
            {breadcrumb.module}
          </span>
          <span className="text-layra-border text-xs hidden sm:inline">/</span>
          <span className="text-xs text-layra-muted font-normal hidden sm:inline-block truncate">
            {breadcrumb.sub}
          </span>
        </div>
      </div>

      {/* Center: Global Search Pill */}
      <div className="flex-1 max-w-md mx-2 lg:mx-4 hidden md:block">
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-lg bg-layra-surface/70 border border-layra-border text-xs text-layra-muted hover:text-layra-text hover:border-layra-border-light transition-all shadow-sm group active:scale-[0.99]"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Search className="w-3.5 h-3.5 text-layra-primary group-hover:text-layra-secondary transition-colors flex-shrink-0" />
            <span className="truncate">Search agents, documents, prompts, workflows...</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[10px] bg-layra-elevated px-1.5 py-0.5 rounded border border-layra-border flex-shrink-0 ml-2">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </button>
      </div>

      {/* Right: Mode Badge, Search (mobile), Notification, User */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-layra-surface border border-layra-border text-[11px] font-mono text-layra-muted">
          <Sparkles className="w-3 h-3 text-layra-primary" />
          <span className="hidden xl:inline">Simulation Active</span>
          <span className="xl:hidden">Demo</span>
        </div>

        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="md:hidden p-2 text-layra-muted hover:text-white rounded-lg hover:bg-layra-surface active:scale-95 transition-all"
          title="Search (Cmd+K)"
          aria-label="Open global search"
        >
          <Search className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setToast('Notifications: 2 pending agent reasoning logs available.')}
          className="relative p-2 text-layra-muted hover:text-white rounded-lg hover:bg-layra-surface active:scale-95 transition-all"
          title="Notifications"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-layra-primary ring-2 ring-layra-bg" />
        </button>

        <div className="flex items-center gap-2 pl-1.5 sm:pl-2 border-l border-layra-border/60">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-layra-primary to-layra-secondary flex items-center justify-center text-xs font-semibold text-white shadow-sm ring-1 ring-layra-border flex-shrink-0">
            EV
          </div>
          <div className="hidden xl:block text-left">
            <div className="text-xs font-medium text-layra-text leading-tight">{currentUser.name}</div>
            <div className="text-[10px] text-layra-muted leading-tight font-mono">{currentUser.role}</div>
          </div>
        </div>
      </div>
    </header>
  );
};
