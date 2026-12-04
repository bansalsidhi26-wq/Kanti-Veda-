import React, { useState, useMemo } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useLanguage } from '../../context/LanguageContext';
import { GENERAL_FAQS, BRAND_INFO } from '../../data/catalog';
import { ScrollReveal } from '../common/ScrollReveal';
import { 
  ChevronDown, 
  Search, 
  X, 
  HelpCircle, 
  Phone, 
  MessageCircle, 
  Mail, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface FaqSectionProps {
  id?: string;
  isStandalonePage?: boolean;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ 
  id = 'home-faq-section',
  isStandalonePage = false 
}) => {
  const { navigate } = useNavigation();
  const { t, isHindi } = useLanguage();

  // Category filter state
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Search query state
  const [searchQuery, setSearchQuery] = useState('');

  // Accordion open states: key is `${categoryIndex}-${itemIndex}`
  // By default, open the first question of the current view
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    '0-0': true
  });

  // Flattened all items with category reference
  const allFaqItems = useMemo(() => {
    return GENERAL_FAQS.flatMap((group, gIdx) => 
      group.items.map((item, iIdx) => ({
        ...item,
        category: group.category,
        key: `${gIdx}-${iIdx}`
      }))
    );
  }, []);

  // Filtered FAQs based on category filter and search query
  const filteredFaqs = useMemo(() => {
    return allFaqItems.filter((item) => {
      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchQ = item.question.toLowerCase().includes(q);
        const matchA = item.answer.toLowerCase().includes(q);
        const matchC = item.category.toLowerCase().includes(q);
        return matchQ || matchA || matchC;
      }
      return true;
    });
  }, [allFaqItems, selectedCategory, searchQuery]);

  // Toggle individual question accordion
  const toggleAccordion = (key: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Expand all currently filtered items
  const expandAll = () => {
    const next: Record<string, boolean> = {};
    filteredFaqs.forEach((item) => {
      next[item.key] = true;
    });
    setOpenItems(next);
  };

  // Collapse all
  const collapseAll = () => {
    setOpenItems({});
  };

  const categories = [
    { name: 'All', displayName: isHindi ? 'सभी' : 'All', count: allFaqItems.length },
    ...GENERAL_FAQS.map((g) => ({ name: g.category, displayName: g.category, count: g.items.length }))
  ];

  return (
    <section 
      id={id} 
      className={`container mx-auto px-4 sm:px-6 scroll-mt-28 ${isStandalonePage ? 'py-4' : 'py-12 sm:py-16'}`}
      aria-label="Frequently Asked Questions"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* ========================================================================= */}
        {/* 1. SECTION HEADER                                                         */}
        {/* ========================================================================= */}
        <ScrollReveal variant="fade-up" className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2F9EC] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold tracking-wider uppercase">
            <HelpCircle className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />
            <span>{isHindi ? 'ग्राहक ज्ञान केंद्र' : 'Customer Knowledge Base'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] tracking-tight">
            {t('faq.title', 'Frequently Asked Questions')}
          </h2>

          <p className="text-sm sm:text-base text-[#5C6E5A] dark:text-[#A0AFA0] max-w-2xl mx-auto leading-relaxed">
            {isHindi
              ? 'कांतिवेदा, हमारे शास्त्रीय उत्पादों और खरीदारी प्रक्रिया से संबंधित सामान्य प्रश्नों के उत्तर पाएँ।'
              : 'Find answers to common questions about Kanti Veda, our products and your shopping experience.'}
          </p>
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 2. SEARCH BAR & CONTROLS                                                  */}
        {/* ========================================================================= */}
        <ScrollReveal variant="fade-up" delay={90} className="space-y-4">
          <div className="relative max-w-xl mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isHindi ? 'प्रश्नों को खोजें (उदा. डिलीवरी, सेवन विधि, तेल)...' : 'Search questions by keyword (e.g., shipping, dosage, return, oil)...'}
              className="w-full pl-11 pr-10 py-3 text-xs sm:text-sm bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] rounded-2xl text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#5C6E5A] dark:placeholder-[#A0AFA0] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] focus:ring-2 focus:ring-[#87E64C]/30 transition-all shadow-xs"
              aria-label="Search frequently asked questions"
            />
            <Search className="w-4 h-4 text-[#5C6E5A] dark:text-[#A0AFA0] absolute left-4 top-3.5 pointer-events-none" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-3 text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5] p-0.5 rounded-full"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => {
                    setSelectedCategory(cat.name);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#87E64C] ${
                    isActive
                      ? 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] shadow-xs'
                      : 'bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] text-[#3A4D38] dark:text-[#D4E4CF] hover:bg-[#F2F9EC] dark:hover:bg-[#1E1E1E] hover:text-[#293B27] dark:hover:text-[#87E64C]'
                  }`}
                >
                  <span>{cat.displayName}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-[#87E64C] dark:bg-[#1F1F1F] text-[#1F1F1F] dark:text-[#87E64C]' : 'bg-[#F7FEF0] dark:bg-[#1E1E1E] text-[#5C6E5A] dark:text-[#A0AFA0]'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick results status & Expand/Collapse toggle */}
          <div className="flex items-center justify-between text-xs text-[#5C6E5A] dark:text-[#A0AFA0] px-2 pt-1 border-b border-[#E2EBDC]/80 dark:border-[#3A3A3A] pb-2">
            <span>
              {isHindi ? (
                <>कुल <strong className="text-[#293B27] dark:text-[#87E64C]">{allFaqItems.length}</strong> में से <strong className="text-[#293B27] dark:text-[#87E64C]">{filteredFaqs.length}</strong> प्रश्न दिखाए जा रहे हैं</>
              ) : (
                <>Showing <strong className="text-[#293B27] dark:text-[#87E64C]">{filteredFaqs.length}</strong> of {allFaqItems.length} questions</>
              )}
              {searchQuery && <span> {isHindi ? `“${searchQuery}” के लिए` : `for “${searchQuery}”`}</span>}
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={expandAll}
                className="hover:text-[#293B27] dark:hover:text-[#87E64C] font-medium hover:underline focus:outline-none"
              >
                {isHindi ? 'सभी खोलें' : 'Expand all'}
              </button>
              <span aria-hidden="true">·</span>
              <button
                onClick={collapseAll}
                className="hover:text-[#293B27] dark:hover:text-[#87E64C] font-medium hover:underline focus:outline-none"
              >
                {isHindi ? 'सभी समेटें' : 'Collapse all'}
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 3. ACCORDION LIST                                                         */}
        {/* ========================================================================= */}
        {filteredFaqs.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-[#242424] rounded-2xl border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3 animate-fade-in">
            <p className="text-sm font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">
              {isHindi ? 'कोई संबंधित प्रश्न नहीं मिला' : 'No matching questions found'}
            </p>
            <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
              {isHindi ? 'कृपया अन्य शब्दों से खोजें या अन्य श्रेणियाँ देखें।' : 'Try searching with different keywords or browse our categories.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold hover:bg-[#374E34] dark:hover:bg-[#78d73d] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              {isHindi ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = !!openItems[faq.key];
              return (
                <ScrollReveal
                  key={faq.key}
                  variant="fade-up"
                  delay={Math.min(idx, 5) * 70}
                >
                  <div className="rounded-2xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#242424] overflow-hidden shadow-2xs hover:border-[#87E64C]/70 hover:shadow-sm transition-all duration-250">
                    <button
                      onClick={() => toggleAccordion(faq.key)}
                      className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-4 focus:outline-none hover:bg-[#FAFDF7] dark:hover:bg-[#1E1E1E] transition-colors cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-[#87E64C] bg-[#293B27] px-2 py-0.5 rounded-md uppercase tracking-wider inline-block">
                          {faq.category}
                        </span>
                        <h3 className="text-sm sm:text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5] leading-snug pt-0.5">
                          {faq.question}
                        </h3>
                      </div>

                      <div className={`w-8 h-8 rounded-full bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center justify-center shrink-0 text-[#293B27] dark:text-[#87E64C] transition-all duration-300 ease-out mt-1 ${
                        isOpen ? 'rotate-180 bg-[#87E64C]/20 border-[#87E64C]' : ''
                      }`}>
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-[#3A4D38] dark:text-[#D4E4CF] leading-relaxed border-t border-[#E2EBDC]/60 dark:border-[#3A3A3A] pt-3.5 bg-[#FAFDF7]/40 dark:bg-[#1E1E1E]/40">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}

        {/* Health Disclaimer Note */}
        <ScrollReveal variant="fade-up" className="p-3.5 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
          <p>
            <strong>{isHindi ? 'आयुर्वेदिक चिकित्सीय परामर्श:' : 'Ayurvedic Medical Advisory:'}</strong>{' '}
            {isHindi
              ? 'हमारे प्रश्नोत्तर में दी गई जानकारी शैक्षणिक व ग्राहक सुविधा के लिए है। कांतिवेदा के सभी योग बी.ए.एम.एस. डॉक्टरों की देखरेख में निर्मित हैं। विशिष्ट रोग निदान हेतु हमेशा योग्य वैद्य या चिकित्सक से परामर्श करें।'
              : 'The information provided in our FAQ is for educational and customer service purposes. Kanti Veda formulations are prepared under qualified B.A.M.S. doctor supervision. For specific medical diagnoses or health treatments, always consult a qualified healthcare physician.'}
          </p>
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 4. "STILL HAVE QUESTIONS?" CONTACT SUPPORT CALLOUT                        */}
        {/* ========================================================================= */}
        <ScrollReveal variant="zoom-subtle" className="rounded-3xl bg-gradient-to-br from-[#293B27] to-[#1C281B] text-white p-6 sm:p-10 shadow-lg border border-[#374E34] text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#87E64C] text-xs font-semibold tracking-wider uppercase">
            <span>{isHindi ? 'सीधा ग्राहक मार्गदर्शन' : 'Direct Customer Guidance'}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
            {isHindi ? 'क्या आपके कोई अन्य प्रश्न हैं?' : 'Still have questions?'}
          </h3>

          <p className="text-xs sm:text-sm text-[#D4E4CF] font-light max-w-lg mx-auto leading-relaxed">
            {isHindi
              ? 'हम आपकी सहायता के लिए सदैव उपलब्ध हैं! व्यक्तिगत परामर्श के लिए हमारी टीम से संपर्क करें।'
              : 'We are here to help! Contact our team for further assistance.'}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 flex-wrap">
            {/* Contact Our Team Button */}
            <button
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#78d73d] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out inline-flex items-center justify-center gap-2 shadow-sm group"
            >
              <span>{isHindi ? 'हमारी टीम से संपर्क करें' : 'Contact Our Team'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </button>

            {/* Direct WhatsApp Option */}
            <a
              href={BRAND_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 border border-white/20 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 ease-in-out group"
            >
              <MessageCircle className="w-4 h-4 text-[#87E64C] group-hover:scale-110 transition-transform duration-200" />
              <span>{isHindi ? 'व्हाट्सएप:' : 'WhatsApp:'} +91 9896565400</span>
            </a>

            {/* Direct Phone Option */}
            <a
              href={`tel:${BRAND_INFO.customerCareTel}`}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 border border-white/20 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 ease-in-out group"
            >
              <Phone className="w-4 h-4 text-[#87E64C] group-hover:scale-110 transition-transform duration-200" />
              <span>{isHindi ? 'कॉल करें:' : 'Call:'} +91 9896565400</span>
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
