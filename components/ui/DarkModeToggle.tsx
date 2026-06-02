'use client';

import { Sun, Moon } from 'lucide-react';
import { useDarkMode } from '@/hooks/useDarkMode';

export default function DarkModeToggle() {
  const [isDark, toggle] = useDarkMode();

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="btn-ripple relative flex items-center gap-1.5 px-1 py-1 rounded-full focus:outline-none"
    >
      <div
        className={`toggle-pill border ${
          isDark
            ? 'bg-brand-primary border-brand-primary/50'
            : 'bg-gray-200 border-gray-300'
        }`}
      >
        <div className={`toggle-thumb shadow-sm ${isDark ? 'active' : ''}`}>
          {isDark ? (
            <Moon size={12} className="text-brand-primary" />
          ) : (
            <Sun size={12} className="text-amber-500" />
          )}
        </div>
      </div>
    </button>
  );
}
