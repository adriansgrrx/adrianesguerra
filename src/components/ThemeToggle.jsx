import React from 'react';
import { Monitor, Sun, Moon } from 'lucide-react';

const options = [
  { value: 'system', label: 'System theme', Icon: Monitor },
  { value: 'light', label: 'Light theme', Icon: Sun },
  { value: 'dark', label: 'Dark theme', Icon: Moon },
];

export default function ThemeToggle({ theme, onChange }) {
  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="theme-toggle inline-flex items-center gap-0.5 rounded-full border border-white/15 bg-[#18191b] p-1"
    >
      {options.map(({ value, label, Icon }) => {
        const isActive = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={label}
            title={label}
            onClick={() => onChange(value)}
            className={`theme-toggle-btn flex h-7 w-7 items-center justify-center rounded-full transition-colors cursor-pointer ${
              isActive
                ? 'theme-toggle-btn-active bg-[#2c2e31] text-white'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}
