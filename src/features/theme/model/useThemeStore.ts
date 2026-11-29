import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS, THEME, type Theme } from '@/shared/config/constants';

interface ThemeState {
    theme: Theme;
    toggleTheme: () => void;
    setTheme: (theme: Theme) => void;
}

function applyThemeClass(theme: Theme): void {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', theme === THEME.DARK);
}

export const useThemeStore = create<ThemeState>()(
    persist(
        (set, get) => ({
            theme: THEME.LIGHT,
            toggleTheme: () => {
                const nextTheme = get().theme === THEME.LIGHT ? THEME.DARK : THEME.LIGHT;
                applyThemeClass(nextTheme);
                set({ theme: nextTheme });
            },
            setTheme: (theme) => {
                applyThemeClass(theme);
                set({ theme });
            },
        }),
        {
            name: STORAGE_KEYS.THEME,
            onRehydrateStorage: () => (state) => {
                if (state) {
                    applyThemeClass(state.theme);
                }
            },
        }
    )
);