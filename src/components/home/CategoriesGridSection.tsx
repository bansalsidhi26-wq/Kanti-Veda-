import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useCatalog } from '../../context/CatalogContext';
import { useLanguage } from '../../context/LanguageContext';
import { ScrollReveal } from '../common/ScrollReveal';
import { buildSafeImageSrc } from '../../utils/productImage';
import {
  ArrowRight,
  Award,
  CircleDot,
  Compass,
  Droplets,
  Flame,
  FlaskConical,
  HeartHandshake,
  Layers,
  Leaf,
  Shield,
  Sparkles,
  Sprout,
  Zap,
} from 'lucide-react';

export const CategoriesGridSection: React.FC = () => {
  const { navigate } = useNavigation();
  const { categories, products } = useCatalog();
  const { isHindi, getCategoryName } = useLanguage();
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const renderCategoryIcon = (slug: string, iconName?: string) => {
    const key = (iconName || slug).toLowerCase();
    switch (key) {
      case 'award':
      case 'patent':
        return <Award className="w-6 h-6" />;
      case 'sparkles':
      case 'gold-preparations':
        return <Sparkles className="w-6 h-6" />;
      case 'flame':
      case 'bhasma-pishti':
        return <Flame className="w-6 h-6" />;
      case 'flaskconical':
      case 'qupipakva':
        return <FlaskConical className="w-6 h-6" />;
      case 'shield':
      case 'ras-rasayan':
        return <Shield className="w-6 h-6" />;
      case 'circledot':
      case 'bati-goli':
        return <CircleDot className="w-6 h-6" />;
      case 'zap':
      case 'loh-mandur':
        return <Zap className="w-6 h-6" />;
      case 'layers':
      case 'parpati':
        return <Layers className="w-6 h-6" />;
      case 'sprout':
      case 'churna':
        return <Sprout className="w-6 h-6" />;
      case 'hearthandshake':
      case 'aveleh-pak':
        return <HeartHandshake className="w-6 h-6" />;
      case 'droplets':
      case 'ark':
        return <Droplets className="w-6 h-6" />;
      case 'compass':
      case 'ashava-arishta':
        return <Compass className="w-6 h-6" />;
      default:
        return <Leaf className="w-6 h-6" />;
    }
  };

  return (
    <section
      id="home-categories-section"
      aria-label="Shop by Ayurvedic Product Category"
      className="container mx-auto px-4 sm:px-6 scroll-mt-24"
    >
      {/* Section Header */}
      <ScrollReveal
        variant="fade-up"
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
            <span className="w-5 h-[2px] bg-[#87E64C]" aria-hidden="true" />
            <span>
              {isHindi ? 'शास्त्रीय आयुर्वेदिक औषधि श्रेणियाँ' : 'Authentic Ayurvedic Pharmacopoeia'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white leading-tight [text-wrap:balance]">
            {isHindi ? 'श्रेणी अनुसार उत्पाद खोजें' : 'Explore Product Categories'}
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A3B1A5] max-w-2xl leading-relaxed">
            {isHindi
              ? `कांतिवेदा की सभी ${categories.length} प्रामाणिक आयुर्वेदिक श्रेणियों का अन्वेषण करें—पेटेंट योग से लेकर शास्त्रीय चूर्ण, वटी-गोली और एकल जड़ी-बूटी चूर्ण तक।`
              : `Browse all ${categories.length} classical and proprietary Kanti Veda Ayurvedic categories—from Patent formulations and Bati-Goli to pure Single Herbs Powder.`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:underline inline-flex items-center gap-1.5 group cursor-pointer self-start md:self-auto whitespace-nowrap shrink-0"
        >
          <span>{isHindi ? `सभी ${products.length} उत्पाद देखें` : `View All ${products.length} Products`}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </ScrollReveal>

      <ScrollReveal
        variant="line-reveal"
        delay={60}
        className="h-px w-full bg-[#E2FAD3] dark:bg-[#2E382F] mb-8"
      />

      {/* Responsive 13-Category Image-Only Card Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
        {categories.map((cat, index) => {
          const catProducts = products.filter(
            (p) => p.categorySlug === cat.slug || p.category === cat.name
          );
          const productTotal = catProducts.length;
          const previewImage =
            cat.imageUrl || catProducts.find((p) => Boolean(p.imageUrl))?.imageUrl;
          const showPhoto = Boolean(previewImage) && !imgErrors[cat.id];
          const categoryLabel = getCategoryName(cat);

          return (
            <ScrollReveal
              key={cat.id}
              variant="fade-up"
              delay={(index % 5) * 55}
              className="h-full"
            >
              <button
                type="button"
                data-category-card={cat.slug}
                onClick={() => navigate(`/shop?category=${encodeURIComponent(cat.slug)}`)}
                aria-label={`Browse ${categoryLabel} (${productTotal} ${productTotal === 1 ? 'product' : 'products'})`}
                className="group w-full h-full text-left rounded-2xl bg-white dark:bg-[#1E221E] border border-[#E2FAD3] dark:border-[#303B30] hover:border-[#293B27]/50 dark:hover:border-[#87E64C]/80 hover:shadow-[0_18px_38px_-18px_rgba(41,59,39,0.24)] hover:-translate-y-1 transition-all duration-250 ease-out overflow-hidden flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87E64C]"
              >
                {/* Visual Stage Only (No Text, Captions, Badges, or Labels) */}
                <div className="relative aspect-[4/3] w-full bg-[#F7FEF0] dark:bg-[#171D17] overflow-hidden flex items-center justify-center p-3">
                  {showPhoto ? (
                    <img
                      src={buildSafeImageSrc(previewImage)}
                      alt={`${categoryLabel} — Kanti Veda Ayurvedic category`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [cat.id]: true }))
                      }
                      className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      {/* Subtle Botanical Concentric Frame */}
                      <div
                        className="w-16 h-16 rounded-full border border-[#DCEACC] dark:border-[#2E3D2E] flex items-center justify-center bg-white/80 dark:bg-[#1F271F] group-hover:bg-[#293B27] dark:group-hover:bg-[#87E64C] text-[#293B27] dark:text-[#87E64C] group-hover:text-[#87E64C] dark:group-hover:text-[#1F1F1F] transition-colors duration-250 shadow-2xs"
                        aria-hidden="true"
                      >
                        {renderCategoryIcon(cat.slug, cat.icon)}
                      </div>
                    </div>
                  )}
                </div>
              </button>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};
