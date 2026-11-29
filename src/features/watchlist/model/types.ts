import { WATCH_STATUS } from '@/shared/config/constants';

export type WatchItemStatus = typeof WATCH_STATUS.PLANNED | typeof WATCH_STATUS.WATCHED;

export const WATCHLIST_SORT = {
    UPDATED_DESC: 'updated_desc',
    USER_RATING_DESC: 'user_rating_desc',
    TMDB_RATING_DESC: 'tmdb_rating_desc',
} as const;

export type WatchlistSort = (typeof WATCHLIST_SORT)[keyof typeof WATCHLIST_SORT];

export interface WatchlistMovieTarget {
    id: number;
    title: string;
    posterUrl: string | null;
    releaseYear: string;
    rating: number;
    overview: string;
}

export interface WatchlistEntry {
    movieId: number;
    title: string;
    posterUrl: string | null;
    releaseYear: string;
    tmdbRating: number;
    overview: string;
    status: WatchItemStatus;
    userRating: number | null;
    note: string;
    updatedAt: string;
}

export interface SaveWatchlistPayload {
    movie: WatchlistMovieTarget;
    status: WatchItemStatus;
    userRating: number | null;
    note: string;
}