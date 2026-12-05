import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigation } from '../context/NavigationContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO } from '../data/catalog';
import { useCatalog } from '../context/CatalogContext';
import { ProductVisual } from '../components/common/ProductVisual';
import { ProductCard } from '../components/shop/ProductCard';
import { RecentlyViewedSection } from '../components/shop/RecentlyViewedSection';
import { CustomerReviewsSection } from '../components/common/CustomerReviewsSection';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import {
  ChevronRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
  AlertTriangle,
  Check,
  Plus,
  Minus,
  Share2,
  ChevronDown,
  Heart,
  PackageCheck,
  ZoomIn,
  X,
  ArrowRight,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { buildSingleProductWhatsAppMessage, openWhatsAppOrder } from '../utils/whatsapp';
import { getEffectiveDiscountPercentage } from '../utils/pricing';

interface ProductDetailPageProps {
  productSlug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productSlug }) => {
  const { navigate } = useNavigation();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { recordProductView } = useRecentlyViewed();
  const { getProductBySlug, products } = useCatalog();
  const { t, isHindi, getProductName, getProductDesc, getCategoryName, language } = useLanguage();

  const product = getProductBySlug(productSlug);

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<
    'benefits' | 'ingredients' | 'dosage' | 'precautions' | 'specifications'
  >('benefits');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [fbtSelectedIds, setFbtSelectedIds] = useState<string[]>([]);
  const [fbtAddedFeedback, setFbtAddedFeedback] = useState(false);

  // Track recently viewed & reset quantity on slug change
  useEffect(() => {
    if (product?.id) {
      recordProductView(product.id);
      setQuantity(1);
      setZoomOpen(false);
    }
  }, [product?.id, recordProductView]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#293B27] dark:text-white">
          {isHindi ? 'उत्पाद नहीं मिला' : 'Product Not Found'}
        </h2>
        <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
          {isHindi ? 'अनुरोधित आयुर्वेदिक योग नहीं मिला।' : 'The requested Ayurvedic formulation could not be found.'}
        </p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="px-5 py-2.5 rounded-lg bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold cursor-pointer"
        >
          {t('cta.returnToShop', 'Return to Shop')}
        </button>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  // Frequently Bought Together: 2 complementary existing catalog products
  const complementaryProducts = (() => {
    const sameCat = products.filter(
      (p) => p.id !== product.id && p.inStock && p.categorySlug === product.categorySlug
    );
    const otherCat = products.filter(
      (p) =>
        p.id !== product.id &&
        p.inStock &&
        p.categorySlug !== product.categorySlug &&
        (p.bestseller || p.featured)
    );
    const picks: typeof products = [];
    if (sameCat[0]) picks.push(sameCat[0]);
    if (otherCat[0]) picks.push(otherCat[0]);
    if (picks.length < 2 && sameCat[1]) picks.push(sameCat[1]);
    if (picks.length < 2 && otherCat[1]) picks.push(otherCat[1]);
    return picks.slice(0, 2);
  })();

  const fbtBundleItems = [product, ...complementaryProducts];
  const effectiveFbtIds =
    fbtSelectedIds.length > 0 ? fbtSelectedIds : fbtBundleItems.map((p) => p.id);

  const toggleFbtItem = (id: string) => {
    setFbtSelectedIds((prev) => {
      const current = prev.length > 0 ? prev : fbtBundleItems.map((p) => p.id);
      if (current.includes(id)) {
        const next = current.filter((x) => x !== id);
        return next.length > 0 ? next : [product.id];
      }
      return [...current, id];
    });
  };

  const handleAddSelectedBundle = () => {
    const chosen = fbtBundleItems.filter((p) => effectiveFbtIds.includes(p.id) && p.inStock);
    chosen.forEach((item, idx) => {
      addToCart(item, 1, idx === chosen.length - 1);
    });
    setFbtAddedFeedback(true);
    setTimeout(() => setFbtAddedFeedback(false), 1800);
  };

  const fbtTotal = fbtBundleItems
    .filter((p) => effectiveFbtIds.includes(p.id))
    .reduce((sum, item) => sum + Math.round(item.price), 0);

  const isSaved = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleOrderOnWhatsApp = () => {
    if (!product || !product.inStock) return;
    const message = buildSingleProductWhatsAppMessage(product, quantity, { lang: language });
    openWhatsAppOrder(message);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const localizedName = getProductName(product);
  const localizedDesc = getProductDesc(product);
  const localizedCategory = getCategoryName(product.category);
  const roundedPrice = Math.round(product.price);
  const roundedMrp = Math.round(product.mrp);
  const discountPercent = getEffectiveDiscountPercentage(
    roundedMrp,
    roundedPrice,
    product.discountPercentage
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-12">
      {/* Breadcrumbs & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav
          className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0] flex-wrap"
          aria-label="Breadcrumb"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer"
          >
            {t('nav.home', 'Home')}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer"
          >
            {t('nav.shop', 'Shop')}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <button
            type="button"
            onClick={() => navigate(`/categories/${product.categorySlug}`)}
            className="hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer"
          >
            {localizedCategory}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold truncate max-w-xs">
            {localizedName}
          </span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Main PDP Split Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Product Visual Gallery with Zoom Preview */}
        <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
          <div className="relative group rounded-3xl border border-[#E2FAD3] dark:border-[#3A3A3A] overflow-hidden bg-white dark:bg-[#242424] p-4 shadow-sm">
            <ProductVisual
              type={product.illustrationType}
              productName={product.name}
              category={product.form}
              imageUrl={product.imageUrl}
              size="xl"
              className="rounded-2xl"
            />
            {product.imageUrl && (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={`Zoom ${product.name} image`}
                className="absolute bottom-6 right-6 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/92 dark:bg-[#1E241E]/92 border border-[#E2FAD3] dark:border-[#3A3A3A] text-[11px] font-bold text-[#293B27] dark:text-[#87E64C] shadow-xs hover:bg-[#87E64C] hover:text-[#1F1F1F] transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>{isHindi ? 'ज़ूम देखें' : 'Inspect'}</span>
              </button>
            )}
          </div>

          {/* Quick Specifications Strip */}
          <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
            <div className="p-3 rounded-xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A]">
              <span className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase tracking-wider block">
                {t('cta.packSize', 'Pack Size')}
              </span>
              <strong className="text-[#293B27] dark:text-[#F5F5F5] text-xs font-bold mt-0.5 block">
                {product.packSize}
              </strong>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A]">
              <span className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase tracking-wider block">
                {isHindi ? 'औषध रूप' : 'Dosage Form'}
              </span>
              <strong className="text-[#293B27] dark:text-[#F5F5F5] text-xs font-bold mt-0.5 block">
                {product.form}
              </strong>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A]">
              <span className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase tracking-wider block">
                {isHindi ? 'श्रेणी' : 'Category'}
              </span>
              <strong className="text-[#293B27] dark:text-[#87E64C] text-xs font-bold mt-0.5 block truncate">
                {localizedCategory}
              </strong>
            </div>
          </div>
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-3 text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mb-2">
              <span className="font-bold text-[#293B27] dark:text-[#87E64C] uppercase tracking-[0.16em]">
                {localizedCategory} · {product.packSize}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-pressed={isSaved}
                  className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900 text-red-600 dark:text-red-400'
                      : 'bg-[#F7FEF0] dark:bg-[#1E1E1E] border-[#E2FAD3] dark:border-[#3A3A3A] text-[#293B27] dark:text-[#D4E4CF] hover:border-red-300'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
                  <span>{isSaved ? (isHindi ? 'सहेजा गया' : 'Saved') : isHindi ? 'सहेजें' : 'Wishlist'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="flex items-center gap-1 text-[11px] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors cursor-pointer"
                  title={isHindi ? 'उत्पाद लिंक साझा करें' : 'Share product link'}
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>
                    {copiedLink ? (isHindi ? 'कॉपी हो गया!' : 'Copied!') : isHindi ? 'शेयर' : 'Share'}
                  </span>
                </button>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#293B27] dark:text-[#FFFFFF] leading-tight product-title">
              {localizedName}
            </h1>
            {product.sanskritName && (
              <p className="text-sm font-serif text-[#4E6E47] dark:text-[#87E64C] italic mt-0.5">
                {product.sanskritName}
              </p>
            )}
            <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A0AFA0] mt-2 leading-relaxed">
              {localizedDesc}
            </p>
          </div>

          {/* Pricing Box & Shipping Advisory */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A] space-y-3">
            <div className="flex items-baseline flex-wrap gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums">
                ₹{roundedPrice}
              </span>
              {roundedMrp > roundedPrice && (
                <span className="text-sm text-[#5C6E5A] dark:text-[#A0AFA0] line-through tabular-nums">
                  {isHindi ? 'एमआरपी' : 'MRP'} ₹{roundedMrp}
                </span>
              )}
              {discountPercent > 0 && (
                <span className="text-xs font-black text-[#1F1F1F] bg-[#87E64C] px-2 py-0.5 rounded-md">
                  {discountPercent}% OFF
                </span>
              )}
              {roundedMrp > roundedPrice && (
                <span className="text-xs font-semibold text-[#293B27] dark:text-[#87E64C]">
                  {isHindi ? `बचत ₹${roundedMrp - roundedPrice}` : `You save ₹${roundedMrp - roundedPrice}`}
                </span>
              )}
            </div>

            {/* Shipping Eligibility Status */}
            <div className="p-3 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2FAD3] dark:border-[#3A3A3A] space-y-1.5 text-xs">
              <div className="flex items-center gap-2 font-medium text-[#293B27] dark:text-[#87E64C]">
                <Truck className="w-4 h-4 text-[#87E64C] shrink-0" />
                <span>
                  {roundedPrice * quantity >= 999 ? (
                    <strong className="text-[#293B27] dark:text-[#87E64C]">
                      {isHindi
                        ? 'बधाई हो! आपने मुफ़्त डिलीवरी अनलॉक कर ली है!'
                        : "Congratulations! You've unlocked FREE SHIPPING!"}
                    </strong>
                  ) : (
                    <span>
                      {isHindi ? (
                        <>
                          मुफ़्त डिलीवरी अनलॉक करने के लिए{' '}
                          <strong className="text-[#293B27] dark:text-[#87E64C]">
                            ₹{Math.max(0, 999 - roundedPrice * quantity)}
                          </strong>{' '}
                          और जोड़ें!
                        </>
                      ) : (
                        <>
                          Add{' '}
                          <strong className="text-[#293B27] dark:text-[#87E64C]">
                            ₹{Math.max(0, 999 - roundedPrice * quantity)}
                          </strong>{' '}
                          more to unlock FREE SHIPPING!
                        </>
                      )}
                    </span>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#293B27] dark:bg-[#87E64C]" />
                <span>
                  {isHindi
                    ? '₹999 या अधिक के ऑर्डर पर पूरे भारत में मुफ़्त डिलीवरी उपलब्ध है।'
                    : 'Free shipping applies on orders of ₹999 or more across India.'}
                </span>
              </div>
            </div>

            {/* Explicit No Cash on Delivery Notice */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200">
              <span className="font-bold text-[11px] uppercase tracking-wide bg-amber-200/80 dark:bg-amber-900/80 px-1.5 py-0.5 rounded text-amber-950 dark:text-amber-100 shrink-0">
                {isHindi ? 'सीओडी उपलब्ध नहीं' : 'No COD'}
              </span>
              <span className="text-[11px] leading-snug">
                {isHindi
                  ? 'कैश ऑन डिलीवरी (सीओडी) उपलब्ध नहीं है। सभी ऑर्डर और भुगतान व्हाट्सएप पर हमारी टीम द्वारा सीधे कन्फर्म किए जाते हैं।'
                  : 'No Cash on Delivery. All orders and payment arrangements are confirmed directly with our team on WhatsApp.'}
              </span>
            </div>
          </div>

          {/* Quantity Selection & Stock Status */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">
                {isHindi ? 'मात्रा:' : 'Quantity:'}
              </span>
              {!product.inStock && (
                <span className="text-red-700 dark:text-red-400 font-semibold bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 px-2.5 py-0.5 rounded-md">
                  {t('shop.outOfStock', 'Currently Out of Stock')}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center border border-[#E2FAD3] dark:border-[#3A3A3A] rounded-xl bg-white dark:bg-[#242424] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={!product.inStock}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E] transition-colors disabled:opacity-50 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(Math.max(product.stockCount, 20), quantity + 1))}
                  disabled={!product.inStock}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E] transition-colors disabled:opacity-50 cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <span className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
                {isHindi ? 'कुल मूल्य: ' : 'Product Total: '}
                <strong className="text-[#293B27] dark:text-[#F5F5F5] text-sm">
                  ₹{roundedPrice * quantity}
                </strong>
              </span>
            </div>

            {/* CTAs: WhatsApp-Only Order + Add to Bag */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleOrderOnWhatsApp}
                disabled={!product.inStock}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-sm ${
                  product.inStock
                    ? 'bg-[#293B27] text-white hover:bg-[#1f2d1e] hover:shadow-lg hover:-translate-y-0.5 cursor-pointer'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
                title="Order on WhatsApp (+91 9896565400)"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#87E64C] shrink-0" />
                <span>
                  {product.inStock
                    ? t('cta.orderWhatsApp', 'Order on WhatsApp')
                    : t('shop.outOfStock', 'Currently Out of Stock')}
                </span>
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 border border-[#E2FAD3] ${
                  product.inStock
                    ? 'bg-[#87E64C] text-[#1F1F1F] hover:bg-[#7ad541] hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
                title={
                  isHindi
                    ? 'व्हाट्सएप ऑर्डर से पहले कई उत्पाद जोड़ने के लिए बैग में डालें'
                    : 'Add to shopping bag to bundle multiple items before ordering via WhatsApp'
                }
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span>{t('cta.addToBag', 'Add to Bag')}</span>
              </button>
            </div>
          </div>

          {/* Delivery & Advisory Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2FAD3] dark:border-[#3A3A3A] flex items-center gap-2.5 text-xs text-[#1F1F1F] dark:text-[#F5F5F5]">
              <Truck className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0" />
              <span>{t('trust.panIndia', 'Pan-India Delivery in 3–7 business days')}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2FAD3] dark:border-[#3A3A3A] flex items-center gap-2.5 text-xs text-[#1F1F1F] dark:text-[#F5F5F5]">
              <ShieldCheck className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0" />
              <span>{t('trust.ayurvedicExperts', 'Formulation guided by B.A.M.S. doctors')}</span>
            </div>
          </div>

          {/* Detailed Product Information Tabs */}
          <div className="pt-6 border-t border-[#E2FAD3] dark:border-[#3A3A3A]">
            <div className="flex border-b border-[#E2FAD3] dark:border-[#3A3A3A] text-xs font-semibold text-[#5C6E5A] dark:text-[#A0AFA0] overflow-x-auto gap-4 [scrollbar-width:none]">
              {[
                { id: 'benefits' as const, label: isHindi ? 'विवरण व लाभ' : 'Description & Highlights' },
                {
                  id: 'ingredients' as const,
                  label:
                    product.ingredients.length > 0
                      ? isHindi
                        ? `घटक (${product.ingredients.length})`
                        : `Ingredients (${product.ingredients.length})`
                      : isHindi
                      ? 'घटक जानकारी'
                      : 'Ingredients',
                },
                { id: 'dosage' as const, label: isHindi ? 'सेवन व भंडारण' : 'Directions & Storage' },
                { id: 'precautions' as const, label: isHindi ? 'सावधानियां' : 'Precautions' },
                { id: 'specifications' as const, label: isHindi ? 'विशिष्टता व निर्माता' : 'Specifications' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2.5 border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C]'
                      : 'border-transparent hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="pt-4 text-xs text-[#1F1F1F] dark:text-[#F5F5F5] leading-relaxed">
              {activeTab === 'benefits' && (
                <div className="space-y-4">
                  {product.subtitle && (
                    <div className="p-3.5 rounded-xl bg-[#F7FEF0] dark:bg-[#1E251D] border border-[#E2FAD3] dark:border-[#2E3C2B]">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#293B27] dark:text-[#87E64C] block mb-0.5">
                        {isHindi ? 'पारंपरिक उपयोग' : 'Intended Wellness Use'}
                      </span>
                      <p className="text-xs font-medium text-[#293B27] dark:text-[#E2FAD3]">
                        {product.subtitle}
                      </p>
                    </div>
                  )}
                  <p className="text-[#4A5E48] dark:text-[#A0AFA0] leading-relaxed">{product.fullDesc}</p>
                  {product.keyBenefits.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-[#293B27] dark:text-[#FFFFFF]">
                        {isHindi ? 'मुख्य आयुर्वेदिक विशेषताएं:' : 'Key Ayurvedic Highlights:'}
                      </h4>
                      <ul className="space-y-1.5 text-[#4A5E48] dark:text-[#A0AFA0]">
                        {product.keyBenefits.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'ingredients' && (
                <div className="space-y-3">
                  {product.ingredients.length > 0 ? (
                    <>
                      <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                        {isHindi
                          ? 'प्रत्येक बैच वानस्पतिक पहचान एवं स्वच्छता के लिए परीक्षित है। पूर्ण अनुपात व बैच विवरण सीलबंद पैक पर अंकित हैं।'
                          : 'Selected botanicals listed below. Complete ingredient proportions and batch details are also printed on the sealed product label.'}
                      </p>
                      <div className="space-y-2">
                        {product.ingredients.map((ing, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A] space-y-1"
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <strong className="text-xs font-semibold text-[#293B27] dark:text-[#F5F5F5]">
                                {ing.name}
                              </strong>
                              {ing.botanicalName && (
                                <span className="text-[11px] text-[#4E6E47] dark:text-[#87E64C] italic">
                                  {ing.botanicalName}
                                </span>
                              )}
                            </div>
                            {ing.role && (
                              <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">{ing.role}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="p-4 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2FAD3] dark:border-[#3A3A3A] space-y-2">
                      <div className="flex items-center gap-2 font-bold text-[#293B27] dark:text-[#87E64C]">
                        <PackageCheck className="w-4 h-4 text-[#87E64C]" />
                        <span>
                          {isHindi
                            ? 'पैक लेबल पर पूर्ण घटक विवरण देखें'
                            : 'Complete Ingredient Declaration on Sealed Packaging'}
                        </span>
                      </div>
                      <p className="text-[#4A5E48] dark:text-[#A0AFA0] leading-relaxed">
                        {isHindi
                          ? `${product.name} के पूर्ण घटक अनुपात, बैच संख्या और निर्माण विवरण सीधे सीलबंद पैकेजिंग पर मुद्रित हैं। ऑर्डर करने से पहले किसी भी घटक की जानकारी के लिए आप हमारे व्हाट्सएप डेस्क (+91 9896565400) पर संपर्क कर सकते हैं।`
                          : `For complete accuracy, the exact ingredient composition, herbal proportions, and batch details for ${product.name} are printed directly on the sealed product label. You may also message our support team on WhatsApp (+91 9896565400) before ordering if you have ingredient or allergy questions.`}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'dosage' && (
                <div className="space-y-4 bg-white dark:bg-[#242424] p-4 rounded-xl border border-[#E2FAD3] dark:border-[#3A3A3A]">
                  <div>
                    <h4 className="font-bold text-[#293B27] dark:text-[#FFFFFF] mb-1">
                      {isHindi ? 'सुझाई गई सेवन विधि:' : 'Suggested Directions for Use:'}
                    </h4>
                    <p className="text-[#4A5E48] dark:text-[#A0AFA0]">
                      {product.dosageGuideline ||
                        'Use as directed on the sealed product label or as advised by a qualified Ayurvedic physician (B.A.M.S.).'}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E2FAD3] dark:border-[#3A3A3A]">
                    <h4 className="font-bold text-[#293B27] dark:text-[#FFFFFF] mb-1">
                      {isHindi ? 'भंडारण निर्देश:' : 'Storage Instructions:'}
                    </h4>
                    <p className="text-[#4A5E48] dark:text-[#A0AFA0]">
                      {product.storage ||
                        'Store in a cool, dry place away from direct sunlight and moisture. Keep container tightly closed after each use.'}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'precautions' && (
                <div className="space-y-3 bg-[#F7FEF0] dark:bg-[#1E1E1E] p-4 rounded-xl border border-[#E2FAD3] dark:border-[#3A3A3A]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#293B27] dark:text-[#87E64C]">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span>
                      {isHindi ? 'महत्वपूर्ण स्वास्थ्य सावधानियां' : 'Important Healthcare Precautions'}
                    </span>
                  </div>
                  <ul className="space-y-2 text-[#4A5E48] dark:text-[#A0AFA0]">
                    {(product.precautions.length > 0
                      ? product.precautions
                      : [
                          'Consult a qualified Ayurvedic doctor (B.A.M.S.) or physician before use if pregnant, nursing, or taking ongoing medication.',
                          'Keep out of reach of children and do not exceed the recommended usage printed on the pack.',
                        ]
                    ).map((p, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="rounded-xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A] overflow-hidden">
                  <dl className="divide-y divide-[#E2FAD3]/70 dark:divide-[#3A3A3A]">
                    <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                      <dt className="font-semibold text-[#5C6E5A] dark:text-[#A0AFA0]">Brand / Marketer</dt>
                      <dd className="col-span-2 font-semibold text-[#293B27] dark:text-white">
                        {BRAND_INFO.officialName} ({BRAND_INFO.name})
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                      <dt className="font-semibold text-[#5C6E5A] dark:text-[#A0AFA0]">Category</dt>
                      <dd className="col-span-2 text-[#1F1F1F] dark:text-[#F5F5F5]">{product.category}</dd>
                    </div>
                    <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                      <dt className="font-semibold text-[#5C6E5A] dark:text-[#A0AFA0]">Pack Size</dt>
                      <dd className="col-span-2 text-[#1F1F1F] dark:text-[#F5F5F5]">{product.packSize}</dd>
                    </div>
                    <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                      <dt className="font-semibold text-[#5C6E5A] dark:text-[#A0AFA0]">Dosage Form</dt>
                      <dd className="col-span-2 text-[#1F1F1F] dark:text-[#F5F5F5]">{product.form}</dd>
                    </div>
                    <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                      <dt className="font-semibold text-[#5C6E5A] dark:text-[#A0AFA0]">Country of Origin</dt>
                      <dd className="col-span-2 text-[#1F1F1F] dark:text-[#F5F5F5]">India</dd>
                    </div>
                    <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                      <dt className="font-semibold text-[#5C6E5A] dark:text-[#A0AFA0]">Customer Care</dt>
                      <dd className="col-span-2 text-[#1F1F1F] dark:text-[#F5F5F5]">
                        {BRAND_INFO.customerCare} · {BRAND_INFO.email}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-2 px-4 py-2.5 bg-[#F7FEF0]/60 dark:bg-[#1E1E1E]">
                      <dt className="font-semibold text-[#5C6E5A] dark:text-[#A0AFA0]">Batch & Packaging</dt>
                      <dd className="col-span-2 text-[#4A5E48] dark:text-[#A0AFA0]">
                        Manufacturing date, expiry date, batch number, and regulatory/manufacturing licence particulars are printed on each sealed unit pack.
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Product FAQs Section */}
      {product.faqs.length > 0 && (
        <ScrollReveal>
          <section className="pt-10 border-t border-[#E2FAD3] dark:border-[#3A3A3A] max-w-3xl">
            <h3 className="text-xl font-serif font-bold text-[#293B27] dark:text-[#FFFFFF] mb-4">
              {isHindi
                ? `${localizedName} के लिए अक्सर पूछे जाने वाले प्रश्न`
                : `Frequently Asked Questions for ${product.name}`}
            </h3>
            <div className="space-y-2.5">
              {product.faqs.map((faq, i) => {
                const isOpen = openFaqIndex === i;
                return (
                  <div
                    key={i}
                    className="rounded-xl border border-[#E2FAD3] dark:border-[#3A3A3A] bg-white dark:bg-[#242424] overflow-hidden transition-all duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                      className="w-full p-3.5 text-left flex items-center justify-between gap-4 text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3.5 pb-3.5 text-xs text-[#4A5E48] dark:text-[#A0AFA0] leading-relaxed border-t border-[#E2FAD3]/60 dark:border-[#3A3A3A] pt-2.5 animate-dropdown">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* Frequently Bought Together (Part 14) */}
      {complementaryProducts.length > 0 && (
        <ScrollReveal>
          <section
            aria-label="Frequently Bought Together"
            className="pt-10 border-t border-[#E2FAD3] dark:border-[#3A3A3A]"
          >
            <div className="rounded-3xl bg-[#F7FEF0] dark:bg-[#1A2119] border border-[#E2FAD3] dark:border-[#2E3C2B] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#293B27] dark:text-[#87E64C]">
                    {isHindi ? 'ग्राहकों की लोकप्रिय जोड़ी' : 'Curated Catalog Pairing'}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#293B27] dark:text-white mt-1">
                    {isHindi ? 'अक्सर साथ खरीदे जाने वाले उत्पाद' : 'Frequently Bought Together'}
                  </h3>
                  <p className="text-xs text-[#4A5E48] dark:text-[#A3B1A5] mt-1">
                    Select complementary formulations from our catalog to add to your bag together.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {fbtBundleItems.map((item, idx) => {
                    const checked = effectiveFbtIds.includes(item.id);
                    return (
                      <div
                        key={`fbt-${item.id}`}
                        className={`p-4 rounded-2xl bg-white dark:bg-[#222821] border transition-all flex flex-col justify-between gap-3 ${
                          checked
                            ? 'border-[#293B27] dark:border-[#87E64C] shadow-xs'
                            : 'border-[#E2FAD3] dark:border-[#343B35] opacity-70'
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <label className="inline-flex items-center gap-2 text-[11px] font-bold text-[#293B27] dark:text-[#87E64C] cursor-pointer">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleFbtItem(item.id)}
                                className="rounded accent-[#293B27] dark:accent-[#87E64C]"
                              />
                              <span>{idx === 0 ? 'This Item' : 'Add Item'}</span>
                            </label>
                            <span className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                              {item.packSize}
                            </span>
                          </div>

                          <div
                            onClick={() => navigate(`/products/${item.slug}`)}
                            className="cursor-pointer rounded-xl overflow-hidden bg-[#F7FEF0] dark:bg-[#181C18] border border-[#E2FAD3]/70 dark:border-[#2E3C2B]"
                          >
                            <ProductVisual
                              type={item.illustrationType}
                              productName={item.name}
                              category={item.form}
                              imageUrl={item.imageUrl}
                              size="sm"
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() => navigate(`/products/${item.slug}`)}
                            className="text-left text-xs font-serif font-bold text-[#293B27] dark:text-white hover:underline line-clamp-2 cursor-pointer"
                          >
                            {getProductName(item)}
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-[#E2FAD3]/70 dark:border-[#343B35]">
                          <span className="text-sm font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums">
                            ₹{Math.round(item.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => navigate(`/products/${item.slug}`)}
                            className="text-[10px] font-bold text-[#293B27] dark:text-[#87E64C] inline-flex items-center gap-0.5 hover:underline cursor-pointer"
                          >
                            <span>View</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bundle Summary & Action */}
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white dark:bg-[#222821] border border-[#E2FAD3] dark:border-[#343B35] space-y-4">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5C6E5A] dark:text-[#A0AFA0]">
                      Selected Items ({effectiveFbtIds.length})
                    </span>
                    <div className="text-2xl font-serif font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums">
                      ₹{fbtTotal}
                    </div>
                    <p className="text-[11px] text-[#4A5E48] dark:text-[#A3B1A5]">
                      {fbtTotal >= 999
                        ? 'Qualifies for complimentary pan-India shipping.'
                        : `Add ₹${999 - fbtTotal} more to unlock free shipping.`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddSelectedBundle}
                    className="w-full py-3 px-4 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] hover:bg-[#374E34] dark:hover:bg-[#76d83b] text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {fbtAddedFeedback ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added Selected to Cart!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 text-[#87E64C] dark:text-[#1F1F1F]" />
                        <span>Add Selected ({effectiveFbtIds.length}) to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* Product-Specific Genuine Customer Reviews */}
      <CustomerReviewsSection productId={product.id} productName={product.name} compact />

      {/* Related Ayurvedic Products */}
      {relatedProducts.length > 0 && (
        <ScrollReveal>
          <section className="pt-10 border-t border-[#E2FAD3] dark:border-[#3A3A3A]">
            <h3 className="text-2xl font-serif font-bold text-[#293B27] dark:text-[#FFFFFF] mb-6">
              {isHindi
                ? `${localizedCategory} में अन्य पूरक उत्पाद`
                : `Complementary Formulations in ${product.category}`}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* Recently Viewed Products */}
      <RecentlyViewedSection excludeProductId={product.id} />

      {/* Fullscreen Product Image Zoom Lightbox */}
      {zoomOpen &&
        product.imageUrl &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Full view of ${product.name}`}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-[110] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl bg-white dark:bg-[#1E221E] p-4 sm:p-6 shadow-2xl border border-[#E2FAD3] dark:border-[#343B35]"
            >
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close image zoom"
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-xl bg-[#F7FEF0] dark:bg-[#2A3329] text-[#293B27] dark:text-[#87E64C] border border-[#E2FAD3] dark:border-[#3A4A38] shadow-sm flex items-center justify-center hover:bg-[#87E64C] hover:text-[#1F1F1F] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <ProductVisual
                type={product.illustrationType}
                productName={product.name}
                category={product.form}
                imageUrl={product.imageUrl}
                size="xl"
                className="rounded-2xl"
              />
              <p className="text-center text-xs font-serif font-bold text-[#293B27] dark:text-white mt-3">
                {localizedName} · {product.packSize}
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
