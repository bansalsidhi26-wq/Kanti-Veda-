import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_INFO } from '../../data/catalog';
import { ProductVisual } from '../common/ProductVisual';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, Truck } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { buildCartWhatsAppMessage, openWhatsAppOrder, getShippingEligibility } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export const CartDrawer: React.FC = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    originalSubtotal,
    productSavings,
    totalSavings,
    subtotal,
    discount,
    shippingFee,
    total,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
  } = useCart();
  const { navigate } = useNavigation();
  const { language, isHindi, getProductName, t } = useLanguage();

  const [couponInput, setCouponInput] = useState('');

  if (!isCartDrawerOpen) return null;

  const handleOrderOnWhatsApp = () => {
    const message = buildCartWhatsAppMessage(items, subtotal, discount, shippingFee, {
      lang: language,
    });
    openWhatsAppOrder(message);
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const success = applyCoupon(couponInput);
    if (success) {
      setCouponInput('');
    }
  };

  const isFreeShipping = (subtotal - discount) >= 999;
  const amountNeededForFreeShipping = Math.max(0, 999 - (subtotal - discount));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] shadow-2xl flex flex-col justify-between border-l border-transparent dark:border-[#3A3A3A]">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center justify-between bg-[#F7FEF0] dark:bg-[#141414]">
            <div>
              <h3 className="text-lg font-serif font-bold text-[#1F1F1F] dark:text-white">
                {t('cart.title', 'Your Shopping Bag')}
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A3A3A3]">
                {items.length === 0
                  ? (isHindi ? 'बैग खाली है' : 'Bag is empty')
                  : (isHindi ? `${items.reduce((s, i) => s + i.quantity, 0)} वस्तुएं चुनी गईं` : `${items.reduce((s, i) => s + i.quantity, 0)} items selected`)}
              </p>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-2 text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-white dark:hover:bg-[#282828] rounded-lg transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator (₹999 or more Rule) */}
          {subtotal > 0 && (
            <div className="bg-[#293B27] text-white px-4 py-2.5 text-xs flex items-center justify-between">
              {isFreeShipping ? (
                <span className="text-[#87E64C] font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  {isHindi ? "बधाई हो! आपने मुफ़्त डिलीवरी अनलॉक कर ली है!" : "Congratulations! You've unlocked FREE SHIPPING!"}
                </span>
              ) : (
                <span>
                  {isHindi ? (
                    <>मुफ़्त डिलीवरी अनलॉक करने के लिए <strong className="text-[#87E64C]">₹{amountNeededForFreeShipping}</strong> और जोड़ें!</>
                  ) : (
                    <>Add <strong className="text-[#87E64C]">₹{amountNeededForFreeShipping}</strong> more to unlock FREE SHIPPING!</>
                  )}
                </span>
              )}
              <span className="text-[11px] text-[#A6C09F]">{isHindi ? 'न्यूनतम ₹999' : 'Min ₹999'}</span>
            </div>
          )}

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#F2F9EC] flex items-center justify-center text-[#293B27]">
                  <ProductVisual
                    type="tablet-bottle"
                    productName="Empty Cart"
                    category="Ayurved"
                    size="sm"
                  />
                </div>
                <h4 className="text-base font-semibold text-[#1F1F1F] dark:text-white">
                  {t('cart.empty', 'Your cart is currently empty')}
                </h4>
                <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] max-w-xs mx-auto">
                  {isHindi
                    ? 'हमारी प्रामाणिक शास्त्रीय आयुर्वेदिक औषधियों एवं हर्बल उत्पादों का अवलोकन करें।'
                    : 'Explore our classical Ayurvedic medicines and authentic herbal care formulations.'}
                </p>
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigate('/shop');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#293B27] text-white text-xs font-semibold hover:bg-[#374E34] transition-colors cursor-pointer"
                >
                  {isHindi ? 'उत्पाद देखें' : 'Explore Products'}
                </button>
              </div>
            ) : (
              items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3 p-3 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C]/50 transition-colors bg-[#FAFDF7] dark:bg-[#242424]"
                >
                  <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-[#E2EBDC]/60 dark:border-[#3A3A3A] bg-white dark:bg-[#181818]">
                    <ProductVisual
                      type={product.illustrationType}
                      productName={product.name}
                      category={product.form}
                      imageUrl={product.imageUrl}
                      size="sm"
                      className="w-full h-full"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4
                          onClick={() => {
                            setIsCartDrawerOpen(false);
                            navigate(`/products/${product.slug}`);
                          }}
                          className="text-xs font-semibold text-[#1F1F1F] dark:text-white truncate hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer"
                        >
                          {getProductName(product)}
                        </h4>
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-red-500 transition-colors p-0.5 cursor-pointer"
                          title={isHindi ? 'उत्पाद हटाएं' : 'Remove item'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3]">{product.packSize}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-md bg-white dark:bg-[#1A1A1A]">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-1 text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-1 text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        {Math.round(product.mrp) > Math.round(product.price) && (
                          <span className="block text-[10px] text-[#5C6E5A] dark:text-[#A3A3A3] line-through tabular-nums">
                            ₹{Math.round(product.mrp) * quantity}
                          </span>
                        )}
                        <span className="text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5] tabular-nums">
                          ₹{Math.round(product.price) * quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Summary */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#1E1E1E] space-y-3">
              {/* Coupon Form */}
              <div className="border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg p-2 bg-[#F7FEF0] dark:bg-[#141414]">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-[#293B27] dark:text-[#87E64C] font-semibold">
                      <Tag className="w-3.5 h-3.5 text-[#87E64C]" />
                      <span>{isHindi ? `कूपन “${appliedCoupon}” लागू (-₹${discount})` : `Coupon “${appliedCoupon}” Applied (-₹${discount})`}</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-red-500 hover:underline cursor-pointer"
                    >
                      {isHindi ? 'हटाएं' : 'Remove'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder={isHindi ? 'कूपन कोड (AYURVED10 आजमाएं)' : 'Coupon Code (try AYURVED10)'}
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 px-2.5 py-1.5 text-xs border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-md focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] uppercase placeholder:normal-case placeholder-[#5C6E5A] dark:placeholder-[#8E8E8E]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-[#293B27] dark:bg-[#2A3E28] text-white text-xs font-semibold rounded-md hover:bg-[#374E34] transition-colors cursor-pointer"
                    >
                      {isHindi ? 'लागू करें' : 'Apply'}
                    </button>
                  </form>
                )}
                {couponError && (
                  <p className="text-[11px] text-red-500 mt-1">{couponError}</p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#5C6E5A] dark:text-[#A3A3A3] border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-3">
                {productSavings > 0 && (
                  <>
                    <div className="flex justify-between">
                      <span>{isHindi ? 'मूल मूल्य (MRP)' : 'Original Price (MRP)'}</span>
                      <span className="line-through tabular-nums">₹{originalSubtotal}</span>
                    </div>
                    <div className="flex justify-between text-[#293B27] dark:text-[#87E64C] font-medium">
                      <span>{isHindi ? 'उत्पाद छूट (15% OFF)' : 'Product Discount (15% OFF)'}</span>
                      <span className="tabular-nums">-₹{productSavings}</span>
                    </div>
                  </>
                )}
                <div className="flex justify-between">
                  <span>{isHindi ? 'उप-कुल' : 'Subtotal'}</span>
                  <span className="text-[#1F1F1F] dark:text-white font-semibold tabular-nums">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#293B27] dark:text-[#87E64C] font-medium">
                    <span>{isHindi ? 'कूपन छूट' : 'Coupon Discount'}</span>
                    <span className="tabular-nums">-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span>{isHindi ? 'शिपिंग शुल्क' : 'Shipping'}</span>
                  <span>
                    {isFreeShipping ? (
                      <span className="text-[#293B27] dark:text-[#87E64C] font-bold text-xs">
                        {isHindi ? 'मुफ़्त (₹999 या अधिक पर)' : 'FREE (Orders of ₹999 or more)'}
                      </span>
                    ) : (
                      <span className="text-xs text-[#1F1F1F] dark:text-white font-semibold">₹{shippingFee}</span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#1F1F1F] dark:text-white pt-1 border-t border-[#E2EBDC]/60 dark:border-[#3A3A3A]">
                  <span>{isHindi ? 'कुल देय राशि' : 'Final Payable Amount'}</span>
                  <span className="text-base text-[#293B27] dark:text-[#87E64C] tabular-nums">
                    ₹{total}
                  </span>
                </div>
                {totalSavings > 0 && (
                  <div className="flex justify-between items-center text-[11px] font-semibold text-[#293B27] dark:text-[#87E64C] bg-[#F7FEF0] dark:bg-[#19281A] px-2.5 py-1.5 rounded-lg border border-[#DFEBDA] dark:border-[#2E4630] mt-1">
                    <span>{isHindi ? 'कुल बचत' : 'Total Savings'}</span>
                    <span className="tabular-nums">₹{totalSavings}</span>
                  </div>
                )}
              </div>

              {/* No COD Notice */}
              <div className="px-3 py-2 rounded-xl bg-amber-50 dark:bg-[#271E0B] border border-amber-200 dark:border-[#543F14] text-xs text-amber-900 dark:text-[#FDE68A] flex items-center gap-2">
                <span className="font-bold text-[10px] uppercase tracking-wide bg-amber-200/80 dark:bg-amber-900/50 px-1.5 py-0.5 rounded text-amber-950 dark:text-amber-200 shrink-0">
                  {isHindi ? 'सीओडी उपलब्ध नहीं' : 'No COD'}
                </span>
                <span className="text-[11px] leading-tight">
                  {isHindi ? 'ऑर्डर केवल आधिकारिक व्हाट्सएप (+91 9896565400) द्वारा स्वीकार होते हैं।' : 'Orders are placed exclusively via WhatsApp (+91 9896565400).'}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigate('/checkout');
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#293B27] text-white hover:bg-[#1f2d1e] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 ease-in-out cursor-pointer group"
                >
                  <span>{t('cart.checkout', 'Proceed to Checkout')}</span>
                  <ArrowRight className="w-4 h-4 text-[#87E64C] group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleOrderOnWhatsApp}
                    className="flex-1 py-2 px-3 rounded-lg border border-[#293B27] text-[#293B27] dark:text-[#87E64C] dark:border-[#87E64C] hover:bg-[#F2F9EC] dark:hover:bg-[#282828] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title={isHindi ? 'सीधा व्हाट्सएप ऑर्डर' : 'Direct WhatsApp Order'}
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />
                    <span>{isHindi ? 'त्वरित ऑर्डर' : 'Quick Order'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      navigate('/cart');
                    }}
                    className="flex-1 py-2 px-3 rounded-lg bg-gray-100 dark:bg-[#2a2a2a] text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-[#1F1F1F] dark:hover:text-white text-xs font-semibold text-center transition-colors cursor-pointer"
                  >
                    {isHindi ? 'बैग देखें' : 'View Bag'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
