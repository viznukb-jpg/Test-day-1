"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTabsStore } from "@/_store/useTabsStore";
import { useDropdown } from "@/_hooks/useDropdown";
import { ChevronUp, ChevronDown, X } from "lucide-react";
import { TabItemView } from "@/_components/tabs/TabItemView";
import { tabStyles } from "@/_components/tabs/tabsStyles";
import { TabIcon } from "@/_components/tabs/TabIcon";

export function TabsNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const { tabs, removeTab, togglePinTab } = useTabsStore();
  const { isOpen, setIsOpen, dropdownRef } = useDropdown();

  return (
    <div className={tabStyles.container}>
      <div className={tabStyles.scrollArea}>
        {tabs.map((tab) => (
          <TabItemView
            key={tab.id}
            tab={tab}
            isActive={pathname === tab.url}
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
              {tabs.length === 0 ? (
                <div className="px-4 py-3 text-sm text-gray-500 text-center">No tabs</div>
              ) : (
                tabs.map((tab) => (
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
                      className="rounded-full transition-transform hover:scale-110 flex-shrink-0 opacity-0 group-hover:opacity-100 ml-2"
                      title="Close tab"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" fill="#ef4444" />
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
