import React, { useState } from 'react';
import { Product } from '../../data/types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useNavigation } from '../../context/NavigationContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProductVisual } from '../common/ProductVisual';
import { ShoppingBag, Heart, Plus, Minus, Eye } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { buildSingleProductWhatsAppMessage, openWhatsAppOrder } from '../../utils/whatsapp';
import { getEffectiveDiscountPercentage } from '../../utils/pricing';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { items, addToCart, updateQuantity, removeFromCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { navigate } = useNavigation();
  const { t, getProductName, getProductDesc, getCategoryName, language, isHindi } = useLanguage();

  const [wishlistNotice, setWishlistNotice] = useState<'saved' | 'removed' | null>(null);

  const cartItem = items.find((item) => item.product.id === product.id);
  const cartQty = cartItem?.quantity ?? 0;

  const localizedName = getProductName(product);
  const localizedDesc = getProductDesc(product);
  const localizedCategory = getCategoryName(product.category);

  const isSaved = isInWishlist(product.id);
  const roundedPrice = Math.round(product.price);
  const roundedMrp = Math.round(product.mrp);
  const discountPercent = getEffectiveDiscountPercentage(roundedMrp, roundedPrice, product.discountPercentage);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    addToCart(product, 1, false);
  };

  const handleIncrementQty = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    updateQuantity(product.id, Math.min(cartQty + 1, 20));
  };

  const handleDecrementQty = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cartQty <= 1) {
      removeFromCart(product.id);
    } else {
      updateQuantity(product.id, cartQty - 1);
    }
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/products/${product.slug}`);
  };

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    openWhatsAppOrder(buildSingleProductWhatsAppMessage(product, Math.max(cartQty, 1), { lang: language }));
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextState = isSaved ? 'removed' : 'saved';
    toggleWishlist(product);
    setWishlistNotice(nextState);
    setTimeout(() => setWishlistNotice(null), 1400);
  };

  return (
    <article
      onClick={() => navigate(`/products/${product.slug}`)}
      className={`group relative h-full flex flex-col justify-between rounded-2xl bg-white dark:bg-[#222422] text-[#1F1F1F] dark:text-[#F5F5F5] border border-[#DFEBDA] dark:border-[#343B35] hover:border-[#24452D]/45 dark:hover:border-[#87E64C]/75 focus-within:border-[#24452D]/50 dark:focus-within:border-[#87E64C]/75 focus-within:shadow-[0_18px_38px_-18px_rgba(36,69,45,0.22)] p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-20px_rgba(36,69,45,0.26)] dark:hover:shadow-[0_22px_44px_-20px_rgba(0,0,0,0.68)] cursor-pointer ${className}`}
    >
      <div>
        {/* Visual Box with Floating Wishlist, Discount & Stock Status */}
        <div className="cursor-pointer overflow-hidden rounded-xl border border-[#DFEBDA]/80 dark:border-[#343B35] bg-[#F7FEF0] dark:bg-[#191C1A] mb-3.5 relative">
          <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
            <ProductVisual
              type={product.illustrationType}
              productName={product.name}
              category={product.form}
              imageUrl={product.imageUrl}
              size="md"
            />
          </div>

          {/* Wishlist Button (Heart) */}
          <button
            type="button"
            onClick={handleToggleWishlist}
            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 z-10 shadow-xs cursor-pointer ${
              isSaved
                ? 'bg-white dark:bg-[#242825] text-red-500 ring-1 ring-red-200 dark:ring-red-900/60 scale-105'
                : 'bg-white/92 dark:bg-[#242825]/92 text-[#556857] dark:text-[#A3B1A5] hover:text-red-500 hover:scale-110'
            }`}
            aria-label={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
            aria-pressed={isSaved}
            title={isSaved ? (isHindi ? 'विशलिस्ट से हटाएं' : 'Remove from Wishlist') : (isHindi ? 'विशलिस्ट में सहेजें' : 'Save to Wishlist')}
          >
            <Heart className={`w-4 h-4 transition-transform duration-200 ${isSaved ? 'fill-red-500 text-red-500 scale-105' : ''}`} />
          </button>

          {/* Ephemeral Wishlist Confirmation Feedback */}
          {wishlistNotice && (
            <div className="absolute bottom-2.5 right-2.5 z-10 px-2.5 py-1 rounded-md bg-[#24452D]/92 text-[#F7FEF0] text-[10px] font-semibold tracking-wide shadow-sm animate-fade-in">
              {wishlistNotice === 'saved'
                ? isHindi
                  ? 'विशलिस्ट में सहेजा गया'
                  : 'Saved to Wishlist'
                : isHindi
                  ? 'विशलिस्ट से हटाया गया'
                  : 'Removed'}
            </div>
          )}

          {/* Discount Badge (Only if on sale) */}
          {discountPercent > 0 && (
            <div className="absolute top-2.5 left-2.5 z-10">
              <span className="text-[10px] font-bold tracking-wide text-[#1F1F1F] bg-[#87E64C] px-2 py-0.5 rounded-md shadow-2xs tabular-nums">
                {discountPercent}% OFF
              </span>
            </div>
          )}

          {/* Out of Stock Ribbon */}
          {!product.inStock && (
            <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10">
              <span className="block text-center text-[10px] font-bold tracking-wider uppercase text-red-700 dark:text-red-300 bg-red-100/95 dark:bg-red-950/90 py-1 rounded-md border border-red-200 dark:border-red-800 backdrop-blur-xs">
                {t('cta.outOfStock', 'Out of Stock')}
              </span>
            </div>
          )}
        </div>

        {/* Clean Unboxed Editorial Metadata: Category · Pack Size */}
        <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
          <span className="font-bold uppercase tracking-wider text-[#24452D] dark:text-[#87E64C] truncate">
            {localizedCategory}
          </span>
          <span className="font-medium text-[#6B7E6D] dark:text-[#9AA89C] shrink-0 tabular-nums">
            {product.packSize}
          </span>
        </div>

        {/* Product Title */}
        <h3 className="text-[15px] sm:text-base font-serif font-bold text-[#1F1F1F] dark:text-white group-hover:text-[#24452D] dark:group-hover:text-[#87E64C] transition-colors duration-200 cursor-pointer line-clamp-1 product-title">
          {localizedName}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-[#556857] dark:text-[#A3B1A5] leading-relaxed line-clamp-2 mt-1 mb-3">
          {localizedDesc}
        </p>
      </div>

      {/* Pricing & Interactive Action Zone */}
      <div className="pt-3 border-t border-[#DFEBDA] dark:border-[#343B35] mt-1">
        {/* Pricing & Free Shipping Qualification Notice */}
        <div className="flex items-baseline justify-between mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#24452D] dark:text-[#87E64C] tabular-nums">
              ₹{roundedPrice}
            </span>
            {roundedMrp > roundedPrice && (
              <span className="text-xs text-[#6B7E6D] dark:text-[#8E9B90] line-through tabular-nums">
                ₹{roundedMrp}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium text-[#556857] dark:text-[#9AA89C]">
            {roundedPrice >= 999
              ? isHindi
                ? 'मुफ़्त डिलीवरी'
                : 'Free Shipping'
              : t('cta.inclusiveTaxes', 'Incl. of all taxes')}
          </span>
        </div>

        {/* Primary Side-by-Side Actions: Add to Cart (or live [-] qty [+]) & View Details */}
        <div className="grid grid-cols-2 gap-2">
          {cartQty > 0 && product.inStock ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="h-10 px-1.5 rounded-xl bg-[#24452D] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] flex items-center justify-between gap-1 shadow-xs"
              aria-label={`Quantity in cart for ${product.name}`}
            >
              <button
                type="button"
                onClick={handleDecrementQty}
                className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/12 dark:bg-black/10 hover:bg-[#87E64C] hover:text-[#1F1F1F] dark:hover:bg-[#24452D] dark:hover:text-white transition-colors duration-150 cursor-pointer"
                aria-label={cartQty === 1 ? `Remove ${product.name} from cart` : `Decrease quantity of ${product.name}`}
              >
                <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
              <span className="text-xs font-bold tabular-nums min-w-[1.5rem] text-center select-none">
                {cartQty}
              </span>
              <button
                type="button"
                onClick={handleIncrementQty}
                className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/12 dark:bg-black/10 hover:bg-[#87E64C] hover:text-[#1F1F1F] dark:hover:bg-[#24452D] dark:hover:text-white transition-colors duration-150 cursor-pointer"
                aria-label={`Increase quantity of ${product.name}`}
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`h-10 px-2.5 rounded-xl text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 transition-all duration-200 ease-out ${
                product.inStock
                  ? 'bg-[#24452D] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] hover:bg-[#193220] dark:hover:bg-[#76D83B] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
                  : 'bg-gray-200 dark:bg-neutral-800 text-gray-500 dark:text-neutral-500 cursor-not-allowed'
              }`}
              title={product.inStock ? (isHindi ? 'कार्ट में जोड़ें' : 'Add to Cart') : t('cta.outOfStock', 'Out of Stock')}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#87E64C] dark:text-[#1F1F1F] shrink-0" />
              <span className="truncate">
                {product.inStock
                  ? isHindi
                    ? 'कार्ट में जोड़ें'
                    : 'Add to Cart'
                  : t('cta.outOfStock', 'Out of Stock')}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleViewDetails}
            className="h-10 px-2.5 rounded-xl text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 border border-[#24452D] dark:border-[#87E64C] bg-[#F7FEF0] dark:bg-[#1A1E1B] hover:bg-[#87E64C] dark:hover:bg-[#87E64C] hover:border-[#87E64C] text-[#24452D] dark:text-[#87E64C] hover:text-[#1F1F1F] dark:hover:text-[#121212] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-out cursor-pointer"
            title={isHindi ? 'विवरण देखें' : 'View Details'}
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{isHindi ? 'विवरण देखें' : 'View Details'}</span>
          </button>
        </div>

        {/* Direct WhatsApp Quick Order Option */}
        <div className="mt-2 pt-2 border-t border-[#DFEBDA]/70 dark:border-[#343B35]/70">
          <button
            type="button"
            onClick={handleWhatsAppOrder}
            disabled={!product.inStock}
            className="w-full py-1.5 px-2 rounded-lg text-[11px] font-semibold text-[#24452D] dark:text-[#A6C09F] hover:bg-[#F7FEF0] dark:hover:bg-[#1A1E1B] flex items-center justify-center gap-1.5 transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            title="Order directly on WhatsApp (+91 9896565400)"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
            <span className="truncate">{isHindi ? 'व्हाट्सएप पर ऑर्डर करें' : 'Order on WhatsApp'}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
