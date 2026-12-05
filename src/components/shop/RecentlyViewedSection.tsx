import React from 'react';
import { History, ArrowRight } from 'lucide-react';
import { useRecentlyViewed } from '../../context/RecentlyViewedContext';
import { useNavigation } from '../../context/NavigationContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProductCard } from './ProductCard';

interface RecentlyViewedSectionProps {
  excludeProductId?: string;
}

export const RecentlyViewedSection: React.FC<RecentlyViewedSectionProps> = ({
  excludeProductId,
}) => {
  const { recentlyViewedProducts, clearRecentlyViewed } = useRecentlyViewed();
  const { navigate } = useNavigation();
  const { isHindi } = useLanguage();

  const items = recentlyViewedProducts
    .filter((p) => p.id !== excludeProductId)
    .slice(0, 4);

  if (items.length === 0) return null;

  return (
    <section
      aria-label="Recently Viewed Products"
      className="pt-10 sm:pt-12 border-t border-[#E2FAD3] dark:border-[#2E3C2B] space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4E6E47] dark:text-[#87E64C] flex items-center gap-1.5">
            <History className="w-3.5 h-3.5 text-[#87E64C]" />
            <span>{isHindi ? 'आपकी हालिया खोज' : 'Your Browsing History'}</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#293B27] dark:text-white">
            {isHindi ? 'हाल ही में देखे गए उत्पाद' : 'Recently Viewed Products'}
          </h2>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <button
            type="button"
            onClick={clearRecentlyViewed}
            className="text-[#5C6E5A] dark:text-[#9BB098] hover:text-[#293B27] dark:hover:text-[#87E64C] underline-offset-2 hover:underline cursor-pointer"
          >
            {isHindi ? 'इतिहास साफ़ करें' : 'Clear history'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="font-bold text-[#293B27] dark:text-[#87E64C] inline-flex items-center gap-1 hover:underline cursor-pointer"
          >
            <span>{isHindi ? 'सभी उत्पाद देखें' : 'Browse Shop'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((product) => (
          <ProductCard key={`recent-${product.id}`} product={product} />
        ))}
      </div>
    </section>
  );
};
