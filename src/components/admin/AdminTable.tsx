import React from 'react';

interface AdminTableProps {
  headers: string[];
  rows: React.ReactNode[];
  isDark: boolean;
}

export function AdminTable({ headers, rows, isDark }: AdminTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className={`border-b-2 ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
            {headers.map((h) => (
              <th key={h} className={`text-left py-3 px-2 font-medium ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length} className={`py-8 text-center ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                暂无数据
              </td>
            </tr>
          ) : (
            rows
          )}
        </tbody>
      </table>
    </div>
  );
}
