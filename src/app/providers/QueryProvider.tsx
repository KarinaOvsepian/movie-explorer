import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

interface QueryProviderProps {
    children: ReactNode;
}

const DEFAULT_STALE_TIME_MS = 1000 * 60 * 5; // 5 хвилин
const DEFAULT_GC_TIME_MS = 1000 * 60 * 30; // 30 хвилин

function createAppQueryClient(): QueryClient {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: DEFAULT_STALE_TIME_MS,
                gcTime: DEFAULT_GC_TIME_MS,
                networkMode: 'always',
                retry: 1,
                retryDelay: 400,
                refetchOnWindowFocus: false,
            },
            mutations: {
                networkMode: 'always',
            },
        },
    });
}

export function QueryProvider({ children }: QueryProviderProps) {
    const [queryClient] = useState(createAppQueryClient);

    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}