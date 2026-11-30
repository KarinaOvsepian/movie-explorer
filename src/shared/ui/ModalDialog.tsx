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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4"
      onClick={() => {
        if (!disableClose) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        className="w-full sm:max-w-lg max-h-[90dvh] flex flex-col rounded-t-2xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
      >
        <div className="shrink-0 flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-3.5">
          <h2
            id={titleId}
            className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={disableClose}
            aria-label="Закрити діалогове вікно"
            className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-semibold text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 disabled:opacity-40 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto px-4 pt-4 pb-5 sm:px-6 sm:pb-6">{children}</div>
      </div>
    </div>
  );
}
