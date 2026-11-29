import type { ReactNode } from 'react';
import { Link } from 'react-router';
import type { Movie } from '@/features/movies/model/types';
import { RatingBadge } from './RatingBadge';

interface MovieCardProps {
    movie: Movie;
    actionSlot?: ReactNode;
    onPrefetch?: (movieId: number) => void;
}

export function MovieCard({ movie, actionSlot, onPrefetch }: MovieCardProps) {
    const handlePrefetch = () => {
        onPrefetch?.(movie.id);
    };

    return (
        <article
            onMouseEnter={handlePrefetch}
            onFocus={handlePrefetch}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
        >
            <Link
                to={`/movies/${movie.id}`}
                className="relative aspect-[2/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-800 block focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
                {movie.posterUrl ? (
                    <img
                        src={movie.posterUrl}
                        alt={`Постер фільму «${movie.title}»`}
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-slate-400 dark:text-slate-500">
            <span className="text-3xl mb-1" aria-hidden="true">
              🎬
            </span>
                        <span className="text-xs font-medium">Постер відсутній</span>
                    </div>
                )}

                <div className="absolute top-2.5 left-2.5">
                    <RatingBadge rating={movie.rating} label="Рейтинг TMDB" />
                </div>

                <span className="absolute top-2.5 right-2.5 rounded-lg bg-slate-950/75 px-2 py-0.5 text-xs font-semibold text-white backdrop-blur-xs">
          {movie.releaseYear}
        </span>
            </Link>

            <div className="flex flex-1 flex-col justify-between p-4 gap-3">
                <div>
                    <Link
                        to={`/movies/${movie.id}`}
                        className="line-clamp-1 text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                        title={movie.title}
                    >
                        {movie.title}
                    </Link>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {movie.overview}
                    </p>
                </div>

                {actionSlot && <div className="pt-1">{actionSlot}</div>}
            </div>
        </article>
    );
}