interface PaginationProps {
    page: number;
    totalPages: number;
    totalResults?: number;
    isLoading?: boolean;
    onPageChange: (nextPage: number) => void;
}

export function Pagination({
                               page,
                               totalPages,
                               totalResults,
                               isLoading = false,
                               onPageChange,
                           }: PaginationProps) {
    if (totalPages <= 1) return null;

    const canGoPrev = page > 1 && !isLoading;
    const canGoNext = page < totalPages && !isLoading;

    return (
        <nav
            aria-label="Навігація по сторінках"
            className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3.5 shadow-xs"
        >
            <p className="text-xs text-slate-600 dark:text-slate-400">
                Сторінка <strong className="text-slate-900 dark:text-white">{page}</strong> із{' '}
                <strong className="text-slate-900 dark:text-white">{totalPages}</strong>
                {typeof totalResults === 'number' && (
                    <span className="ml-1.5 text-slate-400 dark:text-slate-500">
            (знайдено: {totalResults.toLocaleString('uk-UA')})
          </span>
                )}
            </p>

            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={() => onPageChange(page - 1)}
                    disabled={!canGoPrev}
                    aria-label="Попередня сторінка"
                    className="rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                    ← Попередня
                </button>

                <button
                    type="button"
                    onClick={() => onPageChange(page + 1)}
                    disabled={!canGoNext}
                    aria-label="Наступна сторінка"
                    className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                    Наступна →
                </button>
            </div>
        </nav>
    );
}