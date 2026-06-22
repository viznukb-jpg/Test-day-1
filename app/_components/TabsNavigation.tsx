"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTabsStore } from "@/_store/useTabsStore";
import { useDropdown } from "@/_hooks/useDropdown";
import { useTabsOverflow } from "@/_hooks/useTabsOverflow";
import { ChevronUp, ChevronDown } from "lucide-react";
import { tabStyles } from "@/_components/tabsStyles";
import { TabIcon } from "@/_components/TabIcon";
import { SortableTab } from "@/_components/SortableTab";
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
  const { containerRef, visibleTabs, hiddenTabs, shrunkenTabs } = useTabsOverflow(tabs, isMounted);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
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
          <SortableContext items={visibleTabs.map((t) => t.id)} strategy={horizontalListSortingStrategy}>
            {visibleTabs.map((tab) => (
              <SortableTab
                key={tab.id}
                tab={tab}
                isActive={pathname === tab.url}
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

      <div className={tabStyles.dropdownWrap} ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={tabStyles.dropdownToggle}
          title="Show all tabs"
        >
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {isOpen && (
          <div className={tabStyles.dropdownMenu}>
            <div className="max-h-80 overflow-y-auto py-1">
              {hiddenTabs.length === 0 ? (
                <div className="px-4 py-3 text-sm text-gray-500 text-center">Усі вкладки видимі</div>
              ) : (
                hiddenTabs.map((tab) => (
                  <div
                    key={tab.id}
                    className={tabStyles.dropdownItem}
                    onClick={() => {
                      router.push(tab.url);
                      setIsOpen(false);
                    }}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <TabIcon icon={tab.icon} tabId={tab.id} />
                      <span className="text-sm text-gray-700 font-medium truncate">{tab.label}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeTab(tab.id);
                      }}
                      className="rounded-full transition-transform hover:scale-110 flex-shrink-0 ml-2"
                      title="Close tab"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" fill="#b0b6c0" />
                        <path d="M15 9L9 15M9 9L15 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
