import { create } from "zustand";
import { persist } from "zustand/middleware";
import { TabItem } from "@/_types/tabs";
import { mockTabs } from "@/_mocks/tabs";

interface TabsState {
  tabs: TabItem[];
  addTab: (tab: TabItem) => void;
  removeTab: (id: string) => void;
  reorderTabs: (startIndex: number, endIndex: number) => void;
  togglePinTab: (id: string) => void;
  moveToFront: (id: string) => void;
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
            t.id === id ? { ...t, isPinned: !t.isPinned } : t,
          );
          const pinned = updatedTabs.filter((t) => t.isPinned);
          const unpinned = updatedTabs.filter((t) => !t.isPinned);

          return { tabs: [...pinned, ...unpinned] };
        }),

      moveToFront: (id) =>
        set((state) => {
          const tabIndex = state.tabs.findIndex((t) => t.id === id);
          if (tabIndex === -1) return state;

          const tab = state.tabs[tabIndex];
          const newTabs = [...state.tabs];
          newTabs.splice(tabIndex, 1);

          if (tab.isPinned) {
            newTabs.unshift(tab);
          } else {
            const pinnedCount = newTabs.filter((t) => t.isPinned).length;
            newTabs.splice(pinnedCount, 0, tab);
          }

          return { tabs: newTabs };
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
