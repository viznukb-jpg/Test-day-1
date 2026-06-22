import { type LucideIcon } from "lucide-react";

interface TabIconProps {
  icon?: LucideIcon;
  isActive?: boolean;
}

export function TabIcon({ icon: Icon, isActive }: TabIconProps) {
  if (!Icon) return null;

  return (
    <span
      className={`flex items-center flex-shrink-0 ${
        isActive ? "text-gray-700" : "text-gray-400"
      }`}
    >
      <Icon className="w-[18px] h-[18px]" />
    </span>
  );
}
