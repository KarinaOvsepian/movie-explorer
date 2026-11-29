import { TMDB_IMAGE_SIZES } from '@/shared/config/constants';
import { getBackdropUrl, getPosterUrl, getProfileUrl } from '@/shared/lib/tmdbImage';
import type {
    TmdbCastMemberDto,
    TmdbGenreDto,
    TmdbMovieDetailsDto,
    TmdbMovieDto,
} from './dto';
import type { CastMember, Genre, Movie, MovieDetails } from './types';

function extractReleaseYear(releaseDate: string): string {
    if (!releaseDate || releaseDate.length < 4) return '—';
    return releaseDate.slice(0, 4);
}

function normalizeRating(voteAverage: number): number {
    return Math.round(voteAverage * 10) / 10;
}

export function mapGenreDtoToDomain(dto: TmdbGenreDto): Genre {
    return {
        id: dto.id,
        name: dto.name,
    };
}

export function mapMovieDtoToDomain(dto: TmdbMovieDto): Movie {
    return {
        id: dto.id,
        title: dto.title,
        originalTitle: dto.original_title,
        overview: dto.overview.trim() || 'Опис для цього фільму поки відсутній.',
        posterUrl: getPosterUrl(dto.poster_path, TMDB_IMAGE_SIZES.POSTER_CARD),
        backdropUrl: getBackdropUrl(dto.backdrop_path),
        releaseDate: dto.release_date || '',
        releaseYear: extractReleaseYear(dto.release_date),
        rating: normalizeRating(dto.vote_average),
        voteCount: dto.vote_count,
        popularity: dto.popularity,
        genreIds: dto.genre_ids ?? [],
    };
}

export function mapMovieDetailsDtoToDomain(dto: TmdbMovieDetailsDto): MovieDetails {
    return {
        id: dto.id,
        title: dto.title,
        originalTitle: dto.original_title,
        overview: dto.overview.trim() || 'Опис для цього фільму поки відсутній.',
        posterUrl: getPosterUrl(dto.poster_path, TMDB_IMAGE_SIZES.POSTER_DETAIL),
        backdropUrl: getBackdropUrl(dto.backdrop_path),
        releaseDate: dto.release_date || '',
        releaseYear: extractReleaseYear(dto.release_date),
        rating: normalizeRating(dto.vote_average),
        voteCount: dto.vote_count,
        popularity: dto.popularity,
        genres: (dto.genres ?? []).map(mapGenreDtoToDomain),
        runtimeMinutes: dto.runtime && dto.runtime > 0 ? dto.runtime : null,
        tagline: dto.tagline?.trim() || '',
        status: dto.status,
        budget: dto.budget ?? 0,
        revenue: dto.revenue ?? 0,
        countries: (dto.production_countries ?? []).map((country) => country.name),
    };
}

export function mapCastMemberDtoToDomain(dto: TmdbCastMemberDto): CastMember {
    return {
        id: dto.id,
        name: dto.name,
        character: dto.character || 'Роль не вказана',
        profileUrl: getProfileUrl(dto.profile_path),
    };
}