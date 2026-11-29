import { useEffect, useId, type ReactNode } from 'react';

interface ModalDialogProps {
    open: boolean;
    title: string;
    onClose: () => void;
    disableClose?: boolean;
    children: ReactNode;
}

export function ModalDialog({
                                open,
                                title,
                                onClose,
                                disableClose = false,
                                children,
                            }: ModalDialogProps) {
    const titleId = useId();

    useEffect(() => {
        if (!open) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && !disableClose) {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [open, disableClose, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
            onClick={() => {
                if (!disableClose) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                onClick={(event) => event.stopPropagation()}
                className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl"
            >
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 mb-4">
                    <h2 id={titleId} className="text-lg font-bold text-slate-900 dark:text-white">
                        {title}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={disableClose}
                        aria-label="Закрити діалогове вікно"
                        className="rounded-lg px-2 py-1 text-sm font-semibold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-40"
                    >
                        ✕
                    </button>
                </div>

                {children}
            </div>
        </div>
    );
}