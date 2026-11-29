import { create } from 'zustand';

export const TOAST_TYPE = {
    SUCCESS: 'success',
    INFO: 'info',
    WARNING: 'warning',
    ERROR: 'error',
} as const;

export type ToastType = (typeof TOAST_TYPE)[keyof typeof TOAST_TYPE];

export interface ToastItemData {
    id: string;
    message: string;
    type: ToastType;
    duration: number;
}

interface ToastState {
    toasts: ToastItemData[];
    showToast: (message: string, type?: ToastType, duration?: number) => void;
    hideToast: (id: string) => void;
}

const DEFAULT_DURATION_MS = 3500;

export const useToastStore = create<ToastState>((set) => ({
    toasts: [],
    showToast: (message, type = TOAST_TYPE.INFO, duration = DEFAULT_DURATION_MS) => {
        const id = crypto.randomUUID();
        set((state) => ({
            toasts: [...state.toasts, { id, message, type, duration }],
        }));
    },
    hideToast: (id) => {
        set((state) => ({
            toasts: state.toasts.filter((toast) => toast.id !== id),
        }));
    },
}));