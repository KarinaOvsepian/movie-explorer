export interface TmdbGenreDto {
    id: number;
    name: string;
}

export interface TmdbGenresResponseDto {
    genres: TmdbGenreDto[];
}

export interface TmdbMovieDto {
    id: number;
    title: string;
    original_title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    release_date: string;
    vote_average: number;
    vote_count: number;
    popularity: number;
    genre_ids: number[];
}

export interface TmdbMoviesPageResponseDto {
    page: number;
    results: TmdbMovieDto[];
    total_pages: number;
    total_results: number;
}

export interface TmdbProductionCountryDto {
    iso_3166_1: string;
    name: string;
}

export interface TmdbMovieDetailsDto extends Omit<TmdbMovieDto, 'genre_ids'> {
    genres: TmdbGenreDto[];
    runtime: number | null;
    tagline: string;
    status: string;
    budget: number;
    revenue: number;
    production_countries: TmdbProductionCountryDto[];
}

export interface TmdbCastMemberDto {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
    order: number;
}

export interface TmdbCreditsResponseDto {
    id: number;
    cast: TmdbCastMemberDto[];
}