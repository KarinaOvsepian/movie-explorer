import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import type { CastMember } from '../model/types';

interface MovieCastSectionProps {
    cast: CastMember[];
    isLoading: boolean;
    isError: boolean;
    onRetry: () => void;
}

export function MovieCastSection({ cast, isLoading, isError, onRetry }: MovieCastSectionProps) {
    return (
        <section aria-labelledby="cast-heading" className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 id="cast-heading" className="text-xl font-bold text-slate-900 dark:text-white">
                    У головних ролях
                </h2>
                {!isLoading && !isError && cast.length > 0 && (
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Показано {cast.length} акторів
          </span>
                )}
            </div>

            {isLoading && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {Array.from({ length: 6 }, (_, index) => (
                        <div
                            key={index}
                            aria-hidden="true"
                            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2.5 animate-pulse"
                        >
                            <div className="aspect-[3/4] w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
                            <div className="h-3.5 w-3/4 rounded-md bg-slate-200 dark:bg-slate-800" />
                            <div className="h-3 w-1/2 rounded-md bg-slate-200 dark:bg-slate-800" />
                        </div>
                    ))}
                </div>
            )}

            {!isLoading && isError && (
                <ErrorState
                    title="Не вдалося завантажити акторський склад"
                    message="Виникла помилка при отриманні інформації про акторів."
                    onRetry={onRetry}
                />
            )}

            {!isLoading && !isError && cast.length === 0 && (
                <EmptyState title="Інформація про акторський склад відсутня" />
            )}

            {!isLoading && !isError && cast.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {cast.map((actor) => (
                        <article
                            key={`${actor.id}-${actor.character}`}
                            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs"
                        >
                            <div className="aspect-[3/4] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                                {actor.profileUrl ? (
                                    <img
                                        src={actor.profileUrl}
                                        alt={actor.name}
                                        loading="lazy"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-3xl text-slate-400">
                                        👤
                                    </div>
                                )}
                            </div>
                            <div className="p-3">
                                <h3
                                    className="line-clamp-1 text-xs font-bold text-slate-900 dark:text-white"
                                    title={actor.name}
                                >
                                    {actor.name}
                                </h3>
                                <p
                                    className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400"
                                    title={actor.character}
                                >
                                    {actor.character}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}