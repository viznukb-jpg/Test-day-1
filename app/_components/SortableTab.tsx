import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { TabItemView } from "@/_components/TabItemView";
import { TabItem as TabItemType } from "@/_types/tabs";

interface SortableTabProps {
  tab: TabItemType;
  isActive: boolean;
  maxWidth?: number;
  isLast?: boolean;
  onClick: () => void;
  onPin: (e: React.MouseEvent) => void;
  onClose: (e: React.MouseEvent) => void;
}

export function SortableTab({
  tab,
  isActive,
  maxWidth,
  isLast,
  onClick,
  onPin,
  onClose,
}: SortableTabProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: tab.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    zIndex: isDragging ? 50 : "auto",
    opacity: 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="h-full flex-shrink-0 touch-none outline-none"
    >
      <TabItemView
        tab={tab}
        isActive={isActive}
        maxWidth={maxWidth}
        isLast={isLast}
        onClick={onClick}
        onPin={onPin}
        onClose={onClose}
        isDragging={isDragging}
      />
    </div>
  );
}
