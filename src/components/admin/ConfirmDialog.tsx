import { AlertTriangle } from 'lucide-react';

interface ConfirmDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDark: boolean;
}

export function ConfirmDialog({ message, onConfirm, onCancel, isDark }: ConfirmDialogProps) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
      <div className={`w-full max-w-sm pixel-card p-6 ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="flex items-center gap-2 mb-4 text-mars-danger">
          <AlertTriangle size={20} />
          <h3 className="font-bold">确认删除</h3>
        </div>
        <p className={`text-sm mb-6 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{message}</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="pixel-btn-outline text-sm py-2 px-4 flex-1">
            取消
          </button>
          <button
            onClick={onConfirm}
            className="pixel-btn text-sm py-2 px-4 flex-1 bg-mars-danger border-mars-danger hover:bg-mars-danger/80"
          >
            删除
          </button>
        </div>
      </div>
    </div>
  );
}
