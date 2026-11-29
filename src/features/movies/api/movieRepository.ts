import { httpClient } from '@/shared/api/httpClient';
import { MOVIE_SORT, PAGINATION_CONFIG, type MovieSort } from '@/shared/config/constants';
import type {
    TmdbCreditsResponseDto,
    TmdbMovieDetailsDto,
    TmdbMoviesPageResponseDto,
} from '../model/dto';
import {
    mapCastMemberDtoToDomain,
    mapMovieDetailsDtoToDomain,
    mapMovieDtoToDomain,
} from '../model/mappers';
import type {
    CastMember,
    Movie,
    MovieDetails,
    MoviesPageResult,
    MoviesQueryParams,
} from '../model/types';

const DEFAULT_LANGUAGE = 'uk-UA';
const MAX_CAST_ITEMS = 12;
const MAX_SIMILAR_ITEMS = 8;

function sortMoviesLocally(movies: Movie[], sortBy: MovieSort): Movie[] {
    const copy = [...movies];

    switch (sortBy) {
        case MOVIE_SORT.RATING_DESC:
            return copy.sort((a, b) => b.rating - a.rating);
        case MOVIE_SORT.RELEASE_DATE_DESC:
            return copy.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
        case MOVIE_SORT.POPULARITY_DESC:
        default:
            return copy.sort((a, b) => b.popularity - a.popularity);
    }
}

export const movieRepository = {
    async getMovies(params: MoviesQueryParams, signal?: AbortSignal): Promise<MoviesPageResult> {
        const trimmedQuery = params.query?.trim();
        const safePage = Math.min(
            Math.max(PAGINATION_CONFIG.DEFAULT_PAGE, params.page),
            PAGINATION_CONFIG.MAX_TMDB_PAGES
        );

        if (trimmedQuery) {
            const response = await httpClient.get<TmdbMoviesPageResponseDto>('/search/movie', {
                params: {
                    query: trimmedQuery,
                    page: safePage,
                    include_adult: false,
                    language: DEFAULT_LANGUAGE,
                },
                signal,
            });

            let mappedMovies = response.results.map(mapMovieDtoToDomain);

            if (params.genreId) {
                mappedMovies = mappedMovies.filter((movie) => movie.genreIds.includes(params.genreId!));
            }

            mappedMovies = sortMoviesLocally(mappedMovies, params.sortBy);

            return {
                movies: mappedMovies,
                page: response.page,
                totalPages: Math.min(response.total_pages, PAGINATION_CONFIG.MAX_TMDB_PAGES),
                totalResults: response.total_results,
            };
        }

        const response = await httpClient.get<TmdbMoviesPageResponseDto>('/discover/movie', {
            params: {
                page: safePage,
                sort_by: params.sortBy,
                with_genres: params.genreId ?? undefined,
                include_adult: false,
                'vote_count.gte': params.sortBy === MOVIE_SORT.RATING_DESC ? 100 : undefined,
                language: DEFAULT_LANGUAGE,
            },
            signal,
        });

        return {
            movies: response.results.map(mapMovieDtoToDomain),
            page: response.page,
            totalPages: Math.min(response.total_pages, PAGINATION_CONFIG.MAX_TMDB_PAGES),
            totalResults: response.total_results,
        };
    },

    async getMovieById(movieId: number, signal?: AbortSignal): Promise<MovieDetails> {
        const response = await httpClient.get<TmdbMovieDetailsDto>(`/movie/${movieId}`, {
            params: { language: DEFAULT_LANGUAGE },
            signal,
        });

        return mapMovieDetailsDtoToDomain(response);
    },

    async getMovieCredits(movieId: number, signal?: AbortSignal): Promise<CastMember[]> {
        const response = await httpClient.get<TmdbCreditsResponseDto>(`/movie/${movieId}/credits`, {
            params: { language: DEFAULT_LANGUAGE },
            signal,
        });

        return response.cast
            .sort((a, b) => a.order - b.order)
            .slice(0, MAX_CAST_ITEMS)
            .map(mapCastMemberDtoToDomain);
    },

    async getSimilarMovies(movieId: number, signal?: AbortSignal): Promise<Movie[]> {
        const response = await httpClient.get<TmdbMoviesPageResponseDto>(`/movie/${movieId}/similar`, {
            params: {
                page: PAGINATION_CONFIG.DEFAULT_PAGE,
                language: DEFAULT_LANGUAGE,
            },
            signal,
        });

        return response.results.slice(0, MAX_SIMILAR_ITEMS).map(mapMovieDtoToDomain);
    },
};