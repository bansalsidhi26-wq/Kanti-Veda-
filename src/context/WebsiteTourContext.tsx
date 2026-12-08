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
  titleHi?: string;
  subtitleHi?: string;
  descriptionHi?: string;
  actionHintHi?: string;
  highlightNameHi?: string;
}

export const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    stepNumber: 1,
    title: 'Welcome to Kanti Veda',
    subtitle: '“Ayurveda ka anmol khazana”',
    description: 'Welcome to Kantiveda Ayurved! We take authentic Ayurvedic wisdom to every home with classical herbal formulations, doctor-guided care, and natural remedies.',
    titleHi: 'कांतिवेदा आयुर्वेद में आपका स्वागत है',
    subtitleHi: '“Ayurveda ka anmol khazana”',
    descriptionHi: 'कांतिवेदा आयुर्वेद में आपका हार्दिक स्वागत है! हम शास्त्रीय आयुर्वेदिक औषधियों, विशेषज्ञ वैद्यों के मार्गदर्शन और प्राकृतिक उपचारों के माध्यम से प्रामाणिक आयुर्वेद को घर-घर पहुंचाते हैं।',
    targetSelector: '#hero-brand-section',
    preferredPosition: 'bottom',
    actionHint: 'Start your journey through our classical herbal healthcare store.',
    actionHintHi: 'हमारे शास्त्रीय हर्बल स्वास्थ्य स्टोर का अवलोकन शुरू करें।',
    highlightName: 'Brand Introduction',
    highlightNameHi: 'ब्रांड परिचय',
  },
  {
    id: 'navigation',
    stepNumber: 2,
    title: 'Main Navigation Bar',
    subtitle: 'Explore Website Sections',
    description: 'Use the second header row to quickly browse Home, Categories, Wellness, Immunity, New Arrivals, Quality Standards, About Us, and Contact.',
    titleHi: 'मुख्य नेविगेशन बार',
    subtitleHi: 'वेबसाइट के अनुभाग देखें',
    descriptionHi: 'होम, श्रेणियां, वेलनेस, इम्युनिटी, नए उत्पाद, गुणवत्ता मानक, हमारे बारे में और संपर्क पृष्ठों पर तुरंत जाने के लिए हेडर की दूसरी पंक्ति का उपयोग करें।',
    targetSelector: '#header-nav-row',
    preferredPosition: 'bottom',
    actionHint: 'Hover or click any category to view its specialized sub-sections.',
    actionHintHi: 'विस्तृत उप-श्रेणियों को देखने के लिए किसी भी श्रेणी पर क्लिक करें।',
    highlightName: 'Two-Row Navigation Menu',
    highlightNameHi: 'दो-पंक्ति मेनू',
  },
  {
    id: 'search',
    stepNumber: 3,
    title: 'Smart Product Search',
    subtitle: 'Find Herbs & Formulations',
    description: 'Looking for a specific herb, oil, tablet, or health benefit? Type keywords like "Ashwagandha", "Oil", "Bhasma", or "Digestion" for instant live suggestions.',
    titleHi: 'स्मार्ट उत्पाद खोज',
    subtitleHi: 'औषधियां व उत्पाद खोजें',
    descriptionHi: 'क्या आप किसी विशिष्ट जड़ी-बूटी, तेल, वटी या स्वास्थ्य लाभ की तलाश में हैं? तुरंत सुझाव पाने के लिए "अश्वगंधा", "तेल", "भस्म" या "पाचन" लिखें।',
    targetSelector: '#header-search-bar',
    preferredPosition: 'bottom',
    actionHint: 'Search live by classical name, botanical ingredient, or category.',
    actionHintHi: 'शास्त्रीय नाम, वानस्पतिक घटक या श्रेणी के अनुसार लाइव खोजें।',
    highlightName: 'Search Bar',
    highlightNameHi: 'सर्च बार',
  },
  {
    id: 'account',
    stepNumber: 4,
    title: 'Customer Account & Login',
    subtitle: 'Manage Your Orders',
    description: 'Access your secure profile, view order tracking status, save multiple delivery addresses across India, and manage personal wellness preferences.',
    titleHi: 'ग्राहक खाता व लॉगिन',
    subtitleHi: 'अपने ऑर्डर प्रबंधित करें',
    descriptionHi: 'अपनी सुरक्षित प्रोफ़ाइल तक पहुंचें, ऑर्डर ट्रैकिंग स्थिति देखें, भारत भर में डिलीवरी पते सहेजें और स्वास्थ्य प्राथमिकताओं को संभालें।',
    targetSelector: '#header-account-btn',
    preferredPosition: 'bottom',
    actionHint: 'Click anytime to view recent orders and delivery updates.',
    actionHintHi: 'हाल के ऑर्डर और डिलीवरी स्थिति देखने के लिए कभी भी क्लिक करें।',
    highlightName: 'Login & Account Portal',
    highlightNameHi: 'खाता पोर्टल',
  },
  {
    id: 'wishlist',
    stepNumber: 5,
    title: 'Ayurvedic Wishlist',
    subtitle: 'Save Your Favorites',
    description: 'Save formulations you want to consider later. Your saved herbal oils, rasayanas, and churnas stay stored safely in your personal Wishlist.',
    titleHi: 'आयुर्वेदिक विशलिस्ट',
    subtitleHi: 'पसंदीदा औषधियां सहेजें',
    descriptionHi: 'जिन उत्पादों को आप बाद में ऑर्डर करना चाहते हैं, उन्हें सहेजें। आपके चुने हुए तेल, रसायन और चूर्ण आपकी व्यक्तिगत विशलिस्ट में सुरक्षित रहते हैं।',
    targetSelector: '#header-wishlist-btn',
    preferredPosition: 'bottom',
    actionHint: 'Your saved items are always one click away.',
    actionHintHi: 'आपकी पसंदीदा वस्तुएं केवल एक क्लिक की दूरी पर हैं।',
    highlightName: 'Wishlist',
    highlightNameHi: 'विशलिस्ट',
  },
  {
    id: 'cart',
    stepNumber: 6,
    title: 'Shopping Cart',
    subtitle: 'Review Selections & Checkout Summary',
    description: 'Review your selected formulations, apply promo codes, and proceed to checkout. Shipping charges depend on your delivery location. The applicable shipping charges will be calculated and displayed at checkout.',
    titleHi: 'शॉपिंग कार्ट (बैग)',
    subtitleHi: 'चयनित उत्पाद व चेकआउट सारांश',
    descriptionHi: 'अपने चयनित उत्पादों की समीक्षा करें, कूपन लागू करें और चेकआउट पर जाएं। शिपिंग शुल्क आपके डिलीवरी स्थान पर निर्भर करता है। लागू शिपिंग शुल्क चेकआउट के समय गणना कर दिखाया जाएगा।',
    targetSelector: '#header-cart-btn',
    preferredPosition: 'bottom',
    actionHint: 'Live badge shows total items currently in your bag.',
    actionHintHi: 'लाइव बैज बैग में मौजूद कुल वस्तुओं को दर्शाता है।',
    highlightName: 'Shopping Cart',
    highlightNameHi: 'शॉपिंग कार्ट',
  },
  {
    id: 'categories',
    stepNumber: 7,
    title: 'Shop by Category',
    subtitle: '13 Official Ayurvedic Categories',
    description: 'Browse all 13 authentic categories: Patent, Gold Preparations, Bhasma & Pishti, Qupipakva, Ras-Rasayan, Bati-Goli, Loh-Mandur, Parpati, Churna, Single Herbs Powder, Aveleh Pak, Ark, and Ashava-Arishta.',
    titleHi: 'श्रेणी अनुसार खरीदारी',
    subtitleHi: '13 प्रामाणिक आयुर्वेदिक श्रेणियाँ',
    descriptionHi: 'कांतिवेदा की सभी 13 प्रामाणिक आयुर्वेदिक श्रेणियों का अन्वेषण करें—पेटेंट, स्वर्ण योग, भस्म एवं पिष्टी, कूपीपक्व, रस-रसायन, वटी-गोली, लौह-मण्डूर, पर्पटी, चूर्ण, एकल जड़ी-बूटी चूर्ण, अवलेह पाक, अर्क और आसव-अरिष्ट।',
    targetSelector: '#home-categories-section',
    preferredPosition: 'top',
    actionHint: 'Click any category card to open Shop with that category selected.',
    actionHintHi: 'उसका पूरा संग्रह देखने के लिए किसी भी श्रेणी कार्ड पर क्लिक करें।',
    highlightName: 'All 13 Categories',
    highlightNameHi: 'सभी 13 श्रेणियाँ',
  },
  {
    id: 'wellness-immunity',
    stepNumber: 8,
    title: 'Wellness and Immunity',
    subtitle: 'Targeted Health Disciplines',
    description: 'Dedicated sections for Ojas (Immunity), Agni (Digestion), Vitality, and Joint Mobility formulated with pure, time-tested botanicals.',
    titleHi: 'वेलनेस और इम्युनिटी',
    subtitleHi: 'लक्षित स्वास्थ्य संतुलन',
    descriptionHi: 'ओजस (प्रतिरोधक क्षमता), अग्नि (पाचन), जीवन शक्ति और जोड़ों की गतिशीलता के लिए शुद्ध, परीक्षित वानस्पतिक औषधियां।',
    targetSelector: '#home-botanical-section',
    preferredPosition: 'top',
    actionHint: 'Learn about whole-herb cofactors that restore balance.',
    actionHintHi: 'संतुलन बहाल करने वाले प्राकृतिक वानस्पतिक घटकों के बारे में जानें।',
    highlightName: 'Wellness & Immunity',
    highlightNameHi: 'वेलनेस व इम्युनिटी',
  },
  {
    id: 'new-arrivals',
    stepNumber: 9,
    title: 'New Arrivals & Featured Formulations',
    subtitle: 'Doctor-Guided Recipes',
    description: 'Explore newly released herbal oils, kwaths, and churnas crafted under the guidance of experienced Ayurveda Acharyas and B.A.M.S. doctors.',
    titleHi: 'नवीनतम उत्पाद व प्रमुख औषधियां',
    subtitleHi: 'वैद्यों द्वारा निर्देशित निर्माण',
    descriptionHi: 'अनुभवी आयुर्वेद आचार्यों और बी.ए.एम.एस. डॉक्टरों के मार्गदर्शन में तैयार किए गए नए हर्बल तेल, क्वाथ और चूर्ण देखें।',
    targetSelector: '#home-featured-products',
    preferredPosition: 'top',
    actionHint: 'Check out real herbal formulations with pricing and quick view.',
    actionHintHi: 'वास्तविक हर्बल फॉर्मूलेशन को मूल्य और त्वरित विवरण के साथ देखें।',
    highlightName: 'Featured Products & New Arrivals',
    highlightNameHi: 'प्रमुख उत्पाद व नवीनताएं',
  },
  {
    id: 'quality',
    stepNumber: 10,
    title: 'Quality You Can Trust',
    subtitle: 'Botanical Purity & Lab Consistency',
    description: 'Discover our uncompromising standards: botanical species verification, doctor supervision, heavy metal screening, and hygienic classical preparation.',
    titleHi: 'विश्वास योग्य गुणवत्ता',
    subtitleHi: 'वानस्पतिक शुद्धता व प्रयोगशाला परीक्षण',
    descriptionHi: 'हमारे कठोर मानक: वानस्पतिक प्रजाति सत्यापन, डॉक्टर निगरानी, भारी धातु परीक्षण और स्वच्छ शास्त्रीय निर्माण विधि।',
    targetSelector: '#home-quality-section',
    preferredPosition: 'top',
    actionHint: 'Read our lab evaluation parameters and quality promise.',
    actionHintHi: 'हमारे प्रयोगशाला मूल्यांकन पैरामीटर और गुणवत्ता वादे को पढ़ें।',
    highlightName: 'Quality Standards',
    highlightNameHi: 'गुणवत्ता मानक',
  },
  {
    id: 'about-us',
    stepNumber: 11,
    title: 'About Kanti Veda',
    subtitle: 'Our Vision & Heritage',
    description: 'Learn the story behind Kantiveda Ayurved, our mission of “Taking Ayurveda to Every Home”, and our adherence to authentic Samhita traditions.',
    titleHi: 'कांतिवेदा के बारे में',
    subtitleHi: 'हमारा दृष्टिकोण व विरासत',
    descriptionHi: 'कांतिवेदा आयुर्वेद की कहानी, “हर घर आयुर्वेद” का हमारा संकल्प और प्रामाणिक संहिता परंपराओं के प्रति हमारी निष्ठा के बारे में जानें।',
    targetSelector: '#home-about-section',
    preferredPosition: 'top',
    actionHint: 'Read our brand philosophy and heritage statement.',
    actionHintHi: 'हमारा ब्रांड दर्शन और विरासत वक्तव्य पढ़ें।',
    highlightName: 'About Us Heritage',
    highlightNameHi: 'हमारी विरासत',
  },
  {
    id: 'contact',
    stepNumber: 12,
    title: 'Contact Customer Support',
    subtitle: 'Direct WhatsApp & Phone Support',
    description: 'Need advice on an Ayurvedic product or order assistance? Contact our team directly via Phone (+91 9896565400), WhatsApp, Instagram, or Email.',
    titleHi: 'ग्राहक सेवा से संपर्क करें',
    subtitleHi: 'सीधा व्हाट्सएप व फोन परामर्श',
    descriptionHi: 'किसी उत्पाद पर सलाह या ऑर्डर सहायता चाहिए? फोन (+91 9896565400), व्हाट्सएप, इंस्टाग्राम या ईमेल द्वारा हमारी टीम से सीधे संपर्क करें।',
    targetSelector: '#home-faq-contact-section',
    preferredPosition: 'top',
    actionHint: 'Real customer support reachable through multiple channels.',
    actionHintHi: 'कई चैनलों के माध्यम से वास्तविक ग्राहक सेवा उपलब्ध है।',
    highlightName: 'Contact & Support',
    highlightNameHi: 'संपर्क व सहायता',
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
