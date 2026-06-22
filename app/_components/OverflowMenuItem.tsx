import { TabIcon } from "@/_components/TabIcon";
import { Menu } from "@mantine/core";
import { TabItem } from "@/_types/tabs";

import { useTabsStore } from "@/_store/useTabsStore";
import { useRouter } from "next/navigation";

export default function OverflowMenuItem({ tab }: { tab: TabItem }) {
  const router = useRouter();
  const { removeTab, moveToFront } = useTabsStore();

  return (
    <Menu.Item
      key={tab.id}
      className="group last:border-b-0! rounded-none! py-[1.2rem]! px-[1.2rem]! border-b! border-gray-200! transition-colors"
      onClick={() => {
        moveToFront(tab.id);
        router.push(tab.url);
      }}
      leftSection={
        <TabIcon
          icon={tab.icon}
          tabId={tab.id}
          className="text-gray-400 group-hover:text-black"
        />
      }
      rightSection={
        <div
          onClick={(e) => {
            e.stopPropagation();
            removeTab(tab.id);
          }}
          className="rounded-full transition-transform hover:scale-110 shrink-0"
          title="Close tab"
        >
          <svg
            className="w-[1.4rem] h-[1.4rem]"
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
      <span className="text-[1.3rem] font-medium truncate block max-w-60 text-gray-400 group-hover:text-black transition-colors">
        {tab.label}
      </span>
    </Menu.Item>
  );
}
