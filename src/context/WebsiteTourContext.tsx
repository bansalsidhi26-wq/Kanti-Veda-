import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigation } from './NavigationContext';

export interface TourStep {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  targetSelector: string;
  preferredPosition: 'bottom' | 'top' | 'left' | 'right' | 'center';
  actionHint?: string;
  highlightName: string;
}

export const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    stepNumber: 1,
    title: 'Welcome to Kanti Veda',
    subtitle: '“Ayurved Ka Anmol Khazana”',
    description: 'Welcome to Kantiveda Ayurved! We take authentic Ayurvedic wisdom to every home with classical herbal formulations, doctor-guided care, and natural remedies.',
    targetSelector: '#hero-brand-section',
    preferredPosition: 'bottom',
    actionHint: 'Start your journey through our classical herbal healthcare store.',
    highlightName: 'Brand Introduction'
  },
  {
    id: 'navigation',
    stepNumber: 2,
    title: 'Main Navigation Bar',
    subtitle: 'Explore Website Sections',
    description: 'Use the second header row to quickly browse Home, Categories, Wellness, Immunity, New Arrivals, Quality Standards, About Us, and Contact.',
    targetSelector: '#header-nav-row',
    preferredPosition: 'bottom',
    actionHint: 'Hover or click any category to view its specialized sub-sections.',
    highlightName: 'Two-Row Navigation Menu'
  },
  {
    id: 'search',
    stepNumber: 3,
    title: 'Smart Product Search',
    subtitle: 'Find Herbs & Formulations',
    description: 'Looking for a specific herb, oil, tablet, or health benefit? Type keywords like "Ashwagandha", "Oil", "Bhasma", or "Digestion" for instant live suggestions.',
    targetSelector: '#header-search-bar',
    preferredPosition: 'bottom',
    actionHint: 'Search live by classical name, botanical ingredient, or category.',
    highlightName: 'Search Bar'
  },
  {
    id: 'account',
    stepNumber: 4,
    title: 'Customer Account & Login',
    subtitle: 'Manage Your Orders',
    description: 'Access your secure profile, view order tracking status, save multiple delivery addresses across India, and manage personal wellness preferences.',
    targetSelector: '#header-account-btn',
    preferredPosition: 'bottom',
    actionHint: 'Click anytime to view recent orders and delivery updates.',
    highlightName: 'Login & Account Portal'
  },
  {
    id: 'wishlist',
    stepNumber: 5,
    title: 'Ayurvedic Wishlist',
    subtitle: 'Save Your Favorites',
    description: 'Save formulations you want to consider later. Your saved herbal oils, rasayanas, and churnas stay stored safely in your personal Wishlist.',
    targetSelector: '#header-wishlist-btn',
    preferredPosition: 'bottom',
    actionHint: 'Your saved items are always one click away.',
    highlightName: 'Wishlist'
  },
  {
    id: 'cart',
    stepNumber: 6,
    title: 'Shopping Cart',
    subtitle: 'Review Selections & Free Shipping',
    description: 'Review your selected formulations, apply coupons, and track free delivery thresholds (Free Shipping on orders above ₹999).',
    targetSelector: '#header-cart-btn',
    preferredPosition: 'bottom',
    actionHint: 'Live badge shows total items currently in your bag.',
    highlightName: 'Shopping Cart'
  },
  {
    id: 'categories',
    stepNumber: 7,
    title: 'Shop by Category',
    subtitle: 'Classical Ayurvedic Dosage Forms',
    description: 'Browse our 8 classical Samhita preparations: Granules, Bhasma, Guggulu, Loh, Mandur, Parpati, Pure Herbs, and Bati.',
    targetSelector: '#home-categories-section',
    preferredPosition: 'top',
    actionHint: 'Click any category card to open its dedicated collection.',
    highlightName: 'Classical 8 Categories'
  },
  {
    id: 'wellness-immunity',
    stepNumber: 8,
    title: 'Wellness and Immunity',
    subtitle: 'Targeted Health Disciplines',
    description: 'Dedicated sections for Ojas (Immunity), Agni (Digestion), Vitality, and Joint Mobility formulated with pure, time-tested botanicals.',
    targetSelector: '#home-botanical-section',
    preferredPosition: 'top',
    actionHint: 'Learn about whole-herb cofactors that restore balance.',
    highlightName: 'Wellness & Immunity'
  },
  {
    id: 'new-arrivals',
    stepNumber: 9,
    title: 'New Arrivals & Featured Formulations',
    subtitle: 'Doctor-Guided Recipes',
    description: 'Explore newly released herbal oils, kwaths, and churnas crafted under the guidance of experienced Ayurveda Acharyas and B.A.M.S. doctors.',
    targetSelector: '#home-featured-products',
    preferredPosition: 'top',
    actionHint: 'Check out real herbal formulations with pricing and quick view.',
    highlightName: 'Featured Products & New Arrivals'
  },
  {
    id: 'quality',
    stepNumber: 10,
    title: 'Quality You Can Trust',
    subtitle: 'Botanical Purity & Lab Consistency',
    description: 'Discover our uncompromising standards: botanical species verification, doctor supervision, heavy metal screening, and hygienic classical preparation.',
    targetSelector: '#home-quality-section',
    preferredPosition: 'top',
    actionHint: 'Read our lab evaluation parameters and quality promise.',
    highlightName: 'Quality Standards'
  },
  {
    id: 'about-us',
    stepNumber: 11,
    title: 'About Kanti Veda',
    subtitle: 'Our Vision & Heritage',
    description: 'Learn the story behind Kantiveda Ayurved, our mission of “Taking Ayurveda to Every Home”, and our adherence to authentic Samhita traditions.',
    targetSelector: '#home-about-section',
    preferredPosition: 'top',
    actionHint: 'Read our brand philosophy and heritage statement.',
    highlightName: 'About Us Heritage'
  },
  {
    id: 'contact',
    stepNumber: 12,
    title: 'Contact Customer Support',
    subtitle: 'Direct WhatsApp & Phone Support',
    description: 'Need advice on an Ayurvedic product or order assistance? Contact our team directly via Phone (+91 98965656400), WhatsApp, Instagram, or Email.',
    targetSelector: '#home-faq-contact-section',
    preferredPosition: 'top',
    actionHint: 'Real customer support reachable through multiple channels.',
    highlightName: 'Contact & Support'
  }
];

