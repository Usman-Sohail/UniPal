import { ChevronLeft, ChevronRight } from "lucide-react";

const PER_PAGE_OPTIONS = [10, 25, 50, "All"];

const Pagination = ({ total, perPage, page, onPageChange, onPerPageChange }) => {
  const totalPages = perPage === "All" ? 1 : Math.ceil(total / perPage);

  if (total === 0) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-line">
      {/* Per-page selector */}
      <div className="flex items-center gap-2 text-[13.5px] text-ink-2">
        <span>Show</span>
        <div className="flex gap-1">
          {PER_PAGE_OPTIONS.map((opt) => (
            <button
              key={opt}
              onClick={() => { onPerPageChange(opt); onPageChange(1); }}
              className={`px-2.5 py-1 rounded-lg text-[13px] font-medium transition-colors ${
                perPage === opt
                  ? "bg-accent text-white"
                  : "bg-surface border border-line text-ink-2 hover:bg-s2"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        <span>of {total}</span>
      </div>

      {/* Page controls */}
      {totalPages > 1 && (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            className="p-1.5 rounded-lg border border-line text-ink-2 hover:bg-s2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={15} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
            .reduce((acc, p, i, arr) => {
              if (i > 0 && p - arr[i - 1] > 1) acc.push("…");
              acc.push(p);
              return acc;
            }, [])
            .map((item, i) =>
              item === "…" ? (
                <span key={`ellipsis-${i}`} className="px-1 text-ink-3 text-[13px]">…</span>
              ) : (
                <button
                  key={item}
                  onClick={() => onPageChange(item)}
                  className={`w-8 h-8 rounded-lg text-[13px] font-medium transition-colors ${
                    page === item
                      ? "bg-accent text-white"
                      : "border border-line text-ink-2 hover:bg-s2"
                  }`}
                >
                  {item}
                </button>
              )
            )}

          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages}
            className="p-1.5 rounded-lg border border-line text-ink-2 hover:bg-s2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Pagination;
