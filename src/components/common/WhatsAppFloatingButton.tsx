import React from 'react';
import { BRAND_INFO } from '../../data/catalog';
import { MessageCircle } from 'lucide-react';

export const WhatsAppFloatingButton: React.FC = () => {
  const whatsappUrl = `${BRAND_INFO.whatsappLink}?text=${encodeURIComponent(
    'Namaste Kanti Veda team, I would like to inquire about your Ayurvedic healthcare products.'
  )}`;

  return (
    <aside
      aria-label="Direct Customer Support"
      className="fixed bottom-5 right-5 z-30 flex items-center group"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-[#293B27] text-white hover:bg-[#374E34] px-3.5 py-2.5 rounded-full shadow-lg border border-[#87E64C]/40 transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
        aria-label="Chat with Kanti Veda Customer Support on WhatsApp (+91 98965656400)"
      >
        <div className="w-8 h-8 rounded-full bg-[#87E64C] text-[#1F1F1F] flex items-center justify-center flex-shrink-0">
          <MessageCircle className="w-4 h-4 fill-current" />
        </div>
        <div className="hidden sm:flex flex-col text-left pr-1">
          <span className="text-[11px] font-semibold text-[#87E64C] leading-none">
            Ayurvedic Care
          </span>
          <span className="text-xs text-white font-medium leading-tight">
            Chat on WhatsApp
          </span>
        </div>
      </a>
    </aside>
  );
};
