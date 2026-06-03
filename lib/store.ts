import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type EventStage = 'signal' | 'brief' | 'grouping' | 'dispatch' | 'monitor' | 'review';

export type UserRole = 'region_manager' | 'store_manager' | 'supervisor' | 'hq_staff';

interface AppState {
  currentEventId: string | null;
  currentStage: EventStage;
  userRole: UserRole;
  userId: string;
  chatCollapsed: boolean;
  activeChatTab: 'store' | 'event' | 'bot';
  setCurrentEvent: (id: string) => void;
  setStage: (stage: EventStage) => void;
  setUserRole: (role: UserRole) => void;
  toggleChat: () => void;
  setActiveChatTab: (tab: 'store' | 'event' | 'bot') => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentEventId: 'EVT-20260520-001',
      currentStage: 'dispatch',
      userRole: 'region_manager',
      userId: 'liming',
      chatCollapsed: false,
      activeChatTab: 'store',
      setCurrentEvent: (id) => set({ currentEventId: id }),
      setStage: (stage) => set({ currentStage: stage }),
      setUserRole: (role) => set({ userRole: role }),
      toggleChat: () => set((state) => ({ chatCollapsed: !state.chatCollapsed })),
      setActiveChatTab: (tab) => set({ activeChatTab: tab }),
    }),
    {
      name: 'miniso-demo-storage',
    }
  )
);
