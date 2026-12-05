export type HeroSlideAnimationStyle =
  | 'fade'
  | 'zoom-in'
  | 'zoom-out'
  | 'slide-horizontal'
  | 'ken-burns'
  | 'parallax'
  | 'crossfade'
  | 'reveal'
  | 'drift'
  | 'scale-opacity';

export interface HeroSlidePositions {
  /** Focal position for mobile viewports (< 768px) */
  mobile: string;
  /** Focal position for tablet viewports (768px - 1023px) */
  tablet: string;
  /** Focal position for laptop viewports (1024px - 1279px) */
  laptop: string;
  /** Focal position for desktop viewports (>= 1280px) */
  desktop: string;
}

export type HeroSlideTone = 'bright' | 'balanced' | 'rich';

export interface HeroSlide {
  id: number;
  src: string;
  alt: string;
  altHi: string;
  animationStyle: HeroSlideAnimationStyle;
  /** Fallback CSS object-position */
  objectPosition?: string;
  /** Individually tuned responsive focal positions per breakpoint */
  positions: HeroSlidePositions;
  /** Intrinsic image dimensions to prevent layout shifts */
  width: number;
  height: number;
  /** Visual brightness profile for initial adaptive overlay before luminance check */
  tone: HeroSlideTone;
  /** Subtle ambient backdrop alignment for wide desktop screens */
  ambientPosition?: string;
}

/** Autoplay slide duration in milliseconds (4.5 seconds — within 4–5s range) */
export const HERO_AUTOPLAY_INTERVAL_MS = 4500;

