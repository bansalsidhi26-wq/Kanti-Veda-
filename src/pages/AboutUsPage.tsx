import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_INFO } from '../data/catalog';
import { BotanicalApothecaryHero } from '../components/common/BotanicalArt';
import { BackToHome } from '../components/common/BackToHome';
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

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-12">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">About Us</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Hero Header */}
      <div className="bg-gradient-to-br from-[#293B27] via-[#2D402B] to-[#1C281B] text-white p-8 sm:p-14 rounded-3xl shadow-lg border border-[#3E573B] relative overflow-hidden">
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#87E64C]">
            <span>Official Identity: Kantiveda Ayurved</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight">
            Taking Ayurveda to Every Home
          </h1>
          <p className="text-sm sm:text-base text-[#D4E4CF] font-light leading-relaxed">
            “Ayurved Ka Anmol Khazana” — Rooted in the timeless scriptures of traditional Indian medicine and brought into modern daily life through quality-conscious herbal healthcare formulations.
          </p>
        </div>
      </div>

      {/* Core Mission & Heritage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
            Brand Purpose & Heritage
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
            Ancient Knowledge for Modern Well-Being
          </h2>
          <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
            At Kanti Veda, we believe that authentic Ayurveda is an invaluable treasure (Anmol Khazana) that belongs in everyday households. Traditional Ayurveda is not simply a reaction to illness; it is a profound philosophy that teaches harmony between our bodily doshas (Vata, Pitta, Kapha) and the surrounding natural world.
          </p>
          <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
            Our formulations are developed under the guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors, ensuring that classical herb preparation rituals—such as Taila Paka Vidhi, Kwath boiling, and Bhavana processing—are faithfully observed with high hygiene and quality standards.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/shop')}
              className="px-5 py-2.5 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider hover:bg-[#374E34] dark:hover:bg-[#78d73d] transition-colors"
            >
              Explore Formulations
            </button>
            <button
              onClick={() => navigate('/quality-control')}
              className="px-5 py-2.5 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#F2F9EC] dark:hover:bg-[#1E1E1E] transition-colors"
            >
              Our Quality Standards
            </button>
          </div>
        </div>

        {/* Pillars Card */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-sm space-y-4">
          <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-2">
            The 4 Pillars of Kanti Veda
          </h3>
          <ul className="space-y-3 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] block">Traditional Scriptural Fidelity</strong>
                <span>Honoring polyherbal combinations (Samyoga) cataloged in classical texts.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] block">Doctor & Acharya Guidance</strong>
                <span>Formulation development guided by B.A.M.S. medical advisors.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] block">Carefully Sourced Botanicals</strong>
                <span>Wild-crafted and cultivated herbs tested for botanical purity.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] block">Responsible Wellness Education</strong>
                <span>No false cures or miraculous claims; only disciplined Ayurvedic balance.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Official Contact Box */}
      <div className="p-8 rounded-3xl bg-[#FAFDF7] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
            Connect with Kantiveda Ayurved
          </h3>
          <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
            Customer Care: +91 98965656400 · Email: kantiveda02@gmail.com
          </p>
        </div>
        <button
          onClick={() => navigate('/contact')}
          className="px-6 py-2.5 rounded-xl bg-[#87E64C] text-[#1F1F1F] font-bold text-xs uppercase tracking-wider hover:bg-[#7ad541] transition-colors"
        >
          Contact Our Team
        </button>
      </div>
    </div>
  );
};
