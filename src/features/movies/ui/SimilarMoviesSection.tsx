import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { MovieCard } from '@/shared/ui/MovieCard';
import { MoviesGridSkeleton } from '@/shared/ui/SkeletonCard';
import { usePrefetchMovie } from '../hooks/usePrefetchMovie';
import type { Movie } from '../model/types';

interface SimilarMoviesSectionProps {
    movies: Movie[];
    isLoading: boolean;
    isError: boolean;
    onRetry: () => void;
}

export function SimilarMoviesSection({
                                         movies,
                                         isLoading,
                                         isError,
                                         onRetry,
                                     }: SimilarMoviesSectionProps) {
    const prefetchMovie = usePrefetchMovie();

    return (
        <section aria-labelledby="similar-heading" className="space-y-4">
            <h2 id="similar-heading" className="text-xl font-bold text-slate-900 dark:text-white">
                Схожі фільми
            </h2>

            {isLoading && <MoviesGridSkeleton count={4} />}

            {!isLoading && isError && (
                <ErrorState
                    title="Не вдалося завантажити схожі фільми"
                    message="Спробуйте повторити запит пізніше."
                    onRetry={onRetry}
                />
            )}

            {!isLoading && !isError && movies.length === 0 && (
                <EmptyState title="Схожих фільмів не знайдено" />
            )}

            {!isLoading && !isError && movies.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} onPrefetch={prefetchMovie} />
                    ))}
                </div>
            )}
        </section>
    );
}