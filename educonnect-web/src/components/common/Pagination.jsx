import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button.jsx';

export function Pagination({ currentPage = 1, totalPages = 3, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-card">
      <p className="text-sm text-body">
        Showing page <span className="font-semibold text-ink">{currentPage}</span> of <span className="font-semibold text-ink">{totalPages}</span>
      </p>
      <div className="flex items-center gap-2">
        <Button variant="soft" size="sm" disabled={currentPage === 1} onClick={() => onPageChange(Math.max(1, currentPage - 1))}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        {pages.map((page) => (
          <Button key={page} variant={page === currentPage ? 'primary' : 'soft'} size="sm" onClick={() => onPageChange(page)} className="min-w-10">
            {page}
          </Button>
        ))}
        <Button variant="soft" size="sm" disabled={currentPage === totalPages} onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
