import { httpClient } from '@/shared/api/httpClient';
import type { TmdbGenresResponseDto } from '../model/dto';
import { mapGenreDtoToDomain } from '../model/mappers';
import type { Genre } from '../model/types';

const DEFAULT_LANGUAGE = 'uk-UA';

export const genreRepository = {
    async getGenres(signal?: AbortSignal): Promise<Genre[]> {
        const response = await httpClient.get<TmdbGenresResponseDto>('/genre/movie/list', {
            params: { language: DEFAULT_LANGUAGE },
            signal,
        });

        return response.genres.map(mapGenreDtoToDomain);
    },
};