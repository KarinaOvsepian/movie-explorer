import { useEffect, useState } from 'react';
import { MOVIE_SORT, type MovieSort } from '@/shared/config/constants';
import type { Genre } from '../model/types';

interface MoviesToolbarProps {
    query: string;
    genreId: number | null;
    sortBy: MovieSort;
    genres: Genre[];
    isGenresLoading: boolean;
    hasActiveFilters: boolean;
    onQueryChange: (nextQuery: string) => void;
    onGenreChange: (nextGenreId: number | null) => void;
    onSortChange: (nextSort: MovieSort) => void;
    onReset: () => void;
}

const SORT_OPTIONS: { value: MovieSort; label: string }[] = [
    { value: MOVIE_SORT.POPULARITY_DESC, label: 'За популярністю' },
    { value: MOVIE_SORT.RATING_DESC, label: 'За найвищим рейтингом' },
    { value: MOVIE_SORT.RELEASE_DATE_DESC, label: 'За датою виходу (новіші)' },
];

const SEARCH_DEBOUNCE_MS = 400;

export function MoviesToolbar({
                                  query,
                                  genreId,
                                  sortBy,
                                  genres,
                                  isGenresLoading,
                                  hasActiveFilters,
                                  onQueryChange,
                                  onGenreChange,
                                  onSortChange,
                                  onReset,
                              }: MoviesToolbarProps) {
    const [inputValue, setInputValue] = useState(query);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            if (inputValue.trim() !== query) {
                onQueryChange(inputValue);
            }
        }, SEARCH_DEBOUNCE_MS);

        return () => {
            window.clearTimeout(timer);
        };
    }, [inputValue, query, onQueryChange]);

    const handleClearSearch = () => {
        setInputValue('');
        onQueryChange('');
    };

    const handleResetAll = () => {
        setInputValue('');
        onReset();
    };

    return (
        <section
            aria-label="Пошук та фільтрація фільмів"
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs space-y-4"
        >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-5 relative">
                    <label htmlFor="movie-search" className="sr-only">
                        Пошук фільмів за назвою
                    </label>
                    <input
                        id="movie-search"
                        type="search"
                        value={inputValue}
                        onChange={(event) => setInputValue(event.target.value)}
                        placeholder="Пошук фільмів за назвою..."
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 pr-9 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                    />
                    {inputValue && (
                        <button
                            type="button"
                            onClick={handleClearSearch}
                            aria-label="Очистити пошук"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md px-1.5 py-0.5 text-xs font-bold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                        >
                            ✕
                        </button>
                    )}
                </div>

                <div className="md:col-span-4">
                    <label htmlFor="movie-genre" className="sr-only">
                        Фільтр за жанром
                    </label>
                    <select
                        id="movie-genre"
                        value={genreId ?? ''}
                        disabled={isGenresLoading}
                        onChange={(event) => {
                            const rawValue = event.target.value;
                            onGenreChange(rawValue ? Number(rawValue) : null);
                        }}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-60"
                    >
                        <option value="">{isGenresLoading ? 'Завантаження жанрів...' : 'Усі жанри'}</option>
                        {genres.map((genre) => (
                            <option key={genre.id} value={genre.id}>
                                {genre.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="md:col-span-3">
                    <label htmlFor="movie-sort" className="sr-only">
                        Сортування фільмів
                    </label>
                    <select
                        id="movie-sort"
                        value={sortBy}
                        onChange={(event) => onSortChange(event.target.value as MovieSort)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                    >
                        {SORT_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {hasActiveFilters && (
                <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800 text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            Застосовано фільтри пошуку або сортування
          </span>
                    <button
                        type="button"
                        onClick={handleResetAll}
                        className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                        Скинути всі фільтри
                    </button>
                </div>
            )}
        </section>
    );
}