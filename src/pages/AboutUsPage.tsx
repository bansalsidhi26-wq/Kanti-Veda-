import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO } from '../data/catalog';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import heritageStoryImg from '../assets/images/ayurvedic_heritage_story_1796047338263.jpg';
import freshHerbsImg from '../assets/images/fresh_herbs_remedies_1796483485574.jpg';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  ChevronRight,
  Leaf,
  Sparkles,
  Activity,
  Wind,
  Bone,
  HeartPulse,
  Droplets,
  Scale,
  Sun,
  Flower2,
  Shield,
  Users,
  Stethoscope,
  Flame,
  AlertCircle,
} from 'lucide-react';

interface WellnessGroup {
  groupTitle: string;
  groupSubtitle: string;
  items: {
    number: string;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    route: string;
  }[];
}

export const AboutUsPage: React.FC = () => {
  const { navigate } = useNavigation();
  const { isHindi, t } = useLanguage();
  const [heritageImgError, setHeritageImgError] = useState(false);
  const [herbsImgError, setHerbsImgError] = useState(false);

  // All 14 Specialized Health & Wellness Offerings grouped cleanly with wellness-support language only
  const wellnessGroups: WellnessGroup[] = [
    {
      groupTitle: isHindi ? 'दैनिक ऊर्जा, प्रतिरक्षा एवं पुरुष-महिला कल्याण' : 'Vitality, Immunity & Personal Wellness',
      groupSubtitle: isHindi
        ? 'संतुलित दैनिक जीवनशैली, ओजस पोषण और समग्र कल्याण हेतु पारंपरिक आयुर्वेदिक सहयोग।'
        : 'Traditional Ayurvedic wellness support crafted for everyday vitality, resilience, and balanced living.',
      items: [
        {
          number: '01',
          title: "Men's Wellness",
          description:
            'Traditional herbal formulations designed to support daily energy, stamina, and overall masculine vitality.',
          icon: Users,
          route: '/wellness',
        },
        {
          number: '02',
          title: 'Sexual Wellness',
          description:
            'Classical Vajikarana-inspired botanical blends crafted to support reproductive wellness and balanced vigor.',
          icon: Flame,
          route: '/wellness',
        },
        {
          number: '13',
          title: "Women's Gynecological Wellness",
          description:
            'Thoughtfully prepared herbal support rooted in classical Ayurveda for cyclical comfort and women’s daily well-being.',
          icon: Flower2,
          route: '/wellness',
        },
        {
          number: '14',
          title: 'General Health & Immunity',
          description:
            'Nourishing Rasayanas and botanical powders crafted to support natural resilience and holistic everyday health.',
          icon: Shield,
          route: '/immunity',
        },
      ],
    },
    {
      groupTitle: isHindi ? 'चयापचय, रक्तचाप एवं अंग संतुलन सहयोग' : 'Metabolic, Circulatory & Internal Balance',
      groupSubtitle: isHindi
        ? 'चयापचय साम्य, संतुलित वजन और आंतरिक प्रणाली के लिए पारंपरिक हर्बल दृष्टिकोण।'
        : 'Holistic botanical formulations supporting balanced metabolism, mindful lifestyle habits, and internal harmony.',
      items: [
        {
          number: '03',
          title: 'Diabetes Management',
          description:
            'Traditional Ayurvedic botanicals formulated to support healthy glycemic balance alongside a disciplined lifestyle.',
          icon: Activity,
          route: '/shop?q=madhumeh',
        },
        {
          number: '08',
          title: 'Weight Management',
          description:
            'Classical herbal blends designed to support healthy metabolism and mindful daily weight balance.',
          icon: Scale,
          route: '/shop',
        },
        {
          number: '09',
          title: 'Blood Pressure Support',
          description:
            'Calming botanical preparations inspired by classical Ayurveda to support circulatory harmony and restful balance.',
          icon: HeartPulse,
          route: '/shop',
        },
        {
          number: '12',
          title: 'Kidney Health',
          description:
            'Time-honored urinary and botanical formulations thoughtfully prepared to support renal wellness and fluid balance.',
          icon: Droplets,
          route: '/shop',
        },
      ],
    },
    {
      groupTitle: isHindi ? 'जोड़ों की गतिशीलता एवं श्वसन कल्याण' : 'Musculoskeletal & Respiratory Wellness',
      groupSubtitle: isHindi
        ? 'सहज गतिशीलता, आरामदायक श्वसन और मौसमी संतुलन के लिए शास्त्रीय वनौषधियाँ।'
        : 'Classical Guggulu, oils, and soothing herbal blends supporting joint flexibility and respiratory comfort.',
      items: [
        {
          number: '04',
          title: 'Joint Pain & Arthritis',
          description:
            'Traditional Guggulu and classical herbal preparations formulated to support joint comfort and everyday mobility.',
          icon: Bone,
          route: '/categories/guggulu',
        },
        {
          number: '05',
          title: 'Spondylitis',
          description:
            'Ayurvedic wellness formulations designed to support neck, spine, and musculoskeletal ease alongside guided care.',
          icon: Stethoscope,
          route: '/categories/guggulu',
        },
        {
          number: '06',
          title: 'Cough, Cold & Respiratory Wellness',
          description:
            'Warming herbal blends inspired by classical Ayurveda to support clear breathing and seasonal throat comfort.',
          icon: Wind,
          route: '/immunity',
        },
        {
          number: '07',
          title: 'Asthma Support',
          description:
            'Traditional respiratory-support botanicals intended to complement physician-guided breathing wellness.',
          icon: Sparkles,
          route: '/immunity',
        },
      ],
    },
    {
      groupTitle: isHindi ? 'पाचन आराम एवं प्राकृतिक त्वचा देखभाल' : 'Digestive Comfort & Botanical Skin Care',
      groupSubtitle: isHindi
        ? 'स्वस्थ जठराग्नि और निर्मल, संतुलित त्वचा देखभाल के लिए शुद्ध आयुर्वेदिक योग।'
        : 'Pure plant-derived formulations honoring gentle digestive balance and mindful skin nourishment.',
      items: [
        {
          number: '10',
          title: 'Piles (Hemorrhoids)',
          description:
            'Gentle classical herbal preparations designed to support digestive regularity and everyday comfort.',
          icon: Leaf,
          route: '/shop?concern=digestive',
        },
        {
          number: '11',
          title: 'Skin Care',
          description:
            'Neem, Manjistha, and botanical-inspired formulations crafted to support clear, naturally nourished skin.',
          icon: Sun,
          route: '/shop?concern=skin-care',
        },
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-14">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav
          className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]"
          aria-label="Breadcrumb"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer"
          >
            {t('nav.home', 'Home')}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">
            {t('nav.aboutUs', 'About Us')}
          </span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Hero Header: About Kantiveda Ayurved */}
      <ScrollReveal variant="zoom-subtle">
        <section className="bg-gradient-to-br from-[#293B27] via-[#2D422B] to-[#1C2A1A] text-white p-8 sm:p-12 lg:p-16 rounded-3xl shadow-lg border border-[#3E573B] relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase text-[#87E64C]">
                <span className="w-6 h-[2px] bg-[#87E64C]" aria-hidden="true" />
                <span>
                  {isHindi ? 'आधिकारिक पहचान: कांतिवेदा आयुर्वेद' : 'About Kantiveda Ayurved'}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight text-balance">
                “Taking Ayurveda to Every Home.”
              </h1>
              <p className="text-base sm:text-lg font-serif italic text-[#87E64C]">
                Kanti Veda — Ayurveda ka anmol khazana
              </p>
              <p className="text-sm sm:text-base text-[#D7E6D9] leading-relaxed">
                Kantiveda Ayurveda was established with the vision of “Taking Ayurveda to Every Home.”
                Our mission is to improve the health and well-being of people by providing authentic
                Ayurvedic healthcare products that are safe, effective, and easily accessible.
              </p>
              <p className="text-sm text-[#C8DAC6] leading-relaxed">
                We offer traditional Ayurvedic formulations designed to support overall health and
                wellness. Our formulations are based on the timeless principles of Ayurveda and are
                carefully prepared to promote holistic health and a healthier lifestyle.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="px-6 py-3 rounded-xl bg-[#87E64C] text-[#1F1F1F] text-xs font-bold uppercase tracking-wider hover:bg-[#76d83b] hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{isHindi ? 'औषधियाँ देखें' : 'Explore Products'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/quality-control')}
                  className="px-6 py-3 rounded-xl border border-[#F7FEF0]/35 text-[#F7FEF0] text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>{isHindi ? 'गुणवत्ता नियंत्रण' : 'Quality Control'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-2 rounded-[24px] bg-[#1E2E1C] border border-[#3B5438] shadow-xl">
                <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-[#182617]">
                  {!heritageImgError ? (
                    <img
                      src={heritageStoryImg}
                      alt="Traditional Indian Ayurvedic heritage — fresh neem, giloy, stone mortar and copper vessel"
                      referrerPolicy="no-referrer"
                      onError={() => setHeritageImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <Leaf className="w-10 h-10 text-[#87E64C] mb-2" />
                      <span className="font-serif italic text-lg text-white">
                        Ayurveda ka anmol khazana
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Our Vision & 4 Core Pillars */}
      <section aria-label="Our Vision" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <ScrollReveal variant="slide-left" className="lg:col-span-7 flex">
          <div className="w-full p-7 sm:p-10 rounded-3xl bg-[#F7FEF0] dark:bg-[#1A2219] border border-[#E2FAD3] dark:border-[#2E3C2B] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
                <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
                <span>{isHindi ? 'हमारा दृष्टिकोण' : 'Our Vision'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#293B27] dark:text-white leading-tight">
                “Taking the timeless wisdom of Ayurveda to every home.”
              </h2>
              <p className="text-sm text-[#3A4D38] dark:text-[#C9D8C5] leading-relaxed">
                At Kantiveda Ayurved, our mission is simple: to make authentic Ayurvedic solutions
                accessible to everyone. We offer holistic healthcare formulations designed to support
                overall well-being and encourage a healthier lifestyle.
              </p>
              <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
                Rooted in classical Indian Ayurvedic wisdom and developed under the guidance of
                experienced Ayurveda Acharyas and qualified B.A.M.S. doctors, our preparations bridge
                time-tested botanical knowledge with modern standards of cleanliness, consistency, and
                transparent customer care.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {[
                {
                  title: 'Traditional Scriptural Fidelity',
                  desc: 'Honoring classical polyherbal combinations and authentic preparation principles.',
                },
                {
                  title: 'Doctor & Acharya Guidance',
                  desc: 'Guided by experienced Ayurveda Acharyas and qualified B.A.M.S. doctors.',
                },
                {
                  title: 'Carefully Sourced Botanicals',
                  desc: '100% pure, natural herbs selected with close attention to botanical quality.',
                },
                {
                  title: 'Responsible Wellness Education',
                  desc: 'Honest, wellness-support guidance without exaggerated or misleading claims.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-4 rounded-2xl bg-white dark:bg-[#222B21] border border-[#E2FAD3] dark:border-[#324230] flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-[#293B27] dark:text-white font-sans">
                      {pillar.title}
                    </h3>
                    <p className="text-[11px] text-[#556857] dark:text-[#A3B1A5] mt-0.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="slide-right" delay={80} className="lg:col-span-5 flex">
          <div className="w-full rounded-3xl overflow-hidden bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] flex flex-col justify-between shadow-xs">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7FEF0] dark:bg-[#192018]">
              {!herbsImgError ? (
                <img
                  src={freshHerbsImg}
                  alt="Fresh Indian Ayurvedic herbs, tulsi, neem, turmeric, and stone mortar"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setHerbsImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Leaf className="w-10 h-10 text-[#293B27] dark:text-[#87E64C]" />
                </div>
              )}
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#293B27] dark:text-[#87E64C]">
                  Holistic Heritage
                </p>
                <h3 className="text-xl font-serif font-bold text-[#293B27] dark:text-white">
                  Natural Care for Everyday Families
                </h3>
                <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
                  Whether you are exploring pure single-herb powders or classical polyherbal tablets,
                  our customer support team is directly reachable on phone and WhatsApp to guide your
                  order experience transparently.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2FAD3] dark:border-[#343B35] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#556857] dark:text-[#A3B1A5]">
                  Direct Support
                </span>
                <a
                  href={`tel:${BRAND_INFO.customerCareTel}`}
                  className="font-bold text-[#293B27] dark:text-[#87E64C] hover:underline"
                >
                  {BRAND_INFO.customerCare}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ========================================================================= */}
      {/* OUR SPECIALIZED HEALTH & WELLNESS OFFERINGS (All 14 Areas Grouped)        */}
      {/* ========================================================================= */}
      <section aria-label="Our Specialized Health and Wellness Offerings" className="space-y-10">
        <ScrollReveal variant="fade-up" className="max-w-3xl space-y-2.5">
          <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
            <span className="w-6 h-[2px] bg-[#87E64C]" aria-hidden="true" />
            <span>{isHindi ? 'विशेष स्वास्थ्य एवं कल्याण क्षेत्र' : '14 Wellness Focus Areas'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white leading-tight">
            {isHindi
              ? 'हमारे विशेष स्वास्थ्य एवं कल्याण क्षेत्र'
              : 'Our Specialized Health & Wellness Offerings'}
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
            Kantiveda Ayurved offers classical and traditional Ayurvedic formulations designed to
            support everyday wellness across 14 key healthcare focus areas, guided by holistic
            lifestyle principles.
          </p>
        </ScrollReveal>

        <div className="space-y-8">
          {wellnessGroups.map((group) => (
            <div
              key={group.groupTitle}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1B201B] border border-[#E2FAD3] dark:border-[#2E3A2D] space-y-6"
            >
              <div className="border-b border-[#E2FAD3] dark:border-[#2E3A2D] pb-4">
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#293B27] dark:text-white">
                  {group.groupTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] mt-1">
                  {group.groupSubtitle}
                </p>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  group.items.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-4'
                } gap-4`}
              >
                {group.items.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.number}
                      onClick={() => navigate(item.route)}
                      className="group p-5 rounded-2xl bg-[#F7FEF0] dark:bg-[#222B21] border border-[#E2FAD3] dark:border-[#324230] hover:border-[#293B27]/50 dark:hover:border-[#87E64C]/70 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-250 cursor-pointer flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#171E16] border border-[#E2FAD3] dark:border-[#324230] text-[#293B27] dark:text-[#87E64C] group-hover:bg-[#293B27] dark:group-hover:bg-[#87E64C] group-hover:text-[#87E64C] dark:group-hover:text-[#1F1F1F] flex items-center justify-center transition-colors">
                            <IconComp className="w-4.5 h-4.5" />
                          </div>
                          <span className="text-[11px] font-bold text-[#8FA48D] dark:text-[#5E705D] tabular-nums">
                            {item.number}
                          </span>
                        </div>
                        <h4 className="text-base font-serif font-bold text-[#293B27] dark:text-white leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#293B27] dark:text-[#87E64C]">
                        <span>{isHindi ? 'उत्पाद देखें' : 'Explore Offerings'}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Responsible Wellness Advisory */}
        <div className="p-5 rounded-2xl bg-[#F7FEF0] dark:bg-[#1B231A] border border-[#E2FAD3] dark:border-[#2E3C2B] flex items-start gap-3 text-xs text-[#4A5E48] dark:text-[#B3C4B0]">
          <AlertCircle className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-[#293B27] dark:text-white">Wellness Support Notice:</strong>{' '}
            The offerings above describe traditional Ayurvedic wellness focus areas and are provided
            for general awareness only. Ayurvedic formulations are not intended to diagnose, treat,
            cure, or prevent any disease. Please consult a Registered Medical Practitioner or
            qualified B.A.M.S. physician for personal medical advice.{' '}
            <button
              type="button"
              onClick={() => navigate('/medical-disclaimer')}
              className="font-bold text-[#293B27] dark:text-[#87E64C] underline cursor-pointer"
            >
              Read Terms &amp; Medical Disclaimer
            </button>
          </p>
        </div>
      </section>

      {/* Official Contact CTA Box */}
      <ScrollReveal variant="fade-up" delay={60}>
        <div className="p-8 sm:p-10 rounded-3xl bg-[#293B27] dark:bg-[#1A2618] border border-[#374E34] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#87E64C]">
              <HeartHandshake className="w-4 h-4" />
              <span>{isHindi ? 'कांतिवेदा ग्राहक सहायता' : 'Kantiveda Customer Care'}</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-white">
              {isHindi ? 'कांतिवेदा आयुर्वेद से संपर्क करें' : 'Connect with Kantiveda Ayurved'}
            </h3>
            <p className="text-xs sm:text-sm text-[#D4E4CF]">
              {isHindi
                ? 'ग्राहक सेवा: +91 9896565400 · ईमेल: kantiveda02@gmail.com'
                : `Phone & WhatsApp: ${BRAND_INFO.customerCare} · Email: ${BRAND_INFO.email}`}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-6 py-3 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#76d83b] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              {isHindi ? 'हमारी टीम से संपर्क करें' : 'Contact Our Team'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="px-6 py-3 rounded-xl border border-[#F7FEF0]/35 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-colors cursor-pointer"
            >
              {isHindi ? 'उत्पाद देखें' : 'Browse Catalog'}
            </button>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
