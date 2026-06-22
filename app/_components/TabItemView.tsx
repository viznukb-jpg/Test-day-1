import { X, Pin } from "lucide-react";
import { TabIcon } from "@/_components/TabIcon";
import { TabItem as TabItemType } from "@/_types/tabs";
import { tabStyles, cn } from "@/_components/tabsStyles";

interface TabItemViewProps {
  tab: TabItemType;
  isActive: boolean;
  onClick: () => void;
  onPin: (e: React.MouseEvent) => void;
  onClose: (e: React.MouseEvent) => void;
}

export function TabItemView({
  tab,
  isActive,
  onClick,
  onPin,
  onClose,
}: TabItemViewProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        tabStyles.base,
        isActive ? tabStyles.active : tabStyles.inactive,
      )}
      title={tab.label}
    >
      <TabIcon icon={tab.icon} tabId={tab.id} isActive={isActive} />

      {!tab.isPinned && (
        <span className="truncate flex-1 font-medium">{tab.label}</span>
      )}

      <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity gap-1 ml-auto">
        <button
          onClick={onPin}
          className="p-0.5 rounded text-gray-400 hover:bg-gray-200 hover:text-gray-700 transition-colors"
          title={tab.isPinned ? "Unpin tab" : "Pin tab"}
        >
          <Pin className="w-3 h-3" />
        </button>
        <button
          onClick={onClose}
          className="rounded-full transition-transform hover:scale-110"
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
  );
}
