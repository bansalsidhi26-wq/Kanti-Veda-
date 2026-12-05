import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { FreshHerbsSection } from '../components/home/FreshHerbsSection';
import qualityApothecaryImg from '../assets/images/ayurvedic_quality_apothecary_1796047337112.jpg';
import {
  ShieldCheck,
  FlaskConical,
  Leaf,
  ClipboardCheck,
  Layers,
  RefreshCw,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export const QualityControlPage: React.FC = () => {
  const { navigate } = useNavigation();
  const [imgError, setImgError] = useState(false);

  const qualityPillars = [
    {
      num: '01',
      icon: ClipboardCheck,
      title: 'Quality Management',
      desc: 'A disciplined quality management system guides every step of development, documentation, and batch tracking to prevent defects and uphold high standards.',
    },
    {
      num: '02',
      icon: FlaskConical,
      title: 'Manufacturing Standards',
      desc: 'Prepared in clean, carefully maintained environments following standardized Ayurvedic manufacturing practices for dependable, safe formulations.',
    },
    {
      num: '03',
      icon: Leaf,
      title: 'Ingredient Evaluation',
      desc: 'Every herb and botanical ingredient is inspected for identity, characteristic aroma, freshness, and natural purity before entering preparation.',
    },
    {
      num: '04',
      icon: Layers,
      title: 'Product Consistency',
      desc: 'Careful measurement and standardized processing support uniform quality, pack accuracy, and reliable presentation from batch to batch.',
    },
    {
      num: '05',
      icon: ShieldCheck,
      title: 'Safety and Quality Checks',
      desc: 'Structured internal safety and quality evaluations help ensure products meet applicable regulatory expectations and customer safety standards.',
    },
    {
      num: '06',
      icon: RefreshCw,
      title: 'Continuous Improvement',
      desc: 'We regularly review our quality management practices, sourcing standards, and customer feedback to strengthen safety and excellence over time.',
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
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">Quality Control</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Main Header Banner: Quality Control */}
      <ScrollReveal variant="zoom-subtle">
        <section className="bg-gradient-to-br from-[#293B27] via-[#2C412A] to-[#1A2618] text-white p-8 sm:p-12 lg:p-14 rounded-3xl shadow-lg border border-[#3E573B]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase text-[#87E64C]">
                <span className="w-6 h-[2px] bg-[#87E64C]" aria-hidden="true" />
                <span>Kantiveda Ayurveda · Standards &amp; Integrity</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight">
                Quality Control
              </h1>
              <p className="text-sm sm:text-base text-[#D7E6D9] leading-relaxed">
                At Kantiveda Ayurveda, quality is the foundation of everything we do. Our reputation
                is built on providing Ayurvedic medicines that are safe, effective, reliable, and
                trusted by our customers.
              </p>
              <p className="text-sm text-[#C7DAC5] leading-relaxed">
                Quality is not merely a process—it is our commitment. Every product is developed,
                manufactured, and tested in accordance with stringent quality standards to ensure
                safety, consistency, and customer satisfaction. We continuously improve our quality
                management system to prevent defects, enhance product safety, and maintain the
                highest standards of excellence.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="p-2 rounded-[24px] bg-[#1D2D1B] border border-[#3A5337] shadow-xl">
                <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-[#152214]">
                  {!imgError ? (
                    <img
                      src={qualityApothecaryImg}
                      alt="Ayurvedic botanical quality evaluation with raw herbs in brass weighing bowls and apothecary balance scale"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <ShieldCheck className="w-10 h-10 text-[#87E64C] mb-2" />
                      <span className="font-serif font-bold text-white">Quality Control</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Supplied Quality Mission & Our Uncompromising Quality Promise */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <ScrollReveal variant="slide-left" className="lg:col-span-6 flex">
          <div className="w-full p-7 sm:p-9 rounded-3xl bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] space-y-4">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
              Our Objective &amp; Commitment
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#293B27] dark:text-white leading-tight">
              Safe, Standardized &amp; Trusted Ayurvedic Formulations
            </h2>
            <p className="text-sm text-[#4A5E48] dark:text-[#B3C4B0] leading-relaxed">
              Our objective is to become one of the most trusted Ayurvedic healthcare companies by
              delivering products that consistently meet regulatory requirements and exceed customer
              expectations. At Kantiveda Ayurveda, quality is never negotiable or compromised.
            </p>
            <p className="text-sm text-[#4A5E48] dark:text-[#B3C4B0] leading-relaxed">
              We are proud of our commitment to manufacturing safe, standardized, and high-quality
              Ayurvedic healthcare formulations.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="slide-right" delay={80} className="lg:col-span-6 flex">
          <div className="w-full p-7 sm:p-9 rounded-3xl bg-[#F7FEF0] dark:bg-[#1A2219] border border-[#E2FAD3] dark:border-[#2E3C2B] space-y-4">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
              Quality Philosophy
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#293B27] dark:text-white leading-tight">
              Our Uncompromising Quality Promise
            </h2>
            <p className="text-sm text-[#3A4D38] dark:text-[#C9D8C5] leading-relaxed">
              At Kantiveda Ayurveda, quality isn’t just a department or a checklist—it is the
              foundation of everything we stand for.
            </p>
            <p className="text-sm text-[#4A5E48] dark:text-[#B3C4B0] leading-relaxed">
              We believe that trust is built by delivering Ayurvedic formulations with consistent
              quality and carefully maintained standards. For us, excellence is non-negotiable. Our
              quality management approach focuses on product consistency, safety evaluations and
              continuous improvement.
            </p>
            <p className="text-sm font-medium text-[#293B27] dark:text-[#87E64C] leading-relaxed">
              When you choose Kantiveda, you are choosing a brand committed to quality, transparency
              and customer well-being.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* 6 Structured Quality Pillars */}
      <section aria-label="Six Pillars of Quality Control" className="space-y-6">
        <ScrollReveal variant="fade-up" className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
            <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
            <span>Six Quality Pillars</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#293B27] dark:text-white">
            How We Safeguard Purity, Consistency &amp; Safety
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {qualityPillars.map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <ScrollReveal
                key={pillar.num}
                variant="fade-up"
                delay={(idx % 3) * 80}
                className="h-full"
              >
                <div className="h-full p-6 rounded-2xl bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] hover:border-[#87E64C] hover:-translate-y-1 hover:shadow-md transition-all duration-300 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#F7FEF0] dark:bg-[#192018] border border-[#E2FAD3] dark:border-[#2E3C2B] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#8FA48D] dark:text-[#5E705D] tabular-nums">
                      {pillar.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Fresh Herbs & Natural Remedies Embedded Section */}
      <FreshHerbsSection compact />

      {/* Classical Processing Methods & Call to Action */}
      <section className="p-7 sm:p-10 rounded-3xl bg-[#F7FEF0] dark:bg-[#1A2219] border border-[#E2FAD3] dark:border-[#2E3C2B] space-y-6">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
            Traditional Principles in Practice
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#293B27] dark:text-white">
            Classical Preparation Craftsmanship
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#222B21] border border-[#E2FAD3] dark:border-[#324230] space-y-2">
            <h3 className="text-base font-serif font-bold text-[#293B27] dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#87E64C]" />
              <span>Taila Paka Vidhi (Traditional Oil Simmering)</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
              Whole botanicals are gently simmered with herbal decoctions and traditional base oils
              in line with classical Ayurvedic texts to preserve aromatic and botanical character.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#222B21] border border-[#E2FAD3] dark:border-[#324230] space-y-2">
            <h3 className="text-base font-serif font-bold text-[#293B27] dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#87E64C]" />
              <span>Bhavana &amp; Micro-Trituration</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] leading-relaxed">
              Classical tablets and mineral-herbal blends honor wet trituration with botanical
              extracts to promote clean disintegration and consistent tablet quality.
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="px-6 py-3 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider hover:bg-[#374E34] dark:hover:bg-[#77d63d] hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Explore Formulations</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="px-6 py-3 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-bold uppercase tracking-wider hover:bg-white dark:hover:bg-[#222B21] transition-colors cursor-pointer"
          >
            Contact Quality Care Team
          </button>
        </div>
      </section>
    </div>
  );
};
