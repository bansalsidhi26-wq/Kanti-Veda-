import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { Home, ArrowLeft } from 'lucide-react';

interface BackToHomeProps {
  className?: string;
  variant?: 'subtle' | 'button';
}

export const BackToHome: React.FC<BackToHomeProps> = ({ className = '', variant = 'button' }) => {
  const { navigate, currentPath } = useNavigation();

  // Never render on homepage
  if (currentPath === '/' || currentPath === '') return null;

  if (variant === 'subtle') {
    return (
      <button
        onClick={() => navigate('/')}
        className={`inline-flex items-center gap-1.5 text-xs text-[#5C6E5A] hover:text-[#293B27] font-medium transition-colors focus:outline-none focus:underline ${className}`}
        aria-label="Back to Home"
        title="Return to Kanti Veda Home"
      >
        <Home className="w-3.5 h-3.5 text-[#293B27]" />
        <span>Back to Home</span>
      </button>
    );
  }

  return (
    <button
      onClick={() => navigate('/')}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E2EBDC] hover:border-[#87E64C] text-xs font-semibold text-[#293B27] hover:bg-[#F2F9EC] transition-all shadow-2xs focus:outline-none focus:ring-1 focus:ring-[#87E64C] ${className}`}
      aria-label="Back to Home"
      title="Return to Kanti Veda Home"
    >
      <Home className="w-3.5 h-3.5 text-[#293B27]" />
      <span>Back to Home</span>
    </button>
  );
};
