import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { z } from 'zod';
import { MOVIE_SORT, PAGINATION_CONFIG, type MovieSort } from '@/shared/config/constants';
import type { MoviesQueryParams } from '../model/types';

const ALLOWED_SORTS = [
    MOVIE_SORT.POPULARITY_DESC,
    MOVIE_SORT.RATING_DESC,
    MOVIE_SORT.RELEASE_DATE_DESC,
] as const;

const searchParamsSchema = z.object({
    q: z.string().trim().max(100).catch(''),
    genre: z
        .string()
        .regex(/^\d+$/)
        .transform((val) => Number(val))
        .refine((num) => num > 0)
        .nullable()
        .catch(null),
    sort: z.enum(ALLOWED_SORTS).catch(MOVIE_SORT.POPULARITY_DESC),
    page: z
        .string()
        .regex(/^\d+$/)
        .transform((val) => Number(val))
        .refine((num) => num >= PAGINATION_CONFIG.DEFAULT_PAGE && num <= PAGINATION_CONFIG.MAX_TMDB_PAGES)
        .catch(PAGINATION_CONFIG.DEFAULT_PAGE),
});

export function useMovieSearchParams() {
    const [searchParams, setSearchParams] = useSearchParams();

    const params: MoviesQueryParams = useMemo(() => {
        const parsed = searchParamsSchema.parse({
            q: searchParams.get('q') ?? '',
            genre: searchParams.get('genre'),
            sort: searchParams.get('sort') ?? MOVIE_SORT.POPULARITY_DESC,
            page: searchParams.get('page') ?? String(PAGINATION_CONFIG.DEFAULT_PAGE),
        });

        return {
            query: parsed.q,
            genreId: parsed.genre,
            sortBy: parsed.sort,
            page: parsed.page,
        };
    }, [searchParams]);

    const setSearchQuery = useCallback(
        (nextQuery: string) => {
            setSearchParams(
                (prev) => {
                    const next = new URLSearchParams(prev);
                    const trimmed = nextQuery.trim();
                    if (trimmed) {
                        next.set('q', trimmed);
                    } else {
                        next.delete('q');
                    }
                    next.delete('page');
                    return next;
                },
                { replace: true }
            );
        },
        [setSearchParams]
    );

    const setGenreId = useCallback(
        (nextGenreId: number | null) => {
            setSearchParams((prev) => {
                const next = new URLSearchParams(prev);
                if (nextGenreId && nextGenreId > 0) {
                    next.set('genre', String(nextGenreId));
                } else {
                    next.delete('genre');
                }
                next.delete('page');
                return next;
            });
        },
        [setSearchParams]
    );

    const setSortBy = useCallback(
        (nextSort: MovieSort) => {
            setSearchParams((prev) => {
                const next = new URLSearchParams(prev);
                if (nextSort !== MOVIE_SORT.POPULARITY_DESC) {
                    next.set('sort', nextSort);
                } else {
                    next.delete('sort');
                }
                next.delete('page');
                return next;
            });
        },
        [setSearchParams]
    );

    const setPage = useCallback(
        (nextPage: number) => {
            const clampedPage = Math.min(
                Math.max(PAGINATION_CONFIG.DEFAULT_PAGE, nextPage),
                PAGINATION_CONFIG.MAX_TMDB_PAGES
            );

            setSearchParams((prev) => {
                const next = new URLSearchParams(prev);
                if (clampedPage > PAGINATION_CONFIG.DEFAULT_PAGE) {
                    next.set('page', String(clampedPage));
                } else {
                    next.delete('page');
                }
                return next;
            });

            window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        [setSearchParams]
    );

    const resetFilters = useCallback(() => {
        setSearchParams({}, { replace: true });
    }, [setSearchParams]);

    const hasActiveFilters = Boolean(
        params.query || params.genreId !== null || params.sortBy !== MOVIE_SORT.POPULARITY_DESC
    );

    return {
        params,
        hasActiveFilters,
        setSearchQuery,
        setGenreId,
        setSortBy,
        setPage,
        resetFilters,
    };
}