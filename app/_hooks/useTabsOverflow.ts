import { useState, useEffect, useRef, useMemo } from "react";
import { TabItem } from "@/_types/tabs";

export function useTabsOverflow(tabs: TabItem[], isMounted: boolean = true) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(Math.floor(entry.contentRect.width));
      }
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [isMounted]);

  const { visibleTabs, hiddenTabs, shrunkenTabs } = useMemo(() => {
    if (containerWidth === 0 || tabs.length === 0) {
      return {
        visibleTabs: tabs,
        hiddenTabs: [],
        shrunkenTabs: new Map<string, number>(),
      };
    }

    const PINNED_TAB_WIDTH = 56;

    const pinnedTabs = tabs.filter((t) => t.isPinned);
    const unpinnedTabs = tabs.filter((t) => !t.isPinned);

    const totalPinnedWidth = pinnedTabs.length * PINNED_TAB_WIDTH;
    let availableForUnpinned = containerWidth - totalPinnedWidth;

    const visibleUnpinned: TabItem[] = [];
    const hiddenUnpinned: TabItem[] = [];
    const shrunkenTabs = new Map<string, number>();

    const getTabWidth = (label: string) => {
      const textWidth = label.length * 7.5;
      return Math.min(200, textWidth + 76);
    };

    const MIN_TRUNCATED_WIDTH = 115;

    for (const tab of unpinnedTabs) {
      const tabWidth = getTabWidth(tab.label);

      if (availableForUnpinned >= tabWidth) {
        visibleUnpinned.push(tab);
        availableForUnpinned -= tabWidth;
      } else if (availableForUnpinned >= MIN_TRUNCATED_WIDTH) {
        visibleUnpinned.push(tab);
        shrunkenTabs.set(tab.id, availableForUnpinned);
        availableForUnpinned = 0;
      } else {
        hiddenUnpinned.push(tab);
        availableForUnpinned = 0;
      }
    }

    return {
      visibleTabs: [...pinnedTabs, ...visibleUnpinned],
      hiddenTabs: hiddenUnpinned,
      shrunkenTabs,
    };
  }, [tabs, containerWidth]);

  return { containerRef, visibleTabs, hiddenTabs, shrunkenTabs };
}
