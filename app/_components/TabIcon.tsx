import { type LucideIcon } from "lucide-react";
import { iconMap } from "@/_constants/tabs";
import { TabIconProps } from "@/_types/tabs";

export function TabIcon({ icon, tabId, className }: TabIconProps) {
  let IconComponent: LucideIcon | null = null;

  if (tabId && iconMap[tabId]) {
    IconComponent = iconMap[tabId];
  } else if (
    typeof icon === "function" ||
    (icon && typeof icon === "object" && "$$typeof" in icon)
  ) {
    IconComponent = icon;
  }

  if (!IconComponent) return null;

  return (
    <span
      className={`flex items-center shrink-0 transition-colors ${className || ""}`}
    >
      <IconComponent className="w-[1.8rem] h-[1.8rem]" />
    </span>
  );
}
