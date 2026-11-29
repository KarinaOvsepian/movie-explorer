import { useQuery } from '@tanstack/react-query';
import { movieKeys } from '../api/movieQueryKeys';
import { movieRepository } from '../api/movieRepository';

export function useSimilarMoviesQuery(movieId: number, enabled: boolean) {
    const isValidId = Number.isInteger(movieId) && movieId > 0;

    return useQuery({
        queryKey: movieKeys.similar(movieId),
        queryFn: ({ signal }) => movieRepository.getSimilarMovies(movieId, signal),
        enabled: enabled && isValidId,
    });
}