import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // optional delay in milliseconds (e.g. 100, 200)
}

/**
 * ScrollReveal Component
 * Smoothly reveals content with a subtle upward fade when scrolled into view.
 * Uses native IntersectionObserver and unobserves after revealing (once: true).
 * Strictly respects prefers-reduced-motion.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    // If user prefers reduced motion, reveal instantly
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.08,
      }
    );

    observer.observe(currentEl);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={elementRef}
      style={delay && revealed ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-on-scroll ${revealed ? 'is-revealed' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
