"use client";
import { Pin } from "lucide-react";
import { HoverCard } from "@mantine/core";
import { TabIcon } from "@/_components/TabIcon";
import { TabItem as TabItemType } from "@/_types/tabs";
import { tabStyles, cn } from "@/_components/tabsStyles";

interface DisplayedTabProps {
  tab: TabItemType;
  isActive: boolean;
  maxWidth?: number;
  isLast?: boolean;
  onClick: () => void;
  onPin: (e: React.MouseEvent) => void;
  onClose: (e: React.MouseEvent) => void;
  isDragging?: boolean;
}

export function DisplayedTab({
  tab,
  isActive,
  maxWidth,
  isLast,
  onClick,
  onPin,
  onClose,
  isDragging,
}: DisplayedTabProps) {
  const iconClass = isDragging
    ? "text-white"
    : isActive
      ? "text-gray-700"
      : "text-gray-400 group-hover:text-gray-700";

  return (
    <HoverCard
      shadow="none"
      position="bottom"
      withArrow={false}
      openDelay={100}
      closeDelay={100}
      offset={8}
      disabled={isDragging}
    >
      <HoverCard.Target>
        <div
          onClick={onClick}
          className={cn(
            tabStyles.base,
            maxWidth !== undefined && "min-w-0!",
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
          <TabIcon icon={tab.icon} tabId={tab.id} className={iconClass} />

          {!tab.isPinned && (
            <span className="truncate flex-1 font-medium">{tab.label}</span>
          )}

          <div
            className={cn(
              "flex items-center transition-opacity gap-[0.4rem] ml-auto",
              isDragging ? "opacity-0" : "opacity-0 group-hover:opacity-100",
            )}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose(e);
              }}
              className="rounded-full transition-transform hover:scale-110 ml-[0.4rem]"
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
      </HoverCard.Target>

      <HoverCard.Dropdown
        style={{
          padding: 0,
          border: "none",
          background: "transparent",
          boxShadow: "none",
        }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPin(e);
          }}
          className="bg-white shadow-[0_0.4rem_2rem_rgba(0,0,0,0.15)] border border-gray-100 rounded-[0.6rem] py-[0.8rem] px-[1.2rem] flex items-center gap-[0.8rem] text-[1.3rem] font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors whitespace-nowrap"
        >
          {tab.isPinned ? (
            <>
              <TabIcon
                icon={tab.icon}
                tabId={tab.id}
                className="text-gray-800"
              />
              <span className="text-gray-800">{tab.label}</span>
            </>
          ) : (
            <>
              <Pin className="w-[1.4rem] h-[1.4rem] text-gray-500" />
              <span>Tab anpinnen</span>
            </>
          )}
        </button>
      </HoverCard.Dropdown>
    </HoverCard>
  );
}
