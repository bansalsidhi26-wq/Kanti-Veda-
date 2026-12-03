import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useWebsiteTour } from '../../context/WebsiteTourContext';
import { useLanguage } from '../../context/LanguageContext';
import heroBotanicalImage from '../../assets/images/hero_ayurvedic_botanical_composition_1795931294813.jpg';
import {
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Leaf,
  Compass,
  Truck,
  Award,
} from 'lucide-react';

export const AyurvedicHeroSplit: React.FC = () => {
  const { navigate } = useNavigation();
  const { startTour } = useWebsiteTour();
  const { isHindi } = useLanguage();
  const [imageError, setImageError] = useState(false);

  const trustHighlights = [
    {
      icon: Truck,
      title: isHindi ? 'मुफ़्त डिलीवरी (₹999+)' : 'Free Shipping (₹999+)',
      subtitle: isHindi
        ? '₹999 या अधिक के सभी ऑर्डरों पर पूरे भारत में डिलीवरी'
        : 'Complimentary pan-India delivery on orders ₹999 & above',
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

  return (
    <section className="relative w-full bg-gradient-to-b from-[#F7FEF0] via-[#FAFDF7] to-[#FFFFFF] dark:from-[#121212] dark:via-[#151814] dark:to-[#121212] border-b border-[#DFEBDA] dark:border-[#2E382F] overflow-hidden">
      {/* Measured ambient botanical aura */}
      <div
        className="absolute top-0 right-0 w-[520px] h-[520px] bg-[#87E64C]/10 rounded-full blur-3xl pointer-events-none -mr-36 -mt-36"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-[#24452D]/6 dark:bg-[#87E64C]/4 rounded-full blur-3xl pointer-events-none -ml-32 -mb-32"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-10 lg:pb-12">
        {/* Editorial Asymmetric Split: Left ~45% Brand Typography, Right ~55% Botanical Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ========================================================= */}
          {/* 1. LEFT SIDE – EDITORIAL BRAND CONTENT                    */}
          {/* ========================================================= */}
          <div
            id="hero-brand-section"
            className="lg:col-span-5 flex flex-col justify-center text-left space-y-5 lg:pr-4 z-10 scroll-mt-28"
          >
            {/* Unboxed Editorial Kicker with Hairline Accent */}
            <div className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] uppercase text-[#24452D] dark:text-[#87E64C]">
              <span className="w-7 h-[2px] bg-[#87E64C] shrink-0" aria-hidden="true" />
              <span>{isHindi ? 'प्रामाणिक शास्त्रीय आयुर्वेद' : 'Authentic Ayurvedic Heritage'}</span>
            </div>

            {/* Brand Name: KANTI VEDA */}
            <div className="space-y-2.5">
              <h1 className="text-[clamp(2.5rem,4.6vw,3.9rem)] font-serif font-bold text-[#1F1F1F] dark:text-white tracking-tight leading-[1.06] text-balance select-none">
                {isHindi ? 'कांतिवेदा' : 'KANTI VEDA'}
              </h1>

              {/* Exact Brand Tagline */}
              <p className="text-xl sm:text-2xl lg:text-[26px] font-serif italic text-[#24452D] dark:text-[#87E64C] font-semibold tracking-wide leading-snug">
                “Ayurveda ka Anmol Khazana”
              </p>
            </div>

            {/* Supporting Editorial Description */}
            <p className="text-sm sm:text-[15px] text-[#3B4E3E] dark:text-[#CFE0D1] leading-[1.7] font-normal max-w-xl">
              {isHindi
                ? 'प्रकृति और प्राचीन आयुर्वेदिक संहिताओं से प्रेरित शुद्ध वनौषधि योगों के माध्यम से समग्र दैनिक स्वास्थ्य का अनुभव करें। अनुभवी वैद्यों एवं बी.ए.एम.एस. चिकित्सकों के मार्गदर्शन में निर्मित।'
                : 'Experience the timeless heritage of Indian Ayurveda through thoughtfully prepared classical herbal formulations—guided by experienced Acharyas and qualified B.A.M.S. doctors for everyday wellness.'}
            </p>

            {/* Unboxed Architectural Credential Line */}
            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#24452D] dark:text-[#CFE0D1] border-y border-[#DFEBDA] dark:border-[#2E382F] py-3">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#24452D] dark:text-[#87E64C] shrink-0" />
                {isHindi ? 'बी.ए.एम.एस. डॉक्टरों द्वारा निर्देशित' : 'Guided by B.A.M.S. Doctors'}
              </span>
              <span className="text-[#BDD3B7] dark:text-[#3A4A3D]" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-[#24452D] dark:text-[#87E64C] shrink-0" />
                {isHindi ? '100% शुद्ध वनौषधि घटक' : '100% Botanical Ingredients'}
              </span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="pt-1 flex flex-row items-center gap-3 sm:gap-3.5 flex-wrap sm:flex-nowrap">
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] px-6 sm:px-7 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs sm:text-sm tracking-wide shadow-sm hover:bg-[#78d73d] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-out cursor-pointer select-none group"
              >
                <span>{isHindi ? 'औषधियाँ देखें' : 'Explore Products'}</span>
                <ArrowRight className="w-4 h-4 text-[#1F1F1F] group-hover:translate-x-1 transition-transform duration-200" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-12 sm:h-[52px] px-6 sm:px-7 rounded-xl bg-white/80 dark:bg-[#1A211B] border-[1.5px] border-[#24452D] dark:border-[#87E64C] text-[#24452D] dark:text-[#87E64C] font-bold text-xs sm:text-sm tracking-wide hover:bg-[#24452D] dark:hover:bg-[#87E64C] hover:text-[#FFFFFF] dark:hover:text-[#121212] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-out cursor-pointer select-none group"
              >
                <MessageSquare className="w-4 h-4 transition-transform duration-200 group-hover:scale-105" />
                <span>{isHindi ? 'हमारी टीम से संपर्क करें' : 'Contact Our Team'}</span>
              </button>
            </div>

            {/* Clean Editorial Guided Tour Link (zero pill clutter) */}
            <div className="pt-0.5">
              <button
                type="button"
                onClick={startTour}
                id="hero-tour-btn"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#24452D] dark:text-[#87E64C] hover:text-[#193220] dark:hover:text-[#A4F072] transition-colors duration-200 group cursor-pointer py-1"
                aria-label="Take an interactive website tour of Kanti Veda"
              >
                <Compass className="w-4 h-4 text-[#24452D] dark:text-[#87E64C] group-hover:rotate-45 transition-transform duration-300 ease-out" />
                <span className="border-b border-[#24452D]/35 dark:border-[#87E64C]/40 group-hover:border-[#24452D] dark:group-hover:border-[#87E64C] pb-0.5">
                  {isHindi ? 'संवादात्मक वेबसाइट परिचय देखें' : 'Take a Guided Website Tour'}
                </span>
                <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform duration-200" />
              </button>
            </div>
          </div>

          {/* ========================================================= */}
          {/* 2. RIGHT SIDE – ART-DIRECTED AYURVEDIC BOTANICAL VISUAL   */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 relative flex items-center justify-center z-10 w-full lg:pl-2">
            <div className="relative w-full max-w-2xl lg:max-w-none mx-auto">
              {/* Architectural offset matte plate */}
              <div
                className="hidden sm:block absolute inset-0 translate-x-2.5 translate-y-2.5 lg:translate-x-3 lg:translate-y-3 rounded-[28px] bg-[#F7FEF0] dark:bg-[#19211B] border border-[#87E64C]/45 dark:border-[#87E64C]/25 pointer-events-none"
                aria-hidden="true"
              />

              {/* Main Gallery Frame */}
              <div className="relative w-full p-2 sm:p-2.5 rounded-[28px] bg-[#F7FEF0] dark:bg-[#1B221C] border border-[#D8E7D2] dark:border-[#2E3C31] shadow-[0_24px_60px_-24px_rgba(36,69,45,0.26)] dark:shadow-[0_24px_60px_-22px_rgba(0,0,0,0.65)] group">
                <div className="relative aspect-[4/3] w-full rounded-[20px] sm:rounded-[18px] overflow-hidden bg-[#EEF6E7] dark:bg-[#151C16]">
                  {!imageError ? (
                    <img
                      src={heroBotanicalImage}
                      alt={
                        isHindi
                          ? 'ताज़ी तुलसी, आंवला, नीम, हल्दी, अश्वगंधा और पारंपरिक पीतल के खलबत्ते के साथ प्रामाणिक भारतीय आयुर्वेदिक जड़ी-बूटियाँ'
                          : 'Authentic Indian Ayurvedic botanical composition with fresh tulsi, amla, neem leaves, turmeric, ashwagandha roots, and a hammered antique brass mortar and pestle'
                      }
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-center transform group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 text-center bg-gradient-to-br from-[#F7FEF0] via-[#E8F6DC] to-[#D6ECC4] dark:from-[#1B241C] dark:to-[#131A14]">
                      <Leaf className="w-10 h-10 text-[#24452D] dark:text-[#87E64C]" />
                      <p className="font-serif text-lg font-semibold text-[#24452D] dark:text-[#F7FEF0]">
                        {isHindi ? 'शुद्ध भारतीय आयुर्वेदिक वनौषधियाँ' : 'Pure Indian Ayurvedic Botanicals'}
                      </p>
                      <p className="text-xs text-[#4A5E4D] dark:text-[#B9CCB5] max-w-xs">
                        {isHindi
                          ? 'तुलसी · आंवला · नीम · हल्दी · अश्वगंधा'
                          : 'Tulsi · Amla · Neem · Turmeric · Ashwagandha'}
                      </p>
                    </div>
                  )}

                  {/* Measured bottom editorial scrim preserving 85%+ sunlit photography */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-28 sm:h-32 bg-gradient-to-t from-[#162B1C]/82 via-[#162B1C]/34 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Subtle top-right botanical corner frame */}
                  <div
                    className="absolute top-4 right-4 w-9 h-9 border-t border-r border-[#F7FEF0]/65 rounded-tr-lg pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Unboxed Editorial Caption & Direct Catalog Link */}
                  <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 pb-4 sm:pb-5 pt-6 flex flex-wrap sm:flex-nowrap items-end justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0 space-y-0.5 sm:space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-4 sm:w-5 h-[2px] rounded-full bg-[#87E64C] shrink-0"
                          aria-hidden="true"
                        />
                        <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#F7FEF0]">
                          {isHindi
                            ? 'तुलसी · आंवला · नीम · हल्दी · अश्वगंधा'
                            : 'Tulsi · Amla · Neem · Haldi · Ashwagandha'}
                        </p>
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#E7F3DF]/90 font-serif italic pl-6 sm:pl-7">
                        {isHindi
                          ? 'पारंपरिक भारतीय आयुर्वेदिक संहिताओं से प्रेरित शुद्ध वनौषधियाँ'
                          : 'Rooted in classical Indian Ayurvedic botanicals & preparation'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate('/shop')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7FEF0] hover:text-[#87E64C] transition-colors duration-200 whitespace-nowrap shrink-0 pb-0.5 border-b border-[#87E64C]/75 hover:border-[#87E64C] cursor-pointer"
                    >
                      <span>{isHindi ? 'संग्रह देखें' : 'Explore Collection'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. ARCHITECTURAL HAIRLINE-DIVIDED TRUST BAR                               */}
        {/* ========================================================================= */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-[#DFEBDA] dark:border-[#2E382F]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#DFEBDA] dark:divide-[#2E382F]">
            {trustHighlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 py-4 sm:py-3 lg:py-1 sm:px-4 first:sm:pl-0 last:lg:pr-0"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#24452D]/6 dark:bg-[#1E2A21] border border-[#DFEBDA] dark:border-[#2E3E31] text-[#24452D] dark:text-[#87E64C] flex items-center justify-center shrink-0 mt-0.5">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-[13px] font-bold font-sans text-[#1F1F1F] dark:text-white tracking-normal">
                      {item.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#556857] dark:text-[#A3B1A5] mt-0.5 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
