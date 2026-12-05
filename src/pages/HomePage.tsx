import React, { useMemo, useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { useCatalog } from '../context/CatalogContext';
import { BLOG_ARTICLES, BRAND_INFO } from '../data/catalog';
import { AyurvedicHeroSplit } from '../components/home/AyurvedicHeroSplit';
import { ProductCard } from '../components/shop/ProductCard';
import { FaqSection } from '../components/home/FaqSection';
import { FeaturedIngredientsSection } from '../components/home/FeaturedIngredientsSection';
import { ShopByConcernSection } from '../components/home/ShopByConcernSection';
import { FreshHerbsSection } from '../components/home/FreshHerbsSection';
import { CustomerReviewsSection } from '../components/common/CustomerReviewsSection';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { subscribeNewsletter } from '../services/reviewsService';
import { buildSafeImageSrc } from '../utils/productImage';
import qualityApothecaryImg from '../assets/images/ayurvedic_quality_apothecary_1796047337112.jpg';
import heritageStoryImg from '../assets/images/ayurvedic_heritage_story_1796047338263.jpg';
import knowledgeBotanicalImg from '../assets/images/ayurvedic_botanical_knowledge_1793990321179.jpg';
import {
  ArrowRight,
  CheckCircle2,
  Leaf,
  Sparkles,
  ShieldCheck,
  Compass,
  Send,
  Flame,
  Zap,
  Layers,
  CircleDot,
  Clock,
  FlaskConical,
  Stethoscope,
  Droplets,
  BookOpen,
  HeartHandshake,
  Award,
  Loader2,
  Calendar,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { navigate } = useNavigation();
  const { isHindi, getCategoryName, getCategoryTagline, getProductName } = useLanguage();
  const { products, categories } = useCatalog();

  // Best Sellers Filter Tab
  const [bestSellerTab, setBestSellerTab] = useState<'all' | 'bati' | 'granules' | 'herbs'>('all');

  // Image fallback states
  const [qualityImgError, setQualityImgError] = useState(false);
  const [heritageImgError, setHeritageImgError] = useState(false);
  const [knowledgeImgError, setKnowledgeImgError] = useState(false);

  // Newsletter Form State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  // Curated best-seller products based on selected tab
  const filteredBestSellers = useMemo(() => {
    return products
      .filter((p) => {
        if (bestSellerTab === 'all') return p.bestseller || p.featured;
        if (bestSellerTab === 'bati') return p.category === 'Bati' || p.category === 'Tablets';
        if (bestSellerTab === 'granules') return p.category === 'Granules' || p.category === 'Churnas';
        if (bestSellerTab === 'herbs') return p.category === 'Pure Herbs' || p.category === 'Bhasma';
        return true;
      })
      .slice(0, 8);
  }, [products, bestSellerTab]);

  // New Arrivals — highlight newest catalog entries (prioritizing recently added items at tail of catalog)
  const newArrivals = useMemo(() => {
    if (products.length <= 4) return products;
    const prioritySlugs = [
      'detox-veda-tablet',
      'ashwagandha-powder',
      'atibala-powder',
      'badi-harad-powder',
    ];
    const prioritized = prioritySlugs
      .map((slug) => products.find((p) => p.slug === slug))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));

    if (prioritized.length >= 4) {
      return prioritized.slice(0, 4);
    }
    return [...products].slice(-4).reverse();
  }, [products]);

  // 5 Exact Brand-Supported Pillars: Why Choose Kanti Veda?
  const whyChoosePillars = [
    {
      num: '01',
      icon: BookOpen,
      title: isHindi
        ? 'पारंपरिक आयुर्वेदिक ज्ञान से प्रेरित'
        : 'Inspired by Traditional Ayurvedic Knowledge',
      desc: isHindi
        ? 'चरक एवं शार्ङ्गधर संहिता की शास्त्रीय परंपरा का सम्मान करते हुए प्रत्येक योग तैयार किया जाता है।'
        : 'Rooted in classical Samhita principles and time-honored Indian botanical traditions adapted thoughtfully for everyday households.',
    },
    {
      num: '02',
      icon: Leaf,
      title: isHindi ? 'सावधानीपूर्वक चयनित जड़ी-बूटियाँ' : 'Carefully Selected Ingredients',
      desc: isHindi
        ? 'अश्वगंधा, आंवला, ब्राह्मी और शतावरी जैसी प्रत्येक वनस्पति की पहचान व गुणवत्ता पर पूरा ध्यान।'
        : 'Every raw herb and botanical extract is selected with close attention to botanical authenticity, aroma, and natural integrity.',
    },
    {
      num: '03',
      icon: FlaskConical,
      title: isHindi ? 'गुणवत्ता-केंद्रित निर्माण' : 'Quality-Focused Manufacturing',
      desc: isHindi
        ? 'स्वच्छ, अनुशासित एवं मानकीकृत प्रक्रियाओं के साथ प्रत्येक बैच का सावधानीपूर्वक निर्माण।'
        : 'Prepared through clean, disciplined handling and standardized processes designed to preserve herbal freshness.',
    },
    {
      num: '04',
      icon: Award,
      title: isHindi ? 'उत्पाद एकरूपता के प्रति प्रतिबद्धता' : 'Commitment to Product Consistency',
      desc: isHindi
        ? 'प्रत्येक पैक में समान बनावट, स्पष्ट मात्रा और सुरक्षित सीलबंद पैकेजिंग का भरोसा।'
        : 'Dependable batch-to-batch uniformity, transparent pack sizes, and secure sealed packaging across our entire catalog.',
    },
    {
      num: '05',
      icon: HeartHandshake,
      title: isHindi ? 'ग्राहक-केंद्रित सहायता' : 'Customer-Focused Support',
      desc: isHindi
        ? 'सीधे व्हाट्सएप (+91 9896565400) और फोन पर हमारी टीम से पारदर्शी ऑर्डर पुष्टि व मार्गदर्शन।'
        : 'Personal order confirmation, transparent pricing, and direct human guidance on WhatsApp (+91 9896565400) and phone.',
    },
  ];

  // 4-Stage Quality Assurance Protocol
  const qualityStages = [
    {
      step: '01',
      icon: Leaf,
      title: isHindi ? 'कच्ची वनौषधियों का सूक्ष्म चयन' : 'Botanical Verification & Sourcing',
      desc: isHindi
        ? 'प्रत्येक कच्ची जड़ी-बूटी—अश्वगंधा, आंवला, शल्लकी व गुड़मार—की सही प्रजाति, सुगंध और शुद्धता की जांच की जाती है।'
        : 'Every raw herb—from Ashwagandha and Amla to Shallaki and Gudmar—is inspected for authentic species, aroma, and harvest quality.',
    },
    {
      step: '02',
      icon: Flame,
      title: isHindi ? 'शास्त्रीय शोधन एवं भावना संस्कार' : 'Classical Shodhana & Bhavana',
      desc: isHindi
        ? 'चरक एवं शार्ङ्गधर संहिता के सिद्धांतों के अनुसार शोधन, भावना और पाक प्रक्रियाओं का निष्ठापूर्वक पालन।'
        : 'Prepared in fidelity to Charaka and Sharangadhara Samhita traditions—honoring Shodhana purification and multi-stage Bhavana trituration.',
    },
    {
      step: '03',
      icon: FlaskConical,
      title: isHindi ? 'बैच शुद्धता एवं स्वच्छता परीक्षण' : 'Batch Purity & Hygiene Checks',
      desc: isHindi
        ? 'प्रत्येक बैच में नमी, एकरूपता, स्वच्छ पैकेजिंग और कृत्रिम तत्वों की अनुपस्थिति का नियमित मूल्यांकन किया जाता है।'
        : 'Every batch undergoes disciplined checks for moisture balance, clean-room hygiene, consistency, and zero undisclosed synthetic fillers.',
    },
    {
      step: '04',
      icon: Stethoscope,
      title: isHindi ? 'बी.ए.एम.एस. चिकित्सकों की देखरेख' : 'B.A.M.S. Physician Oversight',
      desc: isHindi
        ? 'अनुभवी आयुर्वेद आचार्यों व योग्य बी.ए.एम.एस. वैद्यों के मार्गदर्शन में योग निर्माण एवं जिम्मेदार ग्राहक परामर्श।'
        : 'Formulated under qualified B.A.M.S. doctor supervision, backed by transparent ingredient disclosure and direct team support.',
    },
  ];

  // 3-Step WhatsApp Ordering Flow
  const whatsappSteps = [
    {
      num: '01',
      title: isHindi ? 'अपनी औषधियाँ चुनें' : 'Select Formulations',
      desc: isHindi
        ? 'किसी भी उत्पाद पर "व्हाट्सएप ऑर्डर" क्लिक करें या बैग में अनेक उत्पाद जोड़ें।'
        : 'Tap “WhatsApp Order” on any product card or build your full basket in the Shopping Bag.',
    },
    {
      num: '02',
      title: isHindi ? 'तैयार संदेश भेजें' : 'Send Pre-Filled Message',
      desc: isHindi
        ? 'आपका ऑर्डर विवरण स्वतः +91 9896565400 पर व्हाट्सएप चैट में खुल जाता है।'
        : 'Your selected items, quantities, and totals open automatically in WhatsApp to +91 9896565400.',
    },
    {
      num: '03',
      title: isHindi ? 'पुष्टि एवं भारत-व्यापी डिलीवरी' : 'Direct Confirmation & Dispatch',
      desc: isHindi
        ? 'हमारी टीम तुरंत पुष्टि करती है; ₹999 या अधिक के ऑर्डर पर मुफ़्त डिलीवरी।'
        : 'Our team confirms your order personally with transparent payment details and free shipping on ₹999+.',
    },
  ];

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus('error');
      setNewsletterMessage(
        isHindi ? 'कृपया एक वैध ईमेल पता दर्ज करें।' : 'Please provide a valid email address.'
      );
      return;
    }
    if (!newsletterConsent) {
      setNewsletterStatus('error');
      setNewsletterMessage(
        isHindi
          ? 'कृपया वेलनेस बुलेटिन प्राप्त करने हेतु सहमति दें।'
          : 'Please accept consent to receive wellness newsletters.'
      );
      return;
    }

    setNewsletterSubmitting(true);
    try {
      const result = await subscribeNewsletter(trimmed);
      setNewsletterStatus('success');
      setNewsletterMessage(
        isHindi
          ? 'कांतिवेदा आयुर्वेद बुलेटिन की सदस्यता लेने के लिए धन्यवाद।'
          : result.message
      );
      setNewsletterEmail('');
      setNewsletterConsent(false);
    } catch (err: any) {
      setNewsletterStatus('error');
      setNewsletterMessage(
        err?.message || (isHindi ? 'सदस्यता सहेजने में त्रुटि हुई।' : 'Unable to save subscription right now.')
      );
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* ========================================================================= */}
      {/* 1. EXISTING HERO BACKGROUND SLIDER (PRESERVED UNTOUCHED)                  */}
      {/* ========================================================================= */}
      <AyurvedicHeroSplit />

      {/* ========================================================================= */}
      {/* 2. SHORT BRAND INTRODUCTION                                               */}
      {/* ========================================================================= */}
      <section
        aria-label="Brand Introduction"
        className="container mx-auto px-4 sm:px-6"
      >
        <ScrollReveal
          variant="fade-up"
          className="rounded-3xl bg-[#F7FEF0] dark:bg-[#1B231A] border border-[#E2FAD3] dark:border-[#2E3C2B] px-6 py-10 sm:px-12 sm:py-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#293B27] dark:text-[#87E64C] flex items-center gap-2">
                <span className="w-6 h-[2px] bg-[#87E64C]" aria-hidden="true" />
                <span>{isHindi ? 'कांतिवेदा आयुर्वेद परिचय' : 'Welcome to Kanti Veda'}</span>
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white leading-tight">
                {isHindi
                  ? 'कांतिवेदा — आयुर्वेद का अनमोल खजाना'
                  : 'Kanti Veda — Ayurveda ka Anmol Khazana'}
              </h2>
              <p className="text-sm sm:text-base text-[#3A4D38] dark:text-[#C9D8C5] leading-relaxed max-w-3xl">
                {isHindi
                  ? 'कांतिवेदा आयुर्वेद भारतीय शास्त्रीय परंपरा के प्रामाणिक हर्बल चूर्ण, वटी, ग्रैन्यूल्स और रसायन योगों को आधुनिक परिवारों के दैनिक जीवन तक पहुँचाने के लिए समर्पित है। हमारा विश्वास सरलता, पारदर्शिता और प्रकृति-सम्मत गुणवत्ता में है।'
                  : 'Rooted in the vision of “Taking Ayurveda to Every Home,” Kanti Veda brings together classical Ayurvedic preparations and pure single-herb powders crafted with disciplined quality, transparent packaging, and warm personal customer care.'}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="w-full sm:w-auto lg:w-full max-w-xs px-6 py-3.5 rounded-xl bg-[#293B27] hover:bg-[#374E34] dark:bg-[#87E64C] dark:hover:bg-[#77d63d] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{isHindi ? 'सभी उत्पाद देखें' : 'Explore Full Catalog'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/about-us')}
                className="w-full sm:w-auto lg:w-full max-w-xs px-6 py-3 rounded-xl bg-white dark:bg-[#222B21] border border-[#DCEACC] dark:border-[#324230] hover:border-[#293B27] dark:hover:border-[#87E64C] text-[#293B27] dark:text-[#D4E4CF] text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{isHindi ? 'हमारे बारे में जानें' : 'Our Heritage & Vision'}</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ========================================================================= */}
      {/* 2B. SHOP BY CONCERN (4 Botanical Wellness Cards)                          */}
      {/* ========================================================================= */}
      <ShopByConcernSection />

      {/* ========================================================================= */}
      {/* 3. SHOP BY CATEGORY                                                       */}
      {/* ========================================================================= */}
      <section id="home-categories-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
        <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-4">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
              <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
              <span>{isHindi ? 'शास्त्रीय आयुर्वेदिक योग' : 'Classical Ayurvedic Dosage Forms'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white mt-2">
              {isHindi ? 'श्रेणी अनुसार उत्पाद खोजें' : 'Shop by Category'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] mt-1.5 max-w-2xl">
              {isHindi
                ? `पारंपरिक संहिताओं के अनुसार तैयार ${categories.length} प्रामाणिक आयुर्वेदिक श्रेणियों का अन्वेषण करें।`
                : `Explore ${categories.length} authentic Ayurvedic dosage categories crafted according to classical Samhita traditions.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="mt-4 md:mt-0 text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:underline inline-flex items-center gap-1.5 group cursor-pointer self-start md:self-auto transition-colors"
          >
            <span>{isHindi ? 'सभी श्रेणियाँ देखें' : 'Explore all categories'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </ScrollReveal>

        <ScrollReveal variant="line-reveal" delay={80} className="h-px w-full bg-[#E2FAD3] dark:bg-[#2E382F] mb-9" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat, index) => {
            const catProducts = products.filter(
              (p) => p.categorySlug === cat.slug || p.category === cat.name
            );
            const sampleNames = catProducts
              .slice(0, 2)
              .map((p) => getProductName(p))
              .join(' · ');
            const productTotal = catProducts.length;

            const renderIcon = () => {
              switch (cat.slug) {
                case 'granules':
                  return <Sparkles className="w-5 h-5" />;
                case 'bhasma':
                case 'rasayan':
                  return <Flame className="w-5 h-5" />;
                case 'guggulu':
                  return <ShieldCheck className="w-5 h-5" />;
                case 'loh':
                  return <Zap className="w-5 h-5" />;
                case 'mandur':
                  return <Compass className="w-5 h-5" />;
                case 'syrup':
                  return <Droplets className="w-5 h-5" />;
                case 'parpati':
                  return <Layers className="w-5 h-5" />;
                case 'pure-herbs':
                  return <Leaf className="w-5 h-5" />;
                case 'tablets':
                case 'bati':
                  return <CircleDot className="w-5 h-5" />;
                default:
                  return <Leaf className="w-5 h-5" />;
              }
            };

            return (
              <ScrollReveal
                key={cat.id}
                variant="fade-up"
                delay={(index % 4) * 80}
                className="h-full"
              >
                <div
                  onClick={() => navigate(`/categories/${cat.slug}`)}
                  className="group relative h-full p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] hover:border-[#293B27]/45 dark:hover:border-[#87E64C]/75 hover:shadow-[0_20px_42px_-20px_rgba(41,59,39,0.22)] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#F7FEF0] dark:bg-[#19201A] border border-[#E2FAD3] dark:border-[#2E3C31] group-hover:bg-[#293B27] dark:group-hover:bg-[#87E64C] text-[#293B27] dark:text-[#87E64C] group-hover:text-[#87E64C] dark:group-hover:text-[#1F1F1F] flex items-center justify-center transition-all duration-250">
                        {renderIcon()}
                      </div>
                      <span className="text-[11px] font-bold tracking-widest text-[#94A896] dark:text-[#5C6B5E] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#F5F5F5] group-hover:text-[#1F1F1F] dark:group-hover:text-[#87E64C] transition-colors leading-snug">
                      {getCategoryName(cat)}
                    </h3>

                    <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] line-clamp-2 mt-1.5 leading-relaxed">
                      {getCategoryTagline(cat)}
                    </p>

                    {sampleNames && (
                      <p className="text-[11px] text-[#6B7E6D] dark:text-[#88998B] mt-3 pt-2.5 border-t border-dashed border-[#E2FAD3] dark:border-[#2F3730] line-clamp-1">
                        {sampleNames}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E2FAD3] dark:border-[#343B35] flex items-center justify-between text-xs font-semibold">
                    <span className="text-[11px] font-semibold text-[#556857] dark:text-[#A3B1A5] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] tabular-nums transition-colors">
                      {productTotal}{' '}
                      {isHindi ? 'उत्पाद' : productTotal === 1 ? 'Formulation' : 'Formulations'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#293B27] dark:text-[#87E64C] font-bold">
                      <span className="text-[11px]">{isHindi ? 'देखें' : 'Explore'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. BESTSELLING PRODUCTS + DIRECT WHATSAPP ORDERING STRIP                  */}
      {/* ========================================================================= */}
      <section id="home-featured-products" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
              <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
              <span>{isHindi ? 'समय-परीक्षित शास्त्रीय योग' : 'Time-Tested Formulations'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white mt-2">
              {isHindi ? 'सर्वाधिक लोकप्रिय उत्पाद' : 'Bestselling Products'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] mt-1.5">
              {isHindi
                ? 'अनुभवी आयुर्वेद आचार्यों एवं योग्य बी.ए.एम.एस. वैद्यों के मार्गदर्शन में तैयार शुद्ध औषधियां।'
                : 'Prepared under the guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors.'}
            </p>
          </ScrollReveal>

          {/* Segmented Quick Filter Tabs */}
          <ScrollReveal variant="fade" delay={100} className="mt-4 md:mt-0">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F7FEF0] dark:bg-[#1A1E1B] border border-[#E2FAD3] dark:border-[#343B35] overflow-x-auto max-w-full [scrollbar-width:none]">
              {[
                { id: 'all' as const, label: isHindi ? 'सभी लोकप्रिय' : 'All Best Sellers' },
                { id: 'bati' as const, label: isHindi ? 'गोलियाँ एवं वटी' : 'Tablets' },
                { id: 'granules' as const, label: isHindi ? 'ग्रैन्यूल्स व चूर्ण' : 'Granules' },
                { id: 'herbs' as const, label: isHindi ? 'भस्म व शुद्ध जड़ी-बूटियाँ' : 'Pure Herbs & Bhasma' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBestSellerTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    bestSellerTab === tab.id
                      ? 'bg-[#293B27] text-white dark:bg-[#87E64C] dark:text-[#1F1F1F] shadow-2xs'
                      : 'text-[#3B4E3E] dark:text-[#CFE0D1] hover:text-[#293B27] dark:hover:text-[#87E64C]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="line-reveal" delay={80} className="h-px w-full bg-[#E2FAD3] dark:bg-[#2E382F] mb-7" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBestSellers.map((product, idx) => (
            <ScrollReveal
              key={`${bestSellerTab}-${product.id}`}
              variant="fade-up"
              delay={(idx % 4) * 80}
              className="h-full"
            >
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="fade-up" delay={80} className="mt-9 text-center">
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold tracking-wider uppercase hover:bg-[#374E34] dark:hover:bg-[#78d73d] transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer group"
          >
            <span>{isHindi ? 'सम्पूर्ण कैटलॉग देखें' : 'View Complete Catalog'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </ScrollReveal>

        {/* Direct WhatsApp Ordering Concierge Strip */}
        <ScrollReveal variant="zoom-subtle" className="mt-12 rounded-2xl bg-[#F7FEF0] dark:bg-[#191F1A] border border-[#E2FAD3] dark:border-[#2E3C31] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E2FAD3] dark:border-[#2E3C31]">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#293B27] dark:text-[#87E64C]">
                <WhatsAppIcon className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
                <span>{isHindi ? 'सरल एवं सीधा व्हाट्सएप ऑर्डरिंग' : 'Direct WhatsApp Ordering'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#293B27] dark:text-white">
                {isHindi
                  ? '3 आसान चरणों में सीधे व्हाट्सएप पर ऑर्डर करें'
                  : 'Personal, Transparent Ordering in 3 Simple Steps'}
              </h3>
              <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5]">
                {isHindi
                  ? 'कोई जटिल चेकआउट नहीं। आधिकारिक व्हाट्सएप (+91 9896565400) पर सीधे हमारी टीम से जुड़ें।'
                  : 'No complicated checkout hurdles. Order directly with our dedicated care team on official WhatsApp (+91 9896565400).'}
              </p>
            </div>
            <a
              href={BRAND_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold tracking-wide hover:bg-[#374E34] dark:hover:bg-[#78d73d] hover:-translate-y-0.5 transition-all duration-200 hover:shadow-md shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#87E64C] dark:text-[#1F1F1F]" />
              <span>{isHindi ? 'व्हाट्सएप पर चैट करें (+91 9896565400)' : 'Order or Inquire on WhatsApp'}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            {whatsappSteps.map((step, idx) => (
              <ScrollReveal
                key={step.num}
                variant="fade-up"
                delay={idx * 90}
                className="flex items-start gap-3.5"
              >
                <span className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums leading-none pt-0.5">
                  {step.num}
                </span>
                <div>
                  <h4 className="text-sm font-bold font-sans text-[#1F1F1F] dark:text-white">
                    {step.title}
                  </h4>
                  <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ========================================================================= */}
      {/* 5. NEW ARRIVALS                                                           */}
      {/* ========================================================================= */}
      <section
        id="home-new-arrivals"
        className="py-16 sm:py-20 bg-[#F7FEF0] dark:bg-[#182017] border-y border-[#E2FAD3] dark:border-[#2C3A2A] scroll-mt-24"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
                <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
                <span>{isHindi ? 'नवीनतम आयुर्वेदिक संग्रह' : 'Fresh Additions to Our Apothecary'}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white mt-2">
                {isHindi ? 'नए उत्पाद (New Arrivals)' : 'New Arrivals'}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] mt-1.5 max-w-2xl">
                {isHindi
                  ? 'हमारे संग्रह में हाल ही में शामिल हुए शुद्ध एकल-जड़ी-बूटी चूर्ण एवं विशिष्ट आयुर्वेदिक योग।'
                  : 'Discover our newest single-herb botanical powders and specialized formulations added to the Kanti Veda collection.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/new-arrivals')}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#293B27] dark:text-[#87E64C] hover:underline self-start md:self-auto cursor-pointer group"
            >
              <span>{isHindi ? 'सभी नए उत्पाद देखें' : 'View All New Arrivals'}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product, idx) => (
              <ScrollReveal
                key={`new-${product.id}`}
                variant="fade-up"
                delay={idx * 80}
                className="h-full"
              >
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. WHY CHOOSE KANTI VEDA? (5 Brand-Supported Pillars)                     */}
      {/* ========================================================================= */}
      <section id="home-why-choose" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
        <ScrollReveal variant="fade-up" className="max-w-3xl mb-10 space-y-2">
          <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
            <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
            <span>{isHindi ? 'हमारी पहचान एवं मूल्य' : 'The Kanti Veda Difference'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white">
            {isHindi ? 'कांतिवेदा क्यों चुनें?' : 'Why Choose Kanti Veda?'}
          </h2>
          <p className="text-sm text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
            {isHindi
              ? 'पाँच मूल स्तंभ जो हमारे हर उत्पाद और ग्राहक संबंध का मार्गदर्शन करते हैं।'
              : 'Five foundational commitments that guide every formulation we prepare and every household we serve.'}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {whyChoosePillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <ScrollReveal
                key={pillar.num}
                variant="fade-up"
                delay={idx * 75}
                className="h-full"
              >
                <div className="h-full p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] hover:border-[#87E64C] hover:shadow-[0_16px_32px_-18px_rgba(41,59,39,0.2)] transition-all duration-300 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#F7FEF0] dark:bg-[#19201A] border border-[#E2FAD3] dark:border-[#2E3C31] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center">
                        <IconComponent className="w-4.5 h-4.5" />
                      </div>
                      <span className="text-[11px] font-bold text-[#94A896] dark:text-[#5C6B5E] tabular-nums">
                        {pillar.num}
                      </span>
                    </div>
                    <h3 className="text-[15px] font-serif font-bold text-[#293B27] dark:text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. OUR AYURVEDIC PHILOSOPHY (Deep Botanical Green #293B27)                */}
      {/* ========================================================================= */}
      <section className="bg-[#293B27] text-[#F7FEF0] py-16 sm:py-24 px-4 sm:px-6 border-y border-[#364D34]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Philosophy Copy */}
            <ScrollReveal variant="slide-left" className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase text-[#87E64C]">
                <span className="w-6 h-[2px] bg-[#87E64C]" aria-hidden="true" />
                <span>{isHindi ? 'हमारा आयुर्वेदिक दर्शन' : 'Our Ayurvedic Philosophy'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
                {isHindi ? '“हर घर तक आयुर्वेद पहुँचाना”' : '“Taking Ayurveda to Every Home”'}
              </h2>

              <p className="text-lg font-serif italic text-[#87E64C] font-semibold">
                “Ayurveda ka Anmol Khazana”
              </p>

              <p className="text-sm text-[#D7E6D9] leading-relaxed">
                {isHindi
                  ? 'आयुर्वेद केवल औषधि नहीं, बल्कि संतुलित जीवनशैली, त्रिदोष साम्य (वात, पित्त, कफ) और प्रकृति के साथ सामंजस्य का शाश्वत विज्ञान है। कांतिवेदा आयुर्वेद बिना किसी अतिशयोक्तिपूर्ण दावे के प्रामाणिक और पारदर्शी वनस्पति योग प्रस्तुत करता है।'
                  : 'Classical Ayurveda views well-being as a living harmony of Tridosha (Vata, Pitta, Kapha), steady Agni (digestive balance), and mindful daily routine. Kanti Veda honors this heritage by crafting authentic herbal formulations without exaggerated promises.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-[13px] text-[#DFECE1]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#87E64C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white block">
                      {isHindi ? 'पारंपरिक आयुर्वेदिक ज्ञान' : 'Traditional Ayurvedic Wisdom'}
                    </strong>
                    {isHindi
                      ? 'शास्त्रीय संहिता अनुपातों और समग्र संतुलन का सम्मान।'
                      : 'Rooted in classical Samhita principles and holistic balance.'}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#87E64C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white block">
                      {isHindi ? 'आधुनिक गुणवत्ता मानक' : 'Modern Quality Standards'}
                    </strong>
                    {isHindi
                      ? 'स्वच्छ, मानकीकृत और सुरक्षित निर्माण प्रक्रियाएँ।'
                      : 'Disciplined hygiene, consistency checks, and standardized craft.'}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#87E64C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white block">
                      {isHindi ? 'भारतीय उपमहाद्वीप से वनौषधि चयन' : 'Indian Subcontinent Sourcing'}
                    </strong>
                    {isHindi
                      ? 'पारंपरिक क्षेत्रों से सावधानीपूर्वक चयनित प्राकृतिक जड़ी-बूटियाँ।'
                      : 'Botanicals sourced carefully across India’s native growing regions.'}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#87E64C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white block">
                      {isHindi ? 'गुणवत्ता एवं ग्राहक विश्वास' : 'Quality & Customer Trust'}
                    </strong>
                    {isHindi
                      ? 'पारदर्शी पैकेजिंग, मुफ़्त डिलीवरी (₹999+) और सीधा व्हाट्सएप सहयोग।'
                      : 'Transparent packaging, natural formulations, and personal support.'}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/about-us')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#78d73d] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
                >
                  <span>{isHindi ? 'हमारे बारे में और जानें' : 'Learn More'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#F7FEF0]/30 text-[#F7FEF0] font-semibold text-xs hover:bg-white/10 transition-all duration-200 cursor-pointer"
                >
                  <span>{isHindi ? 'हमारी टीम से मिलें' : 'Speak With Our Team'}</span>
                </button>
              </div>
            </ScrollReveal>

            {/* Right Heritage Photography */}
            <ScrollReveal variant="image-reveal" delay={120} className="lg:col-span-6">
              <div className="group p-2 rounded-[26px] bg-[#1E2E1C] border border-[#3B5438] shadow-2xl">
                <div className="relative aspect-[4/3] w-full rounded-[18px] overflow-hidden bg-[#182617]">
                  {!heritageImgError ? (
                    <img
                      src={heritageStoryImg}
                      alt={
                        isHindi
                          ? 'भारतीय पारंपरिक आयुर्वेदिक विरासत — ताज़ी नीम, गिलोय, पत्थर का खलबत्ता और तांबे का पात्र'
                          : 'Traditional Indian Ayurvedic apothecary heritage — sunlit sandstone courtyard with fresh neem, giloy, granite mortar and pestle, and copper vessel'
                      }
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => setHeritageImgError(true)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <Leaf className="w-10 h-10 text-[#87E64C] mb-2" />
                      <p className="font-serif italic text-xl text-white">“Ayurveda ka Anmol Khazana”</p>
                    </div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#131F12]/85 via-[#131F12]/30 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-5 pb-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-white">Kantiveda Ayurved</p>
                      <p className="text-[11px] text-[#CFE4D3]">
                        {isHindi
                          ? 'बी.ए.एम.एस. चिकित्सकों द्वारा निर्देशित शास्त्रीय परंपरा'
                          : 'Guided by B.A.M.S. Advisors · Classical Heritage'}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-[#87E64C] shrink-0">
                      Classical Roots
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7B. FRESH HERBS & NATURAL REMEDIES                                        */}
      {/* ========================================================================= */}
      <FreshHerbsSection />

      {/* ========================================================================= */}
      {/* 8. OUR QUALITY PROMISE                                                    */}
      {/* ========================================================================= */}
      <section id="home-quality-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Apothecary Quality Photograph */}
          <div className="lg:col-span-5 space-y-4">
            <ScrollReveal variant="image-reveal">
              <div className="group relative p-2 rounded-[26px] bg-[#F7FEF0] dark:bg-[#1B221C] border border-[#E2FAD3] dark:border-[#2E3C31] shadow-[0_20px_50px_-24px_rgba(41,59,39,0.22)]">
                <div className="relative aspect-[4/3] w-full rounded-[18px] overflow-hidden bg-[#EEF6E7] dark:bg-[#151C16]">
                  {!qualityImgError ? (
                    <img
                      src={qualityApothecaryImg}
                      alt={
                        isHindi
                          ? 'आयुर्वेदिक गुणवत्ता मूल्यांकन — पीतल के बाट और शुद्ध वनौषधियाँ'
                          : 'Ayurvedic botanical quality assurance — raw Indian herbs in brass weighing bowls beside a traditional apothecary balance scale'
                      }
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => setQualityImgError(true)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7FEF0] to-[#E2FAD3] dark:from-[#1B241C] dark:to-[#131A14]">
                      <ShieldCheck className="w-10 h-10 text-[#293B27] dark:text-[#87E64C] mb-2" />
                      <p className="font-serif font-bold text-[#293B27] dark:text-white">
                        {isHindi ? '4-स्तरीय गुणवत्ता आश्वासन' : '4-Stage Quality Assurance'}
                      </p>
                    </div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#162615]/80 via-[#162615]/30 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-5 pb-4 flex items-center justify-between text-[#F7FEF0]">
                    <span className="text-xs font-semibold tracking-wide">
                      {isHindi ? 'शुद्ध वानस्पतिक परीक्षण एवं मानकीकरण' : 'Botanical Verification & Standardization'}
                    </span>
                    <span className="text-[11px] font-bold text-[#87E64C] uppercase tracking-wider">
                      4-Stage QA
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Quiet Architectural Commitment Bar */}
            <ScrollReveal
              variant="fade-up"
              delay={120}
              className="grid grid-cols-3 divide-x divide-[#E2FAD3] dark:divide-[#2E382F] rounded-2xl bg-white dark:bg-[#202320] border border-[#E2FAD3] dark:border-[#343B35] py-3.5 text-center"
            >
              <div className="px-2">
                <div className="text-base sm:text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums">
                  {products.length}+
                </div>
                <div className="text-[11px] text-[#556857] dark:text-[#A3B1A5]">
                  {isHindi ? 'आयुर्वेदिक उत्पाद' : 'Formulations'}
                </div>
              </div>
              <div className="px-2">
                <div className="text-base sm:text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                  B.A.M.S.
                </div>
                <div className="text-[11px] text-[#556857] dark:text-[#A3B1A5]">
                  {isHindi ? 'वैद्य निरीक्षण' : 'Doctor Guided'}
                </div>
              </div>
              <div className="px-2">
                <div className="text-base sm:text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums">
                  {categories.length} Forms
                </div>
                <div className="text-[11px] text-[#556857] dark:text-[#A3B1A5]">
                  {isHindi ? 'शास्त्रीय श्रेणियाँ' : 'Classical Craft'}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: 4-Stage Quality Assurance Protocol */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal variant="slide-right" className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
                <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
                <span>{isHindi ? 'हमारा गुणवत्ता वचन' : 'Our Quality Promise'}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white leading-tight">
                {isHindi
                  ? 'शुद्धता, प्रामाणिकता और शास्त्रीय अनुशासन का वचन'
                  : 'Purity, Authenticity & Classical Discipline in Every Batch'}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed max-w-2xl">
                {isHindi
                  ? 'कच्ची जड़ी-बूटियों के चयन से लेकर स्वच्छ पैकेजिंग तक, कांतिवेदा हर चरण में पारदर्शी गुणवत्ता मानकों का पालन करता है।'
                  : 'From raw botanical identity checks to clean-room packaging, every Kanti Veda formulation follows a documented four-stage quality protocol.'}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {qualityStages.map((stage, idx) => {
                const StageIcon = stage.icon;
                return (
                  <ScrollReveal
                    key={stage.step}
                    variant="fade-up"
                    delay={idx * 85}
                    className="h-full"
                  >
                    <div className="group h-full p-5 rounded-2xl bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] hover:border-[#293B27]/40 dark:hover:border-[#87E64C]/65 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-16px_rgba(41,59,39,0.18)] transition-all duration-250 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="w-9 h-9 rounded-lg bg-[#F7FEF0] dark:bg-[#1A221B] border border-[#E2FAD3] dark:border-[#2F3B30] text-[#293B27] dark:text-[#87E64C] group-hover:bg-[#293B27] dark:group-hover:bg-[#87E64C] group-hover:text-[#87E64C] dark:group-hover:text-[#1F1F1F] flex items-center justify-center transition-colors duration-200">
                          <StageIcon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-[#94A896] dark:text-[#667869] tabular-nums">
                          {stage.step}
                        </span>
                      </div>
                      <h3 className="text-[15px] font-serif font-bold text-[#293B27] dark:text-white">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal variant="fade-up" delay={120} className="pt-1">
              <button
                type="button"
                onClick={() => navigate('/quality-control')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-[1.5px] border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-bold tracking-wide uppercase hover:bg-[#293B27] dark:hover:bg-[#87E64C] hover:text-white dark:hover:text-[#1F1F1F] transition-all duration-200 cursor-pointer group"
              >
                <span>
                  {isHindi ? 'हमारी सम्पूर्ण गुणवत्ता नीति देखें' : 'Read Our Full Quality Promise'}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. FEATURED INGREDIENTS (Interactive Discovery + Linked Real Products)    */}
      {/* ========================================================================= */}
      <FeaturedIngredientsSection />

      {/* ========================================================================= */}
      {/* 10. GENUINE CUSTOMER REVIEWS (Zero Fabricated Testimonials)               */}
      {/* ========================================================================= */}
      <CustomerReviewsSection />

      {/* ========================================================================= */}
      {/* 11. AYURVEDIC KNOWLEDGE JOURNAL                                           */}
      {/* ========================================================================= */}
      <section className="container mx-auto px-4 sm:px-6">
        <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-4">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
              <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
              <span>{isHindi ? 'आयुर्वेदिक ज्ञान केंद्र' : 'Ayurvedic Knowledge Journal'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white mt-2">
              {isHindi ? 'आयुर्वेद ज्ञान एवं मार्गदर्शिका' : 'Ayurvedic Knowledge Journal'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] mt-1.5">
              {isHindi
                ? 'शैक्षणिक विश्वसनीयता हेतु बी.ए.एम.एस. सलाहकारों द्वारा समीक्षित ज्ञानवर्धक लेख।'
                : 'Educational monographs on traditional herbs, dosage forms, and mindful daily routines.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="mt-4 md:mt-0 text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:underline inline-flex items-center gap-1.5 cursor-pointer self-start md:self-auto group"
          >
            <span>{isHindi ? 'सभी लेख पढ़ें' : 'Explore All Articles'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </ScrollReveal>

        <ScrollReveal variant="line-reveal" delay={80} className="h-px w-full bg-[#E2FAD3] dark:bg-[#2E382F] mb-9" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Featured Journal Story (5 Cols) */}
          <ScrollReveal variant="slide-left" className="lg:col-span-5 flex">
            <article
              onClick={() => navigate(`/blog/${BLOG_ARTICLES[0].slug}`)}
              className="w-full rounded-2xl overflow-hidden border border-[#E2FAD3] dark:border-[#343B35] bg-white dark:bg-[#222422] hover:border-[#293B27]/45 dark:hover:border-[#87E64C]/75 hover:shadow-[0_20px_40px_-20px_rgba(41,59,39,0.2)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7FEF0] dark:bg-[#151C16]">
                {!knowledgeImgError ? (
                  <img
                    src={knowledgeBotanicalImg}
                    alt={BLOG_ARTICLES[0].title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setKnowledgeImgError(true)}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Leaf className="w-10 h-10 text-[#293B27] dark:text-[#87E64C]" />
                  </div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#556857] dark:text-[#A3B1A5]">
                    <span className="font-bold uppercase tracking-wider text-[#293B27] dark:text-[#87E64C]">
                      {BLOG_ARTICLES[0].category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {BLOG_ARTICLES[0].readTime}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {BLOG_ARTICLES[0].publishedDate}
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-white leading-snug group-hover:text-[#1F1F1F] dark:group-hover:text-[#87E64C] transition-colors">
                    {BLOG_ARTICLES[0].title}
                  </h3>
                  <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed line-clamp-3">
                    {BLOG_ARTICLES[0].excerpt}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E2FAD3] dark:border-[#343B35] text-xs font-bold text-[#293B27] dark:text-[#87E64C] inline-flex items-center gap-1.5">
                  <span>{isHindi ? 'पूरा लेख पढ़ें' : 'Read More'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </article>
          </ScrollReveal>

          {/* 4 Article Cards with Authentic Cover Images (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BLOG_ARTICLES.slice(1, 5).map((article, idx) => (
              <ScrollReveal
                key={article.id}
                variant="fade-up"
                delay={idx * 85}
                className="h-full"
              >
                <article
                  onClick={() => navigate(`/blog/${article.slug}`)}
                  className="group h-full rounded-2xl bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] hover:border-[#293B27]/45 dark:hover:border-[#87E64C]/75 hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgba(41,59,39,0.2)] transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {article.coverImage && (
                      <div className="h-36 bg-[#F7FEF0] dark:bg-[#192018] border-b border-[#E2FAD3] dark:border-[#2E382F] p-3 flex items-center justify-center overflow-hidden">
                        <img
                          src={buildSafeImageSrc(article.coverImage)}
                          alt={article.title}
                          loading="lazy"
                          className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-4 sm:p-5 space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#556857] dark:text-[#A3B1A5]">
                        <span className="font-bold text-[#293B27] dark:text-[#87E64C] uppercase tracking-wider">
                          {article.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3 h-3" />
                          {article.readTime}
                        </span>
                      </div>
                      <h3 className="text-[15px] font-serif font-bold text-[#293B27] dark:text-[#F5F5F5] group-hover:text-[#1F1F1F] dark:group-hover:text-[#87E64C] transition-colors leading-snug line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 pt-2.5 border-t border-[#E2FAD3]/70 dark:border-[#343B35] flex items-center justify-between text-xs font-bold text-[#293B27] dark:text-[#87E64C]">
                    <span className="text-[11px] font-normal text-[#5C6E5A] dark:text-[#9BB098]">
                      {article.publishedDate}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span>{isHindi ? 'पढ़ें' : 'Read More'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 12. FREQUENTLY ASKED QUESTIONS (7 Categories)                             */}
      {/* ========================================================================= */}
      <FaqSection id="home-faq-section" />

      {/* ========================================================================= */}
      {/* 13. NEWSLETTER SUBSCRIPTION                                               */}
      {/* ========================================================================= */}
      <ScrollReveal variant="zoom-subtle">
        <section className="container mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#293B27] to-[#1C2A1A] text-white p-8 md:p-12 shadow-lg border border-[#395236]">
            <div className="max-w-2xl mx-auto text-center space-y-4">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#87E64C]">
                {isHindi ? 'आरोग्य एवं ज्ञान बुलेटिन' : 'Educational Wellness Updates'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                {isHindi ? 'कांतिवेदा आयुर्वेद बुलेटिन की सदस्यता लें' : 'Subscribe to Kanti Veda Ayurveda Notes'}
              </h2>
              <p className="text-xs sm:text-sm text-[#D7E6D9] leading-relaxed">
                {isHindi
                  ? 'ऋतुचर्या निर्देश, जड़ी-बूटी ज्ञान और नए उत्पादों के समाचार प्राप्त करें। कोई स्पैम नहीं, केवल प्रामाणिक आयुर्वेदिक ज्ञान।'
                  : 'Receive seasonal Ritucharya guides, herbal ingredient spotlights, and new product announcements. Thoughtful Ayurvedic education—never spam.'}
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-3 pt-2">
                <div className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={isHindi ? 'अपना ईमेल पता दर्ज करें' : 'Enter your email address'}
                    className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 text-xs focus:outline-none focus:bg-white/15 focus:border-[#87E64C] transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={newsletterSubmitting}
                    className="px-6 py-3 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#78d73d] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-1.5 disabled:opacity-60 cursor-pointer group"
                  >
                    {newsletterSubmitting ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    )}
                    <span>{newsletterSubmitting ? 'Saving...' : isHindi ? 'सदस्य बनें' : 'Subscribe'}</span>
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#BDD3C0]">
                  <input
                    type="checkbox"
                    id="newsletterConsent"
                    checked={newsletterConsent}
                    onChange={(e) => setNewsletterConsent(e.target.checked)}
                    className="rounded border-[#3D6548] accent-[#87E64C]"
                  />
                  <label htmlFor="newsletterConsent" className="cursor-pointer">
                    {isHindi
                      ? 'मैं कांतिवेदा आयुर्वेद से शैक्षणिक वेलनेस संदेश प्राप्त करने हेतु सहमत हूँ।'
                      : 'I agree to receive educational wellness updates from Kantiveda Ayurved.'}
                  </label>
                </div>

                {newsletterStatus === 'error' && (
                  <p className="text-xs text-red-300 font-medium">{newsletterMessage}</p>
                )}
                {newsletterStatus === 'success' && (
                  <p className="text-xs text-[#87E64C] font-semibold">{newsletterMessage}</p>
                )}
              </form>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
