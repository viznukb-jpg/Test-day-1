"use client";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Pin } from "lucide-react";
import { TabIcon } from "@/_components/TabIcon";
import { TabItem as TabItemType } from "@/_types/tabs";
import { tabStyles, cn } from "@/_components/tabsStyles";

interface TabItemViewProps {
  tab: TabItemType;
  isActive: boolean;
  maxWidth?: number;
  isLast?: boolean;
  onClick: () => void;
  onPin: (e: React.MouseEvent) => void;
  onClose: (e: React.MouseEvent) => void;
  isDragging?: boolean;
}

export function TabItemView({
  tab,
  isActive,
  maxWidth,
  isLast,
  onClick,
  onPin,
  onClose,
  isDragging,
}: TabItemViewProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const tabRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isHovered && tabRef.current) {
      const rect = tabRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom,
        left: rect.left + rect.width / 2,
      });
    }
  }, [isHovered, tab.label, tab.isPinned]);

  return (
    <>
      <div
        ref={tabRef}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          tabStyles.base,
          maxWidth && "!min-w-0",
          isLast && "after:hidden",
          isDragging
            ? tabStyles.dragging
            : isActive
              ? tabStyles.active
              : tabStyles.inactive,
        )}
        style={maxWidth ? { maxWidth: `${maxWidth}px` } : {}}
        title={tab.label}
      >
        <TabIcon
          icon={tab.icon}
          tabId={tab.id}
          isActive={isActive}
          isDragging={isDragging}
        />

        {!tab.isPinned && (
          <span className="truncate flex-1 font-medium">{tab.label}</span>
        )}

        <div
          className={cn(
            "flex items-center transition-opacity gap-1 ml-auto",
            isDragging ? "opacity-0" : "opacity-0 group-hover:opacity-100",
          )}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose(e);
            }}
            className="rounded-full transition-transform hover:scale-110 ml-1"
            title="Close tab"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="12" r="10" fill="#ef4444" />
              <path
                d="M15 9L9 15M9 9L15 15"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {isHovered &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            style={{
              top: coords.top,
              left: coords.left < 100 ? 12 : coords.left,
              transform: coords.left < 100 ? "none" : "translateX(-50%)",
            }}
            className="fixed z-[100] pt-2"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPin(e);
                setIsHovered(false);
              }}
              className="bg-white shadow-[0_4px_20px_rgba(0,0,0,0.15)] border border-gray-100 rounded-md py-2 px-3 flex items-center gap-2 text-[13px] font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              {tab.isPinned ? (
                <>
                  <TabIcon icon={tab.icon} tabId={tab.id} />
                  <span className="text-gray-800">{tab.label}</span>
                </>
              ) : (
                <>
                  <Pin className="w-3.5 h-3.5 text-gray-500" />
                  <span>Tab anpinnen</span>
                </>
              )}
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
