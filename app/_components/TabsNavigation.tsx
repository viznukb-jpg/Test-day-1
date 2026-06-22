"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTabsStore } from "@/_store/useTabsStore";
import { useDropdown } from "@/_hooks/useDropdown";
import { useTabsOverflow } from "@/_hooks/useTabsOverflow";
import { ChevronUp, ChevronDown } from "lucide-react";
import { tabStyles } from "@/_components/tabsStyles";
import { TabIcon } from "@/_components/TabIcon";
import { SortableTab } from "@/_components/SortableTab";
import { OverflowMenu } from "@/_components/OverflowMenu";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { restrictToHorizontalAxis } from "@dnd-kit/modifiers";
import { useState, useEffect } from "react";

export function TabsNavigation() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const router = useRouter();
  const pathname = usePathname();
  const { tabs, removeTab, togglePinTab, reorderTabs } = useTabsStore();
  const { isOpen, setIsOpen, dropdownRef } = useDropdown();
  const { containerRef, visibleTabs, hiddenTabs, shrunkenTabs } =
    useTabsOverflow(tabs, isMounted);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = tabs.findIndex((t) => t.id === active.id);
      const newIndex = tabs.findIndex((t) => t.id === over.id);
      reorderTabs(oldIndex, newIndex);
    }
  }

  if (!isMounted) {
    return <div className={tabStyles.container} />;
  }

  return (
    <div className={tabStyles.container} ref={containerRef}>
      <div className={tabStyles.scrollArea}>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
          modifiers={[restrictToHorizontalAxis]}
        >
          <SortableContext
            items={visibleTabs.map((t) => t.id)}
            strategy={horizontalListSortingStrategy}
          >
            {visibleTabs.map((tab, index) => (
              <SortableTab
                key={tab.id}
                tab={tab}
                isActive={pathname === tab.url}
                isLast={index === visibleTabs.length - 1}
                maxWidth={shrunkenTabs.get(tab.id)}
                onClick={() => router.push(tab.url)}
                onPin={(e) => {
                  e.stopPropagation();
                  togglePinTab(tab.id);
                }}
                onClose={(e) => {
                  e.stopPropagation();
                  removeTab(tab.id);
                }}
              />
            ))}
          </SortableContext>
        </DndContext>
      </div>

      <OverflowMenu hiddenTabs={hiddenTabs} />
    </div>
  );
}
