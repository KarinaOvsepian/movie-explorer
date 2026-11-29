import { useQuery } from '@tanstack/react-query';
import { movieKeys } from '../api/movieQueryKeys';
import { movieRepository } from '../api/movieRepository';

export function useMovieDetailsQuery(movieId: number, enabled = true) {
    const isValidId = Number.isInteger(movieId) && movieId > 0;

    return useQuery({
        queryKey: movieKeys.detail(movieId),
        queryFn: ({ signal }) => movieRepository.getMovieById(movieId, signal),
        enabled: enabled && isValidId,
    });
}