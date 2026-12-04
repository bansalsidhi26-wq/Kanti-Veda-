import React, { useEffect, useRef, useState } from 'react';

export type ScrollRevealVariant = 'fade-up' | 'slide-left' | 'slide-right' | 'zoom-subtle' | 'fade';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // optional delay in milliseconds for staggered entrances
  variant?: ScrollRevealVariant;
}

const VARIANT_CLASS_MAP: Record<ScrollRevealVariant, string> = {
  'fade-up': '',
  'slide-left': 'reveal-slide-left',
  'slide-right': 'reveal-slide-right',
  'zoom-subtle': 'reveal-zoom-subtle',
  fade: 'reveal-fade',
};

/**
 * ScrollReveal Component
 * Smoothly reveals content when scrolled into view using native IntersectionObserver (once: true).
 * Never flickers on scroll up/down, falls back cleanly when IntersectionObserver is absent,
 * and strictly respects prefers-reduced-motion.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  variant = 'fade-up',
}) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setRevealed(true);
      return;
    }

    const currentEl = elementRef.current;
    if (!currentEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: '0px 0px -32px 0px',
        threshold: 0.06,
      }
    );

    observer.observe(currentEl);

    return () => {
      observer.disconnect();
    };
  }, []);

  const variantClass = VARIANT_CLASS_MAP[variant] || '';

  return (
    <div
      ref={elementRef}
      style={delay && revealed ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-on-scroll ${variantClass} ${revealed ? 'is-revealed' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
