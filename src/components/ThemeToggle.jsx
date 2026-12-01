import React from 'react';
import { motion } from 'motion/react';
import { Monitor, Sun, Moon } from 'lucide-react';

const options = [
  { value: 'system', label: 'System theme', Icon: Monitor },
  { value: 'light', label: 'Light theme', Icon: Sun },
  { value: 'dark', label: 'Dark theme', Icon: Moon },
];

export default function ThemeToggle({ theme, onChange, layoutId = 'theme-toggle-pill' }) {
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
            onClick={(e) => onChange(value, e)}
            className={`theme-toggle-btn relative flex h-7 w-7 items-center justify-center rounded-full transition-colors cursor-pointer ${
              isActive
                ? 'text-white'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className="theme-toggle-btn-active absolute inset-0 rounded-full bg-[#2c2e31]"
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}
