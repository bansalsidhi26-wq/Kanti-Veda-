import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_INFO, CATEGORIES } from '../../data/catalog';
import { Phone, Mail, Instagram, MessageCircle, ShieldCheck, HeartHandshake, Compass } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <footer className="bg-[#293B27] dark:bg-[#121811] text-[#F7FEF0] dark:text-[#F5F5F5] border-t border-[#374E34] dark:border-[#2A3628] transition-colors">
      {/* Upper botanical trust banner */}
      <div className="border-b border-[#374E34]/80 dark:border-[#2A3628] py-8 px-4 bg-[#233321] dark:bg-[#0E140D]">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-xl bg-[#87E64C]/15 text-[#87E64C] flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Quality-Conscious Formulation</h4>
              <p className="text-xs text-[#C2D4BA]">Guidance of Ayurveda Acharyas & B.A.M.S. doctors</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-xl bg-[#87E64C]/15 text-[#87E64C] flex items-center justify-center flex-shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Carefully Selected Botanicals</h4>
              <p className="text-xs text-[#C2D4BA]">Traditional knowledge for modern daily wellness</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-xl bg-[#87E64C]/15 text-[#87E64C] flex items-center justify-center flex-shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Dedicated Customer Support</h4>
              <p className="text-xs text-[#C2D4BA]">Direct phone & WhatsApp guidance for real customers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column (2 cols wide on desktop) */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 cursor-pointer group w-fit"
            >
              <img
                src="/Images/KANTI%20VEDA%20LOGO.jpeg"
                alt="Kanti Veda"
                className="h-11 w-auto object-contain rounded-md bg-white p-1 shadow-xs group-hover:scale-102 transition-transform duration-200"
              />
            </div>
            <p className="text-xs font-semibold text-[#87E64C] uppercase tracking-wider">
              {BRAND_INFO.tagline}
            </p>
            <p className="text-sm text-[#D4E4CF] font-light leading-relaxed max-w-sm">
              Official brand identity: <strong className="font-semibold text-white">Kantiveda Ayurved</strong>. Bringing traditional Ayurvedic knowledge into everyday life through authentic healthcare, herbal wellness, and personal care formulations.
            </p>
            <div className="pt-2 text-xs text-[#C2D4BA]">
              <span className="text-white font-medium">Brand Vision: </span>
              “Taking Ayurveda to Every Home”
            </div>

            {/* Social / Direct Connect Badges */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#374E34] text-white hover:bg-[#87E64C] hover:text-[#1F1F1F] hover:-translate-y-1 hover:shadow-md active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer group"
                aria-label="Follow Kanti Veda on Instagram"
                title="Instagram: @kanti_veda_official"
              >
                <Instagram className="w-4 h-4 group-hover:scale-115 transition-transform duration-200" />
              </a>
              <a
                href={BRAND_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#374E34] text-white hover:bg-[#87E64C] hover:text-[#1F1F1F] hover:-translate-y-1 hover:shadow-md active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer group"
                aria-label="Chat with Kanti Veda on WhatsApp"
                title="WhatsApp Support: +91 98965656400"
              >
                <MessageCircle className="w-4 h-4 group-hover:scale-115 transition-transform duration-200" />
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="p-2.5 rounded-xl bg-[#374E34] text-white hover:bg-[#87E64C] hover:text-[#1F1F1F] hover:-translate-y-1 hover:shadow-md active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer group"
                aria-label="Email Kanti Veda Customer Care"
                title="Email: kantiveda02@gmail.com"
              >
                <Mail className="w-4 h-4 group-hover:scale-115 transition-transform duration-200" />
              </a>
            </div>
          </div>

          {/* Shop Categories Column */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold tracking-wider uppercase text-[#87E64C]">
              Shop Categories
            </h5>
            <ul className="space-y-2 text-xs text-[#D4E4CF]">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => navigate(`/categories/${cat.slug}`)}
                    className="hover:text-[#87E64C] hover:underline transition-colors duration-200 text-left cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => navigate('/shop')}
                  className="text-[#87E64C] hover:underline font-semibold cursor-pointer"
                >
                  View All Products →
                </button>
              </li>
            </ul>
          </div>

          {/* Knowledge & About Column */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold tracking-wider uppercase text-[#87E64C]">
              Ayurvedic Trust
            </h5>
            <ul className="space-y-2 text-xs text-[#D4E4CF]">
              <li>
                <button
                  onClick={() => navigate('/about-us')}
                  className="hover:text-[#87E64C] hover:underline transition-colors duration-200 cursor-pointer"
                >
                  About Kanti Veda
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/quality-control')}
                  className="hover:text-[#87E64C] hover:underline transition-colors duration-200 cursor-pointer"
                >
                  Quality Standards & Lab
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/blog')}
                  className="hover:text-[#87E64C] hover:underline transition-colors duration-200 cursor-pointer"
                >
                  Wellness Articles & Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/faq')}
                  className="hover:text-[#87E64C] hover:underline transition-colors duration-200 cursor-pointer"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/contact')}
                  className="hover:text-[#87E64C] hover:underline transition-colors duration-200 cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/account')}
                  className="hover:text-[#87E64C] hover:underline transition-colors duration-200 cursor-pointer"
                >
                  Order Status & Account
                </button>
              </li>
            </ul>
          </div>

          {/* Official Contact Column */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold tracking-wider uppercase text-[#87E64C]">
              Official Contact
            </h5>
            <div className="space-y-2.5 text-xs text-[#D4E4CF]">
              <div>
                <p className="text-[11px] text-[#A6C09F] uppercase font-semibold">Customer Care</p>
                <a
                  href={`tel:${BRAND_INFO.customerCareTel}`}
                  className="text-white font-medium hover:text-[#87E64C] flex items-center gap-1.5 mt-0.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#87E64C]" />
                  <span>{BRAND_INFO.customerCare}</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] text-[#A6C09F] uppercase font-semibold">WhatsApp Support</p>
                <a
                  href={BRAND_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-medium hover:text-[#87E64C] flex items-center gap-1.5 mt-0.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#87E64C]" />
                  <span>{BRAND_INFO.customerCare}</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] text-[#A6C09F] uppercase font-semibold">Email Us</p>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-white font-medium hover:text-[#87E64C] flex items-center gap-1.5 mt-0.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#87E64C]" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] text-[#A6C09F] uppercase font-semibold">Instagram</p>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-medium hover:text-[#87E64C] flex items-center gap-1.5 mt-0.5"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#87E64C]" />
                  <span>{BRAND_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Policies and Medical Disclaimer bar */}
        <div className="mt-12 pt-6 border-t border-[#374E34] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#A6C09F]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2">
            <button
              onClick={() => navigate('/medical-disclaimer')}
              className="text-[#87E64C] hover:underline font-medium"
            >
              Medical Disclaimer
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => navigate('/privacy-policy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => navigate('/terms-and-conditions')}
              className="hover:text-white transition-colors"
            >
              Terms & Conditions
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => navigate('/shipping-policy')}
              className="hover:text-white transition-colors"
            >
              Shipping Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => navigate('/return-refund-policy')}
              className="hover:text-white transition-colors"
            >
              Return & Refund Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => navigate('/admin')}
              className="text-[#C2D4BA] hover:text-[#87E64C] transition-colors inline-flex items-center gap-1"
              title="Kanti Veda Store Admin Management Portal"
            >
              <span>Admin Portal</span>
            </button>
          </div>

          <div className="text-center md:text-right text-[11px] text-[#A6C09F]">
            © 2026 Kantiveda Ayurved. All rights reserved. “Ayurved Ka Anmol Khazana”.
          </div>
        </div>
      </div>
    </footer>
  );
};
