import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useCatalog } from '../context/CatalogContext';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO } from '../data/catalog';
import { ProductCard } from '../components/shop/ProductCard';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { ChevronRight, ShieldAlert, MessageCircle } from 'lucide-react';

interface CategoryPageProps {
  categorySlug: string;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ categorySlug }) => {
  const { navigate } = useNavigation();
  const { categories, products } = useCatalog();
  const { isHindi, getCategoryName } = useLanguage();

  const slugAliases: Record<string, string> = {
    bati: 'bati-goli',
    tablets: 'patent',
    'ayurvedic-tablets': 'patent',
    'herbal-products': 'patent',
    'pure-herbs': 'single-herbs-powder',
    'ayurvedic-powders': 'single-herbs-powder',
    powder: 'single-herbs-powder',
    powders: 'single-herbs-powder',
    granules: 'churna',
    'ayurvedic-granules': 'churna',
    syrup: 'patent',
    syrups: 'patent',
    'ayurvedic-syrups': 'patent',
    rasayan: 'ras-rasayan',
    'ayurvedic-rasayan': 'ras-rasayan',
    loh: 'loh-mandur',
    mandur: 'loh-mandur',
    bhasma: 'bhasma-pishti',
  };
  const resolvedSlug = slugAliases[categorySlug.toLowerCase()] || categorySlug.toLowerCase();

  const category = categories.find(
    (c) => c.slug === resolvedSlug || c.name.toLowerCase() === resolvedSlug.toLowerCase()
  );
  const categoryProducts = products.filter(
    (p) =>
      p.categorySlug === resolvedSlug ||
      (category && (p.categorySlug === category.slug || p.category === category.name))
  );

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#1F1F1F] dark:text-white">
          Category Not Found
        </h2>
        <p className="text-xs text-[#5C6E5A] dark:text-[#A3B1A5]">
          The requested Ayurvedic category does not exist.
        </p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="px-5 py-2.5 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold cursor-pointer"
        >
          Return to All Products
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Breadcrumb Navigation & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav
          className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A3B1A5]"
          aria-label="Breadcrumb"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer"
          >
            {isHindi ? 'मुख्य पृष्ठ' : 'Home'}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer"
          >
            {isHindi ? 'सभी उत्पाद' : 'Shop'}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-white font-semibold">
            {getCategoryName(category)}
          </span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Category Header */}
      <ScrollReveal variant="zoom-subtle">
        <div className="bg-white dark:bg-[#1E221E] border border-[#E2FAD3] dark:border-[#323D32] rounded-3xl p-6 sm:p-10 shadow-xs relative overflow-hidden">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
              Ayurvedic Healthcare Category
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white">
              {getCategoryName(category)}
            </h1>
            <p className="text-xs font-semibold text-[#3A5A35] dark:text-[#87E64C]">
              {category.tagline}
            </p>
            <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#B5C4B3] leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Responsible Medical Note */}
          <div className="mt-6 pt-4 border-t border-[#E2FAD3] dark:border-[#303B30] flex items-start gap-2.5 text-[11px] text-[#5C6E5A] dark:text-[#A3B1A5] max-w-2xl">
            <ShieldAlert className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
            <span>
              Formulations in this category are classical and proprietary Ayurvedic preparations meant to support natural physiological balance. Always consult a qualified Ayurvedic physician (B.A.M.S.) for specific clinical concerns.
            </span>
          </div>
        </div>
      </ScrollReveal>

      {/* Category Products */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap text-xs text-[#5C6E5A] dark:text-[#A3B1A5] border-b border-[#E2FAD3] dark:border-[#303B30] pb-3">
          <span className="tabular-nums">
            Available Formulations ({categoryProducts.length})
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(`/shop?category=${encodeURIComponent(category.slug)}`)}
              className="text-[#293B27] dark:text-[#87E64C] font-semibold hover:underline cursor-pointer"
            >
              Filter in Shop
            </button>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="text-[#293B27] dark:text-[#87E64C] font-semibold hover:underline cursor-pointer"
            >
              ← View All Products
            </button>
          </div>
        </div>

        {categoryProducts.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-[#1E221E] rounded-2xl border border-[#E2FAD3] dark:border-[#303B30] p-6 space-y-3">
            <p className="text-base font-serif font-bold text-[#293B27] dark:text-white">
              {category.name} Formulations Coming Soon
            </p>
            <p className="text-xs text-[#5C6E5A] dark:text-[#A3B1A5] max-w-md mx-auto">
              Our Ayurvedic team is preparing authentic {category.name} formulations for our online catalog. Contact us on WhatsApp for direct availability.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap pt-1">
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="px-4 py-2 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold cursor-pointer"
              >
                Browse All Products
              </button>
              <a
                href={`${BRAND_INFO.whatsappLink}?text=${encodeURIComponent(
                  `Namaste Kanti Veda Team, I would like to inquire about ${category.name} formulations.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#F7FEF0] dark:bg-[#1A2119] border border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoryProducts.map((product, idx) => (
              <ScrollReveal
                key={product.id}
                variant="fade-up"
                delay={(idx % 4) * 80}
                className="h-full"
              >
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      {/* Other Categories Explorer */}
      <ScrollReveal variant="fade-up">
        <div className="pt-8 border-t border-[#E2FAD3] dark:border-[#303B30]">
          <h3 className="text-base font-serif font-bold text-[#293B27] dark:text-white mb-4">
            Explore All 13 Ayurvedic Categories
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => navigate(`/shop?category=${encodeURIComponent(c.slug)}`)}
                  className="px-3.5 py-2 rounded-xl border border-[#E2FAD3] dark:border-[#343E34] bg-white dark:bg-[#1E221E] text-xs font-medium text-[#293B27] dark:text-[#E2FAD3] hover:border-[#87E64C] hover:bg-[#F7FEF0] dark:hover:bg-[#273226] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  {getCategoryName(c)} ({c.productCount ?? 0})
                </button>
              ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
