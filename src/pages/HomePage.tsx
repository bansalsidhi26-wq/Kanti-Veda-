import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { CATEGORIES, PRODUCTS, BLOG_ARTICLES, GENERAL_FAQS, BRAND_INFO } from '../data/catalog';
import { AyurvedicHeroSplit } from '../components/home/AyurvedicHeroSplit';
import { QualitySealBadge } from '../components/common/BotanicalArt';
import { ProductCard } from '../components/shop/ProductCard';
import { FaqSection } from '../components/home/FaqSection';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { 
  ArrowRight, 
  CheckCircle2, 
  ChevronDown, 
  Leaf, 
  Sparkles, 
  ShieldCheck, 
  Compass, 
  BookOpen, 
  Send, 
  Phone, 
  MessageCircle, 
  Mail,
  Flame,
  Zap,
  Layers,
  CircleDot
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { navigate } = useNavigation();

  // Newsletter Form State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      setNewsletterStatus('error');
      setNewsletterMessage('Please provide a valid email address.');
      return;
    }
    if (!newsletterConsent) {
      setNewsletterStatus('error');
      setNewsletterMessage('Please accept consent to receive wellness newsletters.');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterMessage('Thank you for subscribing to Kantiveda Wellness Notes.');
    setNewsletterEmail('');
    setNewsletterConsent(false);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* SECTION 2: Split-Layout Hero Section */}
      <AyurvedicHeroSplit />

      {/* SECTION 3: Shop by Category */}
      <ScrollReveal>
        <section id="home-categories-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-3 border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
                Classical Ayurvedic Preparations
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mt-1">
                Shop by Category
              </h2>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
                Explore authentic classical dosage forms crafted according to traditional Samhitas.
              </p>
            </div>
            <button
              onClick={() => navigate('/shop')}
              className="mt-3 md:mt-0 text-xs font-semibold text-[#293B27] dark:text-[#87E64C] hover:underline flex items-center gap-1 group"
            >
              <span>Explore all categories</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>

          {/* 8 Categories Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CATEGORIES.map((cat) => {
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
                  className="group p-5 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-in-out cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] group-hover:bg-[#87E64C] text-[#293B27] dark:text-[#87E64C] group-hover:text-[#1F1F1F] flex items-center justify-center transition-colors mb-3.5 group-hover:scale-105 transition-transform duration-200">
                      {renderIcon()}
                    </div>
                    <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] transition-colors leading-snug">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] line-clamp-2 mt-1.5 leading-relaxed">
                      {cat.tagline}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[#E2EBDC]/80 dark:border-[#3A3A3A] flex items-center justify-between text-xs font-semibold text-[#293B27] dark:text-[#87E64C]">
                    <span className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C]">
                      {cat.productCount ?? 0} {cat.productCount === 1 ? 'Product' : 'Products'}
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

      {/* SECTION 4: Featured Products */}
      <ScrollReveal>
        <section id="home-featured-products" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-3 border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
                Time-Tested Formulations
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mt-1">
                Featured Ayurvedic Products
              </h2>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
                Formulated under the guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors.
              </p>
            </div>
            <button
              onClick={() => navigate('/shop')}
              className="mt-3 md:mt-0 text-xs font-semibold text-[#293B27] dark:text-[#87E64C] hover:underline flex items-center gap-1 group"
            >
              <span>View Complete Catalog</span>
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 5: Our Philosophy */}
      <ScrollReveal>
        <section className="bg-[#243422] text-[#F7FEF0] py-16 px-4 sm:px-6">
          <div className="container mx-auto max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-5">
                <span className="text-xs font-semibold tracking-wider uppercase text-[#87E64C]">
                  Brand Philosophy
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
                  “Taking Ayurveda to Every Home”
                </h2>
                <p className="text-sm text-[#D4E4CF] font-light leading-relaxed">
                  Kanti Veda (Kantiveda Ayurved) was conceived to bridge classical Ayurvedic wisdom and the daily health demands of contemporary households.
                </p>
                <div className="space-y-3 pt-2 text-xs text-[#D4E4CF]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#87E64C] flex-shrink-0 mt-0.5" />
                    <span><strong>Traditional Knowledge:</strong> Grounded in the enduring tenets of classical Samhitas.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#87E64C] flex-shrink-0 mt-0.5" />
                    <span><strong>Carefully Selected Botanicals:</strong> Herbs sourced for purity, potency, and botanical authenticity.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#87E64C] flex-shrink-0 mt-0.5" />
                    <span><strong>Responsible Education:</strong> Transparent labeling, realistic benefits, and physician guidance.</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/about-us')}
                  className="mt-4 px-5 py-2.5 rounded-lg bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#78d73d] hover:shadow-lg hover:-translate-y-1 active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer"
                >
                  Read More About Us
                </button>
              </div>

              {/* Editorial Card */}
              <div className="p-8 rounded-2xl bg-[#2D402B] border border-[#3E573B] space-y-4 hover:shadow-xl transition-shadow duration-300">
                <div className="text-xs font-medium text-[#87E64C] uppercase tracking-wider">
                  Official Tagline
                </div>
                <p className="text-2xl font-serif italic text-white">
                  “Ayurved Ka Anmol Khazana”
                </p>
                <p className="text-xs text-[#C2D4BA] leading-relaxed">
                  Ayurveda is not merely a compendium of remedies; it is an invaluable treasure of lifestyle, balance, and deep respect for the healing intelligence of nature.
                </p>
                <div className="pt-4 border-t border-[#3E573B]">
                  <div className="text-xs text-white font-semibold">Kantiveda Ayurved</div>
                  <div className="text-[11px] text-[#A6C09F]">Guided by B.A.M.S. Advisors</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 6: Quality You Can Trust */}
      <ScrollReveal>
        <section id="home-quality-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
          <div className="max-w-4xl mx-auto text-center space-y-3 mb-10">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
              Our Uncompromising Standard
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
              Quality You Can Trust
            </h2>
            <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed max-w-2xl mx-auto">
              From raw botanical identity evaluation to classical decoction parameters, our formulations undergo quality-conscious processes under qualified medical supervision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3 hover:border-[#87E64C] dark:hover:border-[#87E64C] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out">
              <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                Botanical Selection & Identification
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                Every herb—from high-altitude Shilajit to organic Gudmar and Shallaki—is evaluated for correct botanical species, visual purity, and sensory aroma.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3 hover:border-[#87E64C] dark:hover:border-[#87E64C] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out">
              <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                Doctor-Guided Formulations
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                Developed under the guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors to respect polyherbal synergy (Samyoga).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3 hover:border-[#87E64C] dark:hover:border-[#87E64C] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out">
              <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                Product Consistency & Safety
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                Rigid evaluation checks for heavy metals, microbial limits, and moisture content ensure each batch remains clean and reliable.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigate('/quality-control')}
              className="px-6 py-2.5 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#293B27] dark:hover:bg-[#87E64C] hover:text-white dark:hover:text-[#1F1F1F] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer"
            >
              Explore Our Quality Standards →
            </button>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 7: Fresh Herbs and Natural Remedies */}
      <ScrollReveal>
        <section id="home-botanical-section" className="bg-[#FAFDF7] dark:bg-[#1A1A1A] border-y border-[#E2EBDC] dark:border-[#3A3A3A] py-14 px-4 sm:px-6 scroll-mt-24">
          <div className="container mx-auto max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
                  Botanical Wisdom
                </span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                  Fresh Herbs, Time-Tested Wisdom
                </h2>
                <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                  Ayurveda honors the innate intelligence of nature. Whole herbs contain hundreds of organic co-factors that work synergistically in the human body.
                </p>
                <div className="p-4 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-2 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
                  <div className="font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#87E64C]" />
                    <span>Responsible Healthcare Perspective</span>
                  </div>
                  <p>
                    Natural ingredients offer profound wellness support, yet they are not replacements for emergency clinical treatment. We believe in clear education and physician oversight.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] hover:-translate-y-1 hover:shadow-sm transition-all duration-200">
                  <h4 className="text-xs font-bold text-[#293B27] dark:text-[#87E64C] uppercase">Gudmar</h4>
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] italic">Gymnema sylvestre</p>
                  <p className="text-xs text-[#1F1F1F] dark:text-[#F5F5F5] mt-1.5 leading-snug">Metabolic and carbohydrate balance</p>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] hover:-translate-y-1 hover:shadow-sm transition-all duration-200">
                  <h4 className="text-xs font-bold text-[#293B27] dark:text-[#87E64C] uppercase">Shallaki</h4>
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] italic">Boswellia serrata</p>
                  <p className="text-xs text-[#1F1F1F] dark:text-[#F5F5F5] mt-1.5 leading-snug">Joint comfort & ease of movement</p>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] hover:-translate-y-1 hover:shadow-sm transition-all duration-200">
                  <h4 className="text-xs font-bold text-[#293B27] dark:text-[#87E64C] uppercase">Triphala</h4>
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] italic">Three Sacred Fruits</p>
                  <p className="text-xs text-[#1F1F1F] dark:text-[#F5F5F5] mt-1.5 leading-snug">Gut harmony & natural detoxification</p>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] hover:-translate-y-1 hover:shadow-sm transition-all duration-200">
                  <h4 className="text-xs font-bold text-[#293B27] dark:text-[#87E64C] uppercase">Ashwagandha</h4>
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] italic">Withania somnifera</p>
                  <p className="text-xs text-[#1F1F1F] dark:text-[#F5F5F5] mt-1.5 leading-snug">Adaptogenic vitality and nervous calm</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 8: About Kanti Veda Snippet */}
      <ScrollReveal>
        <section id="home-about-section" className="container mx-auto px-4 sm:px-6 scroll-mt-24">
          <div className="rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] p-8 md:p-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 hover:shadow-md transition-shadow duration-300">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
                The Company Behind the Heritage
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                Kanti Veda (Kantiveda Ayurved)
              </h2>
              <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                Operating with an abiding vision of taking Ayurveda to every home, Kanti Veda develops pure, accessible herbal solutions crafted under qualified B.A.M.S. doctor supervision.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#293B27] dark:text-[#87E64C] font-semibold pt-2">
                <span>Customer Care: {BRAND_INFO.customerCare}</span>
                <span aria-hidden="true">·</span>
                <span>Email: {BRAND_INFO.email}</span>
              </div>
            </div>

            <div className="flex-shrink-0 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => navigate('/about-us')}
                className="px-6 py-3 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider hover:bg-[#374E34] dark:hover:bg-[#78d73d] hover:shadow-lg hover:-translate-y-1 active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer"
              >
                Learn About Us
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="px-6 py-3 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#293B27] dark:hover:bg-[#87E64C] hover:text-white dark:hover:text-[#1F1F1F] hover:shadow-md hover:-translate-y-1 active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer"
              >
                Contact Support
              </button>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 9: Wellness Blog */}
      <ScrollReveal>
        <section className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-3 border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
                Ayurvedic Knowledge Library
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mt-1">
                From Our Wellness Blog
              </h2>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
                Reviewed by Ayurvedic B.A.M.S. advisors for educational responsibility.
              </p>
            </div>
            <button
              onClick={() => navigate('/blog')}
              className="mt-3 md:mt-0 text-xs font-semibold text-[#293B27] dark:text-[#87E64C] hover:underline"
            >
              Read All Articles →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => navigate(`/blog/${article.slug}`)}
                className="group p-5 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-in-out cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                    <span className="font-semibold text-[#293B27] dark:text-[#87E64C] uppercase">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2EBDC] dark:border-[#3A3A3A] mt-4 flex items-center justify-between text-xs font-semibold text-[#293B27] dark:text-[#87E64C]">
                  <span>Read Full Guide</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 10: Frequently Asked Questions */}
      <ScrollReveal>
        <FaqSection id="home-faq-section" />
      </ScrollReveal>

      {/* SECTION 11: Newsletter Section */}
      <ScrollReveal>
        <section className="container mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#293B27] to-[#1C281B] text-white p-8 md:p-12 shadow-xl border border-[#374E34]">
            <div className="max-w-2xl mx-auto text-center space-y-4">
              <span className="text-xs font-semibold tracking-wider uppercase text-[#87E64C]">
                Educational Wellness Updates
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
                Subscribe to Kantiveda Ayurveda Notes
              </h2>
              <p className="text-xs sm:text-sm text-[#D4E4CF] font-light leading-relaxed">
                Receive seasonal Ritucharya guides, herbal ingredient spotlights, and genuine brand news. No spam, only authentic Ayurvedic wellness education.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-3 pt-2">
                <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 text-xs focus:outline-none focus:bg-white/20"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#7ad541] hover:shadow-lg hover:-translate-y-1 active:translate-y-0 transition-all duration-200 ease-in-out flex items-center justify-center gap-1.5 cursor-pointer group"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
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
                    I agree to receive educational wellness updates from Kantiveda Ayurved.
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
