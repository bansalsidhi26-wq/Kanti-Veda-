import React, { useState } from 'react';
import { BackToTop } from './BackToTop';
import { KantiVedaAI } from '../ai/KantiVedaAI';
import { BRAND_INFO } from '../../data/catalog';
import { MessageCircle } from 'lucide-react';

export const FloatingControls: React.FC = () => {
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  const whatsappUrl = `${BRAND_INFO.whatsappLink}?text=${encodeURIComponent(
    'Namaste Kanti Veda team, I would like to inquire about your Ayurvedic healthcare products.'
  )}`;

  return (
    <aside
      aria-label="Floating website actions"
      className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-none"
    >
      {/* 1. Back To Top (Visible when scrolled >300px, hidden when AI chat is full open) */}
      {!isAIChatOpen && (
        <div className="pointer-events-auto transition-transform duration-200">
          <BackToTop />
        </div>
      )}

      {/* 2. Horizontal or Stacked Group for WhatsApp + Kanti Veda AI */}
      <div className="flex items-center gap-2 pointer-events-auto">
        {/* WhatsApp Button */}
        {!isAIChatOpen && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#293B27] text-white hover:bg-[#374E34] px-3 py-2.5 rounded-full shadow-lg border border-[#87E64C]/40 transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
            aria-label="Chat with Kanti Veda on WhatsApp (+91 98965656400)"
            title="Chat on WhatsApp: +91 98965656400"
          >
            <div className="w-6 h-6 rounded-full bg-[#87E64C] text-[#1F1F1F] flex items-center justify-center shrink-0">
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="hidden md:inline text-xs font-semibold text-white pr-1">
              WhatsApp
            </span>
          </a>
        )}

        {/* Kanti Veda AI Assistant */}
        <KantiVedaAI
          isOpen={isAIChatOpen}
          onToggle={() => setIsAIChatOpen(!isAIChatOpen)}
          onClose={() => setIsAIChatOpen(false)}
        />
      </div>
    </aside>
  );
};
