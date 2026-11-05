import React, { useState, useRef, useEffect } from 'react';
import { useTheme, ThemeMode } from '../../context/ThemeContext';
import { Sun, Moon, Check, ChevronDown } from 'lucide-react';

interface ThemeSwitcherProps {
  variant?: 'icon-button' | 'dropdown' | 'compact' | 'segmented';
  className?: string;
  showLabel?: boolean;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  variant = 'icon-button',
  className = '',
  showLabel = true,
}) => {
  const { theme, isDark, toggleTheme, setTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [dropdownOpen]);

  // Segmented control (ideal for mobile menu drawer)
  if (variant === 'segmented') {
    return (
      <div
        className={`flex items-center p-1 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] ${className}`}
        role="group"
        aria-label="Theme selection"
      >
        <button
          type="button"
          onClick={() => setTheme('light')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
            !isDark
              ? 'bg-white text-[#293B27] shadow-xs'
              : 'text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-[#1F1F1F] dark:hover:text-white'
          }`}
          aria-pressed={!isDark}
        >
          <Sun className="w-3.5 h-3.5 text-amber-500" />
          <span>White Theme</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme('dark')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
            isDark
              ? 'bg-[#242424] text-white shadow-xs border border-[#3A3A3A]'
              : 'text-[#5C6E5A] hover:text-[#293B27]'
          }`}
          aria-pressed={isDark}
        >
          <Moon className="w-3.5 h-3.5 text-[#87E64C]" />
          <span>Black Theme</span>
        </button>
      </div>
    );
  }

  // Standard Header button with quick toggle and optional dropdown selector
  return (
    <div ref={containerRef} className={`relative inline-block text-left ${className}`}>
      <div className="flex items-center">
        {/* Main interactive toggle button */}
        <button
          type="button"
          onClick={toggleTheme}
          className={`group flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#87E64C] ${
            isDark
              ? 'bg-[#242424] text-[#F5F5F5] hover:bg-[#2C2C2C] border border-[#3A3A3A]'
              : 'text-[#1F1F1F] hover:bg-[#F7FEF0] hover:text-[#293B27]'
          }`}
          aria-label={isDark ? 'Switch to White Theme' : 'Switch to Black Theme'}
          title={isDark ? 'Current: Black Theme — Click to switch to White Theme' : 'Current: White Theme — Click to switch to Black Theme'}
        >
          <div className="relative w-4.5 h-4.5 flex items-center justify-center">
            {isDark ? (
              <Moon className="w-4 h-4 text-[#87E64C] group-hover:rotate-12 transition-transform duration-200" />
            ) : (
              <Sun className="w-4 h-4 text-amber-600 group-hover:rotate-45 transition-transform duration-200" />
            )}
          </div>

          {showLabel && (
            <span className="hidden xl:inline text-xs font-bold whitespace-nowrap">
              {isDark ? 'Black' : 'White'}
            </span>
          )}
        </button>

        {/* Small dropdown arrow trigger to open explicit theme menu */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setDropdownOpen(!dropdownOpen);
          }}
          className={`p-2 rounded-xl -ml-1 text-xs transition-colors focus:outline-none focus:ring-1 focus:ring-[#87E64C] ${
            isDark
              ? 'text-[#A3A3A3] hover:text-white hover:bg-[#2A2A2A]'
              : 'text-[#5C6E5A] hover:text-[#293B27] hover:bg-[#F2F9EC]'
          }`}
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
          title="Choose Theme"
          aria-label="Theme options dropdown"
        >
          <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Dropdown Menu */}
      {dropdownOpen && (
        <div
          className="absolute right-0 top-full mt-1.5 w-48 rounded-2xl bg-white dark:bg-[#242424] shadow-2xl border border-[#E2EBDC] dark:border-[#3A3A3A] py-1.5 z-50 animate-dropdown"
          role="menu"
          aria-orientation="vertical"
        >
          <div className="px-3.5 py-1.5 text-[10px] font-bold tracking-wider uppercase text-[#5C6E5A] dark:text-[#A3A3A3] border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
            Theme Appearance
          </div>

          {/* White Theme Option */}
          <button
            type="button"
            onClick={() => {
              setTheme('light');
              setDropdownOpen(false);
            }}
            className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
              !isDark
                ? 'bg-[#F2F9EC] dark:bg-[#2A2A2A] text-[#293B27] font-bold'
                : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#FAFDF7] dark:hover:bg-[#2E2E2E]'
            }`}
            role="menuitem"
          >
            <div className="flex items-center gap-2.5">
              <Sun className="w-4 h-4 text-amber-500" />
              <span>White Theme</span>
            </div>
            {!isDark && <Check className="w-3.5 h-3.5 text-[#293B27]" />}
          </button>

          {/* Black Theme Option */}
          <button
            type="button"
            onClick={() => {
              setTheme('dark');
              setDropdownOpen(false);
            }}
            className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
              isDark
                ? 'bg-[#2A2A2A] text-white font-bold'
                : 'text-[#1F1F1F] hover:bg-[#F2F9EC]'
            }`}
            role="menuitem"
          >
            <div className="flex items-center gap-2.5">
              <Moon className="w-4 h-4 text-[#87E64C]" />
              <span>Black Theme</span>
            </div>
            {isDark && <Check className="w-3.5 h-3.5 text-[#87E64C]" />}
          </button>
        </div>
      )}
    </div>
  );
};
