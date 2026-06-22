import { create } from "zustand";
import { persist } from "zustand/middleware";
import { TabItem } from "@/_types/tabs";
import { mockTabs } from "@/_constants/tabs";

interface TabsState {
  tabs: TabItem[];
  addTab: (tab: TabItem) => void;
  removeTab: (id: string) => void;
  reorderTabs: (startIndex: number, endIndex: number) => void;
  togglePinTab: (id: string) => void;
  resetTabs: () => void;
}

export const useTabsStore = create<TabsState>()(
  persist(
    (set) => ({
      tabs: mockTabs,
      addTab: (tab) =>
        set((state) => ({
          tabs: [...state.tabs, tab],
        })),

      removeTab: (id) =>
        set((state) => ({
          tabs: state.tabs.filter((t) => t.id !== id),
        })),

      reorderTabs: (startIndex, endIndex) =>
        set((state) => {
          const result = Array.from(state.tabs);
          const [removed] = result.splice(startIndex, 1);
          result.splice(endIndex, 0, removed);
          return { tabs: result };
        }),

      togglePinTab: (id) =>
        set((state) => {
          const updatedTabs = state.tabs.map((t) =>
            t.id === id ? { ...t, isPinned: !t.isPinned } : t
          );
          
          // Partition tabs so pinned ones are always on the left
          const pinned = updatedTabs.filter((t) => t.isPinned);
          const unpinned = updatedTabs.filter((t) => !t.isPinned);
          
          return { tabs: [...pinned, ...unpinned] };
        }),

      resetTabs: () =>
        set(() => ({
          tabs: mockTabs,
        })),
    }),

    {
      name: "tabs-storage",
    },
  ),
);
