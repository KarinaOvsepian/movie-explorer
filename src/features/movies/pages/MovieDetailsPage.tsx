import { Link, useParams } from 'react-router';
import { formatCurrency, formatReleaseDate, formatRuntime } from '@/shared/lib/formatters';
import { ErrorState } from '@/shared/ui/ErrorState';
import { RatingBadge } from '@/shared/ui/RatingBadge';
import { useMovieCreditsQuery } from '../hooks/useMovieCreditsQuery';
import { useMovieDetailsQuery } from '../hooks/useMovieDetailsQuery';
import { useSimilarMoviesQuery } from '../hooks/useSimilarMoviesQuery';
import { MovieCastSection } from '../ui/MovieCastSection';
import { MovieDetailsSkeleton } from '../ui/MovieDetailsSkeleton';
import { SimilarMoviesSection } from '../ui/SimilarMoviesSection';

export function MovieDetailsPage() {
    const { movieId } = useParams<{ movieId: string }>();

    const parsedId = Number(movieId);
    const isValidId = Boolean(movieId) && Number.isInteger(parsedId) && parsedId > 0;

    const detailsQuery = useMovieDetailsQuery(parsedId, isValidId);

    // Dependent Queries: запускаються лише після успішного завантаження основної інформації про фільм
    const isDetailsLoaded = detailsQuery.isSuccess;
    const creditsQuery = useMovieCreditsQuery(parsedId, isDetailsLoaded);
    const similarQuery = useSimilarMoviesQuery(parsedId, isDetailsLoaded);

    if (!isValidId) {
        return (
            <section className="space-y-4">
                <Link
                    to="/movies"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                    ← Повернутися до каталогу
                </Link>
                <ErrorState
                    title="Некоректний ідентифікатор фільму"
                    message="Перевірте правильність посилання або оберіть фільм із каталогу."
                />
            </section>
        );
    }

    const errorMessage =
        detailsQuery.error instanceof Error
            ? detailsQuery.error.message
            : 'Не вдалося завантажити детальну інформацію про фільм.';

    const movie = detailsQuery.data;

    return (
        <div className="space-y-8">
            <div>
                <Link
                    to="/movies"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                    ← Назад до каталогу фільмів
                </Link>
            </div>

            {detailsQuery.isLoading && <MovieDetailsSkeleton />}

            {!detailsQuery.isLoading && detailsQuery.isError && (
                <ErrorState
                    title="Помилка завантаження фільму"
                    message={errorMessage}
                    onRetry={() => {
                        void detailsQuery.refetch();
                    }}
                />
            )}

            {!detailsQuery.isLoading && !detailsQuery.isError && movie && (
                <>
                    <article className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
                        {movie.backdropUrl && (
                            <div className="relative h-48 sm:h-64 w-full overflow-hidden bg-slate-900">
                                <img
                                    src={movie.backdropUrl}
                                    alt=""
                                    aria-hidden="true"
                                    className="h-full w-full object-cover opacity-45"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent dark:from-slate-900 dark:via-slate-900/50 dark:to-transparent" />
                            </div>
                        )}

                        <div
                            className={`relative p-6 sm:p-8 ${movie.backdropUrl ? '-mt-24 sm:-mt-32' : ''}`}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
                                <div className="md:col-span-4 lg:col-span-3">
                                    <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-200 dark:bg-slate-800 shadow-lg aspect-[2/3]">
                                        {movie.posterUrl ? (
                                            <img
                                                src={movie.posterUrl}
                                                alt={`Постер фільму «${movie.title}»`}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-slate-400">
                        <span className="text-4xl mb-2" aria-hidden="true">
                          🎬
                        </span>
                                                <span className="text-xs font-medium">Постер відсутній</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="md:col-span-8 lg:col-span-9 space-y-5">
                                    <div className="space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-2.5">
                                            <RatingBadge rating={movie.rating} label="Оцінка TMDB" />
                                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        ({movie.voteCount.toLocaleString('uk-UA')} голосів)
                      </span>
                                            <span className="text-slate-300 dark:text-slate-700">•</span>
                                            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {movie.releaseYear}
                      </span>
                                            <span className="text-slate-300 dark:text-slate-700">•</span>
                                            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {formatRuntime(movie.runtimeMinutes)}
                      </span>
                                        </div>

                                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                                            {movie.title}
                                        </h1>

                                        {movie.originalTitle !== movie.title && (
                                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                                Оригінальна назва: {movie.originalTitle}
                                            </p>
                                        )}

                                        {movie.tagline && (
                                            <p className="pt-1 text-sm italic text-indigo-600 dark:text-indigo-400">
                                                «{movie.tagline}»
                                            </p>
                                        )}
                                    </div>

                                    {movie.genres.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {movie.genres.map((genre) => (
                                                <Link
                                                    key={genre.id}
                                                    to={`/movies?genre=${genre.id}`}
                                                    className="rounded-full border border-indigo-200 dark:border-indigo-800/80 bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
                                                >
                                                    {genre.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}

                                    <div className="space-y-1.5">
                                        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Сюжет
                                        </h2>
                                        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                                            {movie.overview}
                                        </p>
                                    </div>

                                    <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 p-3">
                                            <dt className="text-xs text-slate-500 dark:text-slate-400">Дата релізу</dt>
                                            <dd className="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">
                                                {formatReleaseDate(movie.releaseDate)}
                                            </dd>
                                        </div>

                                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 p-3">
                                            <dt className="text-xs text-slate-500 dark:text-slate-400">Країна</dt>
                                            <dd className="mt-0.5 text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                                                {movie.countries.length > 0 ? movie.countries.join(', ') : 'Не вказано'}
                                            </dd>
                                        </div>

                                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 p-3">
                                            <dt className="text-xs text-slate-500 dark:text-slate-400">Бюджет</dt>
                                            <dd className="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">
                                                {formatCurrency(movie.budget)}
                                            </dd>
                                        </div>

                                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 p-3">
                                            <dt className="text-xs text-slate-500 dark:text-slate-400">Збори у світі</dt>
                                            <dd className="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">
                                                {formatCurrency(movie.revenue)}
                                            </dd>
                                        </div>
                                    </dl>
                                </div>
                            </div>
                        </div>
                    </article>

                    <MovieCastSection
                        cast={creditsQuery.data ?? []}
                        isLoading={creditsQuery.isLoading}
                        isError={creditsQuery.isError}
                        onRetry={() => {
                            void creditsQuery.refetch();
                        }}
                    />

                    <SimilarMoviesSection
                        movies={similarQuery.data ?? []}
                        isLoading={similarQuery.isLoading}
                        isError={similarQuery.isError}
                        onRetry={() => {
                            void similarQuery.refetch();
                        }}
                    />
                </>
            )}
        </div>
    );
}

export default MovieDetailsPage;