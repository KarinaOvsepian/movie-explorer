const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

export type QueryParams = Record<string, string | number | boolean | undefined | null>;

export interface HttpRequestOptions extends Omit<RequestInit, 'body'> {
    params?: QueryParams;
    body?: unknown;
}

export class HttpError extends Error {
    public readonly status: number;

    constructor(status: number, message: string) {
        super(message);
        this.name = 'HttpError';
        this.status = status;
    }
}

function buildUrl(endpoint: string, params?: QueryParams): string {
    const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = new URL(`${BASE_URL}${normalizedEndpoint}`);

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                url.searchParams.set(key, String(value));
            }
        });
    }

    return url.toString();
}

async function request<T>(endpoint: string, options: HttpRequestOptions = {}): Promise<T> {
    const { params, body, headers, ...restOptions } = options;

    if (!ACCESS_TOKEN) {
        throw new Error(
            'Відсутній VITE_TMDB_ACCESS_TOKEN. Перевірте налаштування змінних середовища у файлі .env'
        );
    }

    const requestHeaders: Record<string, string> = {
        Accept: 'application/json',
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        ...(headers as Record<string, string>),
    };

    if (body !== undefined) {
        requestHeaders['Content-Type'] = 'application/json';
    }

    const response = await fetch(buildUrl(endpoint, params), {
        ...restOptions,
        headers: requestHeaders,
        body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
        let errorMessage = `HTTP Error ${response.status}: ${response.statusText || 'Request failed'}`;
        try {
            const errorData = (await response.json()) as { status_message?: string; message?: string };
            if (typeof errorData.status_message === 'string') {
                errorMessage = errorData.status_message;
            } else if (typeof errorData.message === 'string') {
                errorMessage = errorData.message;
            }
        } catch {
            errorMessage = `HTTP Error ${response.status}: ${response.statusText || 'Unable to parse error response'}`;
        }

        throw new HttpError(response.status, errorMessage);
    }

    return response.json() as Promise<T>;
}

export const httpClient = {
    get: <T>(endpoint: string, options?: HttpRequestOptions) =>
        request<T>(endpoint, { ...options, method: 'GET' }),

    post: <T>(endpoint: string, body: unknown, options?: HttpRequestOptions) =>
        request<T>(endpoint, { ...options, method: 'POST', body }),

    put: <T>(endpoint: string, body: unknown, options?: HttpRequestOptions) =>
        request<T>(endpoint, { ...options, method: 'PUT', body }),

    patch: <T>(endpoint: string, body: unknown, options?: HttpRequestOptions) =>
        request<T>(endpoint, { ...options, method: 'PATCH', body }),

    delete: <T>(endpoint: string, options?: HttpRequestOptions) =>
        request<T>(endpoint, { ...options, method: 'DELETE' }),
};