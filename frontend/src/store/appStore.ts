import { create } from 'zustand';
import { UserProfile } from '@/types';

interface AppState {
  currentUser: UserProfile;
  activeContextPanelOpen: boolean;
  toggleContextPanel: () => void;
  setContextPanelOpen: (open: boolean) => void;
}

const getInitialContextOpen = (): boolean => {
  if (typeof window === 'undefined') return true;
  return window.innerWidth >= 1280;
};

export const useAppStore = create<AppState>((set) => ({
  currentUser: {
    id: 'usr_research_01',
    name: 'Dr. Evelyn Vance',
    email: 'evelyn.vance@layra.ai',
    role: 'Principal AI Researcher',
    tier: 'Enterprise Research',
  },
  activeContextPanelOpen: getInitialContextOpen(),
  toggleContextPanel: () => set((state) => ({ activeContextPanelOpen: !state.activeContextPanelOpen })),
  setContextPanelOpen: (open) => set({ activeContextPanelOpen: open }),
}));
