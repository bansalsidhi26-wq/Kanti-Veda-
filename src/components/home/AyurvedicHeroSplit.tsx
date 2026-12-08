import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useWebsiteTour } from '../../context/WebsiteTourContext';
import { useLanguage } from '../../context/LanguageContext';
import { ScrollReveal } from '../common/ScrollReveal';
import {
  HERO_SLIDES,
  HERO_AUTOPLAY_INTERVAL_MS,
  type HeroSlideAnimationStyle,
} from '../../data/heroSlides';
import {
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Leaf,
  Compass,
  Truck,
  Award,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

type SlideBrightness = 'bright' | 'balanced' | 'dark';

type HeroSlideCssVars = React.CSSProperties & {
  '--hero-pos-mobile': string;
  '--hero-pos-tablet': string;
  '--hero-pos-laptop': string;
  '--hero-pos-desktop': string;
};

const ANIMATION_CLASS_MAP: Record<HeroSlideAnimationStyle, string> = {
  fade: 'hero-anim-fade',
  'zoom-in': 'hero-anim-zoom-in',
  'zoom-out': 'hero-anim-zoom-out',
  'slide-horizontal': 'hero-anim-slide-horizontal',
  'ken-burns': 'hero-anim-ken-burns',
  parallax: 'hero-anim-parallax',
  crossfade: 'hero-anim-crossfade',
  reveal: 'hero-anim-reveal',
  drift: 'hero-anim-drift',
  'scale-opacity': 'hero-anim-scale-opacity',
};

const SWIPE_THRESHOLD_PX = 40;

/**
 * Estimates perceived luminance (0..255) on the left-to-center region of a loaded
 * same-origin hero slide so the botanical-white readability gradient adapts gently
 * without obscuring the background photography.
 */
function sampleSlideBrightness(img: HTMLImageElement): SlideBrightness {
  try {
    const canvas = document.createElement('canvas');
    const sampleW = 24;
    const sampleH = 16;
    canvas.width = sampleW;
    canvas.height = sampleH;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 'balanced';

    ctx.drawImage(img, 0, 0, sampleW, sampleH);
    // Focus luminance check on left 60% where the hero typography sits
    const data = ctx.getImageData(0, 0, Math.floor(sampleW * 0.6), sampleH).data;
    let totalLum = 0;
    const pixelCount = data.length / 4;
    for (let i = 0; i < data.length; i += 4) {
      totalLum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    }
    const avgLum = pixelCount > 0 ? totalLum / pixelCount : 150;
    if (avgLum >= 188) return 'bright';
    if (avgLum <= 108) return 'dark';
    return 'balanced';
  } catch {
    return 'balanced';
  }
}

export const AyurvedicHeroSplit: React.FC = () => {
  const { navigate } = useNavigation();
  const { startTour } = useWebsiteTour();
  const { isHindi } = useLanguage();

  const totalSlides = HERO_SLIDES.length; // Exactly 10 slides

  const [sliderState, setSliderState] = useState({
    activeIndex: 0,
    previousIndex: 0,
    transitionCount: 0,
    timerResetTick: 0,
  });
  const { activeIndex, previousIndex, transitionCount, timerResetTick } = sliderState;

  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});
  const [slideBrightness, setSlideBrightness] = useState<Record<number, SlideBrightness>>({});

  // Progressive slide mounting: start with Slide 1 & Slide 2 only so initial load stays light,
  // then mount adjacent/visited slides seamlessly ahead of transitions.
  const [mountedIndices, setMountedIndices] = useState<number[]>([0, 1]);
  const preloadedSrcsRef = useRef<Set<string>>(new Set([HERO_SLIDES[0]?.src].filter(Boolean)));

  // Touch swipe tracking refs (kept out of state to prevent re-renders during drag)
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchDeltaXRef = useRef<number>(0);
  const isHorizontalSwipeRef = useRef<boolean>(false);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      const normalizedIndex = ((targetIndex % totalSlides) + totalSlides) % totalSlides;
      setSliderState((prev) => {
        if (prev.activeIndex === normalizedIndex) {
          return { ...prev, timerResetTick: prev.timerResetTick + 1 };
        }
        return {
          activeIndex: normalizedIndex,
          previousIndex: prev.activeIndex,
          transitionCount: prev.transitionCount + 1,
          timerResetTick: prev.timerResetTick + 1,
        };
      });
    },
    [totalSlides]
  );

  const goToNext = useCallback(() => {
    setSliderState((prev) => ({
      activeIndex: (prev.activeIndex + 1) % totalSlides,
      previousIndex: prev.activeIndex,
      transitionCount: prev.transitionCount + 1,
      timerResetTick: prev.timerResetTick + 1,
    }));
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setSliderState((prev) => ({
      activeIndex: (prev.activeIndex - 1 + totalSlides) % totalSlides,
      previousIndex: prev.activeIndex,
      transitionCount: prev.transitionCount + 1,
      timerResetTick: prev.timerResetTick + 1,
    }));
  }, [totalSlides]);

  // Mandatory automatic infinite background slider:
  // Single chained timeout ensures autoplay starts immediately on mount,
  // advances every 4.5s through all 10 slides infinitely, never creates
  // duplicate intervals, and resets cleanly after any manual interaction.
  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setSliderState((prev) => ({
        activeIndex: (prev.activeIndex + 1) % totalSlides,
        previousIndex: prev.activeIndex,
        transitionCount: prev.transitionCount + 1,
        timerResetTick: prev.timerResetTick + 1,
      }));
    }, HERO_AUTOPLAY_INTERVAL_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [activeIndex, timerResetTick, totalSlides]);

  // Mount active & adjacent slides progressively and preload the upcoming slide once per unique URL
  useEffect(() => {
    const nextIdx = (activeIndex + 1) % totalSlides;
    const prevIdx = (activeIndex - 1 + totalSlides) % totalSlides;

    setMountedIndices((prev) => {
      const toAdd = [activeIndex, nextIdx, prevIdx].filter((i) => !prev.includes(i));
      return toAdd.length > 0 ? [...prev, ...toAdd] : prev;
    });

    const nextSlide = HERO_SLIDES[nextIdx];
    if (!nextSlide || failedSlides[nextSlide.id]) return;
    if (preloadedSrcsRef.current.has(nextSlide.src)) return;

    preloadedSrcsRef.current.add(nextSlide.src);
    const preloader = new Image();
    preloader.decoding = 'async';
    preloader.src = nextSlide.src;
  }, [activeIndex, totalSlides, failedSlides]);

  // Mobile & tablet touch swipe handlers
  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    touchDeltaXRef.current = 0;
    isHorizontalSwipeRef.current = false;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = e.touches[0].clientX - touchStartXRef.current;
    const dy = e.touches[0].clientY - touchStartYRef.current;

    if (!isHorizontalSwipeRef.current && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      isHorizontalSwipeRef.current = true;
    }
    if (isHorizontalSwipeRef.current) {
      touchDeltaXRef.current = dx;
    }
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (isHorizontalSwipeRef.current && Math.abs(touchDeltaXRef.current) >= SWIPE_THRESHOLD_PX) {
      if (touchDeltaXRef.current < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    touchDeltaXRef.current = 0;
    isHorizontalSwipeRef.current = false;
  }, [goToNext, goToPrev]);

  // Keyboard navigation on the hero carousel region
  const handleSliderKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      }
    },
    [goToNext, goToPrev, goToSlide, totalSlides]
  );

  const handleImageError = useCallback((slideId: number) => {
    setFailedSlides((prev) => (prev[slideId] ? prev : { ...prev, [slideId]: true }));
  }, []);

  const handleImageLoad = useCallback(
    (slideId: number, e: React.SyntheticEvent<HTMLImageElement>) => {
      setFailedSlides((prev) => {
        if (!prev[slideId]) return prev;
        const next = { ...prev };
        delete next[slideId];
        return next;
      });
      const detected = sampleSlideBrightness(e.currentTarget);
      setSlideBrightness((prev) => (prev[slideId] === detected ? prev : { ...prev, [slideId]: detected }));
    },
    []
  );

  const activeSlide = HERO_SLIDES[activeIndex];
  const activeSlideHasError = Boolean(failedSlides[activeSlide.id]);
  const initialToneBrightness: SlideBrightness =
    activeSlide.tone === 'bright'
      ? 'bright'
      : activeSlide.tone === 'rich'
        ? 'dark'
        : 'balanced';
  const currentBrightness: SlideBrightness = activeSlideHasError
    ? 'bright'
    : slideBrightness[activeSlide.id] || initialToneBrightness;

  // Responsive adaptive botanical-white directional overlay:
  // - Mobile: gentle full-width veil so text & buttons stay crisp over centered bottles
  // - Tablet/Laptop/Desktop: protective readability gradient behind the left typography column
  //   that fades cleanly to transparent over the right focal photography so products stay vibrant
  const adaptiveOverlayClasses =
    currentBrightness === 'bright'
      ? 'bg-gradient-to-b from-[#F9FFF5]/78 via-[#F9FFF5]/60 to-[#F9FFF5]/74 md:bg-gradient-to-r md:from-[#F9FFF5]/88 md:via-[#F9FFF5]/56 md:via-46% md:to-transparent dark:from-[#121713]/80 dark:via-[#121713]/58 dark:to-[#121713]/70 md:dark:from-[#121713]/86 md:dark:via-[#121713]/56 md:dark:to-transparent'
      : currentBrightness === 'dark'
        ? 'bg-gradient-to-b from-[#F9FFF5]/88 via-[#F9FFF5]/72 to-[#F9FFF5]/82 md:bg-gradient-to-r md:from-[#F9FFF5]/94 md:via-[#F9FFF5]/76 md:via-44% lg:via-[#F9FFF5]/70 lg:via-42% md:to-transparent md:to-74% dark:from-[#121713]/84 dark:via-[#121713]/66 dark:to-[#121713]/78 md:dark:from-[#121713]/90 md:dark:via-[#121713]/64 md:dark:via-44% md:dark:to-transparent md:dark:to-74%'
        : 'bg-gradient-to-b from-[#F9FFF5]/82 via-[#F9FFF5]/64 to-[#F9FFF5]/76 md:bg-gradient-to-r md:from-[#F9FFF5]/90 md:via-[#F9FFF5]/62 md:via-45% md:to-transparent md:to-72% dark:from-[#121713]/82 dark:via-[#121713]/60 dark:to-[#121713]/72 md:dark:from-[#121713]/88 md:dark:via-[#121713]/58 md:dark:to-transparent md:dark:to-72%';

  const trustHighlights = [
    {
      icon: Truck,
      title: isHindi ? 'संपूर्ण भारत में डिलीवरी' : 'Pan-India Delivery',
      subtitle: isHindi
        ? 'शिपिंग शुल्क आपके डिलीवरी स्थान पर निर्भर करता है'
        : 'Shipping charges calculated by delivery location at checkout',
    },
    {
      icon: Leaf,
      title: isHindi ? '100% शुद्ध वनौषधि घटक' : '100% Botanical Purity',
      subtitle: isHindi
        ? 'बिना किसी कृत्रिम तत्व के प्राकृतिक जड़ी-बूटियों से तैयार'
        : 'Carefully sourced whole herbs with no synthetic fillers',
    },
    {
      icon: ShieldCheck,
      title: isHindi ? 'बी.ए.एम.एस. वैद्य मार्गदर्शन' : 'B.A.M.S. Doctor Guidance',
      subtitle: isHindi
        ? 'अनुभवी आयुर्वेदिक चिकित्सकों की निगरानी में निर्मित'
        : 'Formulations overseen by qualified Ayurvedic physicians',
    },
    {
      icon: Award,
      title: isHindi ? 'शास्त्रीय निर्माण विधि' : 'Classical Formulations',
      subtitle: isHindi
        ? 'भावना, शोधन व पाक की पारंपरिक आयुर्वेदिक विधियाँ'
        : 'Crafted via traditional Bhavana, Shodhana & Paka methods',
    },
  ];

  const currentSlideNumber = String(activeIndex + 1).padStart(2, '0');
  const totalSlideNumber = String(totalSlides).padStart(2, '0');

  return (
    <section
      aria-label="Kanti Veda Hero Showcase"
      className="relative w-full border-b border-[#E2FAD3] dark:border-[#2E382F] bg-[#F9FFF5] dark:bg-[#121212]"
    >
      {/* ================================================================= */}
      {/* FULL-BACKGROUND 10-IMAGE AUTOMATIC HERO SLIDER STAGE              */}
      {/* Covers 100% width & height of the hero section behind all content */}
      {/* ================================================================= */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={
          isHindi
            ? 'कांतिवेदा 10-चित्र पूर्ण-पृष्ठभूमि स्वचालित स्लाइडर'
            : 'Kanti Veda 10-image full-background automatic hero slider'
        }
        tabIndex={0}
        onKeyDown={handleSliderKeyDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative w-full min-h-[580px] sm:min-h-[630px] lg:min-h-[690px] xl:min-h-[720px] flex flex-col justify-between overflow-hidden touch-pan-y focus-visible:outline-2 focus-visible:outline-[#87E64C] focus-visible:outline-offset-[-2px]"
      >
        {/* Screen-reader live region announcing active background slide */}
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {`Slide ${activeIndex + 1} of ${totalSlides}: ${isHindi ? activeSlide.altHi : activeSlide.alt}`}
        </span>

        {/* --------------------------------------------------------------- */}
        {/* LAYER 0: FULL-BLEED 10-IMAGE AUTOMATIC BACKGROUND SLIDES        */}
        {/* --------------------------------------------------------------- */}
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#F7FEF0] dark:bg-[#121713] select-none pointer-events-none">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const isPrevious = idx === previousIndex && previousIndex !== activeIndex;
            const isNext = idx === (activeIndex + 1) % totalSlides;
            const isMounted = mountedIndices.includes(idx) || isActive || isPrevious || isNext;
            const isPriority = isActive || isPrevious || isNext || idx === 0;
            const hasError = Boolean(failedSlides[slide.id]);
            const animClass = ANIMATION_CLASS_MAP[slide.animationStyle];

            const focalVars: HeroSlideCssVars = {
              '--hero-pos-mobile': slide.positions.mobile,
              '--hero-pos-tablet': slide.positions.tablet,
              '--hero-pos-laptop': slide.positions.laptop,
              '--hero-pos-desktop': slide.positions.desktop,
            };

            return (
              <div
                key={isActive ? `${slide.id}-active-${transitionCount}` : `${slide.id}-layer`}
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full overflow-hidden ${
                  isActive
                    ? `z-[2] opacity-100 ${animClass}`
                    : isPrevious
                      ? 'z-[1] opacity-100'
                      : 'z-0 opacity-0'
                }`}
              >
                {!hasError ? (
                  isMounted ? (
                    <>
                      {/* Seamless edge-to-edge ambient layer on laptop/desktop (hidden on mobile/tablet) */}
                      <img
                        src={slide.src}
                        alt=""
                        aria-hidden="true"
                        width={slide.width}
                        height={slide.height}
                        referrerPolicy="no-referrer"
                        loading={isPriority ? 'eager' : 'lazy'}
                        decoding="async"
                        draggable={false}
                        style={{
                          objectPosition: slide.ambientPosition || slide.positions.desktop,
                        }}
                        className="hero-slide-ambient"
                      />

                      {/* Crisp primary focal subject layer with per-slide responsive positioning */}
                      <div className="hero-slide-stage">
                        <img
                          src={slide.src}
                          alt={isHindi ? slide.altHi : slide.alt}
                          width={slide.width}
                          height={slide.height}
                          referrerPolicy="no-referrer"
                          loading={isPriority ? 'eager' : 'lazy'}
                          fetchPriority={idx === 0 ? 'high' : isNext ? 'auto' : 'low'}
                          decoding={idx === 0 ? 'sync' : 'async'}
                          draggable={false}
                          onLoad={(e) => handleImageLoad(slide.id, e)}
                          onError={() => handleImageError(slide.id)}
                          style={focalVars}
                          className="hero-slide-subject-img"
                        />
                      </div>
                    </>
                  ) : null
                ) : (
                  /* Graceful full-bleed light botanical backdrop if a slide image fails to load */
                  <div className="w-full h-full relative bg-gradient-to-br from-[#F7FEF0] via-[#FFFFFF] to-[#E2FAD3] dark:from-[#141C16] dark:via-[#172119] dark:to-[#111712]">
                    <div
                      className="absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full bg-[#E2FAD3]/80 dark:bg-[#87E64C]/8 blur-3xl"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute -bottom-24 left-[15%] w-[440px] h-[440px] rounded-full bg-[#87E64C]/12 dark:bg-[#87E64C]/5 blur-3xl"
                      aria-hidden="true"
                    />
                    <svg
                      viewBox="0 0 360 360"
                      fill="none"
                      aria-hidden="true"
                      className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[320px] sm:w-[400px] lg:w-[460px] h-auto text-[#24452D]/[0.07] dark:text-[#87E64C]/[0.08]"
                    >
                      <path
                        d="M52 308C64 196 154 94 294 52C270 186 184 282 52 308Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M52 308C134 218 208 142 294 52"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                      />
                      <path
                        d="M136 222C158 198 188 188 214 188M102 258C126 248 152 245 176 248M178 176C196 156 220 146 244 143"
                        stroke="currentColor"
                        strokeWidth="1.1"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* --------------------------------------------------------------- */}
        {/* LAYER 1: SUBTLE ADAPTIVE LIGHT BOTANICAL-WHITE READABILITY VEIL */}
        {/* Preserves crisp background visibility while keeping text clear  */}
        {/* --------------------------------------------------------------- */}
        <div
          className={`absolute inset-0 z-10 pointer-events-none transition-colors duration-500 ${adaptiveOverlayClasses}`}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#F9FFF5]/66 via-transparent via-30% to-[#F9FFF5]/16 dark:from-[#121713]/72 dark:via-transparent dark:via-30% dark:to-[#121713]/20"
          aria-hidden="true"
        />

        {/* --------------------------------------------------------------- */}
        {/* LAYER 2: FOREGROUND KANTI VEDA HERO CONTENT (ABOVE SLIDER)      */}
        {/* Full-width layout with branding, tagline, copy, CTAs & tour     */}
        {/* --------------------------------------------------------------- */}
        <div className="relative z-20 flex-1 flex items-center w-full">
          <div className="container mx-auto px-4 sm:px-6 md:px-16 lg:px-20 pt-14 sm:pt-16 lg:pt-20 pb-8 sm:pb-10">
            <div
              id="hero-brand-section"
              className="max-w-xl lg:max-w-[540px] xl:max-w-[560px] flex flex-col justify-center text-left space-y-5 scroll-mt-28"
            >
              {/* Unboxed Editorial Kicker */}
              <div
                className="animate-hero-fade-up flex items-center gap-3 text-xs font-bold tracking-[0.16em] uppercase text-[#24452D] dark:text-[#87E64C]"
                style={{ animationDelay: '0ms' }}
              >
                <span className="w-8 h-[2px] bg-[#87E64C] shrink-0" aria-hidden="true" />
                <span>
                  {isHindi ? 'प्रामाणिक शास्त्रीय आयुर्वेद' : 'Authentic Ayurvedic Heritage'}
                </span>
              </div>

              {/* Brand Name & Exact Tagline (distinct staggered entrances) */}
              <div className="space-y-2.5">
                <h1
                  className="animate-hero-fade-up text-[clamp(2.6rem,5.2vw,4.35rem)] font-serif font-bold text-[#24452D] dark:text-white tracking-tight leading-[1.05] text-balance drop-shadow-[0_1px_12px_rgba(255,255,255,0.65)] dark:drop-shadow-none"
                  style={{ animationDelay: '70ms' }}
                >
                  {isHindi ? 'कांतिवेदा' : 'KANTI VEDA'}
                </h1>

                <p
                  className="animate-hero-fade-up text-xl sm:text-2xl lg:text-[28px] font-serif italic text-[#24452D] dark:text-[#87E64C] font-semibold tracking-wide leading-snug"
                  style={{ animationDelay: '150ms' }}
                >
                  Ayurveda Ka Anmol Khazana.
                </p>
              </div>

              {/* Preserved Supporting Description */}
              <p
                className="animate-hero-fade-up text-sm sm:text-base text-[#24452D]/90 dark:text-[#E1ECE3] leading-[1.72] font-normal max-w-xl"
                style={{ animationDelay: '220ms' }}
              >
                {isHindi
                  ? 'प्रकृति और प्राचीन आयुर्वेदिक संहिताओं से प्रेरित शुद्ध वनौषधि योगों के माध्यम से समग्र दैनिक स्वास्थ्य का अनुभव करें। अनुभवी वैद्यों एवं बी.ए.एम.एस. चिकित्सकों के मार्गदर्शन में निर्मित।'
                  : 'Experience the timeless heritage of Indian Ayurveda through thoughtfully prepared classical herbal formulations—guided by experienced Acharyas and qualified B.A.M.S. doctors for everyday wellness.'}
              </p>

              {/* Unboxed Architectural Credential Line */}
              <div
                className="animate-hero-fade-up flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#24452D] dark:text-[#DCE9DE] border-y border-[#24452D]/15 dark:border-[#87E64C]/25 py-3 max-w-lg"
                style={{ animationDelay: '280ms' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#24452D] dark:text-[#87E64C] shrink-0" />
                  {isHindi ? 'बी.ए.एम.एस. डॉक्टरों द्वारा निर्देशित' : 'Guided by B.A.M.S. Doctors'}
                </span>
                <span className="text-[#87E64C]" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Leaf className="w-4 h-4 text-[#24452D] dark:text-[#87E64C] shrink-0" />
                  {isHindi ? '100% शुद्ध वनौषधि घटक' : '100% Botanical Ingredients'}
                </span>
              </div>

              {/* Primary & Secondary CTA Buttons */}
              <div
                className="animate-hero-fade-up pt-1 flex flex-row items-center gap-3 sm:gap-3.5 flex-wrap sm:flex-nowrap"
                style={{ animationDelay: '340ms' }}
              >
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] px-6 sm:px-7 rounded-xl bg-[#87E64C] text-[#24452D] font-bold text-xs sm:text-sm tracking-wide shadow-[0_12px_28px_-10px_rgba(36,69,45,0.35)] hover:bg-[#76D83B] hover:shadow-[0_18px_34px_-12px_rgba(36,69,45,0.42)] hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 active:scale-[0.99] transition-all duration-200 ease-out cursor-pointer select-none whitespace-nowrap group"
                >
                  <span>{isHindi ? 'औषधियाँ देखें' : 'Explore Products'}</span>
                  <ArrowRight className="w-4 h-4 text-[#24452D] group-hover:translate-x-1 transition-transform duration-200" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-12 sm:h-[52px] px-6 sm:px-7 rounded-xl bg-[#FFFFFF]/90 dark:bg-[#1A211B]/90 backdrop-blur-sm border-[1.5px] border-[#24452D] dark:border-[#87E64C] text-[#24452D] dark:text-[#87E64C] font-bold text-xs sm:text-sm tracking-wide hover:bg-[#24452D] dark:hover:bg-[#87E64C] hover:text-[#FFFFFF] dark:hover:text-[#121212] hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 active:scale-[0.99] transition-all duration-200 ease-out cursor-pointer select-none whitespace-nowrap group"
                >
                  <MessageSquare className="w-4 h-4 transition-transform duration-200 group-hover:scale-105" />
                  <span>{isHindi ? 'हमारी टीम से संपर्क करें' : 'Contact Our Team'}</span>
                </button>
              </div>

              {/* Preserved Guided Website Tour Link */}
              <div
                className="animate-hero-fade-up pt-0.5"
                style={{ animationDelay: '400ms' }}
              >
                <button
                  type="button"
                  onClick={startTour}
                  id="hero-tour-btn"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#24452D] dark:text-[#87E64C] hover:text-[#193220] dark:hover:text-[#A4F072] transition-colors duration-200 group cursor-pointer py-1"
                  aria-label="Take an interactive website tour of Kanti Veda"
                >
                  <Compass className="w-4 h-4 text-[#24452D] dark:text-[#87E64C] group-hover:rotate-45 transition-transform duration-300 ease-out" />
                  <span className="border-b border-[#24452D]/40 dark:border-[#87E64C]/45 group-hover:border-[#24452D] dark:group-hover:border-[#87E64C] pb-0.5">
                    {isHindi ? 'संवादात्मक वेबसाइट परिचय देखें' : 'Take a Guided Website Tour'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-75 group-hover:translate-x-0.5 transition-transform duration-200" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* --------------------------------------------------------------- */}
        {/* LAYER 3: DESKTOP LEFT / RIGHT ARROW CONTROLS                    */}
        {/* --------------------------------------------------------------- */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label={isHindi ? 'पिछली पृष्ठभूमि स्लाइड देखें' : 'Previous slide'}
          className="hidden md:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#FFFFFF]/88 dark:bg-[#19221B]/88 backdrop-blur-sm text-[#24452D] dark:text-[#F7FEF0] border border-[#E2FAD3] dark:border-[#2E3C31] shadow-[0_8px_22px_-6px_rgba(36,69,45,0.28)] items-center justify-center hover:bg-[#87E64C] hover:text-[#24452D] hover:border-[#87E64C] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={goToNext}
          aria-label={isHindi ? 'अगली पृष्ठभूमि स्लाइड देखें' : 'Next slide'}
          className="hidden md:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#FFFFFF]/88 dark:bg-[#19221B]/88 backdrop-blur-sm text-[#24452D] dark:text-[#F7FEF0] border border-[#E2FAD3] dark:border-[#2E3C31] shadow-[0_8px_22px_-6px_rgba(36,69,45,0.28)] items-center justify-center hover:bg-[#87E64C] hover:text-[#24452D] hover:border-[#87E64C] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* --------------------------------------------------------------- */}
        {/* LAYER 3: BOTTOM NAVIGATION BAR (10 DOTS, COUNTER & MOBILE NAV)  */}
        {/* --------------------------------------------------------------- */}
        <div className="relative z-20 w-full pb-6 sm:pb-7">
          <div className="container mx-auto px-4 sm:px-6 md:px-16 lg:px-20 flex items-center justify-between gap-4 flex-wrap">
            {/* All 10 Navigation Dots */}
            <div
              role="tablist"
              aria-label={isHindi ? 'स्लाइड चुनें' : 'Choose hero background slide'}
              className="flex items-center gap-1.5 sm:gap-2"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-current={isCurrent ? 'true' : undefined}
                    aria-label={
                      isHindi
                        ? `स्लाइड ${slide.id} पर जाएँ (कुल ${totalSlides})`
                        : `Go to slide ${slide.id} of ${totalSlides}`
                    }
                    onClick={() => goToSlide(idx)}
                    className="group py-2 px-0.5 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#87E64C] rounded-full"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ease-out ${
                        isCurrent
                          ? 'w-7 sm:w-9 bg-[#24452D] dark:bg-[#87E64C] shadow-xs'
                          : 'w-2 bg-[#24452D]/30 dark:bg-white/35 group-hover:bg-[#87E64C] dark:group-hover:bg-[#87E64C]/80'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right-side Slide Counter + Mobile Prev/Next Arrows */}
            <div className="flex items-center gap-3">
              <div className="text-xs font-bold tabular-nums tracking-wider text-[#24452D]/85 dark:text-[#CFE0D1] whitespace-nowrap shrink-0">
                <span className="text-[#24452D] dark:text-[#87E64C]">{currentSlideNumber}</span>
                <span className="mx-1 text-[#24452D]/40 dark:text-white/35">/</span>
                <span>{totalSlideNumber}</span>
              </div>

              {/* Mobile Arrow Controls (so arrows never overlap hero text on small screens) */}
              <div className="flex md:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label={isHindi ? 'पिछली स्लाइड' : 'Previous slide'}
                  className="w-10 h-10 rounded-full bg-[#FFFFFF]/90 dark:bg-[#19221B]/90 text-[#24452D] dark:text-[#F7FEF0] border border-[#E2FAD3] dark:border-[#2E3C31] shadow-sm flex items-center justify-center hover:bg-[#87E64C] hover:text-[#24452D] active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label={isHindi ? 'अगली स्लाइड' : 'Next slide'}
                  className="w-10 h-10 rounded-full bg-[#FFFFFF]/90 dark:bg-[#19221B]/90 text-[#24452D] dark:text-[#F7FEF0] border border-[#E2FAD3] dark:border-[#2E3C31] shadow-sm flex items-center justify-center hover:bg-[#87E64C] hover:text-[#24452D] active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Autoplay Progress Bar along Bottom Edge of Full-Background Hero */}
        <div
          className="absolute bottom-0 inset-x-0 z-30 h-[3px] bg-[#24452D]/12 dark:bg-white/10 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div
            key={`progress-${activeIndex}-${timerResetTick}`}
            className="h-full w-full bg-[#87E64C] hero-progress-bar"
          />
        </div>
      </div>

      {/* ================================================================= */}
      {/* ARCHITECTURAL HAIRLINE-DIVIDED TRUST BAR BELOW HERO CANVAS        */}
      {/* ================================================================= */}
      <div className="w-full bg-[#FFFFFF] dark:bg-[#161B17] border-t border-[#E2FAD3] dark:border-[#2E382F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E2FAD3] dark:divide-[#2E382F]">
            {trustHighlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <ScrollReveal
                  key={idx}
                  variant="fade-up"
                  delay={idx * 90}
                  className="group flex items-start gap-3.5 py-4 sm:py-3 lg:py-1 sm:px-4 first:sm:pl-0 last:lg:pr-0 transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E2FAD3]/75 dark:bg-[#1E2A21] border border-[#E2FAD3] dark:border-[#2E3E31] text-[#24452D] dark:text-[#87E64C] group-hover:bg-[#24452D] dark:group-hover:bg-[#87E64C] group-hover:text-[#87E64C] dark:group-hover:text-[#121212] group-hover:scale-105 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-[13px] font-bold font-sans text-[#24452D] dark:text-white tracking-normal">
                      {item.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#24452D]/75 dark:text-[#A3B1A5] mt-0.5 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
