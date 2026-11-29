import { THEME } from '@/shared/config/constants';
import { useThemeStore } from '../model/useThemeStore';

export function ThemeToggle() {
    const theme = useThemeStore((state) => state.theme);
    const toggleTheme = useThemeStore((state) => state.toggleTheme);
    const isDark = theme === THEME.DARK;

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
            title={isDark ? 'Світла тема' : 'Темна тема'}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
            <span aria-hidden="true">{isDark ? 'Світла' : 'Темна'}</span>
            <span className="hidden sm:inline">{isDark ? 'Світла' : 'Темна'}</span>
        </button>
    );
}