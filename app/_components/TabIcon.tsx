import { type LucideIcon } from "lucide-react";
import { iconMap } from "@/_constants/tabs";

interface TabIconProps {
  icon?: any;
  tabId: string;
  isActive?: boolean;
  isDragging?: boolean;
  isDropdown?: boolean;
}

export function TabIcon({ icon, tabId, isActive, isDragging, isDropdown }: TabIconProps) {
  // Відновлюємо правильний компонент іконки, оскільки persisted Zustand 
  // перетворює React-компоненти (які є об'єктами або функціями) на звичайні пусті об'єкти {}.
  let IconComponent: LucideIcon | null = null;

  if (tabId && iconMap[tabId]) {
    IconComponent = iconMap[tabId];
  } else if (typeof icon === 'function' || (icon && typeof icon === 'object' && icon.$$typeof)) {
    IconComponent = icon;
  }

  if (!IconComponent) return null;

  return (
    <span
      className={`flex items-center flex-shrink-0 transition-colors ${
        isDropdown 
          ? "text-gray-400 group-hover:text-black"
          : isDragging 
            ? "text-white" 
            : isActive 
              ? "text-gray-700" 
              : "text-gray-400 group-hover:text-gray-700"
      }`}
    >
      <IconComponent className="w-[18px] h-[18px]" />
    </span>
  );
}
