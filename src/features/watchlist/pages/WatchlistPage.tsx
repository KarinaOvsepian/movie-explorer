import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { WATCH_STATUS, type WatchStatus } from '@/shared/config/constants';
import { EmptyState } from '@/shared/ui/EmptyState';
import { RatingBadge } from '@/shared/ui/RatingBadge';
import { useRemoveWatchlistMutation } from '../hooks/useWatchlistMutations';
import { WATCHLIST_SORT, type WatchlistEntry, type WatchlistSort } from '../model/types';
import { useWatchlistStore } from '../model/useWatchlistStore';
import { WatchlistFormDialog } from '../ui/WatchlistFormDialog';

const STATUS_TABS: { value: WatchStatus; label: string }[] = [
  { value: WATCH_STATUS.ALL, label: 'Усі фільми' },
  { value: WATCH_STATUS.PLANNED, label: 'Хочу подивитися' },
  { value: WATCH_STATUS.WATCHED, label: 'Переглянуті' },
];

const SORT_OPTIONS: { value: WatchlistSort; label: string }[] = [
  { value: WATCHLIST_SORT.UPDATED_DESC, label: 'За датою оновлення' },
  { value: WATCHLIST_SORT.USER_RATING_DESC, label: 'За власною оцінкою' },
  { value: WATCHLIST_SORT.TMDB_RATING_DESC, label: 'За рейтингом TMDB' },
];

