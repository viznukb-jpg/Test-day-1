"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTabsStore } from "@/_store/useTabsStore";
import { ChevronUp, ChevronDown, X, Pin } from "lucide-react";
import { TabIcon } from "./TabIcon";

const STYLES = {
  container:
    "flex items-stretch bg-[#f4f6f8] border-b border-gray-200 h-[46px] w-full relative",
  tabsScrollArea: "flex items-stretch overflow-x-auto no-scrollbar flex-1 pl-2",
  tabBase:
    "group flex items-center gap-2.5 px-4 cursor-pointer select-none text-sm transition-colors relative min-w-max after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:h-[40%] after:w-[1px] after:bg-gray-300",
  tabActive: "bg-white text-gray-900 font-medium after:hidden",
  tabInactive: "bg-transparent text-gray-500 hover:bg-gray-200/60",
  activeIndicator: "absolute top-0 left-0 right-0 h-[3px] bg-blue-500",
  actionBtn:
    "opacity-0 group-hover:opacity-100 p-1 rounded-md transition-opacity ml-1 hover:bg-gray-100 text-gray-400 hover:text-gray-600",
  dropdownWrap: "flex-shrink-0 flex items-stretch relative",
  dropdownToggle:
    "w-12 flex items-center justify-center bg-blue-500 text-white hover:bg-blue-600 transition-colors",
  dropdownMenu:
    "absolute top-full right-0 mt-1 w-64 bg-white border border-gray-200 shadow-xl rounded-md overflow-hidden z-50",
  dropdownItem:
    "flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 cursor-pointer group border-b border-gray-50 last:border-0",
  dropdownItemText: "text-[13px] text-gray-700 font-medium truncate",
  dropdownItemClose:
    "text-gray-300 hover:text-gray-500 hover:bg-gray-200 p-1 rounded-full transition-colors flex-shrink-0",
};

export function TabsNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const { tabs, removeTab, togglePinTab } = useTabsStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={STYLES.container}>
      <div className={STYLES.tabsScrollArea}>
        {tabs.map((tab) => {
          const isActive = pathname === tab.url;

          return (
            <div
              key={tab.id}
              onClick={() => router.push(tab.url)}
              className={`${STYLES.tabBase} ${isActive ? STYLES.tabActive : STYLES.tabInactive}`}
              title={tab.label}
            >
              {isActive && <div className={STYLES.activeIndicator} />}

              <TabIcon icon={tab.icon} isActive={isActive} />

              {!tab.isPinned && (
                <span className="truncate whitespace-nowrap">{tab.label}</span>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  togglePinTab(tab.id);
                }}
                className={STYLES.actionBtn}
                title={tab.isPinned ? "Unpin tab" : "Tab anpinnen"}
              >
                <Pin className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      <div className={STYLES.dropdownWrap} ref={dropdownRef}>
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className={STYLES.dropdownToggle}
        >
          {isDropdownOpen ? (
            <ChevronDown className="w-5 h-5" />
          ) : (
            <ChevronUp className="w-5 h-5" />
          )}
        </button>

        {isDropdownOpen && (
          <div className={STYLES.dropdownMenu}>
            <div className="max-h-96 overflow-y-auto py-1">
              {tabs.length === 0 ? (
                <div className="px-4 py-3 text-sm text-gray-500 text-center">
                  No tabs available
                </div>
              ) : (
                tabs.map((tab) => (
                  <div
                    key={tab.id}
                    className={STYLES.dropdownItem}
                    onClick={() => {
                      router.push(tab.url);
                      setIsDropdownOpen(false);
                    }}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <TabIcon icon={tab.icon} />
                      <span className={STYLES.dropdownItemText}>
                        {tab.label}
                      </span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeTab(tab.id);
                      }}
                      className={STYLES.dropdownItemClose}
                    >
                      <X className="w-4 h-4" />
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
