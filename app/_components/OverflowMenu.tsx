"use client";

import { useState } from "react";
import { Menu } from "@mantine/core";
import { ChevronDown, ChevronUp } from "lucide-react";
import { TabItem } from "@/_types/tabs";
import OverflowMenuItem from "./OverflowMenuItem";

interface OverflowMenuProps {
  hiddenTabs: TabItem[];
}

export function OverflowMenu({ hiddenTabs }: OverflowMenuProps) {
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
          className={`w-[4.8rem] h-full flex items-center justify-center transition-colors cursor-pointer absolute right-0 top-0 bottom-0 z-60 ${
            opened
              ? "bg-blue-500 text-white shadow-[0_0.1rem_0.2rem_0_rgba(0,0,0,0.05)]"
              : "bg-transparent text-gray-500 hover:bg-gray-50"
          }`}
        >
          {opened ? (
            <ChevronUp className="w-8 h-8" />
          ) : (
            <ChevronDown className="w-8 h-8" />
          )}
        </div>
      </Menu.Target>

      <Menu.Dropdown className="p-0 border border-gray-200 rounded-[0.6rem] overflow-hidden">
        <div className="max-h-128 overflow-y-auto">
          {hiddenTabs.map((tab) => (
            <OverflowMenuItem key={tab.id} tab={tab}></OverflowMenuItem>
          ))}
        </div>
      </Menu.Dropdown>
    </Menu>
  );
}
