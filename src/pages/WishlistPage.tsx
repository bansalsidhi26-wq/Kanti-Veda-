import React, { useState } from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { ProductVisual } from '../components/common/ProductVisual';
import { RecentlyViewedSection } from '../components/shop/RecentlyViewedSection';
import { BackToHome } from '../components/common/BackToHome';
import { Heart, Trash2, ShoppingBag, ArrowRight, ChevronRight, Eye, CheckCircle2 } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlistProducts, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { navigate } = useNavigation();
  const { isHindi, getProductName, getProductDesc, getCategoryName, t } = useLanguage();
  const [movedAllNotice, setMovedAllNotice] = useState(false);

  const handleAddToCart = (product: any) => {
    addToCart(product, 1);
  };

  const handleMoveAllToBag = () => {
    const inStockItems = wishlistProducts.filter((p) => p.inStock);
    if (inStockItems.length === 0) return;
    inStockItems.forEach((p) => addToCart(p, 1, false));
    setMovedAllNotice(true);
    setTimeout(() => setMovedAllNotice(false), 3000);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Breadcrumb Navigation & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]" aria-label="Breadcrumb">
          <button type="button" onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer">
            {t('nav.home', 'Home')}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">{t('wishlist.title', 'Wishlist')}</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E2FAD3] dark:border-[#3A3A3A] pb-4 gap-3">
        <div>
          <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#293B27] dark:text-[#87E64C]">
            {isHindi ? 'सहेजी गई औषधियां' : 'Saved Formulations'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#293B27] dark:text-[#FFFFFF] mt-0.5">
            {isHindi ? `मेरी विशलिस्ट (${wishlistProducts.length})` : `My Wishlist (${wishlistProducts.length})`}
          </h1>
          <p className="text-xs text-[#4A5E48] dark:text-[#A0AFA0] mt-1">
            {isHindi
              ? 'अपनी पसंदीदा शास्त्रीय आयुर्वेदिक औषधियों को सहेज कर रखें और कभी भी बैग में जोड़ें।'
              : 'Keep track of your favorite classical Ayurvedic formulations and move them to your bag whenever ready.'}
          </p>
        </div>

        {wishlistProducts.length > 0 && (
          <div className="flex items-center gap-3 self-start sm:self-auto flex-wrap">
            <button
              type="button"
              onClick={handleMoveAllToBag}
              className="px-4 py-2 rounded-xl bg-[#87E64C] hover:bg-[#77d63d] text-[#1F1F1F] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isHindi ? 'सभी को बैग में जोड़ें' : 'Move All to Bag'}</span>
            </button>
            <button
              type="button"
              onClick={clearWishlist}
              className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isHindi ? 'विशलिस्ट खाली करें' : 'Clear Wishlist'}</span>
            </button>
          </div>
        )}
      </div>

      {movedAllNotice && (
        <div
          role="status"
          className="p-3.5 rounded-xl bg-[#F7FEF0] dark:bg-[#1E2B1C] border border-[#87E64C] text-[#293B27] dark:text-[#D9F9C4] text-xs font-semibold flex items-center justify-between gap-3"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#87E64C]" />
            {isHindi
              ? 'आपकी विशलिस्ट के सभी उपलब्ध उत्पाद शॉपिंग बैग में जोड़ दिए गए हैं।'
              : 'All available wishlist products have been added to your Shopping Bag.'}
          </span>
          <button
            type="button"
            onClick={() => navigate('/cart')}
            className="underline font-bold cursor-pointer shrink-0"
          >
            {isHindi ? 'बैग देखें' : 'View Bag'}
          </button>
        </div>
      )}

      {wishlistProducts.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#242424] rounded-2xl border border-[#E2FAD3] dark:border-[#3A3A3A] max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2FAD3] dark:border-[#3A3A3A] flex items-center justify-center text-[#293B27] dark:text-[#87E64C]">
            <Heart className="w-7 h-7 text-[#87E64C]" />
          </div>
          <h2 className="text-xl font-serif font-bold text-[#293B27] dark:text-[#FFFFFF]">
            {isHindi ? 'आपकी विशलिस्ट अभी खाली है' : 'Your wishlist is currently empty'}
          </h2>
          <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
            {isHindi
              ? 'हमारे शास्त्रीय आयुर्वेदिक कैटलॉग को देखें और बाद में पुनः देखने या कार्ट में जोड़ने के लिए उत्पादों को सहेजें।'
              : 'Explore our classical Ayurvedic catalog and save formulations to revisit later or add to your bag.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="px-6 py-2.5 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold hover:bg-[#374E34] dark:hover:bg-[#78d73d] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>{isHindi ? 'उत्पाद देखें' : 'Explore Products'}</span>
            <ArrowRight className="w-4 h-4 text-[#87E64C] dark:text-[#1F1F1F]" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((product) => (
            <article
              key={product.id}
              className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A] hover:border-[#87E64C] p-4 transition-all duration-200 hover:shadow-md"
            >
              <div>
                <div
                  onClick={() => navigate(`/products/${product.slug}`)}
                  className="cursor-pointer overflow-hidden rounded-xl border border-[#E2FAD3]/70 dark:border-[#3A3A3A] bg-[#F7FEF0] dark:bg-[#1E1E1E] mb-3 relative"
                >
                  <ProductVisual
                    type={product.illustrationType}
                    productName={product.name}
                    category={product.form}
                    imageUrl={product.imageUrl}
                    size="md"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromWishlist(product.id);
                    }}
                    className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 dark:bg-[#242424]/90 hover:bg-white dark:hover:bg-[#242424] text-red-500 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] mb-1 font-medium">
                  <span className="font-bold uppercase tracking-wider text-[#293B27] dark:text-[#87E64C]">
                    {getCategoryName(product.category)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{product.packSize}</span>
                </div>

                <h3
                  onClick={() => navigate(`/products/${product.slug}`)}
                  className="text-base font-serif font-bold text-[#293B27] dark:text-[#F5F5F5] group-hover:text-[#1F1F1F] dark:group-hover:text-[#87E64C] transition-colors cursor-pointer line-clamp-1 product-title"
                >
                  {getProductName(product)}
                </h3>

                <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed line-clamp-2 mt-1 mb-3">
                  {getProductDesc(product)}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2FAD3] dark:border-[#3A3A3A] mt-2">
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-lg font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums">
                    ₹{product.price}
                  </span>
                  {product.mrp > product.price && (
                    <span className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] line-through tabular-nums">
                      {isHindi ? 'एमआरपी' : 'MRP'} ₹{product.mrp}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/products/${product.slug}`)}
                    className="w-full py-2 px-2 rounded-lg border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{isHindi ? 'विवरण' : 'View'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                    className="w-full py-2 px-2 rounded-lg bg-[#87E64C] text-[#1F1F1F] text-xs font-bold hover:bg-[#78d73d] transition-colors flex items-center justify-center gap-1 disabled:opacity-50 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{t('cta.addToBag', 'Add to Bag')}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Recently Viewed Products */}
      <RecentlyViewedSection />
    </div>
  );
};
