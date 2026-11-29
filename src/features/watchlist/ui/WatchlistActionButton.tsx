import { useState } from 'react';
import { WATCH_STATUS } from '@/shared/config/constants';
import { useWatchlistStore } from '../model/useWatchlistStore';
import type { WatchlistMovieTarget } from '../model/types';
import { WatchlistFormDialog } from './WatchlistFormDialog';

interface WatchlistActionButtonProps {
    movie: WatchlistMovieTarget;
    variant?: 'card' | 'detail';
}

export function WatchlistActionButton({
                                          movie,
                                          variant = 'card',
                                      }: WatchlistActionButtonProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const existingEntry = useWatchlistStore((state) =>
        state.items.find((item) => item.movieId === movie.id)
    );

    const isWatched = existingEntry?.status === WATCH_STATUS.WATCHED;

    const buttonLabel = !existingEntry
        ? '+ У Watchlist'
        : isWatched
            ? `Переглянуто${existingEntry.userRating !== null ? ` • ★ ${existingEntry.userRating}/10` : ''}`
            : 'У планах';

    const buttonStyle = !existingEntry
        ? 'border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60'
        : isWatched
            ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
            : 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60';

    return (
        <>
            <button
                type="button"
                onClick={() => setIsDialogOpen(true)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border font-semibold transition-colors ${
                    variant === 'detail' ? 'px-4 py-2.5 text-sm' : 'w-full px-3 py-1.5 text-xs'
                } ${buttonStyle}`}
            >
                <span>{buttonLabel}</span>
            </button>

            <WatchlistFormDialog
                open={isDialogOpen}
                movie={movie}
                existingEntry={existingEntry}
                onClose={() => setIsDialogOpen(false)}
            />
        </>
    );
}