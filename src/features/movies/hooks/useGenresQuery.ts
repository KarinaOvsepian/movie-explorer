import { useQuery } from '@tanstack/react-query';
import { genreRepository } from '../api/genreRepository';
import { movieKeys } from '../api/movieQueryKeys';

const GENRES_STALE_TIME_MS = 1000 * 60 * 60 * 24;

export function useGenresQuery() {
    return useQuery({
        queryKey: movieKeys.genres(),
        queryFn: ({ signal }) => genreRepository.getGenres(signal),
        staleTime: GENRES_STALE_TIME_MS,
    });
}