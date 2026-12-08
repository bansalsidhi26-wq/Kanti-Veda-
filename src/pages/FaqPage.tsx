import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BackToHome } from '../components/common/BackToHome';
import { FaqSection } from '../components/home/FaqSection';
import { ChevronRight } from 'lucide-react';

export const FaqPage: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-6 max-w-5xl">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]" aria-label="Breadcrumb">
          <button type="button" onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-white font-semibold">FAQs</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Main FAQ Section */}
      <FaqSection id="faq-page-content" isStandalonePage={true} />
    </div>
  );
};
