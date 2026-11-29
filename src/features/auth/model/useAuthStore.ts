import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/shared/config/constants';

export interface AuthUser {
    id: string;
    username: string;
    email: string;
    joinedAt: string;
}

interface LoginPayload {
    username: string;
    email: string;
}

interface AuthState {
    user: AuthUser | null;
    isAuthenticated: boolean;
    login: (payload: LoginPayload) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,

            login: ({ username, email }) => {
                const newUser: AuthUser = {
                    id: crypto.randomUUID(),
                    username: username.trim(),
                    email: email.trim(),
                    joinedAt: new Date().toISOString(),
                };

                set({
                    user: newUser,
                    isAuthenticated: true,
                });
            },

            logout: () => {
                set({
                    user: null,
                    isAuthenticated: false,
                });
            },
        }),
        {
            name: STORAGE_KEYS.AUTH,
        }
    )
);