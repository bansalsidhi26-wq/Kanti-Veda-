import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO } from '../data/catalog';
import { useCatalog } from '../context/CatalogContext';
import { ProductVisual } from '../components/common/ProductVisual';
import { ProductCard } from '../components/shop/ProductCard';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { 
  ChevronRight, 
  ShoppingBag, 
  ShieldCheck, 
  Truck, 
  HelpCircle, 
  AlertTriangle, 
  FileText, 
  Check, 
  Plus, 
  Minus, 
  Share2,
  ChevronDown 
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
  const { getProductBySlug, products } = useCatalog();
  const { t, isHindi, getProductName, getProductDesc, getCategoryName, language } = useLanguage();

  const product = getProductBySlug(productSlug);

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'dosage' | 'precautions'>('benefits');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#1F1F1F] dark:text-white">
          {isHindi ? 'उत्पाद नहीं मिला' : 'Product Not Found'}
        </h2>
        <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
          {isHindi ? 'अनुरोधित आयुर्वेदिक योग नहीं मिला।' : 'The requested Ayurvedic formulation could not be found.'}
        </p>
        <button
          onClick={() => navigate('/shop')}
          className="px-5 py-2.5 rounded-lg bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold"
        >
          {t('cta.returnToShop', 'Return to Shop')}
        </button>
      </div>
    );
  }

  const relatedProducts = products.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 3);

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
  const discountPercent = getEffectiveDiscountPercentage(roundedMrp, roundedPrice, product.discountPercentage);

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-12">
      {/* Breadcrumbs & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0] flex-wrap" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">{t('nav.home', 'Home')}</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <button onClick={() => navigate('/shop')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">{t('nav.shop', 'Shop')}</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <button
            onClick={() => navigate(`/categories/${product.categorySlug}`)}
            className="hover:text-[#293B27] dark:hover:text-[#87E64C]"
          >
            {localizedCategory}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold truncate max-w-xs">{localizedName}</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Main PDP Split Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Product Visual Showcase */}
        <div className="lg:col-span-6 space-y-4 sticky top-24">
          <div className="rounded-3xl border border-[#E2EBDC] dark:border-[#3A3A3A] overflow-hidden bg-white dark:bg-[#242424] p-4 shadow-sm">
            <ProductVisual
              type={product.illustrationType}
              productName={product.name}
              category={product.form}
              imageUrl={product.imageUrl}
              size="xl"
              className="rounded-2xl"
            />
          </div>

          {/* Quick Specifications Strip */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A]">
              <span className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase block">{t('cta.packSize', 'Pack Size')}</span>
              <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] text-xs font-semibold">{product.packSize}</strong>
            </div>
            <div className="p-2.5 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A]">
              <span className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase block">{isHindi ? 'औषध रूप' : 'Dosage Form'}</span>
              <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] text-xs font-semibold">{product.form}</strong>
            </div>
            <div className="p-2.5 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A]">
              <span className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase block">{isHindi ? 'शुद्धता' : 'Purity'}</span>
              <strong className="text-[#293B27] dark:text-[#87E64C] text-xs font-semibold">{isHindi ? '100% वानस्पतिक' : '100% Botanical'}</strong>
            </div>
          </div>
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mb-1.5">
              <span className="font-semibold text-[#293B27] dark:text-[#87E64C] uppercase tracking-wider">
                {localizedCategory}
              </span>
              <button
                onClick={handleShare}
                className="flex items-center gap-1 text-[11px] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors"
                title={isHindi ? 'उत्पाद लिंक साझा करें' : 'Share product link'}
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedLink ? (isHindi ? 'लिंक कॉपी हो गया!' : 'Link Copied!') : (isHindi ? 'शेयर करें' : 'Share')}</span>
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] leading-tight product-title">
              {localizedName}
            </h1>
            {product.sanskritName && (
              <p className="text-sm font-serif text-[#293B27] dark:text-[#87E64C] italic mt-0.5">
                {product.sanskritName}
              </p>
            )}
            <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] mt-2 leading-relaxed">
              {localizedDesc}
            </p>
          </div>

          {/* Pricing Box & Shipping Advisory */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-3">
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
                <span className="text-xs font-semibold text-[#293B27] dark:text-[#87E64C] bg-[#F2F9EC] dark:bg-[#1E1E1E] px-2 py-0.5 rounded-md">
                  {isHindi ? `बचत ₹${roundedMrp - roundedPrice}` : `Save ₹${roundedMrp - roundedPrice}`}
                </span>
              )}
            </div>

            {/* Shipping Eligibility Status for this item */}
            <div className="p-3 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-1.5 text-xs">
              <div className="flex items-center gap-2 font-medium text-[#293B27] dark:text-[#87E64C]">
                <Truck className="w-4 h-4 text-[#87E64C] shrink-0" />
                <span>
                  {roundedPrice * quantity >= 999 ? (
                    <strong className="text-[#293B27] dark:text-[#87E64C]">
                      {isHindi ? "बधाई हो! आपने मुफ़्त डिलीवरी अनलॉक कर ली है!" : "Congratulations! You've unlocked FREE SHIPPING!"}
                    </strong>
                  ) : (
                    <span>
                      {isHindi ? (
                        <>मुफ़्त डिलीवरी अनलॉक करने के लिए <strong className="text-[#293B27] dark:text-[#87E64C]">₹{Math.max(0, 999 - (roundedPrice * quantity))}</strong> और जोड़ें!</>
                      ) : (
                        <>Add <strong className="text-[#293B27] dark:text-[#87E64C]">₹{Math.max(0, 999 - (roundedPrice * quantity))}</strong> more to unlock FREE SHIPPING!</>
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
                  ? 'कैश ऑन डिलीवरी (सीओडी) उपलब्ध नहीं है। सभी ऑर्डर और भुगतान व्हाट्सएप पर हमारी टीम द्वारा सीधे सुरक्षित रूप से कन्फर्म किए जाते हैं।'
                  : 'No Cash on Delivery. All orders and payment arrangements are confirmed directly with our team on WhatsApp.'}
              </span>
            </div>
          </div>

          {/* Quantity Selection & Stock Status */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">{isHindi ? 'मात्रा:' : 'Quantity:'}</span>
              {!product.inStock && (
                <span className="text-red-700 dark:text-red-400 font-semibold bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 px-2.5 py-0.5 rounded-md">
                  {t('shop.outOfStock', 'Currently Out of Stock')}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-xl bg-white dark:bg-[#242424] p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={!product.inStock}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#1E1E1E] transition-colors disabled:opacity-50"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5] tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                  disabled={!product.inStock}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#1E1E1E] transition-colors disabled:opacity-50"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <span className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
                {isHindi ? 'कुल मूल्य: ' : 'Product Total: '}
                <strong className="text-[#1F1F1F] dark:text-[#F5F5F5] text-sm">₹{product.price * quantity}</strong>
              </span>
            </div>

            {/* CTAs: WhatsApp-Only Order + Add to Bag */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleOrderOnWhatsApp}
                disabled={!product.inStock}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 ease-in-out flex items-center justify-center gap-2 shadow-sm ${
                  product.inStock
                    ? 'bg-[#293B27] text-white hover:bg-[#1f2d1e] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
                title="Order on WhatsApp (+91 98965656400)"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#87E64C] shrink-0" />
                <span>{product.inStock ? t('cta.orderWhatsApp', 'Order on WhatsApp') : t('shop.outOfStock', 'Currently Out of Stock')}</span>
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 ease-in-out flex items-center justify-center gap-2 border border-[#E2EBDC] ${
                  product.inStock
                    ? 'bg-[#87E64C] text-[#1F1F1F] hover:bg-[#7ad541] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
                title={isHindi ? 'व्हाट्सएप ऑर्डर से पहले कई उत्पाद जोड़ने के लिए बैग में डालें' : 'Add to shopping bag to bundle multiple items before ordering via WhatsApp'}
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span>{t('cta.addToBag', 'Add to Bag')}</span>
              </button>
            </div>
          </div>

          {/* Delivery & Doctor Advisory Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center gap-2.5 text-xs text-[#1F1F1F] dark:text-[#F5F5F5]">
              <Truck className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0" />
              <span>{t('trust.panIndia', 'Pan-India Delivery in 3–7 business days')}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center gap-2.5 text-xs text-[#1F1F1F] dark:text-[#F5F5F5]">
              <ShieldCheck className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0" />
              <span>{t('trust.ayurvedicExperts', 'Formulation guided by B.A.M.S. doctors')}</span>
            </div>
          </div>

          {/* Detailed Product Tabs */}
          <div className="pt-6 border-t border-[#E2EBDC] dark:border-[#3A3A3A]">
            <div className="flex border-b border-[#E2EBDC] dark:border-[#3A3A3A] text-xs font-semibold text-[#5C6E5A] dark:text-[#A0AFA0] overflow-x-auto gap-4">
              <button
                onClick={() => setActiveTab('benefits')}
                className={`py-2.5 border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'benefits'
                    ? 'border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C]'
                    : 'border-transparent hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5]'
                }`}
              >
                {isHindi ? 'लाभ एवं विवरण' : 'Benefits & Description'}
              </button>
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`py-2.5 border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'ingredients'
                    ? 'border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C]'
                    : 'border-transparent hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5]'
                }`}
              >
                {isHindi ? `सत्यापित घटक (${product.ingredients.length})` : `Verified Ingredients (${product.ingredients.length})`}
              </button>
              <button
                onClick={() => setActiveTab('dosage')}
                className={`py-2.5 border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'dosage'
                    ? 'border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C]'
                    : 'border-transparent hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5]'
                }`}
              >
                {isHindi ? 'सेवन विधि व भंडारण' : 'Usage & Storage'}
              </button>
              <button
                onClick={() => setActiveTab('precautions')}
                className={`py-2.5 border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'precautions'
                    ? 'border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C]'
                    : 'border-transparent hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5]'
                }`}
              >
                {isHindi ? 'सावधानियां' : 'Precautions'}
              </button>
            </div>

            {/* Tab Contents */}
            <div className="pt-4 text-xs text-[#1F1F1F] dark:text-[#F5F5F5] leading-relaxed">
              {activeTab === 'benefits' && (
                <div className="space-y-4">
                  <p className="text-[#5C6E5A] dark:text-[#A0AFA0]">{product.fullDesc}</p>
                  <div className="space-y-2">
                    <h4 className="font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">{isHindi ? 'मुख्य आयुर्वेदिक विशेषताएं:' : 'Key Ayurvedic Highlights:'}</h4>
                    <ul className="space-y-1.5 text-[#5C6E5A] dark:text-[#A0AFA0]">
                      {product.keyBenefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'ingredients' && (
                <div className="space-y-3">
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                    {isHindi
                      ? 'प्रत्येक बैच वानस्पतिक पहचान एवं सुरक्षा के लिए परीक्षित है। कोई कृत्रिम मिलावट नहीं।'
                      : 'Every batch is verified for botanical identity and safety. No synthetic adulterants.'}
                  </p>
                  <div className="space-y-2">
                    {product.ingredients.map((ing, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-1"
                      >
                        <div className="flex items-baseline justify-between">
                          <strong className="text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">
                            {ing.name}
                          </strong>
                          <span className="text-[11px] text-[#293B27] dark:text-[#87E64C] italic">
                            {ing.botanicalName}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">{ing.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'dosage' && (
                <div className="space-y-4 bg-white dark:bg-[#242424] p-4 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A]">
                  <div>
                    <h4 className="font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mb-1">{isHindi ? 'सुझाई गई सेवन विधि:' : 'Suggested Direction for Use:'}</h4>
                    <p className="text-[#5C6E5A] dark:text-[#A0AFA0]">{product.dosageGuideline}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E2EBDC] dark:border-[#3A3A3A]">
                    <h4 className="font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mb-1">{isHindi ? 'भंडारण निर्देश:' : 'Storage Instructions:'}</h4>
                    <p className="text-[#5C6E5A] dark:text-[#A0AFA0]">{product.storage}</p>
                  </div>
                </div>
              )}

              {activeTab === 'precautions' && (
                <div className="space-y-3 bg-[#FAFDF7] dark:bg-[#1E1E1E] p-4 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#293B27] dark:text-[#87E64C]">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span>{isHindi ? 'महत्वपूर्ण स्वास्थ्य सावधानियां' : 'Important Healthcare Precautions'}</span>
                  </div>
                  <ul className="space-y-2 text-[#5C6E5A] dark:text-[#A0AFA0]">
                    {product.precautions.map((p, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Product FAQs Section */}
      {product.faqs.length > 0 && (
        <ScrollReveal>
          <section className="pt-10 border-t border-[#E2EBDC] dark:border-[#3A3A3A] max-w-3xl">
            <h3 className="text-xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mb-4">
              {isHindi ? `${localizedName} के लिए अक्सर पूछे जाने वाले प्रश्न` : `Frequently Asked Questions for ${product.name}`}
            </h3>
            <div className="space-y-2.5">
              {product.faqs.map((faq, i) => {
                const isOpen = openFaqIndex === i;
                return (
                  <div
                    key={i}
                    className="rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#242424] overflow-hidden transition-all duration-200"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                      className="w-full p-3.5 text-left flex items-center justify-between gap-4 text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#FAFDF7] dark:hover:bg-[#1E1E1E] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3.5 pb-3.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed border-t border-[#E2EBDC]/60 dark:border-[#3A3A3A] pt-2.5 animate-dropdown">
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

      {/* Related Ayurvedic Products */}
      {relatedProducts.length > 0 && (
        <ScrollReveal>
          <section className="pt-10 border-t border-[#E2EBDC] dark:border-[#3A3A3A]">
            <h3 className="text-xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mb-6">
              {isHindi ? `${localizedCategory} में अन्य पूरक उत्पाद` : `Complementary Formulations in ${product.category}`}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        </ScrollReveal>
      )}
    </div>
  );
};
