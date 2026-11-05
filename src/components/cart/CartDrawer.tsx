import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigation } from '../../context/NavigationContext';
import { BRAND_INFO } from '../../data/catalog';
import { ProductVisual } from '../common/ProductVisual';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, Truck } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { buildCartWhatsAppMessage, openWhatsAppOrder, getShippingEligibility } from '../../utils/whatsapp';

export const CartDrawer: React.FC = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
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

  const [couponInput, setCouponInput] = useState('');

  if (!isCartDrawerOpen) return null;

  const handleOrderOnWhatsApp = () => {
    const message = buildCartWhatsAppMessage(items, subtotal, discount);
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

  const isFreeShipping = subtotal > 1000;
  const amountNeededForFreeShipping = Math.max(0, 1001 - subtotal);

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
                Your Shopping Bag
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A3A3A3]">
                {items.length === 0
                  ? 'Bag is empty'
                  : `${items.reduce((s, i) => s + i.quantity, 0)} items selected`}
              </p>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-2 text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-white dark:hover:bg-[#282828] rounded-lg transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator (Strict > ₹1,000 Rule) */}
          {subtotal > 0 && (
            <div className="bg-[#293B27] text-white px-4 py-2.5 text-xs flex items-center justify-between">
              {isFreeShipping ? (
                <span className="text-[#87E64C] font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" /> Free Shipping Unlocked! (Order &gt; ₹1,000)
                </span>
              ) : (
                <span>
                  Add <strong className="text-[#87E64C]">₹{amountNeededForFreeShipping}</strong> more for Free Shipping!
                </span>
              )}
              <span className="text-[11px] text-[#A6C09F]">Min &gt; ₹1,000</span>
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
                <h4 className="text-base font-semibold text-[#1F1F1F]">
                  Your cart is currently empty
                </h4>
                <p className="text-xs text-[#5C6E5A] max-w-xs mx-auto">
                  Explore our classical Ayurvedic medicines and authentic herbal care formulations.
                </p>
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigate('/shop');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#293B27] text-white text-xs font-semibold hover:bg-[#374E34] transition-colors"
                >
                  Explore Products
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
                          {product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-red-500 transition-colors p-0.5"
                          title="Remove item"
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
                          className="p-1 text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-1 text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5] tabular-nums">
                          ₹{product.price * quantity}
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
                      <span>Coupon “{appliedCoupon}” Applied (-₹{discount})</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Coupon Code (try AYURVED10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 px-2.5 py-1.5 text-xs border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-md focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] uppercase placeholder:normal-case placeholder-[#5C6E5A] dark:placeholder-[#8E8E8E]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-[#293B27] dark:bg-[#2A3E28] text-white text-xs font-semibold rounded-md hover:bg-[#374E34] transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && (
                  <p className="text-[11px] text-red-500 mt-1">{couponError}</p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#5C6E5A] dark:text-[#A3A3A3] border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#1F1F1F] dark:text-white font-semibold tabular-nums">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#293B27] dark:text-[#87E64C] font-medium">
                    <span>Ayurvedic Discount</span>
                    <span className="tabular-nums">-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span>Shipping</span>
                  <span>
                    {isFreeShipping ? (
                      <span className="text-[#293B27] dark:text-[#87E64C] font-bold text-xs">FREE (Above ₹1,000)</span>
                    ) : (
                      <span className="text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3] italic">Confirmed on WhatsApp</span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#1F1F1F] dark:text-white pt-1 border-t border-[#E2EBDC]/60 dark:border-[#3A3A3A]">
                  <span>Order Total</span>
                  <span className="text-base text-[#293B27] dark:text-[#87E64C] tabular-nums">
                    ₹{subtotal - discount}
                    {!isFreeShipping && <span className="text-xs font-normal text-[#5C6E5A] dark:text-[#A3A3A3] ml-1">(+ shipping)</span>}
                  </span>
                </div>
              </div>

              {/* No COD Notice */}
              <div className="px-3 py-2 rounded-xl bg-amber-50 dark:bg-[#271E0B] border border-amber-200 dark:border-[#543F14] text-xs text-amber-900 dark:text-[#FDE68A] flex items-center gap-2">
                <span className="font-bold text-[10px] uppercase tracking-wide bg-amber-200/80 dark:bg-amber-900/50 px-1.5 py-0.5 rounded text-amber-950 dark:text-amber-200 shrink-0">
                  No COD
                </span>
                <span className="text-[11px] leading-tight">
                  No Cash on Delivery. Order and payment arrangements are confirmed directly with our team on WhatsApp.
                </span>
              </div>

              {/* Action Buttons: WhatsApp-Only Ordering */}
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={handleOrderOnWhatsApp}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#293B27] text-white hover:bg-[#1f2d1e] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 ease-in-out cursor-pointer"
                  title="Send order directly to WhatsApp (+91 98965656400)"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#87E64C] shrink-0" />
                  <span>Order via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigate('/cart');
                  }}
                  className="w-full py-2 text-center text-xs text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-[#1F1F1F] dark:hover:text-white transition-colors"
                >
                  Review Selections in Shopping Bag
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
