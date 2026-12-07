import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_INFO } from '../../data/catalog';
import { useLanguage } from '../../context/LanguageContext';
import { ScrollReveal } from '../common/ScrollReveal';
import { Phone, Mail, Instagram, MessageCircle, ShieldCheck, HeartHandshake, Compass } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigate } = useNavigation();
  const { isHindi } = useLanguage();

  return (
    <footer
      id="site-footer"
      className="bg-[#293B27] dark:bg-[#121811] text-[#F7FEF0] dark:text-[#F5F5F5] border-t border-[#374E34] dark:border-[#2A3628] transition-colors"
    >
      {/* Upper botanical trust banner */}
      <div className="border-b border-[#374E34]/80 dark:border-[#2A3628] py-8 px-4 bg-[#233321] dark:bg-[#0E140D]">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <ScrollReveal variant="fade-up" delay={0} className="flex items-center gap-4 justify-center md:justify-start group">
            <div className="w-12 h-12 rounded-xl bg-[#87E64C]/15 text-[#87E64C] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">
                {isHindi ? 'वैद्य व डॉक्टर द्वारा निर्देशित' : 'Quality-Conscious Formulation'}
              </h4>
              <p className="text-xs text-[#C2D4BA]">
                {isHindi ? 'अनुभवी वैद्यों व बी.ए.एम.एस. डॉक्टरों का मार्गदर्शन' : 'Guidance of Ayurveda Acharyas & B.A.M.S. doctors'}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={100} className="flex items-center gap-4 justify-center md:justify-start group">
            <div className="w-12 h-12 rounded-xl bg-[#87E64C]/15 text-[#87E64C] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">
                {isHindi ? 'शुद्ध प्राकृतिक वनौषधियां' : 'Carefully Selected Botanicals'}
              </h4>
              <p className="text-xs text-[#C2D4BA]">
                {isHindi ? 'पारंपरिक ज्ञान एवं आधुनिक दैनिक स्वास्थ्य का समन्वय' : 'Traditional knowledge for modern daily wellness'}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={200} className="flex items-center gap-4 justify-center md:justify-start group">
            <div className="w-12 h-12 rounded-xl bg-[#87E64C]/15 text-[#87E64C] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">
                {isHindi ? 'समर्पित ग्राहक सेवा सहायता' : 'Dedicated Customer Support'}
              </h4>
              <p className="text-xs text-[#C2D4BA]">
                {isHindi ? 'व्हाट्सएप एवं फोन द्वारा व्यक्तिगत मार्गदर्शन' : 'Direct phone & WhatsApp guidance for real customers'}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <ScrollReveal variant="fade-up" className="container mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 — Brand */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 cursor-pointer group w-fit text-left"
              aria-label="Kanti Veda Home"
            >
              <img
                src="/Images/KANTI%20VEDA%20LOGO.jpeg"
                alt="Kanti Veda"
                className="h-11 w-auto object-contain rounded-md bg-white p-1 shadow-xs group-hover:scale-102 transition-transform duration-200"
              />
            </button>
            <p className="text-xs font-semibold text-[#87E64C] uppercase tracking-wider">
              Ayurveda ka anmol khazana
            </p>
            <p className="text-sm text-[#D4E4CF] font-light leading-relaxed">
              <strong className="font-semibold text-white">Kantiveda Ayurved</strong> — bringing authentic Ayurvedic healthcare, herbal wellness, and natural personal care formulations to every home.
            </p>
            <div className="text-xs text-[#C2D4BA]">
              <span className="text-white font-medium">Vision: </span>
              “Taking Ayurveda to Every Home”
            </div>

            {/* Social / Direct Connect Badges */}
            <div className="pt-1 flex items-center gap-2.5">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#374E34] text-white hover:bg-[#87E64C] hover:text-[#1F1F1F] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                aria-label="Follow Kanti Veda on Instagram"
                title="Instagram: @kanti_veda_official"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#374E34] text-white hover:bg-[#87E64C] hover:text-[#1F1F1F] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                aria-label="Chat with Kanti Veda on WhatsApp"
                title="WhatsApp Support: +91 9896565400"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="p-2.5 rounded-xl bg-[#374E34] text-white hover:bg-[#87E64C] hover:text-[#1F1F1F] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                aria-label="Email Kanti Veda Customer Care"
                title="Email: kantiveda02@gmail.com"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="space-y-3.5">
            <h5 className="text-xs font-bold tracking-wider uppercase text-[#87E64C]">
              {isHindi ? 'त्वरित लिंक' : 'Quick Links'}
            </h5>
            <ul className="space-y-2.5 text-sm text-[#D4E4CF]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'होम' : 'Home'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/about-us')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'हमारे बारे में' : 'About Us'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'सभी उत्पाद (Shop)' : 'Shop All Products'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop?category=single-herbs-powder')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'एकल जड़ी-बूटी चूर्ण' : 'Single Herbs Powder'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/new-arrivals')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'नए उत्पाद' : 'New Arrivals'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/quality-control')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'गुणवत्ता नियंत्रण' : 'Quality Control'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/blog')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'आयुर्वेद ज्ञान पत्रिका' : 'Ayurvedic Knowledge Journal'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/faq')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'अक्सर पूछे जाने वाले प्रश्न' : 'FAQ'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'संपर्क करें' : 'Contact Us'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 — Customer Support & Legal */}
          <div className="space-y-3.5">
            <h5 className="text-xs font-bold tracking-wider uppercase text-[#87E64C]">
              {isHindi ? 'ग्राहक सहायता एवं कानूनी नीतियाँ' : 'Customer Support & Legal'}
            </h5>
            <ul className="space-y-2.5 text-sm text-[#D4E4CF]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/terms-and-conditions')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'नियम एवं शर्तें' : 'Terms & Conditions'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/privacy-policy')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'गोपनीयता नीति' : 'Privacy Policy'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shipping-policy')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'शिपिंग नीति' : 'Shipping Policy'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/return-refund-policy')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'वापसी एवं रिफंड नीति' : 'Return and Refund Policy'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/medical-disclaimer')}
                  className="text-[#87E64C] font-medium hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'चिकित्सीय अस्वीकरण' : 'Medical Disclaimer'}
                </button>
              </li>
              <li className="pt-2 border-t border-[#374E34]/70">
                <button
                  type="button"
                  onClick={() => navigate('/account')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'मेरा खाता एवं ऑर्डर' : 'My Account & Orders'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/wishlist')}
                  className="hover:text-[#87E64C] hover:underline transition-colors cursor-pointer"
                >
                  {isHindi ? 'मेरी विशलिस्ट' : 'My Wishlist'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div className="space-y-3.5">
            <h5 className="text-xs font-bold tracking-wider uppercase text-[#87E64C]">
              {isHindi ? 'आधिकारिक संपर्क' : 'Contact Us'}
            </h5>
            <div className="space-y-3 text-sm text-[#D4E4CF]">
              <div>
                <p className="text-[11px] text-[#A6C09F] uppercase font-semibold tracking-wider">
                  {isHindi ? 'फ़ोन सहायता' : 'Phone'}
                </p>
                <a
                  href={`tel:${BRAND_INFO.customerCareTel}`}
                  className="text-white font-medium hover:text-[#87E64C] flex items-center gap-2 mt-0.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#87E64C] flex-shrink-0" />
                  <span>{BRAND_INFO.customerCare}</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] text-[#A6C09F] uppercase font-semibold tracking-wider">
                  {isHindi ? 'व्हाट्सएप सहायता' : 'WhatsApp'}
                </p>
                <a
                  href={BRAND_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-medium hover:text-[#87E64C] flex items-center gap-2 mt-0.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#87E64C] flex-shrink-0" />
                  <span>{BRAND_INFO.customerCare}</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] text-[#A6C09F] uppercase font-semibold tracking-wider">
                  {isHindi ? 'ईमेल' : 'Email'}
                </p>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-white font-medium hover:text-[#87E64C] flex items-center gap-2 mt-0.5 break-all transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#87E64C] flex-shrink-0" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] text-[#A6C09F] uppercase font-semibold tracking-wider">
                  Instagram
                </p>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-medium hover:text-[#87E64C] flex items-center gap-2 mt-0.5 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#87E64C] flex-shrink-0" />
                  <span>{BRAND_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Admin Bar */}
        <div className="mt-10 pt-6 border-t border-[#374E34] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A6C09F]">
          <div className="text-center sm:text-left">
            {isHindi
              ? '© 2026 कांतिवेदा आयुर्वेद। सर्वाधिकार सुरक्षित। “Ayurveda ka anmol khazana”।'
              : '© 2026 Kantiveda Ayurved. All rights reserved. “Ayurveda ka anmol khazana”.'}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/medical-disclaimer')}
              className="text-[#87E64C] hover:underline font-medium cursor-pointer"
            >
              {isHindi ? 'चिकित्सीय अस्वीकरण' : 'Medical Disclaimer'}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="text-[#C2D4BA] hover:text-[#87E64C] transition-colors cursor-pointer"
              title="Kanti Veda Store Admin Management Portal"
            >
              {isHindi ? 'व्यवस्थापक पोर्टल' : 'Admin Portal'}
            </button>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
};
