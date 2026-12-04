import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useCatalog } from '../context/CatalogContext';
import { ProductCard } from '../components/shop/ProductCard';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { ChevronRight, ArrowLeft, ShieldAlert } from 'lucide-react';

interface CategoryPageProps {
  categorySlug: string;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ categorySlug }) => {
  const { navigate } = useNavigation();
  const { categories, products } = useCatalog();

  const slugAliases: Record<string, string> = {
    bati: 'tablets',
    'ayurvedic-tablets': 'tablets',
    'herbal-products': 'tablets',
    'ayurvedic-powders': 'pure-herbs',
    powder: 'pure-herbs',
    powders: 'pure-herbs',
    'ayurvedic-granules': 'granules',
    'ayurvedic-syrups': 'syrup',
    syrups: 'syrup',
    'ayurvedic-rasayan': 'rasayan',
  };
  const resolvedSlug = slugAliases[categorySlug.toLowerCase()] || categorySlug;

  const category = categories.find(
    (c) => c.slug === resolvedSlug || c.name.toLowerCase() === resolvedSlug.toLowerCase()
  );
  const categoryProducts = products.filter(
    (p) => p.categorySlug === resolvedSlug || (category && (p.categorySlug === category.slug || p.category === category.name))
  );

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#1F1F1F]">Category Not Found</h2>
        <p className="text-xs text-[#5C6E5A]">The requested Ayurvedic category does not exist.</p>
        <button
          onClick={() => navigate('/shop')}
          className="px-5 py-2.5 rounded-lg bg-[#293B27] text-white text-xs font-semibold"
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
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27]">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA]" />
          <button onClick={() => navigate('/shop')} className="hover:text-[#293B27]">Shop</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA]" />
          <span className="text-[#1F1F1F] font-semibold">{category.name}</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Category Header */}
      <ScrollReveal variant="zoom-subtle">
        <div className="bg-white border border-[#E2EBDC] rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27]">
              Ayurvedic Healthcare Domain
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1F1F]">
              {category.name}
            </h1>
            <p className="text-xs font-medium text-[#293B27]">
              {category.tagline}
            </p>
            <p className="text-xs sm:text-sm text-[#5C6E5A] leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Responsible Medical Note */}
          <div className="mt-6 pt-4 border-t border-[#E2EBDC] flex items-start gap-2.5 text-[11px] text-[#5C6E5A] max-w-2xl">
            <ShieldAlert className="w-4 h-4 text-[#293B27] flex-shrink-0 mt-0.5" />
            <span>
              Formulations in this category are classical and proprietary Ayurvedic preparations meant to support natural physiological balance. Always consult a qualified Ayurvedic physician (B.A.M.S.) for specific clinical concerns.
            </span>
          </div>
        </div>
      </ScrollReveal>

      {/* Category Products */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[#5C6E5A] border-b border-[#E2EBDC] pb-3">
          <span>Available Formulations ({categoryProducts.length})</span>
          <button
            onClick={() => navigate('/shop')}
            className="text-[#293B27] font-semibold hover:underline"
          >
            ← View All Categories
          </button>
        </div>

        {categoryProducts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-[#E2EBDC] p-6 space-y-3">
            <p className="text-sm font-semibold text-[#1F1F1F]">
              No products currently listed under this category.
            </p>
            <p className="text-xs text-[#5C6E5A]">
              Our Ayurvedic doctors are currently reviewing additional classical formulations.
            </p>
            <button
              onClick={() => navigate('/shop')}
              className="px-4 py-2 rounded-lg bg-[#293B27] text-white text-xs font-semibold"
            >
              Browse All Products
            </button>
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
        <div className="pt-8 border-t border-[#E2EBDC]">
          <h3 className="text-base font-serif font-bold text-[#1F1F1F] mb-4">
            Explore Other Wellness Categories
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.filter((c) => c.slug !== categorySlug).map((c) => (
              <button
                key={c.id}
                onClick={() => navigate(`/categories/${c.slug}`)}
                className="px-3 py-1.5 rounded-lg border border-[#E2EBDC] bg-white text-xs text-[#1F1F1F] hover:border-[#87E64C] hover:bg-[#F2F9EC] hover:-translate-y-0.5 transition-all duration-200"
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
