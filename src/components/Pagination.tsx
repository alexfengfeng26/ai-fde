import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface PaginationProps {
  current: number;
  total: number;
  pageSize?: number;
  onChange: (page: number) => void;
}

export function Pagination({ current, total, onChange }: PaginationProps) {
  const { isDark } = useTheme();
  const pages: (number | string)[] = [];

  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i);
  } else {
    pages.push(1);
    if (current > 3) pages.push('...');
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
      if (!pages.includes(i)) pages.push(i);
    }
    if (current < total - 2) pages.push('...');
    if (!pages.includes(total)) pages.push(total);
  }

  if (total <= 1) return null;

  const btnBase = `w-9 h-9 flex items-center justify-center border-2 text-xs font-bold transition-all`;
  const activeStyle = `bg-mars-accent border-mars-accent text-white shadow-pixel-accent`;
  const inactiveStyle = isDark
    ? `bg-transparent border-mars-border text-mars-text-muted hover:border-mars-accent hover:text-mars-accent`
    : `bg-transparent border-mars-border-light text-mars-text-muted-light hover:border-mars-accent hover:text-mars-accent`;
  const disabledStyle = `opacity-30 cursor-not-allowed border-mars-border text-mars-text-muted`;

  return (
    <div className="flex items-center justify-center gap-2 mt-8 flex-wrap">
      <button
        onClick={() => onChange(1)}
        disabled={current === 1}
        className={`${btnBase} ${current === 1 ? disabledStyle : inactiveStyle}`}
      >
        <ChevronsLeft size={14} />
      </button>
      <button
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
        className={`${btnBase} ${current === 1 ? disabledStyle : inactiveStyle}`}
      >
        <ChevronLeft size={14} />
      </button>

      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`dots-${i}`} className={`text-xs px-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>...</span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p as number)}
            className={`${btnBase} ${current === p ? activeStyle : inactiveStyle}`}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onChange(current + 1)}
        disabled={current === total}
        className={`${btnBase} ${current === total ? disabledStyle : inactiveStyle}`}
      >
        <ChevronRight size={14} />
      </button>
      <button
        onClick={() => onChange(total)}
        disabled={current === total}
        className={`${btnBase} ${current === total ? disabledStyle : inactiveStyle}`}
      >
        <ChevronsRight size={14} />
      </button>

      <span className={`text-xs ml-3 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
        第 {current}/{total} 页
      </span>
    </div>
  );
}
