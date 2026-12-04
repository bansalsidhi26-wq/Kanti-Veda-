import React, { useState } from 'react';
import { BackToTop } from './BackToTop';
import { KantiVedaAI } from '../ai/KantiVedaAI';

export const FloatingControls: React.FC = () => {
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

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

      {/* 2. Kanti Veda AI Assistant */}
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
