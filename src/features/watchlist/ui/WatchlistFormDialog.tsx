import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { RATING_LIMITS, WATCH_STATUS } from '@/shared/config/constants';
import { ModalDialog } from '@/shared/ui/ModalDialog';
import { useSaveWatchlistMutation } from '../hooks/useWatchlistMutations';
import type { WatchlistEntry, WatchlistMovieTarget } from '../model/types';
import { watchlistSchema, type WatchlistFormValues } from '../schemas/watchlistSchema';

interface WatchlistFormDialogProps {
    open: boolean;
    movie: WatchlistMovieTarget;
    existingEntry?: WatchlistEntry;
    onClose: () => void;
}

const RATING_SCALE = Array.from(
    { length: RATING_LIMITS.MAX - RATING_LIMITS.MIN + 1 },
    (_, index) => RATING_LIMITS.MIN + index
);

interface WatchlistFormBodyProps {
    movie: WatchlistMovieTarget;
    existingEntry?: WatchlistEntry;
    onClose: () => void;
}

function WatchlistFormBody({ movie, existingEntry, onClose }: WatchlistFormBodyProps) {
    const saveMutation = useSaveWatchlistMutation();

    const {
        register,
        handleSubmit,
        control,
        setValue,
        formState: { errors },
    } = useForm<WatchlistFormValues>({
        resolver: zodResolver(watchlistSchema),
        defaultValues: {
            status: existingEntry?.status ?? WATCH_STATUS.PLANNED,
            userRating: existingEntry?.userRating ?? null,
            note: existingEntry?.note ?? '',
        },
    });

    const currentStatus = useWatch({ control, name: 'status' });
    const currentRating = useWatch({ control, name: 'userRating' });
    const currentNote = useWatch({ control, name: 'note' }) ?? '';

    const isPending = saveMutation.isPending;

    const onSubmit = async (values: WatchlistFormValues) => {
        await saveMutation.mutateAsync({
            movie,
            status: values.status,
            userRating: values.userRating,
            note: values.note,
        });
        onClose();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3">
                {movie.posterUrl ? (
                    <img
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="h-14 w-10 rounded-lg object-cover shrink-0"
                    />
                ) : (
                    <div className="h-14 w-10 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-sm shrink-0">
                        🎬
                    </div>
                )}
                <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {movie.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        Рік: {movie.releaseYear} • Рейтинг TMDB:{' '}
                        {movie.rating > 0 ? movie.rating.toFixed(1) : 'NR'}
                    </p>
                </div>
            </div>

            <fieldset disabled={isPending} className="space-y-5">
                <div className="space-y-2">
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Статус перегляду
          </span>
                    <div className="grid grid-cols-2 gap-2.5">
                        <button
                            type="button"
                            onClick={() => {
                                setValue('status', WATCH_STATUS.PLANNED, { shouldValidate: true });
                            }}
                            className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                                currentStatus === WATCH_STATUS.PLANNED
                                    ? 'border-indigo-600 bg-indigo-600 text-white'
                                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                        >
                            Хочу подивитися
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setValue('status', WATCH_STATUS.WATCHED, { shouldValidate: true });
                                if (currentRating === null) {
                                    setValue('userRating', RATING_LIMITS.DEFAULT, { shouldValidate: true });
                                }
                            }}
                            className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                                currentStatus === WATCH_STATUS.WATCHED
                                    ? 'border-emerald-600 bg-emerald-600 text-white'
                                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                        >
                            Переглянуто
                        </button>
                    </div>
                    {errors.status && (
                        <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.status.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Ваша оцінка {currentStatus === WATCH_STATUS.WATCHED ? '*' : '(необовʼязково)'}
            </span>
                        {currentStatus === WATCH_STATUS.PLANNED && currentRating !== null && (
                            <button
                                type="button"
                                onClick={() => setValue('userRating', null, { shouldValidate: true })}
                                className="text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                            >
                                Прибрати оцінку
                            </button>
                        )}
                    </div>

                    <div
                        role="group"
                        aria-label="Оберіть оцінку від 1 до 10"
                        className="grid grid-cols-5 sm:grid-cols-10 gap-1.5"
                    >
                        {RATING_SCALE.map((score) => {
                            const isSelected = currentRating === score;
                            return (
                                <button
                                    key={score}
                                    type="button"
                                    onClick={() => setValue('userRating', score, { shouldValidate: true })}
                                    aria-pressed={isSelected}
                                    className={`rounded-lg border py-1.5 text-xs font-extrabold transition-colors ${
                                        isSelected
                                            ? 'border-amber-500 bg-amber-500 text-slate-950 shadow-xs'
                                            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-amber-400'
                                    }`}
                                >
                                    {score}
                                </button>
                            );
                        })}
                    </div>

                    {errors.userRating && (
                        <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.userRating.message}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                        <label
                            htmlFor="watchlist-note"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                        >
                            Особистий відгук або нотатка
                        </label>
                        <span className="text-xs text-slate-400">
              {currentNote.length}/{RATING_LIMITS.MAX_NOTE_LENGTH}
            </span>
                    </div>

                    <textarea
                        id="watchlist-note"
                        rows={3}
                        placeholder="Поділіться враженнями від фільму або напишіть, чому хочете його подивитися..."
                        {...register('note')}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 resize-none"
                    />

                    {errors.note && (
                        <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.note.message}
                        </p>
                    )}
                </div>
            </fieldset>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                    type="button"
                    onClick={onClose}
                    disabled={isPending}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50"
                >
                    Скасувати
                </button>

                <button
                    type="submit"
                    disabled={isPending}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-bold text-white transition-colors disabled:opacity-60"
                >
                    {isPending && (
                        <span
                            aria-hidden="true"
                            className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent"
                        />
                    )}
                    <span>{isPending ? 'Збереження...' : existingEntry ? 'Оновити запис' : 'Зберегти'}</span>
                </button>
            </div>
        </form>
    );
}

export function WatchlistFormDialog({
                                        open,
                                        movie,
                                        existingEntry,
                                        onClose,
                                    }: WatchlistFormDialogProps) {
    return (
        <ModalDialog
            open={open}
            onClose={onClose}
            title={existingEntry ? 'Редагувати у Watchlist' : 'Додати до Watchlist'}
        >
            {open && (
                <WatchlistFormBody movie={movie} existingEntry={existingEntry} onClose={onClose} />
            )}
        </ModalDialog>
    );
}