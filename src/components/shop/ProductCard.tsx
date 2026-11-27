import React, { useState } from 'react';
import { Product } from '../../data/types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useNavigation } from '../../context/NavigationContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProductVisual } from '../common/ProductVisual';
import { ShoppingBag, Heart, Plus, Minus, Check } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { buildSingleProductWhatsAppMessage, openWhatsAppOrder } from '../../utils/whatsapp';
import { getEffectiveDiscountPercentage } from '../../utils/pricing';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { navigate } = useNavigation();
  const { t, getProductName, getProductDesc, getCategoryName, language, isHindi } = useLanguage();

  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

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
    addToCart(product, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1600);
  };

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    openWhatsAppOrder(buildSingleProductWhatsAppMessage(product, quantity, { lang: language }));
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const incrementQty = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuantity((prev) => Math.min(prev + 1, 20));
  };

  const decrementQty = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuantity((prev) => Math.max(prev - 1, 1));
  };

  return (
    <article
      onClick={() => navigate(`/products/${product.slug}`)}
      className={`group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] p-4 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl cursor-pointer ${className}`}
    >
      <div>
        {/* Visual Box with Floating Wishlist & Stock Status */}
        <div className="cursor-pointer overflow-hidden rounded-xl border border-[#E2EBDC]/70 dark:border-[#3A3A3A] bg-[#F7FEF0] dark:bg-[#1E1E1E] mb-3 relative">
          <ProductVisual
            type={product.illustrationType}
            productName={product.name}
            category={product.form}
            imageUrl={product.imageUrl}
            size="md"
          />

          {/* Wishlist Button (Heart) */}
          <button
            type="button"
            onClick={handleToggleWishlist}
            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 z-10 shadow-xs cursor-pointer ${
              isSaved
                ? 'bg-red-50 dark:bg-red-950/80 text-red-500 scale-105'
                : 'bg-white/90 dark:bg-[#2A2A2A]/90 text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-red-500 hover:scale-110'
            }`}
            aria-label={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
            title={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
          </button>

          {/* Discount Pill if on sale */}
          {discountPercent > 0 && (
            <div className="absolute top-2.5 left-2.5 z-10">
              <span className="text-[10px] font-black tracking-wide text-[#1F1F1F] bg-[#87E64C] px-2 py-0.5 rounded-md shadow-2xs">
                {discountPercent}% OFF
              </span>
            </div>
          )}

          {/* Out of Stock Ribbon */}
          {!product.inStock && (
            <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10">
              <span className="block text-center text-[10px] font-bold tracking-wider text-red-700 dark:text-red-300 bg-red-100/95 dark:bg-red-950/90 py-1 rounded-md border border-red-200 dark:border-red-800 backdrop-blur-xs">
                {t('cta.outOfStock', 'Out of Stock')}
              </span>
            </div>
          )}
        </div>

        {/* Clean Unboxed Metadata: Category & Pack Size */}
        <div className="flex items-center justify-between text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3] mb-1 font-medium">
          <span className="bg-[#F7FEF0] dark:bg-[#1A1A1A] px-2 py-0.5 rounded border border-[#E2EBDC] dark:border-[#3A3A3A] font-semibold text-[#293B27] dark:text-[#87E64C]">
            {localizedCategory}
          </span>
          <span className="font-medium text-[#7A8C78] dark:text-[#8E8E8E]">
            {product.packSize}
          </span>
        </div>

        {/* Product Title */}
        <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-white group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] transition-colors duration-200 cursor-pointer line-clamp-1 mt-1.5">
          {localizedName}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-[#5C6E5A] dark:text-[#A3A3A3] leading-relaxed line-clamp-2 mt-1 mb-2.5">
          {localizedDesc}
        </p>
      </div>

      {/* Pricing & Interactive Action Zone */}
      <div className="pt-3 border-t border-[#E2EBDC] dark:border-[#3A3A3A] mt-1">
        {/* Pricing & Free Shipping Qualification Notice */}
        <div className="flex items-baseline justify-between mb-2.5">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-[#293B27] dark:text-[#87E64C] tabular-nums">
              ₹{roundedPrice}
            </span>
            {roundedMrp > roundedPrice && (
              <span className="text-xs text-[#5C6E5A] dark:text-[#8E8E8E] line-through tabular-nums">
                ₹{roundedMrp}
              </span>
            )}
          </div>
          <span className="text-[10px] text-[#5C6E5A] dark:text-[#8E8E8E]">
            {roundedPrice >= 999 
              ? (isHindi ? 'मुफ़्त डिलीवरी' : 'FREE Shipping') 
              : t('cta.inclusiveTaxes', 'Incl. Taxes')}
          </span>
        </div>

        {/* Quantity Selector Stepper */}
        {product.inStock && (
          <div className="flex items-center justify-between mb-2.5 bg-[#FAFDF7] dark:bg-[#1C1C1C] rounded-lg p-1 border border-[#E2EBDC] dark:border-[#3A3A3A]">
            <span className="text-[11px] font-semibold text-[#5C6E5A] dark:text-[#A3A3A3] pl-2">
              {isHindi ? 'मात्रा:' : 'Qty:'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={decrementQty}
                className="w-6 h-6 rounded flex items-center justify-center bg-white dark:bg-[#282828] text-[#1F1F1F] dark:text-white hover:bg-[#87E64C] hover:text-[#1F1F1F] transition-colors border border-[#E2EBDC] dark:border-[#3A3A3A]"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-bold text-[#1F1F1F] dark:text-white w-5 text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={incrementQty}
                className="w-6 h-6 rounded flex items-center justify-center bg-white dark:bg-[#282828] text-[#1F1F1F] dark:text-white hover:bg-[#87E64C] hover:text-[#1F1F1F] transition-colors border border-[#E2EBDC] dark:border-[#3A3A3A]"
                aria-label="Increase quantity"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        {/* WhatsApp & Add to Cart Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Primary WhatsApp Order Button */}
          <button
            type="button"
            onClick={handleWhatsAppOrder}
            disabled={!product.inStock}
            className={`group/btn flex-1 py-2 px-2.5 rounded-xl text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 focus:outline-none transition-all duration-200 ease-in-out ${
              product.inStock
                ? 'bg-[#293B27] dark:bg-[#1E2E1B] text-white hover:bg-[#1f2d1e] dark:hover:bg-[#253922] border border-transparent dark:border-[#3A3A3A] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
                : 'bg-gray-200 dark:bg-neutral-800 text-gray-500 dark:text-neutral-500 cursor-not-allowed'
            }`}
            title="Order directly on WhatsApp (+91 98965656400)"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#87E64C] group-hover/btn:scale-115 transition-transform duration-200 shrink-0" />
            <span className="truncate">
              {product.inStock 
                ? (isHindi ? 'व्हाट्सएप ऑर्डर' : 'WhatsApp Order') 
                : t('cta.outOfStock', 'Out of Stock')}
            </span>
          </button>

          {/* Add to Cart Button */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`p-2 rounded-xl border transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0 ${
              addedAnimation
                ? 'bg-[#87E64C] text-[#1F1F1F] border-[#87E64C] scale-105'
                : 'border-[#E2EBDC] dark:border-[#3A3A3A] bg-[#F7FEF0] dark:bg-[#1C1C1C] hover:bg-[#87E64C] dark:hover:bg-[#87E64C] text-[#293B27] dark:text-[#87E64C] hover:text-[#1F1F1F] dark:hover:text-[#121212]'
            }`}
            title={addedAnimation ? 'Added to Cart!' : t('cta.addToBag', 'Add to bag')}
            aria-label={t('cta.addToBag', 'Add to bag')}
          >
            {addedAnimation ? (
              <Check className="w-4 h-4 text-[#1F1F1F] stroke-[3]" />
            ) : (
              <ShoppingBag className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
