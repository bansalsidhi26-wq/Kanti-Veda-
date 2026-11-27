import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useWebsiteTour } from '../../context/WebsiteTourContext';
import { useLanguage } from '../../context/LanguageContext';
import { 
  ArrowRight, 
  MessageSquare, 
  Sparkles, 
  ShieldCheck, 
  Leaf, 
  Compass, 
  Truck, 
  Award, 
  CheckCircle2 
} from 'lucide-react';

export const AyurvedicHeroSplit: React.FC = () => {
  const { navigate } = useNavigation();
  const { startTour } = useWebsiteTour();
  const { isHindi } = useLanguage();

  return (
    <section className="relative w-full bg-gradient-to-b from-[#F7FEF0] via-[#FAFDF7] to-[#FFFFFF] dark:from-[#121212] dark:via-[#161616] dark:to-[#121212] border-b border-[#E2EBDC] dark:border-[#3A3A3A] overflow-hidden">
      {/* Subtle organic background ambient glow */}
      <div 
        className="absolute top-0 right-0 w-[550px] h-[550px] bg-[#87E64C]/12 rounded-full blur-3xl pointer-events-none -mr-32 -mt-32" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#293B27]/8 dark:bg-[#87E64C]/5 rounded-full blur-3xl pointer-events-none -ml-32 -mb-32" 
        aria-hidden="true" 
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-8">
        {/* Split Layout: Left ~45%, Right ~55% on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* ========================================================= */}
          {/* 1. LEFT SIDE – BRAND CONTENT                              */}
          {/* ========================================================= */}
          <div id="hero-brand-section" className="lg:col-span-5 flex flex-col justify-center text-left space-y-5 lg:pr-4 z-10 scroll-mt-28">
            
            {/* Traditional Heritage Micro-Eyebrow */}
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-xs text-xs font-semibold text-[#293B27] dark:text-[#87E64C] tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#87E64C] animate-pulse" aria-hidden="true" />
              <span>{isHindi ? 'प्रामाणिक शास्त्रीय आयुर्वेद' : 'Authentic Ayurvedic Heritage'}</span>
            </div>

            {/* Brand Name: KANTI VEDA */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black text-[#1F1F1F] dark:text-white tracking-tight leading-[1.08] select-none">
              {isHindi ? 'कांतिवेदा' : 'KANTI VEDA'}
            </h1>

            {/* Exact Brand Tagline everywhere: "Ayurveda ka anmol khazana" */}
            <p className="text-xl sm:text-2xl lg:text-[26px] font-serif italic text-[#293B27] dark:text-[#87E64C] font-semibold tracking-wide leading-snug">
              “Ayurveda ka anmol khazana”
            </p>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-[#3A4D38] dark:text-[#D4E4CF] leading-relaxed font-normal max-w-xl">
              {isHindi
                ? 'प्रकृति और शास्त्रीय संहिताओं से प्रेरित गुणकारी हर्बल योगों के माध्यम से आयुर्वेद के शाश्वत ज्ञान का अनुभव करें। अनुभवी वैद्यों के मार्गदर्शन में तैयार शुद्ध औषधियां।'
                : 'Discover the timeless wisdom of Ayurveda through thoughtfully crafted herbal wellness formulations, inspired by nature and traditional Ayurvedic knowledge.'}
            </p>

            {/* Key Quality Micro-badges */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5 text-xs text-[#293B27] dark:text-[#87E64C] font-medium">
              <span className="inline-flex items-center gap-1.5 bg-[#F2F9EC] dark:bg-[#1E1E1E] px-3 py-1.5 rounded-lg border border-[#E2EBDC] dark:border-[#3A3A3A]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />
                {isHindi ? 'बी.ए.एम.एस. डॉक्टरों द्वारा निर्देशित' : 'Guided by B.A.M.S. Doctors'}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#F2F9EC] dark:bg-[#1E1E1E] px-3 py-1.5 rounded-lg border border-[#E2EBDC] dark:border-[#3A3A3A]">
                <Leaf className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />
                {isHindi ? '100% शुद्ध वनौषधि घटक' : '100% Botanical Ingredients'}
              </span>
            </div>

            {/* Two CTA Buttons: Side-by-Side on Desktop & Mobile-friendly */}
            <div className="pt-2 flex flex-row items-center gap-3 sm:gap-4 flex-wrap sm:flex-nowrap">
              
              {/* Button 1: Explore Products (Primary) */}
              <button
                onClick={() => navigate('/shop')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-12 sm:h-13 px-6 sm:px-7 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs sm:text-sm tracking-wide shadow-sm hover:bg-[#78d73d] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer select-none group"
              >
                <span>{isHindi ? 'औषधियाँ देखें' : 'Explore Products'}</span>
                <ArrowRight className="w-4 h-4 text-[#1F1F1F] group-hover:translate-x-1 transition-transform duration-200 ease-in-out" />
              </button>

              {/* Button 2: Contact Our Team (Secondary) */}
              <button
                onClick={() => navigate('/contact')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-12 sm:h-13 px-6 sm:px-7 rounded-xl bg-transparent sm:bg-[#F7FEF0]/70 dark:sm:bg-[#1E1E1E] border-2 border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] font-bold text-xs sm:text-sm tracking-wide hover:bg-[#293B27] dark:hover:bg-[#87E64C] hover:text-[#F7FEF0] dark:hover:text-[#121212] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer select-none group"
              >
                <MessageSquare className="w-4 h-4 group-hover:scale-110 transition-transform duration-200 ease-in-out" />
                <span>{isHindi ? 'हमारी टीम से संपर्क करें' : 'Contact Our Team'}</span>
              </button>
            </div>

            {/* Website Tour Button (Interactive Guided Tour) */}
            <div className="pt-1">
              <button
                type="button"
                onClick={startTour}
                id="hero-tour-btn"
                className="inline-flex items-center gap-2 py-2 px-3.5 rounded-xl bg-white/95 dark:bg-[#1E1E1E] hover:bg-white dark:hover:bg-[#242424] border border-[#293B27]/25 dark:border-[#3A3A3A] hover:border-[#293B27] dark:hover:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-bold tracking-wide transition-all duration-200 ease-in-out shadow-2xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 group focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer"
                aria-label="Take an interactive website tour of Kanti Veda"
              >
                <Compass className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] group-hover:rotate-45 group-hover:scale-115 transition-transform duration-300 ease-out" />
                <span>{isHindi ? 'वेबसाइट परिचय देखें' : 'Take a Website Tour'}</span>
                <span className="text-[10px] bg-[#87E64C] text-[#1F1F1F] font-bold px-1.5 py-0.5 rounded-full ml-1 uppercase tracking-wider">
                  {isHindi ? 'संवादपरक' : 'Interactive'}
                </span>
              </button>
            </div>
          </div>

          {/* ========================================================= */}
          {/* 2. RIGHT SIDE – LIFESTYLE PHOTOGRAPHY & SHOWCASE          */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 relative flex items-center justify-center z-10 w-full">
            <div className="relative w-full rounded-3xl overflow-hidden border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-2xl bg-white dark:bg-[#1E1E1E] group">
              {/* Authentic High-Quality Ayurvedic Lifestyle Photography */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/src/assets/images/hero_ayurvedic_lifestyle_1793990321398.jpg"
                  alt="Authentic Classical Ayurvedic Medicine Preparation - Kanti Veda"
                  className="w-full h-full object-cover object-center transform group-hover:scale-102 transition-transform duration-700 ease-out"
                />
                
                {/* Soft gradient overlay for contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F2D1E]/80 via-black/20 to-transparent pointer-events-none" />

                {/* Floating Top Trust Badge */}
                <div className="absolute top-4 left-4 bg-white/95 dark:bg-[#1E1E1E]/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-lg flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#87E64C] animate-pulse" />
                  <span className="text-xs font-bold text-[#1F1F1F] dark:text-white">
                    {isHindi ? 'शुद्ध शास्त्रीय निर्माण' : 'Classical Shastra Preparation'}
                  </span>
                </div>

                {/* Floating Product Teasers over image */}
                <div className="absolute bottom-4 inset-x-4 flex flex-col sm:flex-row items-center justify-between gap-3 bg-white/95 dark:bg-[#1C1C1C]/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-white/40 dark:border-[#3A3A3A] shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center justify-center text-[#293B27] dark:text-[#87E64C] shrink-0 font-bold">
                      <Sparkles className="w-5 h-5 text-[#87E64C]" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-[#1F1F1F] dark:text-white">
                        {isHindi ? 'शास्त्रीय भस्म एवं रस रसायन' : 'Bhasma, Rasayan & Pure Herbs'}
                      </div>
                      <div className="text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3]">
                        {isHindi ? 'पारंपरिक संहिताओं के प्रमाणिक सूत्र' : 'Crafted strictly to classical Charaka & Sharangadhara Samhitas'}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => navigate('/shop')}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold hover:bg-[#374E34] dark:hover:bg-[#78d73d] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {isHindi ? 'उत्पाद देखें' : 'View Catalog'} →
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* 3. SDL INDIA-INSPIRED PROMOTIONAL & TRUST FEATURES BANNER                  */}
        {/* ========================================================================= */}
        <div className="mt-12 pt-8 border-t border-[#E2EBDC] dark:border-[#3A3A3A]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            {/* Feature 1: Strict Free Shipping on ₹999 or more */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-2xs hover:border-[#87E64C] transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#2A2A2A] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5 text-[#87E64C]" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#1F1F1F] dark:text-white">
                  {isHindi ? 'मुफ़्त डिलीवरी (₹999+)' : 'Free Shipping (₹999+)'}
                </h4>
                <p className="text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3] mt-0.5 leading-snug">
                  {isHindi ? '₹999 या अधिक के सभी ऑर्डरों पर मुफ़्त डिलीवरी' : 'On all orders of ₹999 or more across India'}
                </p>
              </div>
            </div>

            {/* Feature 2: 100% Herbal Purity */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-2xs hover:border-[#87E64C] transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#2A2A2A] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5 text-[#87E64C]" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#1F1F1F] dark:text-white">
                  {isHindi ? '100% हर्बल शुद्धता' : '100% Herbal Purity'}
                </h4>
                <p className="text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3] mt-0.5 leading-snug">
                  {isHindi ? 'अपरिवर्तित शुद्ध जड़ी-बूटियां एवं परीक्षण-प्रमाणित' : 'Pure botanical herbs without artificial fillers'}
                </p>
              </div>
            </div>

            {/* Feature 3: B.A.M.S. Doctor Guidance */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-2xs hover:border-[#87E64C] transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#2A2A2A] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#87E64C]" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#1F1F1F] dark:text-white">
                  {isHindi ? 'वैद्य व डॉक्टर मार्गदर्शन' : 'B.A.M.S. Doctor Guidance'}
                </h4>
                <p className="text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3] mt-0.5 leading-snug">
                  {isHindi ? 'योग्य बी.ए.एम.एस. सलाहकारों की निगरानी में योग' : 'Formulations supervised by experienced Vaidyas'}
                </p>
              </div>
            </div>

            {/* Feature 4: Classical Formulations */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-2xs hover:border-[#87E64C] transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#2A2A2A] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-[#87E64C]" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#1F1F1F] dark:text-white">
                  {isHindi ? 'शास्त्रीय आयुर्वेदिक योग' : 'Classical Formulations'}
                </h4>
                <p className="text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3] mt-0.5 leading-snug">
                  {isHindi ? 'भवना, पाक व शोधन के पारंपरिक नियमों से निर्मित' : 'Prepared by classical Bhavana & Shodhana methods'}
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
