import React, { useEffect, useState, useRef } from 'react';
import { useWebsiteTour } from '../../context/WebsiteTourContext';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Compass, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  CheckCircle2, 
  Sparkles,
  Info
} from 'lucide-react';

interface ElementRect {
  top: number;
  left: number;
  width: number;
  height: number;
  bottom: number;
  right: number;
}

export const WebsiteTourModal: React.FC = () => {
  const { 
    isTourOpen, 
    currentStep, 
    currentStepIndex, 
    totalSteps, 
    nextStep, 
    prevStep, 
    skipTour 
  } = useWebsiteTour();
  const { isHindi } = useLanguage();

  const [targetRect, setTargetRect] = useState<ElementRect | null>(null);
  const [tooltipStyle, setTooltipStyle] = useState<React.CSSProperties>({});
  const tooltipRef = useRef<HTMLDivElement>(null);

  // Measure and scroll to target element
  useEffect(() => {
    if (!isTourOpen) return;

    let timeoutId: any;

    const updatePosition = () => {
      const el = document.querySelector(currentStep.targetSelector) as HTMLElement | null;

      if (!el) {
        // Fallback: center in viewport
        setTargetRect(null);
        setTooltipStyle({
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 9999,
        });
        return;
      }

      // Smooth scroll to element
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // After slight scroll delay, measure element
      timeoutId = setTimeout(() => {
        const rect = el.getBoundingClientRect();
        setTargetRect({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
          bottom: rect.bottom,
          right: rect.right,
        });

        // Compute tooltip coordinates
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const tooltipWidth = Math.min(420, viewportWidth - 32);
        const padding = 16;

        let top = rect.bottom + padding;
        let left = Math.max(padding, Math.min(rect.left + (rect.width / 2) - (tooltipWidth / 2), viewportWidth - tooltipWidth - padding));

        // If tooltip exceeds bottom of screen, flip to top
        if (top + 280 > viewportHeight) {
          top = Math.max(padding, rect.top - 280 - padding);
        }

        // On small mobile screens, center horizontally near bottom or top
        if (viewportWidth < 640) {
          left = 16;
          if (rect.top > viewportHeight / 2) {
            top = Math.max(80, rect.top - 260);
          } else {
            top = Math.min(viewportHeight - 300, rect.bottom + 16);
          }
        }

        setTooltipStyle({
          position: 'fixed',
          top: `${Math.max(16, top)}px`,
          left: `${left}px`,
          width: `${tooltipWidth}px`,
          zIndex: 9999,
        });
      }, 350);
    };

    updatePosition();

    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [isTourOpen, currentStep, currentStepIndex]);

  if (!isTourOpen) return null;

  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === totalSteps - 1;
  const progressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden pointer-events-auto">
      {/* Semi-transparent dark background backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 transition-opacity duration-300"
        onClick={skipTour}
        aria-hidden="true"
      />

      {/* Target Element Spotlight Highlight Box */}
      {targetRect && (
        <div
          style={{
            top: `${targetRect.top - 6}px`,
            left: `${targetRect.left - 6}px`,
            width: `${targetRect.width + 12}px`,
            height: `${targetRect.height + 12}px`,
          }}
          className="fixed rounded-2xl ring-4 ring-[#87E64C] shadow-[0_0_50px_rgba(135,230,76,0.35)] pointer-events-none transition-all duration-300 z-50 bg-transparent"
        >
          {/* Pulsing indicator tag */}
          <div className="absolute -top-3 -right-3 px-2 py-0.5 rounded-full bg-[#87E64C] text-[#1F1F1F] text-[10px] font-bold shadow-md flex items-center gap-1 animate-pulse">
            <span>{isHindi ? 'ध्यान दें' : 'Focus'}</span>
          </div>
        </div>
      )}

      {/* Interactive Tooltip Card */}
      <div
        ref={tooltipRef}
        style={tooltipStyle}
        className="bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] rounded-3xl p-5 sm:p-6 shadow-2xl border border-[#E2EBDC] dark:border-[#3A3A3A] transition-all duration-200 animate-in fade-in zoom-in-95"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-step-title"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E2EBDC] dark:border-[#3A3A3A] gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#293B27] text-[#87E64C] flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6E5A] dark:text-[#A3A3A3] block">
                {isHindi ? 'कांतिवेदा वेबसाइट टूर' : 'Kanti Veda Website Tour'}
              </span>
              <span className="text-xs font-semibold text-[#293B27] dark:text-[#87E64C]">
                {isHindi ? `चरण ${currentStep.stepNumber} / ${totalSteps}` : `Step ${currentStep.stepNumber} of ${totalSteps}`}
              </span>
            </div>
          </div>

          <button
            onClick={skipTour}
            className="p-1.5 rounded-xl text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-[#1F1F1F] dark:hover:text-white hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] transition-colors cursor-pointer"
            aria-label={isHindi ? 'वेबसाइट टूर छोड़ें' : 'Skip website tour'}
            title={isHindi ? 'टूर छोड़ें (Esc)' : 'Skip tour (Esc)'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-[#F2F9EC] dark:bg-[#1E1E1E] h-1.5 rounded-full overflow-hidden my-3">
          <div 
            className="bg-[#87E64C] h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step Body */}
        <div className="space-y-2 py-1">
          <div className="inline-block px-2 py-0.5 rounded-md bg-[#F7FEF0] dark:bg-[#1E2E1B] border border-[#E2EBDC] dark:border-[#3A3A3A] text-[10px] font-semibold text-[#293B27] dark:text-[#87E64C] uppercase tracking-wide">
            {isHindi && currentStep.highlightNameHi ? currentStep.highlightNameHi : currentStep.highlightName}
          </div>

          <h3 
            id="tour-step-title"
            className="text-lg sm:text-xl font-serif font-bold text-[#1F1F1F] dark:text-white leading-snug"
          >
            {isHindi && currentStep.titleHi ? currentStep.titleHi : currentStep.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#3A4D38] dark:text-[#D4E4CF] leading-relaxed">
            {isHindi && currentStep.descriptionHi ? currentStep.descriptionHi : currentStep.description}
          </p>

          {(currentStep.actionHint || (isHindi && currentStep.actionHintHi)) && (
            <div className="flex items-start gap-2 p-2.5 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC]/80 dark:border-[#3A3A3A] text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3] mt-2">
              <Info className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
              <span>{isHindi && currentStep.actionHintHi ? currentStep.actionHintHi : currentStep.actionHint}</span>
            </div>
          )}
        </div>

        {/* Footer Navigation Controls */}
        <div className="pt-4 mt-3 border-t border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center justify-between gap-2">
          {/* Skip button */}
          <button
            onClick={skipTour}
            className="text-xs font-medium text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-[#293B27] dark:hover:text-white hover:underline px-1 py-1 cursor-pointer"
          >
            {isHindi ? 'टूर छोड़ें' : 'Skip Tour'}
          </button>

          {/* Prev & Next controls */}
          <div className="flex items-center gap-2">
            {!isFirstStep && (
              <button
                onClick={prevStep}
                className="px-3.5 py-2 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#F2F9EC] dark:hover:bg-[#1E2E1B] hover:shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isHindi ? 'पिछला' : 'Previous'}</span>
              </button>
            )}

            <button
              onClick={nextStep}
              className="px-4 py-2 rounded-xl bg-[#87E64C] text-[#1F1F1F] text-xs font-bold hover:bg-[#78d73d] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out flex items-center gap-1.5 shadow-xs cursor-pointer group"
            >
              <span>{isLastStep ? (isHindi ? 'टूर समाप्त' : 'Finish Tour') : (isHindi ? 'अगला' : 'Next')}</span>
              {isLastStep ? (
                <CheckCircle2 className="w-4 h-4 text-[#1F1F1F]" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5 text-[#1F1F1F] group-hover:translate-x-0.5 transition-transform duration-200 ease-in-out" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
