import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useLanguage } from '../../context/LanguageContext';
import { ScrollReveal } from '../common/ScrollReveal';
import { Stethoscope, ShieldCheck, BookOpen, Leaf, ArrowRight } from 'lucide-react';
import freshHerbsImg from '../../assets/images/fresh_herbs_remedies_1796483485574.jpg';

interface FreshHerbsSectionProps {
  compact?: boolean;
}

export const FreshHerbsSection: React.FC<FreshHerbsSectionProps> = ({ compact = false }) => {
  const { navigate } = useNavigation();
  const { isHindi } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const pillars = [
    {
      num: '01',
      icon: Stethoscope,
      title: isHindi ? 'विशेषज्ञों का मार्गदर्शन' : 'Guided by Experts',
      desc: isHindi
        ? 'जहाँ लागू और प्रमाणित हो, अनुभवी आयुर्वेद आचार्यों और योग्य बी.ए.एम.एस. चिकित्सकों के मार्गदर्शन में विकसित फॉर्मूलेशन।'
        : 'Formulations developed under the guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors, where applicable and verified.',
    },
    {
      num: '02',
      icon: ShieldCheck,
      title: isHindi ? 'मानकीकृत गुणवत्ता' : 'Standardized Quality',
      desc: isHindi
        ? 'उत्पाद की एकरूपता और गुणवत्ता को बनाए रखने के लिए कच्ची जड़ी-बूटियों और गुणवत्ता मानकों का सावधानीपूर्वक मूल्यांकन।'
        : 'Careful evaluation of ingredients and quality parameters to support consistency and product quality.',
    },
    {
      num: '03',
      icon: BookOpen,
      title: isHindi ? 'प्रामाणिक विरासत' : 'Authentic Heritage',
      desc: isHindi
        ? 'प्रामाणिक आयुर्वेदिक सिद्धांतों और सदियों पुराने पारंपरिक ज्ञान के प्रति पूर्ण सम्मान के साथ तैयार।'
        : 'Prepared with respect for authentic Ayurvedic principles and traditional knowledge.',
    },
  ];

  return (
    <section
      id="fresh-herbs-natural-remedies"
      aria-label="Fresh Herbs and Natural Remedies"
      className={
        compact
          ? 'py-10 sm:py-12'
          : 'py-16 sm:py-22 bg-[#F7FEF0] dark:bg-[#161E15] border-y border-[#E2FAD3] dark:border-[#2A3728] scroll-mt-24'
      }
    >
      <div className={compact ? '' : 'container mx-auto px-4 sm:px-6'}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Fresh Herbs Photography */}
          <ScrollReveal variant="image-reveal" className="lg:col-span-5">
            <div className="group p-2.5 rounded-[28px] bg-white dark:bg-[#1F271E] border border-[#E2FAD3] dark:border-[#31412F] shadow-[0_24px_50px_-24px_rgba(41,59,39,0.22)]">
              <div className="relative aspect-[4/3] w-full rounded-[20px] overflow-hidden bg-[#EEF6E7] dark:bg-[#151C16]">
                {!imgError ? (
                  <img
                    src={freshHerbsImg}
                    alt="Fresh Indian Ayurvedic herbs including sacred tulsi, neem leaves, brahmi sprigs, turmeric slices, granite mortar and pestle, and copper vessel"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7FEF0] to-[#E2FAD3] dark:from-[#1B241C] dark:to-[#131A14]">
                    <Leaf className="w-10 h-10 text-[#293B27] dark:text-[#87E64C] mb-2" />
                    <p className="font-serif font-bold text-[#293B27] dark:text-white">
                      Fresh Herbs &amp; Natural Remedies
                    </p>
                  </div>
                )}
                <div
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#162615]/80 via-[#162615]/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 px-5 pb-4 flex items-end justify-between gap-3 text-[#F7FEF0]">
                  <div>
                    <p className="text-xs font-bold tracking-wide">
                      {isHindi ? 'ताज़ी वनौषधियाँ, शाश्वत ज्ञान' : 'Fresh Herbs, Time-Tested Wisdom'}
                    </p>
                    <p className="text-[11px] text-[#CFE4D3]">
                      {isHindi
                        ? '100% शुद्ध प्राकृतिक जड़ी-बूटियाँ · पारंपरिक आयुर्वेद'
                        : '100% Natural Botanicals · Classical Ayurveda'}
                    </p>
                  </div>
                  <Leaf className="w-4 h-4 text-[#87E64C] shrink-0" />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Supplied Brand Narrative & 3 Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal variant="fade-up" className="space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
                <span className="w-6 h-[2px] bg-[#87E64C]" aria-hidden="true" />
                <span>{isHindi ? 'प्राकृतिक वनौषधि परंपरा' : 'Pure Botanical Formulation'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white leading-tight">
                {isHindi ? 'ताज़ी जड़ी-बूटियाँ एवं प्राकृतिक उपचार' : 'Fresh Herbs & Natural Remedies'}
              </h2>

              <p className="text-sm text-[#3A4D38] dark:text-[#C9D8C5] leading-relaxed">
                {isHindi
                  ? 'हमारे उत्पाद 100% शुद्ध, प्राकृतिक, हर्बल और सावधानीपूर्वक चयनित घटकों से तैयार किए जाते हैं। शुद्धता, सुरक्षा और गुणवत्ता सुनिश्चित करने के लिए प्रत्येक फॉर्मूलेशन का कठोर गुणवत्ता मूल्यांकन किया जाता है और अनुभवी आयुर्वेद आचार्यों तथा योग्य बी.ए.एम.एस. चिकित्सकों के मार्गदर्शन में विकसित किया जाता है।'
                  : 'Our products are prepared using 100% pure, natural, herbal, and carefully selected ingredients. Every formulation undergoes a rigorous quality evaluation and is developed under the guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors to ensure purity, safety, and quality.'}
              </p>

              <p className="text-sm text-[#4A5E48] dark:text-[#B3C4B0] leading-relaxed">
                {isHindi
                  ? 'हम विश्वसनीय प्राकृतिक स्वास्थ्य समाधान प्रदान करने के लिए पारंपरिक आयुर्वेद के ज्ञान को आधुनिक गुणवत्ता मानकों के साथ जोड़ते हैं।'
                  : 'We combine the wisdom of traditional Ayurveda with modern quality standards to provide natural healthcare solutions you can trust.'}
              </p>
            </ScrollReveal>

            {/* Subheading: Fresh Herbs, Time-Tested Wisdom */}
            <ScrollReveal
              variant="fade-up"
              delay={80}
              className="p-5 rounded-2xl bg-white dark:bg-[#1E261D] border border-[#E2FAD3] dark:border-[#31412F] space-y-2"
            >
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                {isHindi ? 'ताज़ी जड़ी-बूटियाँ, समय-परीक्षित ज्ञान' : 'Fresh Herbs, Time-Tested Wisdom'}
              </h3>
              <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#B3C4B0] leading-relaxed">
                {isHindi
                  ? 'हमारा मानना है कि प्रकृति में उपचार और पुनर्संतुलन की अद्भुत शक्ति है। इसलिए हमारे उत्पाद सावधानीपूर्वक चयनित प्राकृतिक वनस्पतियों से बनाए जाते हैं। शास्त्रीय आयुर्वेद के प्राचीन ज्ञान को आधुनिक गुणवत्ता नियंत्रणों से जोड़कर हम अपने सभी योगों में उच्च मानक बनाए रखते हैं।'
                  : 'We believe nature holds the ultimate power to heal and restore. That is why our products are formulated using carefully selected natural botanicals. By bridging the ancient wisdom of classical Ayurveda with modern quality controls, we aim to maintain high standards throughout our formulations.'}
              </p>
            </ScrollReveal>

            {/* 3 Structured Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((pillar, idx) => {
                const IconComp = pillar.icon;
                return (
                  <ScrollReveal
                    key={pillar.num}
                    variant="fade-up"
                    delay={idx * 80}
                    className="h-full"
                  >
                    <div className="h-full p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#1E261D] border border-[#E2FAD3] dark:border-[#31412F] hover:border-[#87E64C] hover:-translate-y-0.5 hover:shadow-sm transition-all duration-250 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="w-9 h-9 rounded-xl bg-[#F7FEF0] dark:bg-[#162015] border border-[#E2FAD3] dark:border-[#31412F] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-bold text-[#8FA48D] dark:text-[#5E705D] tabular-nums">
                          {pillar.num}
                        </span>
                      </div>
                      <h4 className="text-sm font-serif font-bold text-[#293B27] dark:text-white">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {!compact && (
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/shop?category=single-herbs-powder')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider hover:bg-[#374E34] dark:hover:bg-[#77d63d] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
                >
                  <span>{isHindi ? 'एकल जड़ी-बूटी चूर्ण देखें' : 'Explore Single Herbs Powder'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/quality-control')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-bold uppercase tracking-wider hover:bg-[#E2FAD3]/60 dark:hover:bg-[#223020] transition-colors cursor-pointer"
                >
                  <span>{isHindi ? 'गुणवत्ता नियंत्रण देखें' : 'Quality Control Standards'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
