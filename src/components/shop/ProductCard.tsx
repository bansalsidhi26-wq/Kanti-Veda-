import React from 'react';
import { Product } from '../../data/types';
import { useCart } from '../../context/CartContext';
import { useNavigation } from '../../context/NavigationContext';
import { ProductVisual } from '../common/ProductVisual';
import { ShoppingBag } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { buildSingleProductWhatsAppMessage, openWhatsAppOrder } from '../../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { addToCart } = useCart();
  const { navigate } = useNavigation();

  return (
    <article
      onClick={() => navigate(`/products/${product.slug}`)}
      className={`group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] p-4 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-xl cursor-pointer ${className}`}
    >
      <div>
        {/* Visual Box */}
        <div
          className="cursor-pointer overflow-hidden rounded-xl border border-[#E2EBDC]/70 dark:border-[#3A3A3A] bg-[#F7FEF0] dark:bg-[#1E1E1E] mb-3 relative"
        >
          <ProductVisual
            type={product.illustrationType}
            productName={product.name}
            category={product.form}
            imageUrl={product.imageUrl}
            size="md"
          />

          {/* Availability Badge: Only display Out of Stock when unavailable */}
          {!product.inStock && (
            <div className="absolute top-2.5 right-2.5">
              <span className="text-[10px] font-semibold tracking-wider text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60 px-2 py-0.5 rounded-md border border-red-200 dark:border-red-800">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Clean Unboxed Metadata */}
        <div className="flex items-center gap-1.5 text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3] mb-1 font-medium">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.packSize}</span>
        </div>

        {/* Product Title */}
        <h3
          className="text-base font-serif font-bold text-[#1F1F1F] dark:text-white group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] transition-colors duration-200 cursor-pointer line-clamp-1 product-title"
        >
          {product.name}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-[#5C6E5A] dark:text-[#A3A3A3] leading-relaxed line-clamp-2 mt-1 mb-3">
          {product.shortDesc}
        </p>
      </div>

      {/* Pricing & CTA Zone */}
      <div className="pt-3 border-t border-[#E2EBDC] dark:border-[#3A3A3A] mt-2">
        <div className="flex items-baseline justify-between mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums">
              ₹{product.price}
            </span>
            {product.mrp > product.price && (
              <span className="text-xs text-[#5C6E5A] dark:text-[#8E8E8E] line-through tabular-nums">
                ₹{product.mrp}
              </span>
            )}
          </div>
          <span className="text-[11px] text-[#5C6E5A] dark:text-[#8E8E8E]">Inclusive of all taxes</span>
        </div>

        {/* WhatsApp-Only Order Action */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (product.inStock) {
                openWhatsAppOrder(buildSingleProductWhatsAppMessage(product, 1));
              }
            }}
            disabled={!product.inStock}
            className={`group/btn flex-1 py-2 px-2.5 rounded-xl text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 focus:outline-none transition-all duration-200 ease-in-out ${
              product.inStock
                ? 'bg-[#293B27] dark:bg-[#1E2E1B] text-white hover:bg-[#1f2d1e] dark:hover:bg-[#253922] border border-transparent dark:border-[#3A3A3A] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
                : 'bg-gray-200 dark:bg-neutral-800 text-gray-500 dark:text-neutral-500 cursor-not-allowed'
            }`}
            title="Order directly on WhatsApp (+91 98965656400)"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#87E64C] group-hover/btn:scale-115 transition-transform duration-200 shrink-0" />
            <span>{product.inStock ? 'Order on WhatsApp' : 'Out of Stock'}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, 1);
            }}
            disabled={!product.inStock}
            className="p-2 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] bg-[#F7FEF0] dark:bg-[#1C1C1C] hover:bg-[#87E64C] dark:hover:bg-[#87E64C] text-[#293B27] dark:text-[#87E64C] hover:text-[#1F1F1F] dark:hover:text-[#121212] transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
            title="Add to shopping bag to bundle multiple items for WhatsApp ordering"
            aria-label="Add to bag"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
};
