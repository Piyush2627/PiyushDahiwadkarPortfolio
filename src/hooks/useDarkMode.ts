import { useEffect, useState } from 'react';

export function useDarkMode() {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        // Attempt to check local storage
        try {
            const item = window.localStorage.getItem('darkMode');
            if (item !== null) {
                return JSON.parse(item);
            }
            // Fallback to system preference
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                return true;
            }
        } catch (error) {
            console.error(error);
        }
        return false;
    });

    useEffect(() => {
        const root = window.document.documentElement;
        if (isDarkMode) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }

        try {
            window.localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
        } catch (error) {
            console.error(error);
        }
    }, [isDarkMode]);

    const toggleTheme = () => setIsDarkMode((prev: boolean) => !prev);

    return { isDarkMode, toggleTheme };
}
