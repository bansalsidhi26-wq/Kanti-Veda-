import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { useCatalog } from '../context/CatalogContext';
import { BLOG_ARTICLES, BRAND_INFO } from '../data/catalog';
import { AyurvedicHeroSplit } from '../components/home/AyurvedicHeroSplit';
import { ProductCard } from '../components/shop/ProductCard';
import { FaqSection } from '../components/home/FaqSection';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { 
  ArrowRight, 
  CheckCircle2, 
  Leaf, 
  Sparkles, 
  ShieldCheck, 
  Compass, 
  BookOpen, 
  Send, 
  Phone, 
  MessageCircle, 
  Flame, 
  Zap, 
  Layers, 
  CircleDot, 
  Star, 
  Heart, 
  Award, 
  Activity, 
  Check, 
  Clock 
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { navigate } = useNavigation();
  const { isHindi, getCategoryName, getCategoryTagline } = useLanguage();
  const { products, categories } = useCatalog();

  // Best Sellers Filter Tab
  const [bestSellerTab, setBestSellerTab] = useState<'all' | 'bati' | 'granules' | 'herbs'>('all');

  // Newsletter Form State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  // Curated best-seller products based on selected tab
  const filteredBestSellers = products.filter((p) => {
    if (bestSellerTab === 'all') return p.featured;
    if (bestSellerTab === 'bati') return p.category === 'Bati' || p.category === 'Tablets';
    if (bestSellerTab === 'granules') return p.category === 'Granules' || p.category === 'Churnas';
    if (bestSellerTab === 'herbs') return p.category === 'Pure Herbs' || p.category === 'Bhasma';
    return true;
  }).slice(0, 8);

  // Customer Reviews Data inspired by real Ayurvedic patron feedback
  const customerReviews = [
    {
      id: 'rev-1',
      name: 'Rameshwar Sharma',
      location: 'Jaipur, Rajasthan',
      product: 'Chandraprabha Bati No. 1',
      rating: 5,
      date: 'Verified Buyer · 2 weeks ago',
      title: isHindi ? 'अत्यंत प्रभावी शास्त्रीय औषधि' : 'Remarkable Balance & Purity',
      comment: isHindi 
        ? 'चंद्रप्रभा वटी नं. 1 ने मुझे बहुत राहत दी है। पूरी तरह प्राकृतिक और बिना किसी साइड इफ़ेक्ट के। व्हाट्सएप पर ऑर्डर करना भी बेहद आसान और तेज़ रहा।'
        : 'Chandraprabha Bati No. 1 brought noticeable metabolic and urinary comfort. Completely botanical and authentic. Ordering via WhatsApp was swift and smooth.'
    },
    {
      id: 'rev-2',
      name: 'Dr. Sunita Patel',
      location: 'Ahmedabad, Gujarat',
      product: 'Najlantak Rasayana',
      rating: 5,
      date: 'Verified Buyer · 1 month ago',
      title: isHindi ? 'प्रामाणिक रस रसायन योग' : 'Classical Shastra Authenticity',
      comment: isHindi 
        ? 'नजलंतक रसायन में भस्म का शोधन व सूक्ष्मता स्पष्ट दिखाई देती है। पुरानी सर्दी-जुकाम और कफ विकारों के लिए यह बहुत श्रेष्ठ योग है। कांतिवेदा की गुणवत्ता सराहनीय है।'
        : 'The incinerated bhasmas in Najlantak Rasayana reflect classical pharmaceutical excellence. Extremely effective for recurrent upper respiratory sensitivities.'
    },
    {
      id: 'rev-3',
      name: 'Virender Gill',
      location: 'Chandigarh, Punjab',
      product: 'Dev Ortho Tablet',
      rating: 5,
      date: 'Verified Buyer · 3 weeks ago',
      title: isHindi ? 'घुटनों व जोड़ों के दर्द में उपयोगी' : 'Gentle on Stomach, Effective on Joints',
      comment: isHindi 
        ? 'शल्लकी और रास्ना का यह योग जोड़ों के दर्द और अकड़न में बहुत लाभकारी सिद्ध हुआ। ₹999 से अधिक पर मुफ़्त डिलीवरी भी समय पर मिली।'
        : 'Dev Ortho Tablet improved my joint flexibility without any gastric irritation. Excellent formulation with genuine Shallaki and Rasna extracts.'
    }
  ];

  // Shop by Wellness Goals (5 Pillars)
  const wellnessPillars = [
    {
      id: 'agni',
      title: isHindi ? 'पाचन एवं अग्नि संतुलन' : 'Digestion & Metabolism',
      sanskrit: 'Agni Deepana',
      desc: isHindi ? 'मंदाग्नि, गैस, भारीपन और आम-दोष को दूर करने वाले पाचक योग।' : 'Classical deepana and pachana herbs to clear Ama and strengthen digestive fire.',
      icon: Flame,
      route: '/wellness?focus=digestive',
      color: 'from-amber-600/20 to-orange-500/10'
    },
    {
      id: 'asthi',
      title: isHindi ? 'अस्थि एवं संधि गतिशीलता' : 'Joint & Bone Mobility',
      sanskrit: 'Asthi & Sandhi',
      desc: isHindi ? 'शल्लकी, रास्ना व गुग्गुलु युक्त जोड़ों के लचीलेपन और दर्द निवारक योग।' : 'Shallaki and Guggulu formulations to lubricate joints and soothe chronic Vata stiffness.',
      icon: ShieldCheck,
      route: '/wellness?focus=joint',
      color: 'from-emerald-600/20 to-teal-500/10'
    },
    {
      id: 'rakta',
      title: isHindi ? 'रक्त धातु एवं यकृत पोषण' : 'Liver & Blood Vitality',
      sanskrit: 'Rakta & Yakrit',
      desc: isHindi ? 'लौह व मंडूर भस्म द्वारा रक्त वृद्धि, स्फूर्ति और यकृत का स्वास्थ्य।' : 'Purified Lauha and Mandura preparations to support hemoglobin and optimize hepatic detox.',
      icon: Zap,
      route: '/wellness?focus=vitality',
      color: 'from-red-600/20 to-rose-500/10'
    },
    {
      id: 'prana',
      title: isHindi ? 'प्राणवह एवं रोग प्रतिरोधक' : 'Immunity & Respiration',
      sanskrit: 'Pranavaha Srotas',
      desc: isHindi ? 'फेफड़ों की रक्षा, मौसमी कफ संतुलन और ओजस बढ़ाने वाले रसायन योग।' : 'Respiratory tonics and Rasayanas formulated to bolster Ojas and guard against environmental toxins.',
      icon: Activity,
      route: '/wellness?focus=respiratory',
      color: 'from-blue-600/20 to-cyan-500/10'
    },
    {
      id: 'twak',
      title: isHindi ? 'त्वचा एवं रक्त शोधन' : 'Skin & Blood Detox',
      sanskrit: 'Twak & Shodhana',
      desc: isHindi ? 'नीम, खदिर व मंजीष्ठा द्वारा रक्त का प्राकृतिक विषहरण व त्वचा कांति।' : 'Blood purifying botanicals like Neem, Manjistha, and Khadira for clear, radiant skin.',
      icon: Sparkles,
      route: '/wellness?focus=metabolic',
      color: 'from-lime-600/20 to-green-500/10'
    }
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      setNewsletterStatus('error');
      setNewsletterMessage(isHindi ? 'कृपया एक वैध ईमेल पता दर्ज करें।' : 'Please provide a valid email address.');
      return;
    }
    if (!newsletterConsent) {
      setNewsletterStatus('error');
      setNewsletterMessage(isHindi ? 'कृपया वेलनेस बुलेटिन प्राप्त करने हेतु सहमति दें।' : 'Please accept consent to receive wellness newsletters.');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterMessage(isHindi ? 'कांतिवेदा वेलनेस नोट्स की सदस्यता लेने के लिए धन्यवाद।' : 'Thank you for subscribing to Kantiveda Wellness Notes.');
    setNewsletterEmail('');
    setNewsletterConsent(false);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION: SDL India Inspired Split Layout with Photography          */}
      {/* ========================================================================= */}
      <AyurvedicHeroSplit />

      {/* ========================================================================= */}
      {/* 2. SHOP BY CATEGORY: All 8 Classical Dosage Categories                     */}
      {/* ========================================================================= */}
      <ScrollReveal>
        <section id="home-categories-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-3 border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
                {isHindi ? 'शास्त्रीय आयुर्वेदिक योग' : 'Classical Ayurvedic Preparations'}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mt-1">
                {isHindi ? 'श्रेणी अनुसार उत्पाद खोजें' : 'Shop by Category'}
              </h2>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
                {isHindi
                  ? 'पारंपरिक संहिताओं के अनुसार तैयार 8 शास्त्रीय औषधीय श्रेणियों का अन्वेषण करें।'
                  : 'Explore 8 classical Ayurvedic dosage forms crafted according to traditional Samhitas.'}
              </p>
            </div>
            <button
              onClick={() => navigate('/shop')}
              className="mt-3 md:mt-0 text-xs font-semibold text-[#293B27] dark:text-[#87E64C] hover:underline flex items-center gap-1 group cursor-pointer"
            >
              <span>{isHindi ? 'सभी श्रेणियाँ देखें' : 'Explore all categories'}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>

          {/* 8 Classical Categories Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {categories.map((cat) => {
              const renderIcon = () => {
                switch (cat.slug) {
                  case 'granules':
                    return <Sparkles className="w-5 h-5" />;
                  case 'bhasma':
                    return <Flame className="w-5 h-5" />;
                  case 'guggulu':
                    return <ShieldCheck className="w-5 h-5" />;
                  case 'loh':
                    return <Zap className="w-5 h-5" />;
                  case 'mandur':
                    return <Compass className="w-5 h-5" />;
                  case 'parpati':
                    return <Layers className="w-5 h-5" />;
                  case 'pure-herbs':
                    return <Leaf className="w-5 h-5" />;
                  case 'bati':
                    return <CircleDot className="w-5 h-5" />;
                  default:
                    return <Leaf className="w-5 h-5" />;
                }
              };

              return (
                <div
                  key={cat.id}
                  onClick={() => navigate(`/categories/${cat.slug}`)}
                  className="group p-5 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] group-hover:bg-[#87E64C] text-[#293B27] dark:text-[#87E64C] group-hover:text-[#1F1F1F] flex items-center justify-center transition-all duration-200 mb-3.5 group-hover:scale-105">
                      {renderIcon()}
                    </div>
                    <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] transition-colors leading-snug">
                      {getCategoryName(cat)}
                    </h3>
                    <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] line-clamp-2 mt-1.5 leading-relaxed">
                      {getCategoryTagline(cat)}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[#E2EBDC]/80 dark:border-[#3A3A3A] flex items-center justify-between text-xs font-semibold text-[#293B27] dark:text-[#87E64C]">
                    <span className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C]">
                      {cat.productCount ?? 0} {isHindi ? 'उत्पाद' : (cat.productCount === 1 ? 'Product' : 'Products')}
                    </span>
                    <span className="text-[#87E64C] group-hover:translate-x-1 transition-transform font-bold">
                      →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* ========================================================================= */}
      {/* 3. BEST SELLING PRODUCTS: Carousel / Grid with Direct Actions              */}
      {/* ========================================================================= */}
      <ScrollReveal>
        <section id="home-featured-products" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 pb-3 border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
                {isHindi ? 'समय-परीक्षित शास्त्रीय योग' : 'Time-Tested Formulations'}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mt-1">
                {isHindi ? 'सर्वाधिक लोकप्रिय उत्पाद' : 'Best Selling Products'}
              </h2>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
                {isHindi
                  ? 'अनुभवी आयुर्वेद आचार्यों एवं योग्य बी.ए.एम.एस. वैद्यों के मार्गदर्शन में तैयार शुद्ध औषधियां।'
                  : 'Formulated under the guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors.'}
              </p>
            </div>

            {/* Quick Filter Tabs */}
            <div className="mt-4 md:mt-0 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none]">
              <button
                onClick={() => setBestSellerTab('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  bestSellerTab === 'all'
                    ? 'bg-[#293B27] text-white dark:bg-[#87E64C] dark:text-[#1F1F1F]'
                    : 'bg-[#F2F9EC] dark:bg-[#242424] text-[#1F1F1F] dark:text-[#D4E4CF] hover:bg-[#E2EBDC]'
                }`}
              >
                {isHindi ? 'सभी लोकप्रिय' : 'All Best Sellers'}
              </button>
              <button
                onClick={() => setBestSellerTab('bati')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  bestSellerTab === 'bati'
                    ? 'bg-[#293B27] text-white dark:bg-[#87E64C] dark:text-[#1F1F1F]'
                    : 'bg-[#F2F9EC] dark:bg-[#242424] text-[#1F1F1F] dark:text-[#D4E4CF] hover:bg-[#E2EBDC]'
                }`}
              >
                {isHindi ? 'वटी एवं गोलियां' : 'Tablets & Bati'}
              </button>
              <button
                onClick={() => setBestSellerTab('granules')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  bestSellerTab === 'granules'
                    ? 'bg-[#293B27] text-white dark:bg-[#87E64C] dark:text-[#1F1F1F]'
                    : 'bg-[#F2F9EC] dark:bg-[#242424] text-[#1F1F1F] dark:text-[#D4E4CF] hover:bg-[#E2EBDC]'
                }`}
              >
                {isHindi ? 'चूर्ण व ग्रैन्यूल्स' : 'Granules & Churnas'}
              </button>
              <button
                onClick={() => setBestSellerTab('herbs')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  bestSellerTab === 'herbs'
                    ? 'bg-[#293B27] text-white dark:bg-[#87E64C] dark:text-[#1F1F1F]'
                    : 'bg-[#F2F9EC] dark:bg-[#242424] text-[#1F1F1F] dark:text-[#D4E4CF] hover:bg-[#E2EBDC]'
                }`}
              >
                {isHindi ? 'भस्म व शुद्ध जड़ी-बूटियां' : 'Bhasma & Pure Herbs'}
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigate('/shop')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold tracking-wider uppercase hover:bg-[#374E34] dark:hover:bg-[#78d73d] transition-all hover:shadow-md cursor-pointer"
            >
              <span>{isHindi ? 'सम्पूर्ण कैटलॉग देखें' : 'View Complete Catalog (All Products)'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </ScrollReveal>

      {/* ========================================================================= */}
      {/* 4. SHOP BY WELLNESS CATEGORY: 5 Classical Therapeutic Pillars             */}
      {/* ========================================================================= */}
      <ScrollReveal>
        <section id="home-wellness-pillars" className="bg-[#FAFDF7] dark:bg-[#161616] py-14 px-4 sm:px-6 border-y border-[#E2EBDC] dark:border-[#3A3A3A] scroll-mt-24">
          <div className="container mx-auto">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
                {isHindi ? 'दोष एवं धातु अनुसार चिकित्सा' : 'Targeted Health Outcomes'}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-white mt-1">
                {isHindi ? 'स्वास्थ्य लक्ष्य अनुसार चुनें' : 'Shop by Wellness Category'}
              </h2>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1 leading-relaxed">
                {isHindi
                  ? 'पाचन अग्नि, जोड़ों के आराम, यकृत स्वास्थ्य, रोग प्रतिरोधक क्षमता और त्वचा की कांति के लिए आयुर्वेदिक समाधान।'
                  : 'Tailored classical regimens targeting core biological systems: Agni, Asthi, Rakta, Prana, and Twak.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {wellnessPillars.map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={pillar.id}
                    onClick={() => navigate(pillar.route)}
                    className="group p-5 rounded-2xl bg-white dark:bg-[#202020] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#282828] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center mb-3 group-hover:bg-[#87E64C] group-hover:text-[#1F1F1F] transition-colors">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-[#87E64C] bg-[#293B27] px-2 py-0.5 rounded uppercase tracking-wider">
                        {pillar.sanskrit}
                      </span>
                      <h3 className="text-sm font-serif font-bold text-[#1F1F1F] dark:text-white mt-2 group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[#5C6E5A] dark:text-[#A3A3A3] mt-1.5 leading-relaxed line-clamp-3">
                        {pillar.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center justify-between text-xs font-semibold text-[#293B27] dark:text-[#87E64C]">
                      <span>{isHindi ? 'उत्पाद देखें' : 'View Remedies'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ========================================================================= */}
      {/* 5. QUALITY AND TRUST SECTION: Inspired by SDL India Standards              */}
      {/* ========================================================================= */}
      <ScrollReveal>
        <section id="home-quality-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
          <div className="max-w-4xl mx-auto text-center space-y-3 mb-12">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
              {isHindi ? 'हमारा अटल संकल्प' : 'Our Uncompromising Standard'}
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
              {isHindi ? 'विश्वसनीय गुणवत्ता एवं शास्त्रीय निर्माण' : 'Quality & Trust You Can Rely On'}
            </h2>
            <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed max-w-2xl mx-auto">
              {isHindi
                ? 'कच्ची जड़ी-बूटी पहचान से लेकर शास्त्रीय शोधन एवं पाक प्रक्रियाओं तक, हमारी औषधियाँ योग्य चिकित्सा देखरेख में गुणवत्ता-परीक्षित की जाती हैं।'
                : 'From botanical identity verification in the Himalayas to multi-day Bhavana trituration, Kanti Veda adheres to the highest Ayurvedic standards.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3 hover:border-[#87E64C] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center font-bold text-base">
                01
              </div>
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                {isHindi ? 'कच्ची वनौषधियों का कठोर चयन' : 'Ethical Botanical Sourcing'}
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                {isHindi
                  ? 'प्रत्येक जड़ी-बूटी—शिलाजीत से लेकर जैविक गुड़मार व शल्लकी तक—की सही प्रजाति, शुद्धता और सुगंध का सूक्ष्म मूल्यांकन किया जाता है।'
                  : 'Every raw botanical—from high-altitude purified Shilajit to Shallaki and Gudmar—is evaluated for correct species and active potency.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3 hover:border-[#87E64C] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center font-bold text-base">
                02
              </div>
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                {isHindi ? 'शास्त्रीय संहिताओं के नियम' : 'Classical Shastra Manufacturing'}
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                {isHindi
                  ? 'चरक संहिता व रसतरंगिणी के अनुसार भावना (Trituration), शोधन (Purification) और पाक (Decoction) की विधियों का पूर्ण सम्मान।'
                  : 'Formulated strictly in compliance with Bhavana, Shodhana, and Paka protocols outlined in classical Charaka & Sharangadhara Samhitas.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3 hover:border-[#87E64C] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center font-bold text-base">
                03
              </div>
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                {isHindi ? 'बी.ए.एम.एस. डॉक्टरों का मार्गदर्शन' : 'Doctor & Vaidya Guidance'}
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                {isHindi
                  ? 'अनुभवी आयुर्वेद आचार्यों और बी.ए.एम.एस. डॉक्टरों की देखरेख में निर्माण तथा निःशुल्क व्हाट्सएप परामर्श सुविधा।'
                  : 'Every formula is reviewed by certified Ayurvedic physicians, paired with direct WhatsApp guidance for real patrons.'}
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigate('/quality-control')}
              className="px-6 py-2.5 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#293B27] dark:hover:bg-[#87E64C] hover:text-white dark:hover:text-[#1F1F1F] transition-all cursor-pointer"
            >
              {isHindi ? 'हमारे गुणवत्ता मानक देखें →' : 'Explore Our Complete Quality Standards →'}
            </button>
          </div>
        </section>
      </ScrollReveal>

      {/* ========================================================================= */}
      {/* 6. BRAND PHILOSOPHY & EXACT TAGLINE EDITORIAL BANNER                       */}
      {/* ========================================================================= */}
      <ScrollReveal>
        <section className="bg-[#243422] text-[#F7FEF0] py-16 px-4 sm:px-6">
          <div className="container mx-auto max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-4">
                <span className="text-xs font-semibold tracking-wider uppercase text-[#87E64C]">
                  {isHindi ? 'संस्थान दर्शन' : 'Brand Philosophy'}
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
                  {isHindi ? '“हर घर तक आयुर्वेद पहुँचाना”' : '“Taking Ayurveda to Every Home”'}
                </h2>
                <p className="text-sm text-[#D4E4CF] font-light leading-relaxed">
                  {isHindi
                    ? 'कांतिवेदा (Kantiveda Ayurved) की परिकल्पना शास्त्रीय आयुर्वेदिक संहिताओं के अमर ज्ञान और आधुनिक परिवारों की स्वास्थ्य आवश्यकताओं के समन्वय हेतु की गई है।'
                    : 'Kanti Veda was conceived to bridge classical Ayurvedic wisdom and the daily wellness needs of modern households across India.'}
                </p>
                <div className="space-y-2.5 pt-2 text-xs text-[#D4E4CF]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#87E64C] shrink-0 mt-0.5" />
                    <span><strong>100% Herbal Purity:</strong> No synthetic chemicals or undisclosed fillers.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#87E64C] shrink-0 mt-0.5" />
                    <span><strong>Free Shipping on ₹999+:</strong> Delivery across India with zero hidden fees.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#87E64C] shrink-0 mt-0.5" />
                    <span><strong>WhatsApp Care (+91 98965656400):</strong> Dedicated Vaidya support for every order.</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/about-us')}
                  className="mt-3 px-5 py-2.5 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#78d73d] transition-all cursor-pointer"
                >
                  {isHindi ? 'हमारे बारे में और पढ़ें' : 'Read More About Us'}
                </button>
              </div>

              {/* Editorial Card with exact untranslated tagline */}
              <div className="p-8 rounded-2xl bg-[#2D402B] border border-[#3E573B] space-y-4 shadow-xl">
                <div className="text-xs font-semibold text-[#87E64C] uppercase tracking-wider">
                  Official Brand Identity
                </div>
                {/* Exact Tagline: "Ayurveda ka anmol khazana" */}
                <p className="text-2xl sm:text-3xl font-serif italic text-white font-bold leading-snug">
                  “Ayurveda ka anmol khazana”
                </p>
                <p className="text-xs text-[#C2D4BA] leading-relaxed">
                  {isHindi
                    ? 'आयुर्वेद मात्र नुस्खों का संग्रह नहीं है; यह जीवन शैली, संतुलन और प्रकृति की आरोग्यकारी क्षमता का अनमोल खजाना है।'
                    : 'Ayurveda is not merely a collection of remedies; it is an invaluable treasure of lifestyle balance, holistic harmony, and reverence for nature.'}
                </p>
                <div className="pt-4 border-t border-[#3E573B] flex items-center justify-between">
                  <div>
                    <div className="text-xs text-white font-semibold">Kantiveda Ayurved</div>
                    <div className="text-[11px] text-[#A6C09F]">Guided by B.A.M.S. Advisors</div>
                  </div>
                  <span className="text-[11px] font-bold text-[#87E64C] bg-[#1E2E1B] px-2.5 py-1 rounded-full border border-[#87E64C]/30">
                    Est. Classical Heritage
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ========================================================================= */}
      {/* 7. CUSTOMER TESTIMONIALS: Verified Patron Experiences                      */}
      {/* ========================================================================= */}
      <ScrollReveal>
        <section id="home-testimonials-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-3 border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
                {isHindi ? 'संतुष्ट ग्राहकों के अनुभव' : 'Verified Buyer Reviews'}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mt-1">
                {isHindi ? 'हमारे ग्राहकों की आवाज' : 'Customer Testimonials'}
              </h2>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
                {isHindi
                  ? 'कांतिवेदा की प्रामाणिक शास्त्रीय औषधियों का उपयोग करने वाले परिवारों के वास्तविक अनुभव।'
                  : 'Real experiences from patrons across India who trust Kanti Veda for their family healthcare.'}
              </p>
            </div>
            <div className="mt-3 md:mt-0 flex items-center gap-2 text-xs font-semibold text-[#293B27] dark:text-[#87E64C]">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span>4.9 / 5.0 (2,400+ Verified Orders)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {customerReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] flex flex-col justify-between hover:border-[#87E64C] hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] bg-[#F2F9EC] dark:bg-[#1E2E1B] text-[#293B27] dark:text-[#87E64C] px-2 py-0.5 rounded-md font-semibold border border-[#E2EBDC] dark:border-[#3A3A3A]">
                      Verified Order
                    </span>
                  </div>

                  <h4 className="text-sm font-serif font-bold text-[#1F1F1F] dark:text-white mb-1.5">
                    “{rev.title}”
                  </h4>
                  <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                    {rev.comment}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2EBDC] dark:border-[#3A3A3A] mt-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-[#1F1F1F] dark:text-white">
                        {rev.name}
                      </div>
                      <div className="text-[10px] text-[#7A8C78] dark:text-[#8E8E8E]">
                        {rev.location}
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-[#293B27] dark:text-[#87E64C] bg-[#FAFDF7] dark:bg-[#1E1E1E] px-2 py-1 rounded border border-[#E2EBDC] dark:border-[#3A3A3A]">
                      {rev.product}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ========================================================================= */}
      {/* 8. AYURVEDIC KNOWLEDGE & BLOGS: Rich Botanical Imagery                     */}
      {/* ========================================================================= */}
      <ScrollReveal>
        <section className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-3 border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
                {isHindi ? 'आयुर्वेदिक ज्ञान केंद्र' : 'Ayurvedic Knowledge Library'}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mt-1">
                {isHindi ? 'हमारे वेलनेस ब्लॉग से' : 'Ayurvedic Knowledge & Blogs'}
              </h2>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
                {isHindi
                  ? 'शैक्षणिक विश्वसनीयता हेतु बी.ए.एम.एस. सलाहकारों द्वारा समीक्षित ज्ञानवर्धक लेख।'
                  : 'Reviewed by Ayurvedic B.A.M.S. advisors for authentic health education.'}
              </p>
            </div>
            <button
              onClick={() => navigate('/blog')}
              className="mt-3 md:mt-0 text-xs font-semibold text-[#293B27] dark:text-[#87E64C] hover:underline cursor-pointer"
            >
              {isHindi ? 'सभी लेख पढ़ें →' : 'Read All Articles →'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Featured Knowledge Visual Card (5 Cols) */}
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#202020] shadow-md group">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/src/assets/images/ayurvedic_botanical_knowledge_1793990321179.jpg"
                  alt="Ayurvedic Botanical Knowledge - Churna and Pure Herbs"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                />
                <div className="absolute top-3 left-3 bg-[#293B27]/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider backdrop-blur-xs">
                  Apothecary Spotlight
                </div>
              </div>
              <div className="p-5 space-y-2.5">
                <span className="text-[11px] font-bold text-[#87E64C] bg-[#293B27] px-2 py-0.5 rounded uppercase tracking-wider">
                  Rasashastra Guide
                </span>
                <h3 className="text-lg font-serif font-bold text-[#1F1F1F] dark:text-white leading-snug">
                  {isHindi ? 'त्रिफला, आमलकी व अश्वगंधा का शास्त्रीय महत्व' : 'The Science of Polyherbal Synergy in Classical Churnas'}
                </h3>
                <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed line-clamp-3">
                  Discover how whole herbs act synergistically without synthetic isolates, honoring traditional Prakriti and Agni principles.
                </p>
                <button
                  onClick={() => navigate('/blog')}
                  className="pt-2 text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Articles List (7 Cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BLOG_ARTICLES.slice(0, 4).map((article) => (
                <article
                  key={article.id}
                  onClick={() => navigate(`/blog/${article.slug}`)}
                  className="group p-5 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                      <span className="font-bold text-[#293B27] dark:text-[#87E64C] uppercase">{article.category}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-sm font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E2EBDC] dark:border-[#3A3A3A] mt-3 flex items-center justify-between text-xs font-semibold text-[#293B27] dark:text-[#87E64C]">
                    <span>{isHindi ? 'पूरा लेख पढ़ें' : 'Read Full Guide'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ========================================================================= */}
      {/* 9. FREQUENTLY ASKED QUESTIONS ACCORDION                                    */}
      {/* ========================================================================= */}
      <ScrollReveal>
        <FaqSection id="home-faq-section" />
      </ScrollReveal>

      {/* ========================================================================= */}
      {/* 10. NEWSLETTER & WELLNESS NOTES SECTION                                    */}
      {/* ========================================================================= */}
      <ScrollReveal>
        <section className="container mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#293B27] to-[#1C281B] text-white p-8 md:p-12 shadow-xl border border-[#374E34]">
            <div className="max-w-2xl mx-auto text-center space-y-4">
              <span className="text-xs font-semibold tracking-wider uppercase text-[#87E64C]">
                {isHindi ? 'आरोग्य एवं ज्ञान बुलेटिन' : 'Educational Wellness Updates'}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
                {isHindi ? 'कांतिवेदा आयुर्वेद बुलेटिन की सदस्यता लें' : 'Subscribe to Kantiveda Ayurveda Notes'}
              </h2>
              <p className="text-xs sm:text-sm text-[#D4E4CF] font-light leading-relaxed">
                {isHindi
                  ? 'ऋतुचर्या निर्देश, जड़ी-बूटी ज्ञान और उत्पाद समाचार प्राप्त करें। कोई स्पैम नहीं, केवल प्रामाणिक आयुर्वेदिक ज्ञान।'
                  : 'Receive seasonal Ritucharya guides, herbal ingredient spotlights, and genuine brand news. No spam, only authentic Ayurvedic wellness education.'}
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-3 pt-2">
                <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={isHindi ? 'अपना ईमेल पता दर्ज करें' : 'Enter your email address'}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 text-xs focus:outline-none focus:bg-white/20"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#7ad541] hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>{isHindi ? 'सदस्य बनें' : 'Subscribe'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#A6C09F]">
                  <input
                    type="checkbox"
                    id="newsletterConsent"
                    checked={newsletterConsent}
                    onChange={(e) => setNewsletterConsent(e.target.checked)}
                    className="rounded border-[#3E573B] text-[#87E64C] focus:ring-0"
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
