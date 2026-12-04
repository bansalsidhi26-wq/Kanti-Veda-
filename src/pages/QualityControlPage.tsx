import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { 
  ShieldCheck, 
  FlaskConical, 
  Leaf, 
  Search, 
  CheckCircle, 
  ChevronRight, 
  ArrowRight,
  Eye,
  Heart
} from 'lucide-react';

export const QualityControlPage: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-12">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">Quality Control</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Main Header Banner */}
      <ScrollReveal variant="zoom-subtle">
        <div className="bg-gradient-to-br from-[#293B27] to-[#1C281B] text-white p-8 sm:p-14 rounded-3xl shadow-lg border border-[#3E573B]">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#87E64C]">
              <span>Formulation Standards · Kantiveda Ayurved</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight">
              Our Uncompromising Quality Promise
            </h1>
            <p className="text-sm sm:text-base text-[#D4E4CF] font-light leading-relaxed">
              Every formulation bearing the Kanti Veda seal is developed with reverence for ancient Ayurvedic scriptures, carefully selected botanical ingredients, and rigorous quality evaluation practices.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Commitments Grid */}
      <div className="space-y-6">
        <ScrollReveal variant="fade-up" className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
            Core Quality Tenets
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mt-1">
            Commitment to Purity, Consistency & Safety
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScrollReveal variant="fade-up" delay={0} className="h-full">
            <div className="h-full p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3 shadow-xs hover:-translate-y-1 hover:shadow-md hover:border-[#87E64C]/70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
              <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center font-bold">
                <Leaf className="w-5 h-5 text-[#293B27] dark:text-[#87E64C]" />
              </div>
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                Carefully Selected Botanicals
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                We source indigenous herbs from traditional growing regions where soil composition, climate, and elevation cultivate optimal botanical vitality. Each lot is inspected for characteristic aroma, color, and macro-botanical features.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={100} className="h-full">
            <div className="h-full p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3 shadow-xs hover:-translate-y-1 hover:shadow-md hover:border-[#87E64C]/70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
              <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center font-bold">
                <Search className="w-5 h-5 text-[#293B27] dark:text-[#87E64C]" />
              </div>
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                Doctor-Guided Development
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                Formulation ratios are prepared under the direct guidance of experienced Ayurveda Acharyas and qualified B.A.M.S. doctors, ensuring adherence to the classical pharmacopeial tenets of Samyoga (synergistic compounding) and Samskara (refinement).
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={200} className="h-full">
            <div className="h-full p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3 shadow-xs hover:-translate-y-1 hover:shadow-md hover:border-[#87E64C]/70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
              <div className="w-10 h-10 rounded-xl bg-[#F2F9EC] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5 text-[#293B27] dark:text-[#87E64C]" />
              </div>
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                Safety & Purity Evaluation
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                Standardized checks for moisture, ash content, microbial safety, and absence of synthetic pharmaceutical adulterants ensure that every tablet, oil, and churna remains clean and dependable.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* SECONDARY SECTION: Fresh Herbs, Time-Tested Wisdom */}
      <div className="p-8 sm:p-12 rounded-3xl bg-[#FAFDF7] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-6">
        <ScrollReveal variant="fade-up" className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
            Traditional Principles in Practice
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
            Fresh Herbs, Time-Tested Wisdom
          </h2>
          <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
            In ancient Ayurveda, the effectiveness of any herbal medicine is determined not only by which herbs are selected, but by the timing of their harvest, the method of extraction, and the vehicle (Anupana) with which they are consumed.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <ScrollReveal variant="slide-left" className="h-full">
            <div className="h-full p-5 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-2 text-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
              <h4 className="font-bold text-[#1F1F1F] dark:text-[#FFFFFF] text-sm">Taila Paka Vidhi (Medicated Oil Simmering)</h4>
              <p className="text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                In products like Sandhi Veda Taila, whole herbs are gently simmered with pure sesame base and decoction water until the water completely evaporates. This ancient process allows lipid-soluble botanical nutrients to blend harmoniously into the oil base.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slide-right" delay={100} className="h-full">
            <div className="h-full p-5 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-2 text-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
              <h4 className="font-bold text-[#1F1F1F] dark:text-[#FFFFFF] text-sm">Bhavana & Micro-Trituration</h4>
              <p className="text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
                Tablets like Madhumeh Veda and Urja Veda utilize wet trituration in herbal juices to enhance bio-potency, creating tablets that disintegrate smoothly without requiring heavy synthetic binders or artificial colors.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Responsible Healthcare Box */}
        <ScrollReveal variant="fade-up" delay={80}>
          <div className="p-4 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] text-xs text-[#5C6E5A] dark:text-[#A0AFA0] flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#1F1F1F] dark:text-[#FFFFFF] block mb-0.5">Continuous Improvement & Transparency</strong>
              <span>
                We maintain an ongoing protocol of reviewing batch consistency, customer feedback, and herbal harvests. Kanti Veda never makes exaggerated medical promises; our formulations are dedicated to genuine, accessible Ayurvedic wellness.
              </span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delay={120}>
          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={() => navigate('/shop')}
              className="px-6 py-2.5 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider hover:bg-[#374E34] dark:hover:bg-[#78d73d] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-200"
            >
              Explore Verified Formulations
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="px-6 py-2.5 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-white dark:hover:bg-[#242424] hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 transition-all duration-200"
            >
              Inquire with Quality Care Team
            </button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
