import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { TOAST_TYPE, useToastStore } from '@/shared/model/useToastStore';
import { useAuthStore } from '../model/useAuthStore';
import { authSchema, type LoginFormValues } from '../schemas/authSchema';

interface LocationWithFromState {
    from?: {
        pathname: string;
        search?: string;
        hash?: string;
    };
}

export function LoginPage() {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const login = useAuthStore((state) => state.login);
    const showToast = useToastStore((state) => state.showToast);

    const location = useLocation();
    const navigate = useNavigate();

    const fromLocation = (location.state as LocationWithFromState | null)?.from;
    const redirectTarget = fromLocation
        ? `${fromLocation.pathname}${fromLocation.search ?? ''}${fromLocation.hash ?? ''}`
        : '/profile';

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(authSchema),
        defaultValues: {
            username: '',
            email: '',
            password: '',
        },
    });

    if (isAuthenticated) {
        return <Navigate to={redirectTarget} replace />;
    }

    const fillDemoCredentials = () => {
        setValue('username', 'cinema_lover', { shouldValidate: true });
        setValue('email', 'student@chnu.edu.ua', { shouldValidate: true });
        setValue('password', 'movie2026', { shouldValidate: true });
    };

    const onSubmit = async (values: LoginFormValues) => {
        await new Promise((resolve) => {
            window.setTimeout(resolve, 200);
        });

        login({
            username: values.username,
            email: values.email,
        });

        showToast(`Вітаємо, @${values.username.trim()}!`, TOAST_TYPE.SUCCESS);
        navigate(redirectTarget, { replace: true });
    };

    return (
        <div className="max-w-md mx-auto py-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs space-y-5">
                <div className="space-y-1.5">
                    <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        Вхід у Movie Explorer
                    </h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        Авторизуйтеся, щоб переглянути персональний профіль та кіностатистику.
                    </p>
                </div>

                {fromLocation && (
                    <div
                        role="status"
                        className="rounded-xl border border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/80 dark:bg-indigo-950/40 px-3.5 py-2.5 text-xs text-indigo-800 dark:text-indigo-200"
                    >
                        Для доступу до сторінки <strong className="font-bold">{fromLocation.pathname}</strong>{' '}
                        виконайте вхід — після цього ми повернемо вас назад.
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <div className="space-y-1">
                        <label
                            htmlFor="login-username"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                        >
                            Імʼя користувача
                        </label>
                        <input
                            id="login-username"
                            type="text"
                            autoComplete="username"
                            disabled={isSubmitting}
                            placeholder="Наприклад: cinema_lover"
                            {...register('username')}
                            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-60"
                        />
                        {errors.username && (
                            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                                {errors.username.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1">
                        <label
                            htmlFor="login-email"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                        >
                            Email
                        </label>
                        <input
                            id="login-email"
                            type="email"
                            autoComplete="email"
                            disabled={isSubmitting}
                            placeholder="student@example.com"
                            {...register('email')}
                            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-60"
                        />
                        {errors.email && (
                            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1">
                        <label
                            htmlFor="login-password"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                        >
                            Пароль
                        </label>
                        <input
                            id="login-password"
                            type="password"
                            autoComplete="current-password"
                            disabled={isSubmitting}
                            placeholder="Мінімум 6 символів"
                            {...register('password')}
                            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-60"
                        />
                        {errors.password && (
                            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <div className="pt-1 flex flex-col gap-2.5">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white transition-colors disabled:opacity-60"
                        >
                            {isSubmitting ? 'Виконується вхід...' : 'Увійти'}
                        </button>

                        <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={fillDemoCredentials}
                            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            Заповнити демо-дані для перевірки
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default LoginPage;