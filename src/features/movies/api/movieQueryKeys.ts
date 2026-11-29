import type { MoviesQueryParams } from '../model/types';

export const movieKeys = {
    all: ['movies'] as const,
    genres: () => [...movieKeys.all, 'genres'] as const,
    lists: () => [...movieKeys.all, 'list'] as const,
    list: (params: MoviesQueryParams) => [...movieKeys.lists(), params] as const,
    details: () => [...movieKeys.all, 'detail'] as const,
    detail: (movieId: number) => [...movieKeys.details(), movieId] as const,
    credits: (movieId: number) => [...movieKeys.detail(movieId), 'credits'] as const,
    similar: (movieId: number) => [...movieKeys.detail(movieId), 'similar'] as const,
};