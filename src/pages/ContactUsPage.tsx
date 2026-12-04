import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO } from '../data/catalog';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { saveInquiryToSupabase } from '../services/supabase';
import { safeStorage } from '../utils/safeStorage';
import { 
  Phone, 
  Mail, 
  Instagram, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export const ContactUsPage: React.FC = () => {
  const { navigate } = useNavigation();
  const { isHindi, t } = useLanguage();

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Product Consultation & Inquiry');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setStatus('error');
      setErrorMessage('Please write a message with at least 10 characters.');
      return;
    }
    if (!consent) {
      setStatus('error');
      setErrorMessage('Please acknowledge the consent checkbox.');
      return;
    }

    setStatus('submitting');

    const newInquiry = {
      id: `inq-${Date.now()}`,
      fullName,
      email,
      phone,
      subject,
      message,
      createdAt: new Date().toISOString(),
      status: 'unread' as const,
    };

    // Store inquiry in backend API and persistent storage
    fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newInquiry),
    }).catch(() => {});

    // Save inquiry to Supabase backend table
    saveInquiryToSupabase(newInquiry).catch(() => {});

    const existingInquiries = safeStorage.getJSON<any[]>('kanti_veda_inquiries', [], 'local', Array.isArray);
    safeStorage.setJSON('kanti_veda_inquiries', [newInquiry, ...existingInquiries], 'local');

    setTimeout(() => {
      setStatus('success');
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setConsent(false);
    }, 500);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-12">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">{t('nav.home', 'Home')}</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">{t('nav.contact', 'Contact Us')}</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Header */}
      <ScrollReveal variant="fade-up" className="border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-6 max-w-2xl space-y-2">
        <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
          {isHindi ? 'हम आपकी सेवा में उपस्थित हैं' : 'We Are Here to Assist You'}
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
          {isHindi ? 'कांतिवेदा से संपर्क करें' : 'Contact Kanti Veda'}
        </h1>
        <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
          {isHindi
            ? 'उत्पाद मार्गदर्शन, ऑर्डर सहायता या आयुर्वेदिक प्रश्नों के लिए संपर्क करें। हमारी टीम फोन, व्हाट्सएप और ईमेल द्वारा सीधे उपलब्ध है।'
            : 'Reach out for product guidance, order support, or Ayurvedic queries. Our care team is directly reachable via Phone, WhatsApp, and Email.'}
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* SECTION A: Official Contact Information */}
        <ScrollReveal variant="slide-left" className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-sm space-y-6">
            <h2 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-3">
              {isHindi ? 'आधिकारिक संपर्क विवरण' : 'Official Brand Contact Details'}
            </h2>

            <div className="space-y-5 text-xs">
              {/* Customer Care */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#293B27] dark:text-[#87E64C]" />
                </div>
                <div>
                  <span className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase font-semibold block">
                    {isHindi ? 'ग्राहक सेवा' : 'Customer Care'}
                  </span>
                  <a
                    href={`tel:${BRAND_INFO.customerCareTel}`}
                    className="text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#293B27] dark:hover:text-[#87E64C] hover:underline"
                  >
                    {BRAND_INFO.customerCare}
                  </a>
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] mt-0.5">
                    {isHindi ? 'सीधे कॉल करने के लिए क्लिक करें' : 'Click to initiate direct call'}
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#293B27] dark:text-[#87E64C]" />
                </div>
                <div>
                  <span className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase font-semibold block">
                    {isHindi ? 'व्हाट्सएप सहायता' : 'WhatsApp Support'}
                  </span>
                  <a
                    href={BRAND_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#293B27] dark:hover:text-[#87E64C] hover:underline"
                  >
                    {BRAND_INFO.customerCare}
                  </a>
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] mt-0.5">
                    {isHindi ? 'टीम से चैट करने के लिए क्लिक करें' : 'Click to chat with our team'}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#293B27] dark:text-[#87E64C]" />
                </div>
                <div>
                  <span className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase font-semibold block">
                    {isHindi ? 'ईमेल पता' : 'Email Address'}
                  </span>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#293B27] dark:hover:text-[#87E64C] hover:underline break-all"
                  >
                    {BRAND_INFO.email}
                  </a>
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] mt-0.5">
                    {isHindi ? 'सीधा ईमेल भेजने के लिए क्लिक करें' : 'Click to send direct email'}
                  </p>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-5 h-5 text-[#293B27] dark:text-[#87E64C]" />
                </div>
                <div>
                  <span className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase font-semibold block">
                    {isHindi ? 'इंस्टाग्राम हैंडल' : 'Instagram Handle'}
                  </span>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#293B27] dark:hover:text-[#87E64C] hover:underline"
                  >
                    {BRAND_INFO.instagramHandle}
                  </a>
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] mt-0.5">
                    {isHindi ? 'आधिकारिक सोशल मीडिया पेज' : 'Official community page'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Vision Box */}
          <div className="p-6 rounded-2xl bg-[#293B27] text-white space-y-2">
            <span className="text-xs font-semibold uppercase text-[#87E64C]">{isHindi ? 'ब्रांड विज़न' : 'Brand Vision'}</span>
            <p className="text-lg font-serif italic text-white leading-snug">
              “Taking Ayurveda to Every Home”
            </p>
            <p className="text-xs text-[#C2D4BA]">
              {isHindi
                ? 'आधिकारिक इकाई: कांतिवेदा आयुर्वेद। शास्त्रीय आयुर्वेदिक औषधियां एवं प्राकृतिक व्यक्तिगत देखभाल।'
                : 'Official entity: Kantiveda Ayurved. Authentic Ayurvedic medicines, herbal wellness, and personal care.'}
            </p>
          </div>
        </ScrollReveal>

        {/* SECTION B: Contact Form */}
        <ScrollReveal variant="slide-right" delay={100} className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-sm space-y-5">
            <h2 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-3">
              {isHindi ? 'ऑनलाइन संदेश भेजें' : 'Send an Online Inquiry'}
            </h2>

            {status === 'success' ? (
              <div className="p-6 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#87E64C] text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#293B27] dark:text-[#87E64C] mx-auto" />
                <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                  {isHindi ? 'संदेश सफलतापूर्वक प्राप्त हुआ' : 'Inquiry Successfully Received'}
                </h3>
                <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed max-w-sm mx-auto">
                  {isHindi
                    ? 'कांतिवेदा से संपर्क करने के लिए धन्यवाद। हमारी ग्राहक सेवा टीम आपके संदेश की समीक्षा करेगी और 24 कार्य घंटों के भीतर जवाब देगी।'
                    : 'Thank you for reaching out to Kanti Veda. Our customer support representative will review your inquiry and respond within 24 working hours.'}
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-4 py-2 rounded-lg bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold cursor-pointer"
                >
                  {isHindi ? 'दूसरा संदेश भेजें' : 'Send Another Message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold mb-1">
                      {isHindi ? 'पूरा नाम *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={isHindi ? 'आपका पूरा नाम' : 'Your full name'}
                      className="w-full px-3 py-2 border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] bg-[#FAFDF7] dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold mb-1">
                      {isHindi ? 'मोबाइल फोन (वैकल्पिक)' : 'Mobile Phone (Optional)'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 Mobile number"
                      className="w-full px-3 py-2 border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] bg-[#FAFDF7] dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold mb-1">
                    {isHindi ? 'ईमेल पता *' : 'Email Address *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3 py-2 border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] bg-[#FAFDF7] dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5]"
                  />
                </div>

                <div>
                  <label className="block text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold mb-1">
                    {isHindi ? 'विषय *' : 'Subject *'}
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] bg-[#FAFDF7] dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5]"
                  >
                    <option value="Product Consultation & Inquiry">
                      {isHindi ? 'उत्पाद परामर्श एवं सेवन विधि' : 'Product Consultation & Dosage Question'}
                    </option>
                    <option value="Order Tracking & Status">
                      {isHindi ? 'ऑर्डर ट्रैकिंग व प्रेषण स्थिति' : 'Order Tracking & Dispatch Status'}
                    </option>
                    <option value="Shipping & Delivery">
                      {isHindi ? 'शिपिंग व पिन कोड संबंधी प्रश्न' : 'Shipping & Postal Pincode Query'}
                    </option>
                    <option value="Returns & Quality">
                      {isHindi ? 'गुणवत्ता एवं पैकेजिंग पूछताछ' : 'Returns, Packaging & Quality Inquiry'}
                    </option>
                    <option value="Other">
                      {isHindi ? 'सामान्य पूछताछ' : 'General Inquiry'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold mb-1">
                    {isHindi ? 'आपका संदेश *' : 'Your Message *'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={isHindi ? 'हमारी आयुर्वेदिक टीम आपकी किस प्रकार सहायता कर सकती है?' : 'How may our Ayurvedic care team assist you today?'}
                    className="w-full px-3 py-2 border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] bg-[#FAFDF7] dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5]"
                  />
                </div>

                <div className="flex items-start gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="contactConsent"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="rounded border-[#E2EBDC] dark:border-[#3A3A3A] text-[#293B27] dark:text-[#87E64C] focus:ring-0 mt-0.5"
                  />
                  <label htmlFor="contactConsent" className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] cursor-pointer">
                    {isHindi
                      ? 'मैं इस पूछताछ के संबंध में कांतिवेदा आयुर्वेद को ईमेल या फोन द्वारा संपर्क करने की अनुमति देता/देती हूँ।'
                      : 'I agree to allow Kantiveda Ayurved to contact me via email or phone regarding this inquiry.'}
                  </label>
                </div>

                {status === 'error' && (
                  <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-400 text-xs font-medium">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3 px-4 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#374E34] dark:hover:bg-[#78d73d] hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 transition-all duration-200 ease-in-out flex items-center justify-center gap-2 group disabled:opacity-50 disabled:hover:translate-y-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#87E64C] dark:text-[#1F1F1F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  <span>{status === 'submitting' ? (isHindi ? 'भेजा जा रहा है...' : 'Submitting...') : (isHindi ? 'संदेश भेजें' : 'Submit Inquiry')}</span>
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