/**
 * Kanti Veda Homepage Hero Slider Configuration — Exactly 10 Uploaded Images.
 *
 * Each slide has individually calibrated focal positions for desktop, laptop,
 * tablet, and mobile so the main product bottle, herbs, and subjects remain
 * cleanly framed without distortion or awkward cropping across all viewports.
 *
 * All 10 slides play automatically in exact order (1 -> 10 -> 1 infinitely)
 * with 10 distinct subtle cinematic transitions.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    src: '/Images/hero/slide-01.webp',
    alt: 'Kanti Veda Madhu-Meh Veda Ayurvedic Formulation — Hero Slide 1',
    altHi: 'कांतिवेदा मधुमेह-वेद आयुर्वेदिक औषधि — स्लाइड 1',
    animationStyle: 'fade',
    objectPosition: '50% 51%',
    positions: {
      mobile: '50% 50%',
      tablet: '58% 50%',
      laptop: '50% 51%',
      desktop: '50% 51%',
    },
    width: 1116,
    height: 2000,
    tone: 'rich',
    ambientPosition: '35% 48%',
  },
  {
    id: 2,
    src: '/Images/hero/slide-02.webp',
    alt: 'Kanti Veda Najlantak Rasayan Doctor-Guided Ayurvedic Formulation — Hero Slide 2',
    altHi: 'कांतिवेदा नजलांतक रसायन वैद्य निर्देशित औषधि — स्लाइड 2',
    animationStyle: 'zoom-in',
    objectPosition: '46% 52%',
    positions: {
      mobile: '48% 58%',
      tablet: '46% 55%',
      laptop: '46% 53%',
      desktop: '46% 52%',
    },
    width: 1024,
    height: 1024,
    tone: 'bright',
    ambientPosition: '28% 36%',
  },
  {
    id: 3,
    src: '/Images/hero/slide-03.webp',
    alt: 'Kanti Veda Stress Veda Ayurvedic Calmness Formulation — Hero Slide 3',
    altHi: 'कांतिवेदा स्ट्रेस वेदा आयुर्वेदिक औषधि — स्लाइड 3',
    animationStyle: 'zoom-out',
    objectPosition: '52% 48%',
    positions: {
      mobile: '52% 48%',
      tablet: '56% 47%',
      laptop: '52% 48%',
      desktop: '52% 48%',
    },
    width: 1116,
    height: 2000,
    tone: 'rich',
    ambientPosition: '35% 46%',
  },
  {
    id: 4,
    src: '/Images/hero/slide-04.webp',
    alt: 'Kanti Veda Roop Sudha Rasayan Ayurvedic Formulation — Hero Slide 4',
    altHi: 'कांतिवेदा रूप सुधा रसायन आयुर्वेदिक औषधि — स्लाइड 4',
    animationStyle: 'slide-horizontal',
    objectPosition: '50% 49%',
    positions: {
      mobile: '50% 49%',
      tablet: '55% 48%',
      laptop: '50% 49%',
      desktop: '50% 49%',
    },
    width: 1116,
    height: 2000,
    tone: 'rich',
    ambientPosition: '32% 48%',
  },
  {
    id: 5,
    src: '/Images/hero/slide-05.webp',
    alt: 'Kanti Veda Slim Kanti Ayurvedic Formulation — Hero Slide 5',
    altHi: 'कांतिवेदा स्लिम कांति आयुर्वेदिक औषधि — स्लाइड 5',
    animationStyle: 'ken-burns',
    objectPosition: '51% 56%',
    positions: {
      mobile: '51% 55%',
      tablet: '56% 55%',
      laptop: '51% 56%',
      desktop: '51% 56%',
    },
    width: 1116,
    height: 2000,
    tone: 'rich',
    ambientPosition: '35% 54%',
  },
  {
    id: 6,
    // Reuses slide-01.webp (identical asset) to avoid duplicate network downloads
    src: '/Images/hero/slide-01.webp',
    alt: 'Kanti Veda Madhu-Meh Veda Ayurvedic Formulation — Hero Slide 6',
    altHi: 'कांतिवेदा मधुमेह-वेद आयुर्वेदिक औषधि — स्लाइड 6',
    animationStyle: 'parallax',
    objectPosition: '50% 54%',
    positions: {
      mobile: '50% 53%',
      tablet: '58% 53%',
      laptop: '50% 54%',
      desktop: '50% 54%',
    },
    width: 1116,
    height: 2000,
    tone: 'rich',
    ambientPosition: '40% 52%',
  },
  {
    id: 7,
    src: '/Images/hero/slide-07.webp',
    alt: 'Kanti Veda Pylodev D.S. Tablets Ayurvedic Formulation — Hero Slide 7',
    altHi: 'कांतिवेदा पायलोदेव डी.एस. टैबलेट्स आयुर्वेदिक औषधि — स्लाइड 7',
    animationStyle: 'crossfade',
    objectPosition: '50% 45%',
    positions: {
      mobile: '50% 46%',
      tablet: '52% 45%',
      laptop: '50% 45%',
      desktop: '50% 45%',
    },
    width: 1116,
    height: 2000,
    tone: 'balanced',
    ambientPosition: '30% 40%',
  },
  {
    id: 8,
    src: '/Images/hero/slide-08.webp',
    alt: 'Kanti Veda Dev Ortho Granules Ayurvedic Formulation — Hero Slide 8',
    altHi: 'कांतिवेदा देव ऑर्थो ग्रैन्यूल्स आयुर्वेदिक औषधि — स्लाइड 8',
    animationStyle: 'reveal',
    objectPosition: '51% 53%',
    positions: {
      mobile: '51% 52%',
      tablet: '56% 52%',
      laptop: '51% 53%',
      desktop: '51% 53%',
    },
    width: 1116,
    height: 2000,
    tone: 'rich',
    ambientPosition: '35% 50%',
  },
  {
    id: 9,
    src: '/Images/hero/slide-09.webp',
    alt: 'Kanti Veda Neuro Kanti Tablets Ayurvedic Formulation — Hero Slide 9',
    altHi: 'कांतिवेदा न्यूरो कांति टैबलेट्स आयुर्वेदिक औषधि — स्लाइड 9',
    animationStyle: 'drift',
    objectPosition: '50% 53%',
    positions: {
      mobile: '50% 52%',
      tablet: '56% 52%',
      laptop: '50% 53%',
      desktop: '50% 53%',
    },
    width: 1116,
    height: 2000,
    tone: 'rich',
    ambientPosition: '35% 50%',
  },
  {
    id: 10,
    src: '/Images/hero/slide-10.webp',
    alt: 'Kanti Veda Psoro Veda Ayurvedic Formulation — Hero Slide 10',
    altHi: 'कांतिवेदा सोरो वेदा आयुर्वेदिक औषधि — स्लाइड 10',
    animationStyle: 'scale-opacity',
    objectPosition: '51% 53%',
    positions: {
      mobile: '51% 52%',
      tablet: '56% 52%',
      laptop: '51% 53%',
      desktop: '51% 53%',
    },
    width: 1116,
    height: 2000,
    tone: 'rich',
    ambientPosition: '35% 50%',
  },
];
