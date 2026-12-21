import { ChevronLeft, ChevronRight } from 'lucide-react';

function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('ellipsis-start');
  for (let p = start; p <= end; p += 1) {
    pages.push(p);
  }
  if (end < totalPages - 1) pages.push('ellipsis-end');
  pages.push(totalPages);

  return pages;
}

export default function Pagination({ pagination, onPageChange }) {
  const { page, limit, total, totalPages, hasPrev, hasNext } = pagination;
  if (total === 0) return null;

  const startItem = (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, total);
  const pages = getPageNumbers(page, totalPages);

  return (
    <nav
      aria-label="Job Directory Pagination"
      className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-sand-200 pt-6 sm:flex-row"
    >
      <p className="text-sm text-slate-600">
        Showing <span className="font-semibold text-slate-900">{startItem}</span>–
        <span className="font-semibold text-slate-900">{endItem}</span> of{' '}
        <span className="font-semibold text-slate-900">{total}</span>{' '}
        {total === 1 ? 'job' : 'jobs'}
      </p>

      {totalPages > 1 && (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex items-center gap-1 rounded-xl border border-sand-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-sand-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          {pages.map((item) =>
            typeof item === 'string' ? (
              <span
                key={item}
                className="px-2 text-sm font-medium text-slate-400"
                aria-hidden="true"
              >
                &hellip;
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                aria-current={item === page ? 'page' : undefined}
                className={`h-9 min-w-[2.25rem] rounded-xl px-2.5 text-xs font-bold transition-colors ${
                  item === page
                    ? 'bg-brand-700 text-white shadow-sm'
                    : 'border border-sand-200 bg-white text-slate-700 hover:bg-sand-50'
                }`}
              >
                {item}
              </button>
            )
          )}

          <button
            type="button"
            disabled={!hasNext}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex items-center gap-1 rounded-xl border border-sand-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-sand-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </nav>
  );
}