interface WebsiteTourContextType {
  isTourOpen: boolean;
  currentStepIndex: number;
  currentStep: TourStep;
  totalSteps: number;
  startTour: () => void;
  nextStep: () => void;
  prevStep: () => void;
  skipTour: () => void;
  goToStep: (index: number) => void;
}

const WebsiteTourContext = createContext<WebsiteTourContextType | undefined>(undefined);

export const WebsiteTourProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const { currentPath, navigate } = useNavigation();

  const totalSteps = TOUR_STEPS.length;
  const currentStep = TOUR_STEPS[currentStepIndex] || TOUR_STEPS[0];

  const startTour = useCallback(() => {
    // If user is not on homepage, navigate to homepage first so all elements exist
    if (currentPath !== '/') {
      navigate('/');
    }
    setCurrentStepIndex(0);
    setIsTourOpen(true);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath, navigate]);

  const nextStep = useCallback(() => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      // Completed last step
      setIsTourOpen(false);
    }
  }, [currentStepIndex, totalSteps]);

  const prevStep = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  }, [currentStepIndex]);

  const skipTour = useCallback(() => {
    setIsTourOpen(false);
  }, []);

  const goToStep = useCallback((index: number) => {
    if (index >= 0 && index < totalSteps) {
      setCurrentStepIndex(index);
    }
  }, [totalSteps]);

  // Handle keyboard navigation: Right/Left arrows and Escape
  useEffect(() => {
    if (!isTourOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        skipTour();
      } else if (e.key === 'ArrowRight') {
        nextStep();
      } else if (e.key === 'ArrowLeft') {
        prevStep();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTourOpen, nextStep, prevStep, skipTour]);

  return (
    <WebsiteTourContext.Provider
      value={{
        isTourOpen,
        currentStepIndex,
        currentStep,
        totalSteps,
        startTour,
        nextStep,
        prevStep,
        skipTour,
        goToStep,
      }}
    >
      {children}
    </WebsiteTourContext.Provider>
  );
};

export const useWebsiteTour = () => {
  const context = useContext(WebsiteTourContext);
  if (!context) {
    throw new Error('useWebsiteTour must be used within a WebsiteTourProvider');
  }
  return context;
};
