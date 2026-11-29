import type { MovieSort } from '../../../shared/config/constants';

export interface Genre {
    id: number;
    name: string;
}

export interface Movie {
    id: number;
    title: string;
    originalTitle: string;
    overview: string;
    posterUrl: string | null;
    backdropUrl: string | null;
    releaseDate: string;
    releaseYear: string;
    rating: number;
    voteCount: number;
    popularity: number;
    genreIds: number[];
}

export interface MovieDetails extends Omit<Movie, 'genreIds'> {
    genres: Genre[];
    runtimeMinutes: number | null;
    tagline: string;
    status: string;
    budget: number;
    revenue: number;
    countries: string[];
}

export interface CastMember {
    id: number;
    name: string;
    character: string;
    profileUrl: string | null;
}

export interface MoviesQueryParams {
    page: number;
    query?: string;
    genreId?: number | null;
    sortBy: MovieSort;
}

export interface MoviesPageResult {
    movies: Movie[];
    page: number;
    totalPages: number;
    totalResults: number;
}