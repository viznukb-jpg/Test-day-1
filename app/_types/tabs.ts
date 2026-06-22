import { type LucideIcon } from "lucide-react";

export interface TabItem {
  id: string;
  label: string;
  url: string;
  isPinned: boolean;
  icon: LucideIcon;
}

export interface TabIconProps {
  icon?: LucideIcon;
  tabId: string;
  className?: string;
}
