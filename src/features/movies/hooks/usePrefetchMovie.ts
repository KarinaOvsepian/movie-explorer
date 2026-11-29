import { useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { movieKeys } from '../api/movieQueryKeys';
import { movieRepository } from '../api/movieRepository';

export function usePrefetchMovie() {
    const queryClient = useQueryClient();

    return useCallback(
        (movieId: number) => {
            if (!Number.isInteger(movieId) || movieId <= 0) return;

            void queryClient.prefetchQuery({
                queryKey: movieKeys.detail(movieId),
                queryFn: ({ signal }) => movieRepository.getMovieById(movieId, signal),
            });
        },
        [queryClient]
    );
}