export function WatchlistPage() {
  const items = useWatchlistStore((state) => state.items);
  const removeMutation = useRemoveWatchlistMutation();

  const [statusFilter, setStatusFilter] = useState<WatchStatus>(WATCH_STATUS.ALL);
  const [sortBy, setSortBy] = useState<WatchlistSort>(WATCHLIST_SORT.UPDATED_DESC);
  const [editingEntry, setEditingEntry] = useState<WatchlistEntry | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const stats = useMemo(() => {
    const plannedCount = items.filter((item) => item.status === WATCH_STATUS.PLANNED).length;
    const watchedCount = items.filter((item) => item.status === WATCH_STATUS.WATCHED).length;
    const ratedItems = items.filter((item) => item.userRating !== null);
    const averageUserRating =
      ratedItems.length > 0
        ? ratedItems.reduce((sum, item) => sum + (item.userRating ?? 0), 0) / ratedItems.length
        : null;

    return {
      total: items.length,
      plannedCount,
      watchedCount,
      averageUserRating,
    };
  }, [items]);

  const visibleItems = useMemo(() => {
    const filtered = items.filter((item) => {
      if (statusFilter === WATCH_STATUS.ALL) return true;
      return item.status === statusFilter;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === WATCHLIST_SORT.USER_RATING_DESC) {
        return (b.userRating ?? -1) - (a.userRating ?? -1);
      }
      if (sortBy === WATCHLIST_SORT.TMDB_RATING_DESC) {
        return b.tmdbRating - a.tmdbRating;
      }
      return b.updatedAt.localeCompare(a.updatedAt);
    });
  }, [items, statusFilter, sortBy]);

  const handleConfirmDelete = async (entry: WatchlistEntry) => {
    await removeMutation.mutateAsync({ movieId: entry.movieId, title: entry.title });
    setConfirmDeleteId(null);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Мій Watchlist та оцінки
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Керуйте списком запланованих фільмів, виставляйте власні оцінки та зберігайте нотатки
          </p>
        </div>

        <Link
          to="/movies"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-bold text-white transition-colors"
        >
          + Знайти фільми у каталозі
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500 dark:text-slate-400">Усього у списку</span>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            {stats.total}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500 dark:text-slate-400">Заплановано</span>
          <p className="mt-1 text-2xl font-extrabold text-amber-600 dark:text-amber-400">
            {stats.plannedCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500 dark:text-slate-400">Переглянуто</span>
          <p className="mt-1 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {stats.watchedCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500 dark:text-slate-400">Середня ваша оцінка</span>
          <p className="mt-1 text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {stats.averageUserRating !== null ? `${stats.averageUserRating.toFixed(1)} / 10` : '—'}
          </p>
        </div>
      </div>

      {items.length > 0 && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
          <div className="flex flex-wrap gap-1.5">
            {STATUS_TABS.map((tab) => {
              const isActive = statusFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setStatusFilter(tab.value)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <select
            aria-label="Сортування Watchlist"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as WatchlistSort)}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:border-indigo-500 focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {items.length === 0 ? (
        <EmptyState
          title="Ваш Watchlist поки порожній"
          description="Додавайте фільми з каталогу або зі сторінки деталей, щоб не загубити їх і виставляти власні оцінки."
          action={
            <Link
              to="/movies"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-bold text-white transition-colors"
            >
              Перейти до каталогу фільмів
            </Link>
          }
        />
      ) : visibleItems.length === 0 ? (
        <EmptyState
          title="У цій категорії фільмів немає"
          description="Оберіть інший статус перегляду або додайте новий фільм."
        />
      ) : (
        <div className="space-y-4">
          {visibleItems.map((entry) => {
            const isWatched = entry.status === WATCH_STATUS.WATCHED;
            const isConfirming = confirmDeleteId === entry.movieId;

            return (
              <article
                key={entry.movieId}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                  <div className="flex gap-4">
                    <Link
                      to={`/movies/${entry.movieId}`}
                      className="h-28 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800"
                    >
                      {entry.posterUrl ? (
                        <img
                          src={entry.posterUrl}
                          alt={entry.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xl">
                          🎬
                        </div>
                      )}
                    </Link>

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-lg px-2.5 py-0.5 text-xs font-bold ${
                            isWatched
                              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                              : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {isWatched ? 'Переглянуто' : 'Заплановано'}
                        </span>

                        <RatingBadge rating={entry.tmdbRating} label="Рейтинг TMDB" />

                        {entry.userRating !== null && (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                            Ваша оцінка: ★ {entry.userRating}/10
                          </span>
                        )}
                      </div>

                      <div>
                        <Link
                          to={`/movies/${entry.movieId}`}
                          className="text-base font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                          {entry.title}
                        </Link>
                        <span className="ml-2 text-xs text-slate-400">({entry.releaseYear})</span>
                      </div>

                      {entry.note ? (
                        <p className="rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70">
                          «{entry.note}»
                        </p>
                      ) : (
                        <p className="line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                          {entry.overview}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingEntry(entry)}
                      className="rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      Оцінити / Змінити
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(entry.movieId)}
                      className="rounded-xl border border-rose-200 dark:border-rose-900/70 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                    >
                      Видалити
                    </button>
                  </div>
                </div>

                {isConfirming && (
                  <div className="mt-3 pt-3 border-t border-rose-200 dark:border-rose-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3">
                    <span className="text-xs font-medium text-rose-700 dark:text-rose-300">
                      Видалити фільм «{entry.title}» із вашого Watchlist?
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={removeMutation.isPending}
                        onClick={() => {
                          void handleConfirmDelete(entry);
                        }}
                        className="rounded-lg bg-rose-600 hover:bg-rose-700 px-3 py-1 text-xs font-bold text-white disabled:opacity-50"
                      >
                        {removeMutation.isPending ? 'Видалення...' : 'Так, видалити'}
                      </button>
                      <button
                        type="button"
                        disabled={removeMutation.isPending}
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Скасувати
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {editingEntry && (
        <WatchlistFormDialog
          open={Boolean(editingEntry)}
          movie={{
            id: editingEntry.movieId,
            title: editingEntry.title,
            posterUrl: editingEntry.posterUrl,
            releaseYear: editingEntry.releaseYear,
            rating: editingEntry.tmdbRating,
            overview: editingEntry.overview,
          }}
          existingEntry={editingEntry}
          onClose={() => setEditingEntry(null)}
        />
      )}
    </section>
  );
}

export default WatchlistPage;
