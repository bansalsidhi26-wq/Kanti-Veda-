import React, { useState } from 'react';
import { BackToTop } from './BackToTop';
import { KantiVedaAI } from '../ai/KantiVedaAI';
import { BRAND_INFO } from '../../data/catalog';

export const FloatingControls: React.FC = () => {
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  return (
    <aside
      aria-label="Floating website actions"
      className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-none"
    >
      {/* 1. Back To Top (Visible when scrolled >300px, hidden when AI chat is open) */}
      {!isAIChatOpen && (
        <div className="pointer-events-auto transition-transform duration-200">
          <BackToTop />
        </div>
      )}

      {/* 2. Floating WhatsApp Assistance Button (Visible on Desktop & Mobile, Part 17) */}
      {!isAIChatOpen && (
        <a
          id="floating-whatsapp-btn"
          href={BRAND_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Kanti Veda on WhatsApp (+91 9896565400)"
          title="WhatsApp Support: +91 9896565400"
          className="pointer-events-auto group flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200 h-11 w-11 sm:h-12 sm:w-auto sm:px-4 justify-center"
        >
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className="w-5 h-5 flex-shrink-0"
            aria-hidden="true"
          >
            <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.72c1.86 1.02 3.96 1.56 6.22 1.56 7.06 0 12.8-5.74 12.8-12.8S23.064 3.2 16.004 3.2zm0 23.3c-1.95 0-3.85-.52-5.51-1.51l-.39-.23-3.91 1.02 1.04-3.81-.25-.39a10.58 10.58 0 0 1-1.63-5.65c0-5.87 4.78-10.65 10.65-10.65 5.87 0 10.65 4.78 10.65 10.65 0 5.87-4.78 10.67-10.65 10.67zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.24 3.43 5.44 4.81.76.33 1.35.52 1.81.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z" />
          </svg>
          <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
            WhatsApp
          </span>
        </a>
      )}

      {/* 3. Kanti Veda Assistant */}
      <div className="flex items-center gap-2 pointer-events-auto">
        <KantiVedaAI
          isOpen={isAIChatOpen}
          onToggle={() => setIsAIChatOpen(!isAIChatOpen)}
          onClose={() => setIsAIChatOpen(false)}
        />
      </div>
    </aside>
  );
};
