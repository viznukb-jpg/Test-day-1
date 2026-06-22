import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { TabItemView } from "@/_components/TabItemView";
import { TabItem as TabItemType } from "@/_types/tabs";

interface SortableTabProps {
  tab: TabItemType;
  isActive: boolean;
  onClick: () => void;
  onPin: (e: React.MouseEvent) => void;
  onClose: (e: React.MouseEvent) => void;
}

export function SortableTab({ tab, isActive, onClick, onPin, onClose }: SortableTabProps) {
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
    opacity: isDragging ? 0.8 : 1,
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
        onClick={onClick}
        onPin={onPin}
        onClose={onClose}
      />
    </div>
  );
}
