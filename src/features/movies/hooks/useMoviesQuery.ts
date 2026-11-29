import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { movieKeys } from '../api/movieQueryKeys';
import { movieRepository } from '../api/movieRepository';
import type { MoviesQueryParams } from '../model/types';

export function useMoviesQuery(params: MoviesQueryParams) {
    return useQuery({
        queryKey: movieKeys.list(params),
        queryFn: ({ signal }) => movieRepository.getMovies(params, signal),
        placeholderData: keepPreviousData,
    });
}