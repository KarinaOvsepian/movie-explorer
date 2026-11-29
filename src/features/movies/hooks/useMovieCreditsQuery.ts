import { useQuery } from '@tanstack/react-query';
import { movieKeys } from '../api/movieQueryKeys';
import { movieRepository } from '../api/movieRepository';

export function useMovieCreditsQuery(movieId: number, enabled: boolean) {
    const isValidId = Number.isInteger(movieId) && movieId > 0;

    return useQuery({
        queryKey: movieKeys.credits(movieId),
        queryFn: ({ signal }) => movieRepository.getMovieCredits(movieId, signal),
        enabled: enabled && isValidId,
    });
}