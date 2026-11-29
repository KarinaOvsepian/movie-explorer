import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { AppLayout } from '@/app/layouts/AppLayout';
import { ProtectedRoute } from '@/features/auth/ui/ProtectedRoute';

const MoviesPage = lazy(() => import('@/features/movies/pages/MoviesPage'));
const MovieDetailsPage = lazy(() => import('@/features/movies/pages/MovieDetailsPage'));
const WatchlistPage = lazy(() => import('@/features/watchlist/pages/WatchlistPage'));
const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));
const ProfilePage = lazy(() => import('@/features/auth/pages/ProfilePage'));

function PageLoader() {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-center py-20 text-sm font-medium text-slate-500 dark:text-slate-400"
        >
            Завантаження сторінки...
        </div>
    );
}

export function AppRouter() {
    return (
        <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route path="/" element={<Navigate to="/movies" replace />} />

                    <Route element={<AppLayout />}>
                        <Route path="/movies" element={<MoviesPage />} />
                        <Route path="/movies/:movieId" element={<MovieDetailsPage />} />
                        <Route path="/watchlist" element={<WatchlistPage />} />
                        <Route path="/login" element={<LoginPage />} />

                        <Route element={<ProtectedRoute />}>
                            <Route path="/profile" element={<ProfilePage />} />
                        </Route>
                    </Route>

                    <Route path="*" element={<Navigate to="/movies" replace />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}