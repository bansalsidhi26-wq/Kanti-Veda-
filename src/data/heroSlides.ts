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

export interface HeroSlide {
  id: number;
  src: string;
  alt: string;
  altHi: string;
  animationStyle: HeroSlideAnimationStyle;
  objectPosition?: string;
}

/** Autoplay slide duration in milliseconds (4.5 seconds — within 4–5s range) */
export const HERO_AUTOPLAY_INTERVAL_MS = 4500;

/**
 * Kanti Veda Homepage Hero Slider Configuration — Exactly 10 Uploaded Images.
 *
 * HOW TO CONNECT YOUR 10 UPLOADED HERO IMAGES:
 * Place your 10 manually uploaded images in `public/Images/hero/` named
 * `slide-01.jpg` through `slide-10.jpg` (or update the `src` paths below
 * to match your exact filenames, e.g. `.png` or `.webp`).
 *
 * All 10 slides play automatically in exact order (1 -> 10 -> 1 infinitely)
 * with 10 distinct subtle cinematic transitions.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    src: '/Images/hero/slide-01.png',
    alt: 'Kanti Veda Madhu-Meh Veda Ayurvedic Formulation — Hero Slide 1',
    altHi: 'कांतिवेदा मधुमेह-वेद आयुर्वेदिक औषधि — स्लाइड 1',
    animationStyle: 'fade',
    objectPosition: 'center 52%',
  },
  {
    id: 2,
    src: '/Images/hero/slide-02.jpg',
    alt: 'Kanti Veda Pure Botanical Formulations — Hero Slide 2',
    altHi: 'कांतिवेदा शुद्ध वनौषधि योग — स्लाइड 2',
    animationStyle: 'zoom-in',
    objectPosition: 'center center',
  },
  {
    id: 3,
    src: '/Images/hero/slide-03.jpg',
    alt: 'Kanti Veda Classical Samhita Wisdom — Hero Slide 3',
    altHi: 'कांतिवेदा शास्त्रीय आयुर्वेद ज्ञान — स्लाइड 3',
    animationStyle: 'zoom-out',
    objectPosition: 'center center',
  },
  {
    id: 4,
    src: '/Images/hero/slide-04.jpg',
    alt: 'Kanti Veda Doctor-Guided Wellness — Hero Slide 4',
    altHi: 'कांतिवेदा वैद्य निर्देशित स्वास्थ्य — स्लाइड 4',
    animationStyle: 'slide-horizontal',
    objectPosition: 'center center',
  },
  {
    id: 5,
    src: '/Images/hero/slide-05.jpg',
    alt: 'Kanti Veda Natural Whole Herbs — Hero Slide 5',
    altHi: 'कांतिवेदा प्राकृतिक जड़ी-बूटियाँ — स्लाइड 5',
    animationStyle: 'ken-burns',
    objectPosition: 'center center',
  },
  {
    id: 6,
    src: '/Images/hero/slide-06.jpg',
    alt: 'Kanti Veda Holistic Daily Balance — Hero Slide 6',
    altHi: 'कांतिवेदा समग्र दैनिक संतुलन — स्लाइड 6',
    animationStyle: 'parallax',
    objectPosition: 'center center',
  },
  {
    id: 7,
    src: '/Images/hero/slide-07.jpg',
    alt: 'Kanti Veda Traditional Preparation — Hero Slide 7',
    altHi: 'कांतिवेदा पारंपरिक निर्माण विधि — स्लाइड 7',
    animationStyle: 'crossfade',
    objectPosition: 'center center',
  },
  {
    id: 8,
    src: '/Images/hero/slide-08.jpg',
    alt: 'Kanti Veda Authentic Ayurvedic Remedies — Hero Slide 8',
    altHi: 'कांतिवेदा प्रामाणिक आयुर्वेदिक औषधियाँ — स्लाइड 8',
    animationStyle: 'reveal',
    objectPosition: 'center center',
  },
  {
    id: 9,
    src: '/Images/hero/slide-09.jpg',
    alt: 'Kanti Veda Purity and Quality Assurance — Hero Slide 9',
    altHi: 'कांतिवेदा शुद्धता एवं गुणवत्ता मानक — स्लाइड 9',
    animationStyle: 'drift',
    objectPosition: 'center center',
  },
  {
    id: 10,
    src: '/Images/hero/slide-10.jpg',
    alt: 'Kanti Veda Ayurveda Ka Anmol Khazana — Hero Slide 10',
    altHi: 'कांतिवेदा आयुर्वेद का अनमोल खज़ाना — स्लाइड 10',
    animationStyle: 'scale-opacity',
    objectPosition: 'center center',
  },
];
