interface ErrorStateProps {
    title?: string;
    message: string;
    onRetry?: () => void;
}

export function ErrorState({
                               title = 'Виникла помилка під час завантаження',
                               message,
                               onRetry,
                           }: ErrorStateProps) {
    return (
        <div
            role="alert"
            className="rounded-2xl border border-rose-200 dark:border-rose-900/70 bg-rose-50/70 dark:bg-rose-950/30 p-6 text-center space-y-3"
        >
            <h3 className="text-base font-bold text-rose-800 dark:text-rose-200">{title}</h3>
            <p className="text-sm text-rose-600 dark:text-rose-300 max-w-md mx-auto">{message}</p>
            {onRetry && (
                <div className="pt-1">
                    <button
                        type="button"
                        onClick={onRetry}
                        className="inline-flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-semibold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        Спробувати ще
                    </button>
                </div>
            )}
        </div>
    );
}