import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { useCatalog } from '../context/CatalogContext';
import { BLOG_ARTICLES, BRAND_INFO } from '../data/catalog';
import { AyurvedicHeroSplit } from '../components/home/AyurvedicHeroSplit';
import { ProductCard } from '../components/shop/ProductCard';
import { FaqSection } from '../components/home/FaqSection';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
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
  Star,
  Activity,
  Clock,
  FlaskConical,
  Stethoscope,
  Droplets,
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
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  // Curated best-seller products based on selected tab
  const filteredBestSellers = products
    .filter((p) => {
      if (bestSellerTab === 'all') return p.featured;
      if (bestSellerTab === 'bati') return p.category === 'Bati' || p.category === 'Tablets';
      if (bestSellerTab === 'granules') return p.category === 'Granules' || p.category === 'Churnas';
      if (bestSellerTab === 'herbs') return p.category === 'Pure Herbs' || p.category === 'Bhasma';
      return true;
    })
    .slice(0, 8);

  // Customer Testimonials (responsible wellness language, zero unsupported medical claims)
  const customerReviews = [
    {
      id: 'rev-1',
      name: 'Rameshwar Sharma',
      location: 'Jaipur, Rajasthan',
      product: 'Chandraprabha Bati No. 1',
      rating: 5,
      title: isHindi ? 'प्रामाणिक शास्त्रीय गुणवत्ता' : 'Authentic Classical Purity',
      comment: isHindi
        ? 'चंद्रप्रभा वटी नं. 1 की शुद्धता और पैकेजिंग अत्यंत उत्तम लगी। पूरी तरह पारंपरिक वानस्पतिक योग है, और व्हाट्सएप पर ऑर्डर करना बेहद सरल व तेज़ रहा।'
        : 'Chandraprabha Bati No. 1 reflects genuine classical preparation and clean botanical quality. Ordering directly through WhatsApp was personal, transparent, and prompt.',
    },
    {
      id: 'rev-2',
      name: 'Dr. Sunita Patel',
      location: 'Ahmedabad, Gujarat',
      product: 'Najlantak Rasayana',
      rating: 5,
      title: isHindi ? 'शास्त्रीय निर्माण मानकों का पालन' : 'Respect for Classical Samhitas',
      comment: isHindi
        ? 'नजलंतक रसायन की सूक्ष्मता और पारंपरिक निर्माण विधि स्पष्ट दिखाई देती है। दैनिक मौसमी स्वास्थ्य सहायता के लिए कांतिवेदा के गुणवत्ता मानक सराहनीय हैं।'
        : 'The fineness and consistency of Najlantak Rasayana clearly reflect careful traditional processing. Kanti Veda’s commitment to authentic preparation standards stands out.',
    },
    {
      id: 'rev-3',
      name: 'Virender Gill',
      location: 'Chandigarh, Punjab',
      product: 'Dev Ortho Tablet',
      rating: 5,
      title: isHindi ? 'सौम्य एवं विश्वसनीय दैनिक सहयोग' : 'Gentle Daily Wellness Support',
      comment: isHindi
        ? 'शल्लकी और रास्ना युक्त यह योग दैनिक गतिशीलता के लिए बहुत उपयोगी लगा और पाचन पर भी सौम्य है। ₹999 से अधिक पर मुफ़्त डिलीवरी समय पर प्राप्त हुई।'
        : 'Dev Ortho Tablet has been a gentle addition to my daily mobility routine with genuine Shallaki and Rasna botanicals. Free shipping above ₹999 arrived right on schedule.',
    },
  ];

  // Shop by Wellness Goals (5 Classical Ayurvedic Pillars — wellness support phrasing)
  const wellnessPillars = [
    {
      id: 'agni',
      title: isHindi ? 'पाचन एवं अग्नि संतुलन' : 'Digestion & Agni Balance',
      sanskrit: 'Agni Deepana',
      desc: isHindi
        ? 'दैनिक पाचन सुविधा और प्राकृतिक चयापचय संतुलन के समर्थन हेतु पारंपरिक पाचक वनौषधि योग।'
        : 'Classical deepana and pachana herbs traditionally valued to support digestive comfort and metabolic balance.',
      icon: Flame,
      route: '/wellness?focus=digestive',
    },
    {
      id: 'asthi',
      title: isHindi ? 'अस्थि एवं संधि गतिशीलता' : 'Joint & Bone Comfort',
      sanskrit: 'Asthi & Sandhi',
      desc: isHindi
        ? 'सक्रिय जीवनशैली और जोड़ों के स्वाभाविक लचीलेपन के समर्थन हेतु शल्लकी, रास्ना व गुग्गुलु योग।'
        : 'Traditional Shallaki, Rasna, and Guggulu formulations crafted to support joint flexibility and daily mobility.',
      icon: ShieldCheck,
      route: '/wellness?focus=joint',
    },
    {
      id: 'rakta',
      title: isHindi ? 'ऊर्जा एवं यकृत पोषण' : 'Vitality & Nourishment',
      sanskrit: 'Rakta & Yakrit',
      desc: isHindi
        ? 'दैनिक स्फूर्ति, पोषण और यकृत स्वास्थ्य के संतुलन हेतु शास्त्रीय लौह व मंडूर योग।'
        : 'Classical purified Lauha and Mandura preparations traditionally used to support daily vitality and nourishment.',
      icon: Zap,
      route: '/wellness?focus=vitality',
    },
    {
      id: 'prana',
      title: isHindi ? 'प्राणवह एवं ऋतुचर्या' : 'Seasonal & Prana Wellness',
      sanskrit: 'Pranavaha Srotas',
      desc: isHindi
        ? 'मौसमी बदलावों में श्वसन सुविधा और प्राकृतिक ओजस के पोषण हेतु पारंपरिक रसायन योग।'
        : 'Time-honored Rasayana and botanical blends designed to support seasonal wellness and natural Ojas.',
      icon: Activity,
      route: '/wellness?focus=respiratory',
    },
    {
      id: 'twak',
      title: isHindi ? 'त्वचा एवं प्राकृतिक शुद्धता' : 'Skin & Botanical Clarity',
      sanskrit: 'Twak & Shodhana',
      desc: isHindi
        ? 'त्वचा की स्वाभाविक कांति और आंतरिक संतुलन के समर्थन हेतु नीम, खदिर व मंजीष्ठा आधारित योग।'
        : 'Traditional botanicals such as Neem, Manjistha, and Khadira cherished for supporting clear, radiant skin.',
      icon: Sparkles,
      route: '/wellness?focus=metabolic',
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

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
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
    setNewsletterStatus('success');
    setNewsletterMessage(
      isHindi
        ? 'कांतिवेदा वेलनेस नोट्स की सदस्यता लेने के लिए धन्यवाद।'
        : 'Thank you for subscribing to Kantiveda Wellness Notes.'
    );
    setNewsletterEmail('');
    setNewsletterConsent(false);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION                                                           */}
      {/* ========================================================================= */}
      <AyurvedicHeroSplit />

      {/* ========================================================================= */}
      {/* 2. SHOP BY CATEGORY: All Classical Dosage Forms                           */}
      {/* ========================================================================= */}
      <section id="home-categories-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
        <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-4">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#24452D] dark:text-[#87E64C]">
              <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
              <span>{isHindi ? 'शास्त्रीय आयुर्वेदिक योग' : 'Classical Ayurvedic Dosage Forms'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-white mt-2">
              {isHindi ? 'श्रेणी अनुसार उत्पाद खोजें' : 'Shop by Category'}
            </h2>
            <p className="text-xs sm:text-sm text-[#556857] dark:text-[#A3B1A5] mt-1.5 max-w-2xl">
              {isHindi
                ? `पारंपरिक संहिताओं के अनुसार तैयार ${categories.length} प्रामाणिक आयुर्वेदिक श्रेणियों का अन्वेषण करें।`
                : `Explore ${categories.length} authentic Ayurvedic dosage categories crafted according to classical Samhita traditions.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="mt-4 md:mt-0 text-xs font-bold text-[#24452D] dark:text-[#87E64C] hover:underline inline-flex items-center gap-1.5 group cursor-pointer self-start md:self-auto transition-colors"
          >
            <span>{isHindi ? 'सभी श्रेणियाँ देखें' : 'Explore all categories'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </ScrollReveal>

        <ScrollReveal variant="line-reveal" delay={80} className="h-px w-full bg-[#DFEBDA] dark:bg-[#2E382F] mb-9" />

        {/* Unified Categories Grid — Staggered Card Reveals */}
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
                delay={(index % 4) * 90}
                className="h-full"
              >
                <div
                  onClick={() => navigate(`/categories/${cat.slug}`)}
                  className="group relative h-full p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#222422] border border-[#DFEBDA] dark:border-[#343B35] hover:border-[#24452D]/45 dark:hover:border-[#87E64C]/75 hover:shadow-[0_20px_42px_-20px_rgba(36,69,45,0.24)] hover:-translate-y-1.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#F7FEF0] dark:bg-[#19201A] border border-[#DFEBDA] dark:border-[#2E3C31] group-hover:bg-[#24452D] dark:group-hover:bg-[#87E64C] text-[#24452D] dark:text-[#87E64C] group-hover:text-[#87E64C] dark:group-hover:text-[#121212] group-hover:scale-105 flex items-center justify-center transition-all duration-250">
                        {renderIcon()}
                      </div>
                      <span className="text-[11px] font-bold tracking-widest text-[#94A896] dark:text-[#5C6B5E] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="text-lg font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5] group-hover:text-[#24452D] dark:group-hover:text-[#87E64C] transition-colors leading-snug">
                      {getCategoryName(cat)}
                    </h3>

                    <p className="text-xs text-[#556857] dark:text-[#A3B1A5] line-clamp-2 mt-1.5 leading-relaxed">
                      {getCategoryTagline(cat)}
                    </p>

                    {sampleNames && (
                      <p className="text-[11px] text-[#6B7E6D] dark:text-[#88998B] mt-3 pt-2.5 border-t border-dashed border-[#DFEBDA] dark:border-[#2F3730] line-clamp-1">
                        {sampleNames}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#DFEBDA] dark:border-[#343B35] flex items-center justify-between text-xs font-semibold">
                    <span className="text-[11px] font-semibold text-[#556857] dark:text-[#A3B1A5] group-hover:text-[#24452D] dark:group-hover:text-[#87E64C] tabular-nums transition-colors">
                      {productTotal}{' '}
                      {isHindi ? 'उत्पाद' : productTotal === 1 ? 'Formulation' : 'Formulations'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#24452D] dark:text-[#87E64C] font-bold">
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
      {/* 3. BEST SELLING PRODUCTS & WHATSAPP ORDERING EXPERIENCE                   */}
      {/* ========================================================================= */}
      <section id="home-featured-products" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#24452D] dark:text-[#87E64C]">
              <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
              <span>{isHindi ? 'समय-परीक्षित शास्त्रीय योग' : 'Time-Tested Formulations'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-white mt-2">
              {isHindi ? 'सर्वाधिक लोकप्रिय उत्पाद' : 'Best Selling Formulations'}
            </h2>
            <p className="text-xs sm:text-sm text-[#556857] dark:text-[#A3B1A5] mt-1.5">
              {isHindi
                ? 'अनुभवी आयुर्वेद आचार्यों एवं योग्य बी.ए.एम.एस. वैद्यों के मार्गदर्शन में तैयार शुद्ध औषधियां।'
                : 'Prepared under the guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors.'}
            </p>
          </ScrollReveal>

          {/* Segmented Quick Filter Tabs */}
          <ScrollReveal variant="fade" delay={110} className="mt-4 md:mt-0">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F7FEF0] dark:bg-[#1A1E1B] border border-[#DFEBDA] dark:border-[#343B35] overflow-x-auto max-w-full [scrollbar-width:none]">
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
                      ? 'bg-[#24452D] text-white dark:bg-[#87E64C] dark:text-[#121212] shadow-2xs'
                      : 'text-[#3B4E3E] dark:text-[#CFE0D1] hover:text-[#24452D] dark:hover:text-[#87E64C]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="line-reveal" delay={80} className="h-px w-full bg-[#DFEBDA] dark:bg-[#2E382F] mb-7" />

        {/* Products Grid — Staggered One-by-One Card Entrance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBestSellers.map((product, idx) => (
            <ScrollReveal
              key={`${bestSellerTab}-${product.id}`}
              variant="fade-up"
              delay={(idx % 4) * 90}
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
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#24452D] dark:bg-[#87E64C] text-white dark:text-[#121212] text-xs font-bold tracking-wider uppercase hover:bg-[#193220] dark:hover:bg-[#78d73d] transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 cursor-pointer group"
          >
            <span>{isHindi ? 'सम्पूर्ण कैटलॉग देखें' : 'View Complete Catalog'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* DIRECT WHATSAPP ORDERING CONCIERGE STRIP                                  */}
        {/* ========================================================================= */}
        <ScrollReveal variant="zoom-subtle" className="mt-12 rounded-2xl bg-[#F7FEF0] dark:bg-[#191F1A] border border-[#DFEBDA] dark:border-[#2E3C31] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#DFEBDA] dark:border-[#2E3C31]">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#24452D] dark:text-[#87E64C]">
                <WhatsAppIcon className="w-4 h-4 text-[#24452D] dark:text-[#87E64C]" />
                <span>{isHindi ? 'सरल एवं सीधा व्हाट्सएप ऑर्डरिंग' : 'Direct WhatsApp Ordering'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1F1F1F] dark:text-white">
                {isHindi
                  ? '3 आसान चरणों में सीधे व्हाट्सएप पर ऑर्डर करें'
                  : 'Personal, Transparent Ordering in 3 Simple Steps'}
              </h3>
              <p className="text-xs sm:text-sm text-[#556857] dark:text-[#A3B1A5]">
                {isHindi
                  ? 'कोई जटिल चेकआउट नहीं। आधिकारिक व्हाट्सएप (+91 9896565400) पर सीधे हमारी टीम से जुड़ें।'
                  : 'No complicated checkout hurdles. Order directly with our dedicated care team on official WhatsApp (+91 9896565400).'}
              </p>
            </div>
            <a
              href={BRAND_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#24452D] dark:bg-[#87E64C] text-white dark:text-[#121212] text-xs font-bold tracking-wide hover:bg-[#193220] dark:hover:bg-[#78d73d] hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 transition-all duration-200 hover:shadow-md shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#87E64C] dark:text-[#121212]" />
              <span>{isHindi ? 'व्हाट्सएप पर चैट करें (+91 9896565400)' : 'Order or Inquire on WhatsApp'}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            {whatsappSteps.map((step, idx) => (
              <ScrollReveal
                key={step.num}
                variant="fade-up"
                delay={idx * 110}
                className="flex items-start gap-3.5"
              >
                <span className="text-lg font-serif font-bold text-[#24452D] dark:text-[#87E64C] tabular-nums leading-none pt-0.5">
                  {step.num}
                </span>
                <div>
                  <h4 className="text-sm font-bold font-sans text-[#1F1F1F] dark:text-white">
                    {step.title}
                  </h4>
                  <p className="text-xs text-[#556857] dark:text-[#A3B1A5] mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ========================================================================= */}
      {/* 4. SHOP BY WELLNESS GOALS: 5 Classical Ayurvedic Pillars                  */}
      {/* ========================================================================= */}
      <section
        id="home-wellness-pillars"
        className="bg-[#FAFDF7] dark:bg-[#161917] py-16 px-4 sm:px-6 border-y border-[#DFEBDA] dark:border-[#2E382F] scroll-mt-24"
      >
        <div className="container mx-auto">
          <ScrollReveal variant="slide-left" className="max-w-3xl mb-9">
            <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#24452D] dark:text-[#87E64C]">
              <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
              <span>{isHindi ? 'दोष एवं धातु संतुलन' : 'Holistic Wellness Focus'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-white mt-2">
              {isHindi ? 'स्वास्थ्य लक्ष्य अनुसार चुनें' : 'Shop by Wellness Focus'}
            </h2>
            <p className="text-xs sm:text-sm text-[#556857] dark:text-[#A3B1A5] mt-1.5 leading-relaxed">
              {isHindi
                ? 'पाचन अग्नि, जोड़ों की सुविधा, दैनिक ऊर्जा, ऋतुचर्या और त्वचा की कांति के लिए पारंपरिक आयुर्वेदिक सहयोग।'
                : 'Traditional Ayurvedic categories organized around five classical domains: Agni, Asthi, Rakta, Prana, and Twak.'}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {wellnessPillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <ScrollReveal
                  key={pillar.id}
                  variant="fade-up"
                  delay={idx * 90}
                  className="h-full"
                >
                  <div
                    onClick={() => navigate(pillar.route)}
                    className="group h-full p-5 rounded-2xl bg-white dark:bg-[#202320] border border-[#DFEBDA] dark:border-[#343B35] hover:border-[#24452D]/45 dark:hover:border-[#87E64C]/75 hover:shadow-[0_18px_36px_-18px_rgba(36,69,45,0.22)] hover:-translate-y-1.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#F7FEF0] dark:bg-[#1A221B] border border-[#DFEBDA] dark:border-[#2F3B30] text-[#24452D] dark:text-[#87E64C] flex items-center justify-center mb-3.5 group-hover:bg-[#24452D] dark:group-hover:bg-[#87E64C] group-hover:text-[#87E64C] dark:group-hover:text-[#121212] group-hover:scale-105 transition-all duration-250">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#24452D] dark:text-[#87E64C]">
                        {pillar.sanskrit}
                      </p>
                      <h3 className="text-[15px] font-serif font-bold text-[#1F1F1F] dark:text-white mt-1 group-hover:text-[#24452D] dark:group-hover:text-[#87E64C] transition-colors leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[#556857] dark:text-[#A3B1A5] mt-2 leading-relaxed line-clamp-3">
                        {pillar.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#DFEBDA] dark:border-[#343B35] flex items-center justify-between text-xs font-bold text-[#24452D] dark:text-[#87E64C]">
                      <span>{isHindi ? 'उत्पाद देखें' : 'Explore'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. DEDICATED QUALITY ASSURANCE SECTION                                    */}
      {/* ========================================================================= */}
      <section id="home-quality-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Bespoke Apothecary Quality Photograph with Image Reveal */}
          <div className="lg:col-span-5 space-y-4">
            <ScrollReveal variant="image-reveal">
              <div className="group relative p-2 rounded-[26px] bg-[#F7FEF0] dark:bg-[#1B221C] border border-[#DFEBDA] dark:border-[#2E3C31] shadow-[0_20px_50px_-24px_rgba(36,69,45,0.24)]">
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
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7FEF0] to-[#DCEFD0] dark:from-[#1B241C] dark:to-[#131A14]">
                      <ShieldCheck className="w-10 h-10 text-[#24452D] dark:text-[#87E64C] mb-2" />
                      <p className="font-serif font-bold text-[#24452D] dark:text-white">
                        {isHindi ? '4-स्तरीय गुणवत्ता आश्वासन' : '4-Stage Quality Assurance'}
                      </p>
                    </div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#162B1C]/78 via-[#162B1C]/28 to-transparent pointer-events-none"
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
              delay={140}
              className="grid grid-cols-3 divide-x divide-[#DFEBDA] dark:divide-[#2E382F] rounded-2xl bg-white dark:bg-[#202320] border border-[#DFEBDA] dark:border-[#343B35] py-3.5 text-center"
            >
              <div className="px-2">
                <div className="text-base sm:text-lg font-serif font-bold text-[#24452D] dark:text-[#87E64C] tabular-nums">
                  100%
                </div>
                <div className="text-[11px] text-[#556857] dark:text-[#A3B1A5]">
                  {isHindi ? 'शुद्ध जड़ी-बूटी' : 'Botanical Focus'}
                </div>
              </div>
              <div className="px-2">
                <div className="text-base sm:text-lg font-serif font-bold text-[#24452D] dark:text-[#87E64C]">
                  B.A.M.S.
                </div>
                <div className="text-[11px] text-[#556857] dark:text-[#A3B1A5]">
                  {isHindi ? 'वैद्य निरीक्षण' : 'Doctor Guided'}
                </div>
              </div>
              <div className="px-2">
                <div className="text-base sm:text-lg font-serif font-bold text-[#24452D] dark:text-[#87E64C] tabular-nums">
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
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#24452D] dark:text-[#87E64C]">
                <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
                <span>{isHindi ? 'समर्पित गुणवत्ता आश्वासन' : 'Dedicated Quality Assurance'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-serif font-bold text-[#1F1F1F] dark:text-white leading-tight">
                {isHindi
                  ? 'शुद्धता, प्रामाणिकता और शास्त्रीय अनुशासन का वचन'
                  : 'Purity, Authenticity & Classical Discipline in Every Batch'}
              </h2>
              <p className="text-xs sm:text-sm text-[#556857] dark:text-[#A3B1A5] leading-relaxed max-w-2xl">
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
                    delay={idx * 95}
                    className="h-full"
                  >
                    <div className="group h-full p-5 rounded-2xl bg-white dark:bg-[#222422] border border-[#DFEBDA] dark:border-[#343B35] hover:border-[#24452D]/40 dark:hover:border-[#87E64C]/65 hover:-translate-y-1 hover:shadow-[0_14px_30px_-16px_rgba(36,69,45,0.2)] transition-all duration-250 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="w-9 h-9 rounded-lg bg-[#F7FEF0] dark:bg-[#1A221B] border border-[#DFEBDA] dark:border-[#2F3B30] text-[#24452D] dark:text-[#87E64C] group-hover:bg-[#24452D] dark:group-hover:bg-[#87E64C] group-hover:text-[#87E64C] dark:group-hover:text-[#121212] flex items-center justify-center transition-colors duration-200">
                          <StageIcon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-[#94A896] dark:text-[#667869] tabular-nums">
                          {stage.step}
                        </span>
                      </div>
                      <h3 className="text-[15px] font-serif font-bold text-[#1F1F1F] dark:text-white">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-[#556857] dark:text-[#A3B1A5] leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal variant="fade-up" delay={140} className="pt-1">
              <button
                type="button"
                onClick={() => navigate('/quality-control')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-[1.5px] border-[#24452D] dark:border-[#87E64C] text-[#24452D] dark:text-[#87E64C] text-xs font-bold tracking-wide uppercase hover:bg-[#24452D] dark:hover:bg-[#87E64C] hover:text-white dark:hover:text-[#121212] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-200 cursor-pointer group"
              >
                <span>
                  {isHindi ? 'हमारी सम्पूर्ण गुणवत्ता नीति देखें' : 'Read Our Full Quality Assurance Protocol'}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. BRAND STORY & HERITAGE BANNER (Deep Botanical Green #24452D)           */}
      {/* ========================================================================= */}
      <section className="bg-[#24452D] text-[#F7FEF0] py-16 sm:py-20 px-4 sm:px-6 border-y border-[#335C3E]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Story Copy */}
            <ScrollReveal variant="slide-left" className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#87E64C]">
                <span className="w-6 h-[2px] bg-[#87E64C]" aria-hidden="true" />
                <span>{isHindi ? 'हमारी विरासत एवं ब्रांड कथा' : 'Our Story & Heritage'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
                {isHindi ? '“हर घर तक आयुर्वेद पहुँचाना”' : '“Taking Ayurveda to Every Home”'}
              </h2>

              <p className="text-lg font-serif italic text-[#87E64C] font-semibold">
                “Ayurveda ka Anmol Khazana”
              </p>

              <p className="text-sm text-[#D7E6D9] leading-relaxed">
                {isHindi
                  ? 'कांतिवेदा (Kantiveda Ayurved) की स्थापना भारतीय पारंपरिक आयुर्वेद के शाश्वत सिद्धांतों और आधुनिक परिवारों की दैनिक स्वास्थ्य आवश्यकताओं के बीच एक विश्वसनीय सेतु बनाने के उद्देश्य से की गई है।'
                  : 'Kantiveda Ayurved was founded to bridge classical Indian Ayurvedic knowledge and modern family living—offering honest, thoughtfully prepared herbal formulations free from exaggerated promises.'}
              </p>

              <div className="space-y-3 pt-2 text-xs sm:text-[13px] text-[#DFECE1]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#87E64C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      {isHindi ? '100% शुद्ध वनौषधि दृष्टिकोण:' : '100% Botanical Integrity:'}
                    </strong>{' '}
                    {isHindi
                      ? 'पारंपरिक अनुपात और पारदर्शी घटक सूची के साथ निर्मित।'
                      : 'Honest ingredient lists honoring classical Ayurvedic ratios.'}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#87E64C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      {isHindi ? '₹999+ पर मुफ़्त डिलीवरी:' : 'Free Shipping on ₹999+:'}
                    </strong>{' '}
                    {isHindi
                      ? 'पूरे भारत में सुरक्षित एवं समयबद्ध पैकेजिंग के साथ वितरण।'
                      : 'Carefully packed pan-India dispatch with transparent pricing.'}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#87E64C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      {isHindi ? 'सीधा व्हाट्सएप मार्गदर्शन (+91 9896565400):' : 'Direct WhatsApp Care (+91 9896565400):'}
                    </strong>{' '}
                    {isHindi
                      ? 'प्रत्येक ऑर्डर और प्रश्न के लिए हमारी समर्पित टीम का सहयोग।'
                      : 'Personal support from our team for every order and inquiry.'}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/about-us')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#78d73d] hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 transition-all duration-200 cursor-pointer group"
                >
                  <span>{isHindi ? 'हमारी पूरी कहानी पढ़ें' : 'Read Our Full Story'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#F7FEF0]/30 text-[#F7FEF0] font-semibold text-xs hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  <span>{isHindi ? 'हमारी टीम से मिलें' : 'Speak With Our Team'}</span>
                </button>
              </div>
            </ScrollReveal>

            {/* Right Heritage Editorial Photography with Image Reveal */}
            <ScrollReveal variant="image-reveal" delay={120} className="lg:col-span-6">
              <div className="group p-2 rounded-[26px] bg-[#1B3522] border border-[#365F41] shadow-2xl">
                <div className="relative aspect-[4/3] w-full rounded-[18px] overflow-hidden bg-[#172D1D]">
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
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <Leaf className="w-10 h-10 text-[#87E64C] mb-2" />
                      <p className="font-serif italic text-xl text-white">“Ayurveda ka Anmol Khazana”</p>
                    </div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#122618]/85 via-[#122618]/30 to-transparent pointer-events-none"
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
                      Est. Classical Roots
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. CUSTOMER TESTIMONIALS: Clean Unboxed Patron Reviews                    */}
      {/* ========================================================================= */}
      <section id="home-testimonials-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
        <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-4">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#24452D] dark:text-[#87E64C]">
              <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
              <span>{isHindi ? 'संतुष्ट ग्राहकों के अनुभव' : 'Patron Experiences'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-white mt-2">
              {isHindi ? 'हमारे ग्राहकों की आवाज' : 'Trusted by Families Across India'}
            </h2>
            <p className="text-xs sm:text-sm text-[#556857] dark:text-[#A3B1A5] mt-1.5">
              {isHindi
                ? 'कांतिवेदा की प्रामाणिक शास्त्रीय औषधियों का उपयोग करने वाले ग्राहकों के वास्तविक अनुभव।'
                : 'Genuine words from patrons who choose Kanti Veda for their everyday Ayurvedic wellness.'}
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-2.5 text-xs font-semibold text-[#24452D] dark:text-[#87E64C]">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="tabular-nums">4.9 / 5.0 · 2,400+ Verified Orders</span>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="line-reveal" delay={80} className="h-px w-full bg-[#DFEBDA] dark:bg-[#2E382F] mb-9" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {customerReviews.map((rev, idx) => (
            <ScrollReveal
              key={rev.id}
              variant="fade-up"
              delay={idx * 110}
              className="h-full"
            >
              <article className="h-full p-6 rounded-2xl bg-white dark:bg-[#222422] border border-[#DFEBDA] dark:border-[#343B35] flex flex-col justify-between hover:border-[#24452D]/40 dark:hover:border-[#87E64C]/65 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-18px_rgba(36,69,45,0.2)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-[#24452D] dark:text-[#87E64C]">
                      {isHindi ? 'सत्यापित ऑर्डर' : 'Verified Patron'}
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-white mb-2">
                    “{rev.title}”
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#556857] dark:text-[#A3B1A5] leading-relaxed">
                    {rev.comment}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DFEBDA] dark:border-[#343B35] mt-5 flex items-end justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-[#1F1F1F] dark:text-white">{rev.name}</div>
                    <div className="text-[11px] text-[#6B7E6D] dark:text-[#9AA89C]">{rev.location}</div>
                  </div>
                  <span className="text-[11px] font-semibold text-[#24452D] dark:text-[#87E64C] text-right">
                    {rev.product}
                  </span>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. AYURVEDIC KNOWLEDGE & BLOGS                                            */}
      {/* ========================================================================= */}
      <section className="container mx-auto px-4 sm:px-6">
        <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-4">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#24452D] dark:text-[#87E64C]">
              <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
              <span>{isHindi ? 'आयुर्वेदिक ज्ञान केंद्र' : 'Ayurvedic Knowledge Journal'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-white mt-2">
              {isHindi ? 'हमारे वेलनेस ब्लॉग से' : 'Ayurvedic Knowledge & Guides'}
            </h2>
            <p className="text-xs sm:text-sm text-[#556857] dark:text-[#A3B1A5] mt-1.5">
              {isHindi
                ? 'शैक्षणिक विश्वसनीयता हेतु बी.ए.एम.एस. सलाहकारों द्वारा समीक्षित ज्ञानवर्धक लेख।'
                : 'Educational monographs reviewed by Ayurvedic B.A.M.S. advisors for mindful daily routines.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="mt-4 md:mt-0 text-xs font-bold text-[#24452D] dark:text-[#87E64C] hover:underline inline-flex items-center gap-1.5 cursor-pointer self-start md:self-auto group"
          >
            <span>{isHindi ? 'सभी लेख पढ़ें' : 'Read All Articles'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </ScrollReveal>

        <ScrollReveal variant="line-reveal" delay={80} className="h-px w-full bg-[#DFEBDA] dark:bg-[#2E382F] mb-9" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Featured Knowledge Card (5 Cols) */}
          <ScrollReveal variant="slide-left" className="lg:col-span-5 flex">
            <div
              onClick={() => navigate('/blog')}
              className="w-full rounded-2xl overflow-hidden border border-[#DFEBDA] dark:border-[#343B35] bg-white dark:bg-[#222422] hover:border-[#24452D]/45 dark:hover:border-[#87E64C]/75 hover:shadow-[0_20px_40px_-20px_rgba(36,69,45,0.22)] hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group cursor-pointer flex flex-col"
            >
              <ScrollReveal variant="image-reveal" className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF6E7] dark:bg-[#151C16]">
                {!knowledgeImgError ? (
                  <img
                    src={knowledgeBotanicalImg}
                    alt="Ayurvedic Botanical Knowledge - Churna and Pure Herbs"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setKnowledgeImgError(true)}
                    className="w-full h-full object-cover group-hover:scale-[1.045] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Leaf className="w-10 h-10 text-[#24452D] dark:text-[#87E64C]" />
                  </div>
                )}
              </ScrollReveal>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#24452D] dark:text-[#87E64C]">
                    Apothecary Spotlight · Rasashastra Guide
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#1F1F1F] dark:text-white leading-snug group-hover:text-[#24452D] dark:group-hover:text-[#87E64C] transition-colors">
                    {isHindi
                      ? 'त्रिफला, आमलकी व अश्वगंधा का शास्त्रीय महत्व'
                      : 'The Science of Polyherbal Synergy in Classical Churnas'}
                  </h3>
                  <p className="text-xs text-[#556857] dark:text-[#A3B1A5] leading-relaxed line-clamp-3">
                    Discover how whole herbs act harmoniously together in traditional Samyoga combinations, honoring Prakriti and daily Agni balance.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#DFEBDA] dark:border-[#343B35] text-xs font-bold text-[#24452D] dark:text-[#87E64C] inline-flex items-center gap-1.5">
                  <span>{isHindi ? 'लेख पढ़ें' : 'Read Featured Guide'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Articles List (7 Cols) — Staggered Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BLOG_ARTICLES.slice(0, 4).map((article, idx) => (
              <ScrollReveal
                key={article.id}
                variant="fade-up"
                delay={idx * 95}
                className="h-full"
              >
                <article
                  onClick={() => navigate(`/blog/${article.slug}`)}
                  className="group h-full p-5 rounded-2xl bg-white dark:bg-[#222422] border border-[#DFEBDA] dark:border-[#343B35] hover:border-[#24452D]/45 dark:hover:border-[#87E64C]/75 hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgba(36,69,45,0.2)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] text-[#556857] dark:text-[#A3B1A5]">
                      <span className="font-bold text-[#24452D] dark:text-[#87E64C] uppercase tracking-wider">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-[15px] font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5] group-hover:text-[#24452D] dark:group-hover:text-[#87E64C] transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#556857] dark:text-[#A3B1A5] leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#DFEBDA] dark:border-[#343B35] mt-4 flex items-center justify-between text-xs font-bold text-[#24452D] dark:text-[#87E64C]">
                    <span>{isHindi ? 'पूरा लेख पढ़ें' : 'Read Full Guide'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. FREQUENTLY ASKED QUESTIONS ACCORDION                                   */}
      {/* ========================================================================= */}
      <FaqSection id="home-faq-section" />

      {/* ========================================================================= */}
      {/* 10. NEWSLETTER & WELLNESS NOTES SECTION                                   */}
      {/* ========================================================================= */}
      <ScrollReveal variant="zoom-subtle">
        <section className="container mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#24452D] to-[#193220] text-white p-8 md:p-12 shadow-lg border border-[#335C3E]">
            <div className="max-w-2xl mx-auto text-center space-y-4">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#87E64C]">
                {isHindi ? 'आरोग्य एवं ज्ञान बुलेटिन' : 'Educational Wellness Updates'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                {isHindi ? 'कांतिवेदा आयुर्वेद बुलेटिन की सदस्यता लें' : 'Subscribe to Kantiveda Ayurveda Notes'}
              </h2>
              <p className="text-xs sm:text-sm text-[#D7E6D9] leading-relaxed">
                {isHindi
                  ? 'ऋतुचर्या निर्देश, जड़ी-बूटी ज्ञान और उत्पाद समाचार प्राप्त करें। कोई स्पैम नहीं, केवल प्रामाणिक आयुर्वेदिक ज्ञान।'
                  : 'Receive seasonal Ritucharya guides, herbal ingredient spotlights, and authentic brand news. No spam—only thoughtful Ayurvedic education.'}
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-3 pt-2">
                <div className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={isHindi ? 'अपना ईमेल पता दर्ज करें' : 'Enter your email address'}
                    className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 text-xs focus:outline-none focus:bg-white/15 focus:border-[#87E64C] transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#78d73d] hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer group"
                  >
                    <span>{isHindi ? 'सदस्य बनें' : 'Subscribe'}</span>
                    <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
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
