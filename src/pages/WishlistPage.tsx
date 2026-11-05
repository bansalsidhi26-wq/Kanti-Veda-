import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';
import { ProductVisual } from '../components/common/ProductVisual';
import { BackToHome } from '../components/common/BackToHome';
import { Heart, Trash2, ShoppingBag, ArrowRight, ChevronRight, Eye } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlistProducts, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { navigate } = useNavigation();

  const handleAddToCart = (product: any) => {
    addToCart(product, 1);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Breadcrumb Navigation & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">Wishlist</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-4 gap-2">
        <div>
          <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
            Saved Formulations
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
            My Wishlist ({wishlistProducts.length})
          </h1>
          <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
            Keep track of your favorite classical Ayurvedic remedies and wellness formulations.
          </p>
        </div>
        {wishlistProducts.length > 0 && (
          <button
            onClick={clearWishlist}
            className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-red-600 dark:hover:text-red-400 transition-colors self-start sm:self-auto flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Wishlist</span>
          </button>
        )}
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#242424] rounded-2xl border border-[#E2EBDC] dark:border-[#3A3A3A] max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center justify-center text-[#293B27] dark:text-[#87E64C]">
            <Heart className="w-7 h-7 text-[#87E64C]" />
          </div>
          <h2 className="text-xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">Your wishlist is currently empty</h2>
          <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
            Explore our classical Ayurvedic catalog and save formulations to revisit later or add to cart.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="px-6 py-2.5 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold hover:bg-[#374E34] dark:hover:bg-[#78d73d] transition-colors inline-flex items-center gap-2"
          >
            <span>Explore Products</span>
            <ArrowRight className="w-4 h-4 text-[#87E64C] dark:text-[#1F1F1F]" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((product) => (
            <article
              key={product.id}
              className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] dark:hover:border-[#87E64C] p-4 transition-all duration-200 hover:shadow-md"
            >
              <div>
                {/* Visual */}
                <div
                  onClick={() => navigate(`/products/${product.slug}`)}
                  className="cursor-pointer overflow-hidden rounded-xl border border-[#E2EBDC]/70 dark:border-[#3A3A3A] bg-[#F7FEF0] dark:bg-[#1E1E1E] mb-3 relative"
                >
                  <ProductVisual
                    type={product.illustrationType}
                    productName={product.name}
                    category={product.form}
                    imageUrl={product.imageUrl}
                    size="md"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromWishlist(product.id);
                    }}
                    className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 dark:bg-[#242424]/90 hover:bg-white dark:hover:bg-[#242424] text-red-500 shadow-sm flex items-center justify-center transition-colors"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] mb-1 font-medium">
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.packSize}</span>
                </div>

                <h3
                  onClick={() => navigate(`/products/${product.slug}`)}
                  className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] transition-colors cursor-pointer line-clamp-1 product-title"
                >
                  {product.name}
                </h3>

                <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed line-clamp-2 mt-1 mb-3">
                  {product.shortDesc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2EBDC] dark:border-[#3A3A3A] mt-2">
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-lg font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums">
                    ₹{product.price}
                  </span>
                  {product.mrp > product.price && (
                    <span className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] line-through tabular-nums">
                      ₹{product.mrp}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => navigate(`/products/${product.slug}`)}
                    className="w-full py-2 px-2 rounded-lg border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#F2F9EC] dark:hover:bg-[#1E1E1E] transition-colors flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>

                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                    className="w-full py-2 px-2 rounded-lg bg-[#87E64C] text-[#1F1F1F] text-xs font-bold hover:bg-[#78d73d] transition-colors flex items-center justify-center gap-1 disabled:opacity-50"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
