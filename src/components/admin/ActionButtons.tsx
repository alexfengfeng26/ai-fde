import { Edit2, Trash2 } from 'lucide-react';

interface ActionButtonsProps {
  onEdit?: () => void;
  onDelete: () => void;
  isDark: boolean;
}

export function ActionButtons({ onEdit, onDelete, isDark }: ActionButtonsProps) {
  return (
    <div className="flex items-center gap-1">
      {onEdit && (
        <button
          onClick={onEdit}
          className={`p-1.5 transition-colors ${isDark ? 'text-mars-text-muted hover:text-mars-accent' : 'text-mars-text-muted-light hover:text-mars-accent'}`}
        >
          <Edit2 size={14} />
        </button>
      )}
      <button
        onClick={onDelete}
        className={`p-1.5 transition-colors ${isDark ? 'text-mars-text-muted hover:text-mars-danger' : 'text-mars-text-muted-light hover:text-mars-danger'}`}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
