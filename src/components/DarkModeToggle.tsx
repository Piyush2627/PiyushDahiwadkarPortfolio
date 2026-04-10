import { Sun, Moon } from "lucide-react";
import { useDarkMode } from "../hooks/useDarkMode";

export function DarkModeToggle({ className = "" }: { className?: string }) {
  const { isDarkMode, toggleTheme } = useDarkMode();

  return (
    <button
      onClick={toggleTheme}
      className={`rounded-full border border-gray-200 bg-white/90 p-4 text-gray-700 shadow-2xl backdrop-blur-md transition-all outline-none hover:scale-105 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 dark:border-gray-700 dark:bg-gray-800/90 dark:text-yellow-400 ${className}`}
      title="Toggle Theme"
    >
      {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
