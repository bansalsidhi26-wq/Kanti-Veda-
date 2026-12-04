import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO } from '../data/catalog';
import { BotanicalApothecaryHero } from '../components/common/BotanicalArt';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Compass, 
  HeartHandshake, 
  BookOpen, 
  ChevronRight 
} from 'lucide-react';

export const AboutUsPage: React.FC = () => {
  const { navigate } = useNavigation();
  const { isHindi, t } = useLanguage();

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-12">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">{t('nav.home', 'Home')}</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">{t('nav.aboutUs', 'About Us')}</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Hero Header */}
      <ScrollReveal variant="zoom-subtle">
        <div className="bg-gradient-to-br from-[#293B27] via-[#2D402B] to-[#1C281B] text-white p-8 sm:p-14 rounded-3xl shadow-lg border border-[#3E573B] relative overflow-hidden">
          <div className="max-w-2xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#87E64C]">
              <span>{isHindi ? 'आधिकारिक पहचान: कांतिवेदा आयुर्वेद' : 'Official Identity: Kantiveda Ayurved'}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight">
              {isHindi ? 'हर घर आयुर्वेद पहुंचाने का संकल्प' : 'Taking Ayurveda to Every Home'}
            </h1>
            <p className="text-sm sm:text-base text-[#D4E4CF] font-light leading-relaxed">
              {isHindi
                ? '“Ayurveda ka anmol khazana” — भारतीय पारंपरिक चिकित्सा के अमर ग्रंथों में निहित ज्ञान को उच्च गुणवत्ता वाली हर्बल स्वास्थ्य औषधियों के जरिए आधुनिक दैनिक जीवन में उतारना।'
                : '“Ayurveda ka anmol khazana” — Rooted in the timeless scriptures of traditional Indian medicine and brought into modern daily life through quality-conscious herbal healthcare formulations.'}
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Core Mission & Heritage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <ScrollReveal variant="slide-left" className="lg:col-span-7 space-y-5">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
            {isHindi ? 'ब्रांड उद्देश्य एवं परंपरा' : 'Brand Purpose & Heritage'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
            {isHindi ? 'आधुनिक स्वास्थ्य के लिए प्राचीन ज्ञान' : 'Ancient Knowledge for Modern Well-Being'}
          </h2>
          <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
            {isHindi
              ? 'कांतिवेदा में हमारा दृढ़ विश्वास है कि प्रामाणिक आयुर्वेद एक अनमोल खजाना है जो प्रत्येक परिवार के दैनिक जीवन का हिस्सा होना चाहिए। पारंपरिक आयुर्वेद केवल रोग का उपचार नहीं, बल्कि शरीर के दोषों (वात, पित्त, कफ) और प्रकृति के बीच संतुलन स्थापित करने का जीवन-दर्शन है।'
              : 'At Kanti Veda, we believe that authentic Ayurveda is an invaluable treasure (Anmol Khazana) that belongs in everyday households. Traditional Ayurveda is not simply a reaction to illness; it is a profound philosophy that teaches harmony between our bodily doshas (Vata, Pitta, Kapha) and the surrounding natural world.'}
          </p>
          <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
            {isHindi
              ? 'हमारे सभी फॉर्मूलेशन अनुभवी आयुर्वेद आचार्यों और योग्य बी.ए.एम.एस. वैद्यों के मार्गदर्शन में विकसित किए जाते हैं, जिससे तैल पाक विधि, क्वाथ निर्माण और भावना संस्कार जैसी प्राचीन प्रक्रियाओं का शुद्धता व उच्चतम स्वच्छता के साथ पालन सुनिश्चित होता है।'
              : 'Our formulations are developed under the guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors, ensuring that classical herb preparation rituals—such as Taila Paka Vidhi, Kwath boiling, and Bhavana processing—are faithfully observed with high hygiene and quality standards.'}
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/shop')}
              className="px-5 py-2.5 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider hover:bg-[#374E34] dark:hover:bg-[#78d73d] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              {isHindi ? 'औषधियां देखें' : 'Explore Formulations'}
            </button>
            <button
              onClick={() => navigate('/quality-control')}
              className="px-5 py-2.5 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#F2F9EC] dark:hover:bg-[#1E1E1E] hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              {isHindi ? 'गुणवत्ता मानक' : 'Our Quality Standards'}
            </button>
          </div>
        </ScrollReveal>

        {/* Pillars Card */}
        <ScrollReveal variant="slide-right" delay={100} className="lg:col-span-5">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 space-y-4">
            <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-2">
              {isHindi ? 'कांतिवेदा के 4 मुख्य स्तंभ' : 'The 4 Pillars of Kanti Veda'}
            </h3>
            <ul className="space-y-3 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] block">
                    {isHindi ? 'शास्त्रीय संहिताओं के प्रति निष्ठा' : 'Traditional Scriptural Fidelity'}
                  </strong>
                  <span>
                    {isHindi ? 'प्राचीन ग्रंथों में वर्णित सम्यक योग एवं अनुपातों का पूर्ण सम्मान।' : 'Honoring polyherbal combinations (Samyoga) cataloged in classical texts.'}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] block">
                    {isHindi ? 'वैद्य व आचार्यों का मार्गदर्शन' : 'Doctor & Acharya Guidance'}
                  </strong>
                  <span>
                    {isHindi ? 'बी.ए.एम.एस. चिकित्सा सलाहकारों की निगरानी में औषधि निर्माण।' : 'Formulation development guided by B.A.M.S. medical advisors.'}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] block">
                    {isHindi ? 'शुद्ध वानस्पतिक चयन' : 'Carefully Sourced Botanicals'}
                  </strong>
                  <span>
                    {isHindi ? 'वानस्पतिक शुद्धता के लिए परीक्षित प्राकृतिक जड़ी-बूटियां।' : 'Wild-crafted and cultivated herbs tested for botanical purity.'}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] block">
                    {isHindi ? 'सच्ची स्वास्थ्य जागरूकता' : 'Responsible Wellness Education'}
                  </strong>
                  <span>
                    {isHindi ? 'कोई चमत्कारी या भ्रामक दावे नहीं; केवल संतुलित प्राकृतिक जीवनशैली।' : 'No false cures or miraculous claims; only disciplined Ayurvedic balance.'}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </ScrollReveal>
      </div>

      {/* Official Contact Box */}
      <ScrollReveal variant="fade-up" delay={60}>
        <div className="p-8 rounded-3xl bg-[#FAFDF7] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
              {isHindi ? 'कांतिवेदा आयुर्वेद से संपर्क करें' : 'Connect with Kantiveda Ayurved'}
            </h3>
            <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
              {isHindi ? 'ग्राहक सेवा: +91 9896565400 · ईमेल: kantiveda02@gmail.com' : 'Customer Care: +91 9896565400 · Email: kantiveda02@gmail.com'}
            </p>
          </div>
          <button
            onClick={() => navigate('/contact')}
            className="px-6 py-2.5 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#7ad541] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            {isHindi ? 'हमारी टीम से संपर्क करें' : 'Contact Our Team'}
          </button>
        </div>
      </ScrollReveal>
    </div>
  );
};
