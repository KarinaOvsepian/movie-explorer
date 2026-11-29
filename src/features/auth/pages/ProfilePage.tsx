import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router';
import { useThemeStore } from '@/features/theme/model/useThemeStore';
import { useWatchlistStore } from '@/features/watchlist/model/useWatchlistStore';
import { THEME, WATCH_STATUS } from '@/shared/config/constants';
import { TOAST_TYPE, useToastStore } from '@/shared/model/useToastStore';
import { useAuthStore } from '../model/useAuthStore';

export function ProfilePage() {
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);
    const items = useWatchlistStore((state) => state.items);
    const theme = useThemeStore((state) => state.theme);
    const showToast = useToastStore((state) => state.showToast);
    const navigate = useNavigate();

    const analytics = useMemo(() => {
        const watched = items.filter((item) => item.status === WATCH_STATUS.WATCHED);
        const planned = items.filter((item) => item.status === WATCH_STATUS.PLANNED);
        const rated = items.filter((item) => item.userRating !== null);

        const avgRating =
            rated.length > 0
                ? rated.reduce((sum, item) => sum + (item.userRating ?? 0), 0) / rated.length
                : null;

        const topRated =
            rated.length > 0
                ? [...rated].sort((a, b) => (b.userRating ?? 0) - (a.userRating ?? 0))[0]
                : null;

        return {
            total: items.length,
            watchedCount: watched.length,
            plannedCount: planned.length,
            avgRating,
            topRated,
        };
    }, [items]);

    if (!user) return null;

    const handleLogout = () => {
        logout();
        showToast('Ви вийшли з облікового запису', TOAST_TYPE.INFO);
        navigate('/movies', { replace: true });
    };

    return (
        <section className="max-w-3xl mx-auto space-y-6">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-xl font-extrabold uppercase shrink-0">
                            {user.username.slice(0, 2)}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
                                    @{user.username}
                                </h1>
                                <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/60 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  ● Авторизовано
                </span>
                            </div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="self-start sm:self-auto rounded-xl bg-rose-600 hover:bg-rose-700 px-4 py-2 text-xs font-bold text-white transition-colors"
                    >
                        Вийти з акаунту
                    </button>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 text-xs">
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5">
                        <dt className="text-slate-500 dark:text-slate-400">Дата входу в сесію</dt>
                        <dd className="mt-1 font-bold text-slate-900 dark:text-white">
                            {new Date(user.joinedAt).toLocaleString('uk-UA')}
                        </dd>
                    </div>

                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5">
                        <dt className="text-slate-500 dark:text-slate-400">Активна тема інтерфейсу</dt>
                        <dd className="mt-1 font-bold text-slate-900 dark:text-white">
                            {theme === THEME.DARK ? '🌙 Темна тема' : '☀️ Світла тема'}
                        </dd>
                    </div>
                </dl>
            </div>

            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs space-y-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                        Ваша кіностатистика
                    </h2>
                    <Link
                        to="/watchlist"
                        className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                        Перейти до Watchlist →
                    </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Усього фільмів</span>
                        <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                            {analytics.total}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Переглянуто</span>
                        <p className="mt-1 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                            {analytics.watchedCount}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4">
                        <span className="text-xs text-slate-500 dark:text-slate-400">У планах</span>
                        <p className="mt-1 text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                            {analytics.plannedCount}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Середня оцінка</span>
                        <p className="mt-1 text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                            {analytics.avgRating !== null ? `${analytics.avgRating.toFixed(1)}/10` : '—'}
                        </p>
                    </div>
                </div>

                {analytics.topRated && (
                    <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/70 bg-indigo-50/60 dark:bg-indigo-950/30 p-4 flex items-center justify-between gap-3">
                        <div>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Ваш фаворит у Watchlist
              </span>
                            <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                                {analytics.topRated.title} ({analytics.topRated.releaseYear})
                            </p>
                        </div>
                        <span className="rounded-xl bg-amber-500 px-3 py-1 text-xs font-extrabold text-slate-950 shrink-0">
              ★ {analytics.topRated.userRating}/10
            </span>
                    </div>
                )}
            </div>
        </section>
    );
}

export default ProfilePage;