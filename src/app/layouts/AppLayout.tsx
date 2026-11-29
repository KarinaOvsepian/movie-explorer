import { NavLink, Outlet } from 'react-router';
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle';
import { ToastContainer } from '@/shared/ui/ToastContainer';

function getNavLinkClass({ isActive }: { isActive: boolean }): string {
    const base = 'px-3 py-1.5 rounded-xl text-sm font-semibold transition-colors';
    return isActive
        ? `${base} bg-indigo-600 text-white shadow-xs`
        : `${base} text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800`;
}

export function AppLayout() {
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
                                Watchlist
                            </NavLink>
                            <NavLink to="/profile" className={getNavLinkClass}>
                                Профіль
                            </NavLink>
                        </nav>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <ThemeToggle />
                        <NavLink
                            to="/login"
                            className="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
                        >
                            Увійти
                        </NavLink>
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