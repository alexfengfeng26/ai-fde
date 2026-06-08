import React from 'react';
import { AdminTable } from './AdminTable';
import { ConfirmDialog } from './ConfirmDialog';
import { Pagination } from '@/components/Pagination';

interface AdminCrudPanelProps {
  title: string;
  isDark: boolean;
  isLoading: boolean;
  data?: { items: any[]; totalPages: number };
  page: number;
  onPageChange: (page: number) => void;
  headers: string[];
  renderRow: (item: any) => React.ReactNode;
  onDelete: (id: number) => void;
  confirmId: number | null;
  confirmMessage: string;
  onCancelDelete: () => void;
  createButton?: React.ReactNode;
  extraHeader?: React.ReactNode;
  children?: React.ReactNode;
}

export function AdminCrudPanel({
  title,
  isDark,
  isLoading,
  data,
  page,
  onPageChange,
  headers,
  renderRow,
  onDelete,
  confirmId,
  confirmMessage,
  onCancelDelete,
  createButton,
  extraHeader,
  children,
}: AdminCrudPanelProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{title}</h2>
        <div className="flex items-center gap-2">
          {extraHeader}
          {createButton}
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
        </div>
      ) : (
        <AdminTable headers={headers} isDark={isDark} rows={(data?.items || []).map((item) => renderRow(item))} />
      )}

      <Pagination current={page} total={data?.totalPages || 1} onChange={onPageChange} />

      {confirmId !== null && (
        <ConfirmDialog
          message={confirmMessage}
          onConfirm={() => onDelete(confirmId)}
          onCancel={onCancelDelete}
          isDark={isDark}
        />
      )}

      {children}
    </div>
  );
}
