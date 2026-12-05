import React, { useEffect, useState } from 'react';

const SESSION_KEY = 'kv_preloader_shown_v2';

export const BrandedPreloader: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  });

  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 360);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 700);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      id="kv-branded-preloader"
      aria-hidden="true"
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#F7FEF0] dark:bg-[#121212] transition-opacity duration-300 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-4 px-6 text-center">
        <div className="relative w-24 h-24 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border-2 border-[#E2FAD3] dark:border-[#2A3628]" />
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#87E64C] border-r-[#293B27] animate-spin" />
          <div className="w-16 h-16 rounded-full bg-white shadow-sm border border-[#E2FAD3] overflow-hidden flex items-center justify-center p-1.5">
            <img
              src="/Images/KANTI%20VEDA%20LOGO.jpeg"
              alt="Kanti Veda"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-lg font-serif font-bold tracking-wide text-[#293B27] dark:text-[#F5F5F5]">
            KANTI VEDA
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5C6E5A] dark:text-[#87E64C]">
            Ayurveda ka anmol khazana
          </p>
        </div>
      </div>
    </div>
  );
};
