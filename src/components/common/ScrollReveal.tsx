import React, { useEffect, useRef, useState } from 'react';

export type ScrollRevealVariant =
  | 'fade-up'
  | 'slide-left'
  | 'slide-right'
  | 'zoom-subtle'
  | 'fade'
  | 'image-reveal'
  | 'line-reveal';

interface ScrollRevealProps {
  children?: React.ReactNode;
  className?: string;
  delay?: number; // optional stagger delay in milliseconds (typically 80–150ms)
  duration?: number; // optional custom transition duration in milliseconds (400–850ms)
  variant?: ScrollRevealVariant;
}

const VARIANT_CLASS_MAP: Record<ScrollRevealVariant, string> = {
  'fade-up': '',
  'slide-left': 'reveal-slide-left',
  'slide-right': 'reveal-slide-right',
  'zoom-subtle': 'reveal-zoom-subtle',
  fade: 'reveal-fade',
  'image-reveal': 'reveal-image',
  'line-reveal': 'reveal-line',
};

/**
 * ScrollReveal Component
 * Smoothly reveals sections, headings, images, and staggered cards as they enter
 * the viewport via native IntersectionObserver (once: true).
 *
 * Guarantees content never remains permanently hidden:
 * - Immediately reveals if already inside the viewport on mount.
 * - Immediately reveals when prefers-reduced-motion is enabled or IO is unsupported.
 * - Cleans up observers properly on unmount.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration,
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

    // Reveal immediately if element is already within or above the visible viewport
    const rect = currentEl.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96 && rect.bottom >= 0) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        root: null,
        rootMargin: '0px 0px -24px 0px',
        threshold: 0.04,
      }
    );

    observer.observe(currentEl);

    return () => {
      observer.disconnect();
    };
  }, []);

  const variantClass = VARIANT_CLASS_MAP[variant] || '';
  const inlineStyle: React.CSSProperties | undefined =
    delay || duration
      ? {
          ...(delay && revealed ? { transitionDelay: `${delay}ms` } : {}),
          ...(duration ? { transitionDuration: `${duration}ms` } : {}),
        }
      : undefined;

  return (
    <div
      ref={elementRef}
      style={inlineStyle}
      className={`reveal-on-scroll ${variantClass} ${revealed ? 'is-revealed' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
