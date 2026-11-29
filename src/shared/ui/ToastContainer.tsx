import { useEffect, useState } from 'react';
import {
    TOAST_TYPE,
    useToastStore,
    type ToastItemData,
    type ToastType,
} from '@/shared/model/useToastStore';

const TOAST_STYLES: Record<ToastType, string> = {
    [TOAST_TYPE.SUCCESS]: 'bg-emerald-600 text-white border-emerald-500',
    [TOAST_TYPE.INFO]: 'bg-indigo-600 text-white border-indigo-500',
    [TOAST_TYPE.WARNING]: 'bg-amber-500 text-slate-950 border-amber-400',
    [TOAST_TYPE.ERROR]: 'bg-rose-600 text-white border-rose-500',
};

interface ToastCardProps {
    toast: ToastItemData;
    onClose: (id: string) => void;
}

function ToastCard({ toast, onClose }: ToastCardProps) {
    const [progress, setProgress] = useState(100);

    useEffect(() => {
        const intervalMs = 50;
        const decrement = (intervalMs / toast.duration) * 100;

        const progressTimer = window.setInterval(() => {
            setProgress((prev) => Math.max(0, prev - decrement));
        }, intervalMs);

        const closeTimer = window.setTimeout(() => {
            onClose(toast.id);
        }, toast.duration);

        return () => {
            window.clearInterval(progressTimer);
            window.clearTimeout(closeTimer);
        };
    }, [toast.id, toast.duration, onClose]);

    return (
        <div
            role="status"
            className={`relative overflow-hidden rounded-xl border px-4 py-3 shadow-lg flex items-center justify-between gap-3 min-w-[280px] max-w-md transition-all ${TOAST_STYLES[toast.type]}`}
        >
            <span className="text-sm font-medium leading-snug">{toast.message}</span>
            <button
                type="button"
                onClick={() => onClose(toast.id)}
                aria-label="Закрити сповіщення"
                className="shrink-0 rounded-md px-1.5 py-0.5 text-xs font-bold opacity-80 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/60"
            >
                ✕
            </button>
            <div
                className="absolute bottom-0 left-0 h-1 bg-current opacity-35 transition-all ease-linear"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}

export function ToastContainer() {
    const toasts = useToastStore((state) => state.toasts);
    const hideToast = useToastStore((state) => state.hideToast);

    if (toasts.length === 0) return null;

    return (
        <div
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5"
        >
            {toasts.map((toast) => (
                <ToastCard key={toast.id} toast={toast} onClose={hideToast} />
            ))}
        </div>
    );
}