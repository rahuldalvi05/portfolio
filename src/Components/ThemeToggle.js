import { useEffect, useState } from 'react';

const storageKey = 'portfolio-theme';
const systemThemeQuery = '(prefers-color-scheme: dark)';

function readPreference() {
    try {
        const theme = window.localStorage.getItem(storageKey);
        return theme === 'dark' || theme === 'light' ? theme : null;
    } catch {
        return null;
    }
}

function readSystemTheme() {
    return window.matchMedia(systemThemeQuery).matches ? 'dark' : 'light';
}

export default function ThemeToggle() {
    const [preference, setPreference] = useState(readPreference);
    const [systemTheme, setSystemTheme] = useState(readSystemTheme);
    const theme = preference ?? systemTheme;
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const themeLabel = nextTheme === 'light' ? 'Light mode' : 'Dark mode';

    useEffect(() => {
        const query = window.matchMedia(systemThemeQuery);
        function updateSystemTheme(event) {
            setSystemTheme(event.matches ? 'dark' : 'light');
        }
        function syncPreference(event) {
            if (event.key === storageKey || event.key === null) setPreference(readPreference());
        }
        query.addEventListener('change', updateSystemTheme);
        window.addEventListener('storage', syncPreference);
        return () => {
            query.removeEventListener('change', updateSystemTheme);
            window.removeEventListener('storage', syncPreference);
        };
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        root.dataset.theme = theme;
        const color = getComputedStyle(root).getPropertyValue('--paper').trim();
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
    }, [theme]);

    function toggleTheme() {
        setPreference(nextTheme);

        try {
            window.localStorage.setItem(storageKey, nextTheme);
        } catch {
            // The current theme still works when browser storage is unavailable.
        }
    }

    return (
        <button className="theme-toggle" type="button" onClick={toggleTheme}>
            <span className="theme-icon" aria-hidden="true">{nextTheme === 'light' ? '☀' : '☾'}</span>
            <span className="sr-only">Switch to </span>
            <span className="theme-label">{themeLabel}</span>
        </button>
    );
}
