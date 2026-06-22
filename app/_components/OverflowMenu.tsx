"use client";

import { useState } from "react";
import { Menu } from "@mantine/core";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useRouter } from "next/navigation";
import { TabItem } from "@/_types/tabs";
import { TabIcon } from "@/_components/TabIcon";
import { useTabsStore } from "@/_store/useTabsStore";

interface OverflowMenuProps {
  hiddenTabs: TabItem[];
}

export function OverflowMenu({ hiddenTabs }: OverflowMenuProps) {
  const router = useRouter();
  const { removeTab } = useTabsStore();
  const [opened, setOpened] = useState(false);

  if (hiddenTabs.length === 0) {
    return null;
  }

  return (
    <Menu
      shadow="md"
      width={256}
      position="bottom-end"
      withinPortal
      opened={opened}
      onChange={setOpened}
    >
      <Menu.Target>
        <div
          className={`w-12 h-full flex items-center justify-center transition-colors cursor-pointer absolute right-0 top-0 bottom-0 z-[60] ${
            opened
              ? "bg-blue-500 text-white shadow-sm"
              : "bg-transparent text-gray-500 hover:bg-gray-50"
          }`}
        >
          {opened ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </div>
      </Menu.Target>

      <Menu.Dropdown className="p-0 border border-gray-200 rounded-md overflow-hidden">
        <div className="max-h-80 overflow-y-auto">
          {hiddenTabs.map((tab) => (
            <Menu.Item
              key={tab.id}
              className="group last:border-b-0! rounded-none! py-3! px-3! border-b! border-gray-200! transition-colors"
              onClick={() => router.push(tab.url)}
              leftSection={
                <TabIcon icon={tab.icon} tabId={tab.id} isDropdown />
              }
              rightSection={
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    removeTab(tab.id);
                  }}
                  className="rounded-full transition-transform hover:scale-110 flex-shrink-0"
                  title="Close tab"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="12" cy="12" r="10" fill="#b0b6c0" />
                    <path
                      d="M15 9L9 15M9 9L15 15"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              }
            >
              <span className="text-[13px] font-medium truncate block max-w-[150px] text-gray-400 group-hover:text-black transition-colors">
                {tab.label}
              </span>
            </Menu.Item>
          ))}
        </div>
      </Menu.Dropdown>
    </Menu>
  );
}
