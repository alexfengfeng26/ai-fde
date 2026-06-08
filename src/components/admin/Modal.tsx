import { X } from 'lucide-react';
import React from 'react';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  isDark: boolean;
}

export function Modal({ title, onClose, children, isDark }: ModalProps) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
      <div
        className={`w-full max-w-lg pixel-card relative max-h-[90vh] overflow-y-auto ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-mars-text-muted hover:text-mars-accent">
          <X size={20} />
        </button>
        <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{title}</h3>
        {children}
      </div>
    </div>
  );
}
