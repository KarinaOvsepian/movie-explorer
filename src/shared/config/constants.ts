export const STORAGE_KEYS = {
    WATCHLIST: 'movie_explorer_watchlist',
    THEME: 'movie_explorer_theme',
    AUTH: 'movie_explorer_auth',
} as const;

export const THEME = {
    LIGHT: 'light',
    DARK: 'dark',
} as const;

export type Theme = (typeof THEME)[keyof typeof THEME];

export const WATCH_STATUS = {
    ALL: 'all',
    PLANNED: 'planned',
    WATCHED: 'watched',
} as const;

export type WatchStatus = (typeof WATCH_STATUS)[keyof typeof WATCH_STATUS];

export const MOVIE_SORT = {
    POPULARITY_DESC: 'popularity.desc',
    RATING_DESC: 'vote_average.desc',
    RELEASE_DATE_DESC: 'primary_release_date.desc',
} as const;

export type MovieSort = (typeof MOVIE_SORT)[keyof typeof MOVIE_SORT];

export const PAGINATION_CONFIG = {
    DEFAULT_PAGE: 1,
    MAX_TMDB_PAGES: 500,
} as const;

export const RATING_LIMITS = {
    MIN: 1,
    MAX: 10,
    DEFAULT: 8,
    MAX_NOTE_LENGTH: 500,
} as const;

export const TMDB_IMAGE_SIZES = {
    POSTER_CARD: 'w342',
    POSTER_DETAIL: 'w500',
    BACKDROP: 'w1280',
    PROFILE: 'w185',
} as const;