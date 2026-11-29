import { NavLink, Outlet, useNavigate } from 'react-router';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle';
import { useWatchlistStore } from '@/features/watchlist/model/useWatchlistStore';
import { TOAST_TYPE, useToastStore } from '@/shared/model/useToastStore';
import { ToastContainer } from '@/shared/ui/ToastContainer';

function getNavLinkClass({ isActive }: { isActive: boolean }): string {
    const base = 'px-3 py-1.5 rounded-xl text-sm font-semibold transition-colors';
    return isActive
        ? `${base} bg-indigo-600 text-white shadow-xs`
        : `${base} text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800`;
}

export function AppLayout() {
    const watchlistCount = useWatchlistStore((state) => state.items.length);
    const user = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const logout = useAuthStore((state) => state.logout);
    const showToast = useToastStore((state) => state.showToast);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        showToast('Сесію завершено', TOAST_TYPE.INFO);
        navigate('/movies', { replace: true });
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
            <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                        <NavLink
                            to="/movies"
                            className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-indigo-600 dark:text-indigo-400"
                        >
                            <span aria-hidden="true">🎬</span>
                            <span>Movie Explorer</span>
                        </NavLink>

                        <nav aria-label="Головна навігація" className="flex items-center gap-1.5">
                            <NavLink to="/movies" className={getNavLinkClass}>
                                Каталог
                            </NavLink>
                            <NavLink to="/watchlist" className={getNavLinkClass}>
                                <span>Watchlist</span>
                                {watchlistCount > 0 && (
                                    <span className="ml-1.5 inline-flex items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-950 px-1.5 py-0.5 text-[11px] font-extrabold text-indigo-700 dark:text-indigo-300">
                    {watchlistCount}
                  </span>
                                )}
                            </NavLink>
                            <NavLink to="/profile" className={getNavLinkClass}>
                                Профіль
                            </NavLink>
                        </nav>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <ThemeToggle />

                        {isAuthenticated && user ? (
                            <div className="flex items-center gap-2">
                                <NavLink
                                    to="/profile"
                                    className="hidden sm:inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors"
                                >
                                    @{user.username}
                                </NavLink>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="rounded-xl border border-rose-200 dark:border-rose-900/70 bg-rose-50 dark:bg-rose-950/40 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors"
                                >
                                    Вийти
                                </button>
                            </div>
                        ) : (
                            <NavLink
                                to="/login"
                                className="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
                            >
                                Увійти
                            </NavLink>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Outlet />
            </main>

            <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>Movie Explorer — Підсумковий React SPA проєкт</span>
                    <span>Дані надані TMDB API</span>
                </div>
            </footer>

            <ToastContainer />
        </div>
    );
}