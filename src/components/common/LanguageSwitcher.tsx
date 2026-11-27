import React, { useState, useRef, useEffect } from 'react';
import { useLanguage, Language } from '../../context/LanguageContext';
import { Languages, Check, ChevronDown } from 'lucide-react';

interface LanguageSwitcherProps {
  variant?: 'icon-button' | 'dropdown' | 'compact' | 'segmented';
  className?: string;
  showLabel?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'icon-button',
  className = '',
  showLabel = true,
}) => {
  const { language, setLanguage, toggleLanguage, isHindi } = useLanguage();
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
        aria-label="Language selection"
      >
        <button
          type="button"
          onClick={() => setLanguage('en')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
            !isHindi
              ? 'bg-white text-[#293B27] shadow-xs'
              : 'text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-[#1F1F1F] dark:hover:text-white'
          }`}
          aria-pressed={!isHindi}
        >
          <Languages className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />
          <span>English</span>
        </button>

        <button
          type="button"
          onClick={() => setLanguage('hi')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
            isHindi
              ? 'bg-[#242424] text-white shadow-xs border border-[#3A3A3A]'
              : 'text-[#5C6E5A] hover:text-[#293B27]'
          }`}
          aria-pressed={isHindi}
        >
          <Languages className="w-3.5 h-3.5 text-[#87E64C]" />
          <span>हिंदी (Hindi)</span>
        </button>
      </div>
    );
  }

  // Standard Header button with toggle and dropdown selector (matches ThemeSwitcher style)
  return (
    <div ref={containerRef} className={`relative inline-block text-left ${className}`}>
      <div className="flex items-center">
        {/* Main interactive toggle button */}
        <button
          type="button"
          onClick={toggleLanguage}
          className={`group flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#87E64C] ${
            isHindi
              ? 'bg-[#F2F9EC] dark:bg-[#1E2E1B] text-[#293B27] dark:text-[#87E64C] font-bold border border-[#C2D4BA] dark:border-[#3A3A3A]'
              : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#242424] hover:text-[#293B27] dark:hover:text-[#87E64C]'
          }`}
          aria-label={isHindi ? 'Switch to English' : 'हिंदी भाषा चुनें (Switch to Hindi)'}
          title={isHindi ? 'वर्तमान भाषा: हिंदी — अंग्रेजी के लिए क्लिक करें' : 'Current: English — Click to switch to हिंदी'}
        >
          <div className="relative w-4.5 h-4.5 flex items-center justify-center shrink-0">
            <Languages className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] group-hover:scale-110 transition-transform duration-200" />
          </div>

          {showLabel && (
            <span className="hidden xl:inline text-xs font-bold whitespace-nowrap">
              {isHindi ? 'हिंदी' : 'English'}
            </span>
          )}
        </button>

        {/* Dropdown arrow trigger */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setDropdownOpen(!dropdownOpen);
          }}
          className="p-2 rounded-xl -ml-1 text-xs text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-[#293B27] dark:hover:text-white hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] transition-colors focus:outline-none focus:ring-1 focus:ring-[#87E64C]"
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
          title="Select Language / भाषा चुनें"
          aria-label="Language options dropdown"
        >
          <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Dropdown Menu */}
      {dropdownOpen && (
        <div
          className="absolute right-0 top-full mt-1.5 w-44 rounded-2xl bg-white dark:bg-[#242424] shadow-2xl border border-[#E2EBDC] dark:border-[#3A3A3A] py-1.5 z-50 animate-dropdown"
          role="menu"
          aria-orientation="vertical"
        >
          <div className="px-3.5 py-1.5 text-[10px] font-bold tracking-wider uppercase text-[#5C6E5A] dark:text-[#A3A3A3] border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
            Language / भाषा
          </div>

          {/* English Option */}
          <button
            type="button"
            onClick={() => {
              setLanguage('en');
              setDropdownOpen(false);
            }}
            className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
              !isHindi
                ? 'bg-[#F2F9EC] dark:bg-[#2A2A2A] text-[#293B27] dark:text-[#87E64C] font-bold'
                : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#FAFDF7] dark:hover:bg-[#2E2E2E]'
            }`}
            role="menuitem"
          >
            <div className="flex items-center gap-2.5">
              <Languages className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
              <span>English</span>
            </div>
            {!isHindi && <Check className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />}
          </button>

          {/* Hindi Option */}
          <button
            type="button"
            onClick={() => {
              setLanguage('hi');
              setDropdownOpen(false);
            }}
            className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
              isHindi
                ? 'bg-[#F2F9EC] dark:bg-[#2A2A2A] text-[#293B27] dark:text-[#87E64C] font-bold'
                : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#FAFDF7] dark:hover:bg-[#2E2E2E]'
            }`}
            role="menuitem"
          >
            <div className="flex items-center gap-2.5">
              <Languages className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
              <span>हिंदी (Hindi)</span>
            </div>
            {isHindi && <Check className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />}
          </button>
        </div>
      )}
    </div>
  );
};
