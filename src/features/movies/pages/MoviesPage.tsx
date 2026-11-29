import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { MovieCard } from '@/shared/ui/MovieCard';
import { Pagination } from '@/shared/ui/Pagination';
import { MoviesGridSkeleton } from '@/shared/ui/SkeletonCard';
import { useGenresQuery } from '../hooks/useGenresQuery';
import { useMovieSearchParams } from '../hooks/useMovieSearchParams';
import { useMoviesQuery } from '../hooks/useMoviesQuery';
import { usePrefetchMovie } from '../hooks/usePrefetchMovie';
import { MoviesToolbar } from '../ui/MoviesToolbar';

export function MoviesPage() {
    const {
        params,
        hasActiveFilters,
        setSearchQuery,
        setGenreId,
        setSortBy,
        setPage,
        resetFilters,
    } = useMovieSearchParams();

    const genresQuery = useGenresQuery();
    const moviesQuery = useMoviesQuery(params);
    const prefetchMovie = usePrefetchMovie();

    const genres = genresQuery.data ?? [];
    const activeGenreName =
        params.genreId !== null
            ? genres.find((genre) => genre.id === params.genreId)?.name
            : undefined;

    const errorMessage =
        moviesQuery.error instanceof Error
            ? moviesQuery.error.message
            : 'Не вдалося завантажити каталог фільмів із TMDB.';

    return (
        <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        Каталог фільмів
                    </h1>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {params.query
                            ? `Результати пошуку за запитом «${params.query}»`
                            : activeGenreName
                                ? `Добірка у жанрі «${activeGenreName}»`
                                : 'Популярні та високооцінені стрічки зі світового кінематографа'}
                    </p>
                </div>

                {moviesQuery.isFetching && !moviesQuery.isLoading && (
                    <span
                        role="status"
                        className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 animate-pulse"
                    >
            Оновлення списку...
          </span>
                )}
            </div>

            <MoviesToolbar
                query={params.query ?? ''}
                genreId={params.genreId ?? null}
                sortBy={params.sortBy}
                genres={genres}
                isGenresLoading={genresQuery.isLoading}
                hasActiveFilters={hasActiveFilters}
                onQueryChange={setSearchQuery}
                onGenreChange={setGenreId}
                onSortChange={setSortBy}
                onReset={resetFilters}
            />

            {moviesQuery.isLoading && <MoviesGridSkeleton count={8} />}

            {!moviesQuery.isLoading && moviesQuery.isError && (
                <ErrorState
                    title="Помилка завантаження каталогу"
                    message={errorMessage}
                    onRetry={() => {
                        void moviesQuery.refetch();
                    }}
                />
            )}

            {!moviesQuery.isLoading &&
                !moviesQuery.isError &&
                moviesQuery.data &&
                moviesQuery.data.movies.length === 0 && (
                    <EmptyState
                        title="Фільмів за вашим запитом не знайдено"
                        description="Спробуйте змінити ключові слова пошуку, обрати інший жанр або скинути активні фільтри."
                        action={
                            hasActiveFilters ? (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-semibold text-white transition-colors"
                                >
                                    Скинути фільтри
                                </button>
                            ) : undefined
                        }
                    />
                )}

            {!moviesQuery.isLoading &&
                !moviesQuery.isError &&
                moviesQuery.data &&
                moviesQuery.data.movies.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {moviesQuery.data.movies.map((movie) => (
                                <MovieCard key={movie.id} movie={movie} onPrefetch={prefetchMovie} />
                            ))}
                        </div>

                        <Pagination
                            page={moviesQuery.data.page}
                            totalPages={moviesQuery.data.totalPages}
                            totalResults={moviesQuery.data.totalResults}
                            isLoading={moviesQuery.isFetching}
                            onPageChange={setPage}
                        />
                    </>
                )}
        </section>
    );
}

export default MoviesPage;