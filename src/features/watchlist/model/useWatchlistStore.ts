import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/shared/config/constants';
import type { SaveWatchlistPayload, WatchlistEntry } from './types';

interface WatchlistState {
    items: WatchlistEntry[];
    upsertEntry: (payload: SaveWatchlistPayload) => void;
    removeEntry: (movieId: number) => void;
    replaceItems: (items: WatchlistEntry[]) => void;
}

export const useWatchlistStore = create<WatchlistState>()(
    persist(
        (set) => ({
            items: [],

            upsertEntry: ({ movie, status, userRating, note }) => {
                const entry: WatchlistEntry = {
                    movieId: movie.id,
                    title: movie.title,
                    posterUrl: movie.posterUrl,
                    releaseYear: movie.releaseYear,
                    tmdbRating: movie.rating,
                    overview: movie.overview,
                    status,
                    userRating,
                    note: note.trim(),
                    updatedAt: new Date().toISOString(),
                };

                set((state) => {
                    const exists = state.items.some((item) => item.movieId === movie.id);
                    const nextItems = exists
                        ? state.items.map((item) => (item.movieId === movie.id ? entry : item))
                        : [entry, ...state.items];

                    return { items: nextItems };
                });
            },

            removeEntry: (movieId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.movieId !== movieId),
                }));
            },

            replaceItems: (items) => {
                set({ items });
            },
        }),
        {
            name: STORAGE_KEYS.WATCHLIST,
        }
    )
);