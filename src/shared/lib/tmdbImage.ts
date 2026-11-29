import { TMDB_IMAGE_SIZES } from '@/shared/config/constants';

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

export function getPosterUrl(
    posterPath: string | null,
    size: string = TMDB_IMAGE_SIZES.POSTER_CARD
): string | null {
    if (!posterPath) return null;
    return `${IMAGE_BASE_URL}/${size}${posterPath}`;
}

export function getBackdropUrl(backdropPath: string | null): string | null {
    if (!backdropPath) return null;
    return `${IMAGE_BASE_URL}/${TMDB_IMAGE_SIZES.BACKDROP}${backdropPath}`;
}

export function getProfileUrl(profilePath: string | null): string | null {
    if (!profilePath) return null;
    return `${IMAGE_BASE_URL}/${TMDB_IMAGE_SIZES.PROFILE}${profilePath}`;
}