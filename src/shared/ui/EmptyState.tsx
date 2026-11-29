import type { ReactNode } from 'react';

interface EmptyStateProps {
    title: string;
    description?: string;
    action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
    return (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 p-10 text-center space-y-2.5">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>
            {description && (
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    {description}
                </p>
            )}
            {action && <div className="pt-2">{action}</div>}
        </div>
    );
}