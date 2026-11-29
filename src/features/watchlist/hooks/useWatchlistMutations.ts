import { useMutation } from '@tanstack/react-query';
import { TOAST_TYPE, useToastStore } from '@/shared/model/useToastStore';
import { useWatchlistStore } from '../model/useWatchlistStore';
import type { SaveWatchlistPayload, WatchlistEntry } from '../model/types';

interface MutationRollbackContext {
    previousItems: WatchlistEntry[];
}

const PERSIST_DELAY_MS = 250;

function simulateAsyncPersistence(): Promise<void> {
    return new Promise((resolve) => {
        window.setTimeout(resolve, PERSIST_DELAY_MS);
    });
}

export function useSaveWatchlistMutation() {
    const upsertEntry = useWatchlistStore((state) => state.upsertEntry);
    const replaceItems = useWatchlistStore((state) => state.replaceItems);
    const showToast = useToastStore((state) => state.showToast);

    return useMutation<SaveWatchlistPayload, Error, SaveWatchlistPayload, MutationRollbackContext>({
        mutationFn: async (payload) => {
            await simulateAsyncPersistence();
            return payload;
        },
        onMutate: (payload) => {
            const previousItems = useWatchlistStore.getState().items;
            upsertEntry(payload);
            return { previousItems };
        },
        onError: (error, _payload, context) => {
            if (context?.previousItems) {
                replaceItems(context.previousItems);
            }
            showToast(error.message || 'Не вдалося зберегти фільм у Watchlist', TOAST_TYPE.ERROR);
        },
        onSuccess: (payload) => {
            const ratingSuffix =
                payload.userRating !== null ? ` (оцінка: ${payload.userRating}/10)` : '';
            showToast(
                `«${payload.movie.title}» збережено у Watchlist${ratingSuffix}`,
                TOAST_TYPE.SUCCESS
            );
        },
    });
}

export function useRemoveWatchlistMutation() {
    const removeEntry = useWatchlistStore((state) => state.removeEntry);
    const replaceItems = useWatchlistStore((state) => state.replaceItems);
    const showToast = useToastStore((state) => state.showToast);

    return useMutation<number, Error, { movieId: number; title: string }, MutationRollbackContext>({
        mutationFn: async ({ movieId }) => {
            await simulateAsyncPersistence();
            return movieId;
        },
        onMutate: ({ movieId }) => {
            const previousItems = useWatchlistStore.getState().items;
            removeEntry(movieId);
            return { previousItems };
        },
        onError: (error, _variables, context) => {
            if (context?.previousItems) {
                replaceItems(context.previousItems);
            }
            showToast(error.message || 'Не вдалося видалити фільм зі списку', TOAST_TYPE.ERROR);
        },
        onSuccess: (_movieId, variables) => {
            showToast(`«${variables.title}» видалено з Watchlist`, TOAST_TYPE.INFO);
        },
    });
}