import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_INFO } from '../data/catalog';
import { ProductVisual } from '../components/common/ProductVisual';
import { BackToHome } from '../components/common/BackToHome';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Tag, 
  ShieldCheck, 
  ChevronRight, 
  ShoppingBag,
  ArrowLeft,
  Truck,
  MapPin
} from 'lucide-react';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { buildCartWhatsAppMessage, openWhatsAppOrder } from '../utils/whatsapp';

export const CartPage: React.FC = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    discount,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const { navigate } = useNavigation();

  const [couponInput, setCouponInput] = useState('');

  // Optional delivery details for pre-filling the WhatsApp order message
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [pincode, setPincode] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    if (applyCoupon(couponInput)) {
      setCouponInput('');
    }
  };

  const isFreeShipping = subtotal > 1000;
  const amountNeededForFreeShipping = Math.max(0, 1001 - subtotal);

  const handleOrderOnWhatsApp = () => {
    const message = buildCartWhatsAppMessage(items, subtotal, discount, {
      name: customerName.trim(),
      phone: customerPhone.trim(),
      address: deliveryAddress.trim(),
      pincode: pincode.trim(),
    });
    openWhatsAppOrder(message);
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-full bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center justify-center text-[#293B27] dark:text-[#87E64C] shadow-sm">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <div className="space-y-2 max-w-sm mx-auto">
          <h2 className="text-2xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
            Your shopping cart is empty
          </h2>
          <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
            Discover our time-tested classical Ayurvedic formulations and herbal personal care essentials.
          </p>
        </div>
        <button
          onClick={() => navigate('/shop')}
          className="px-6 py-3 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider hover:bg-[#374E34] dark:hover:bg-[#78d73d] hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 transition-all duration-200 ease-in-out inline-flex items-center gap-2 shadow-sm"
        >
          <span>Explore Catalog</span>
          <ArrowRight className="w-4 h-4 text-[#87E64C] dark:text-[#1F1F1F] group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Breadcrumb Navigation & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <button onClick={() => navigate('/shop')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">Shop</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">Shopping Bag</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-4 gap-2">
        <div>
          <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
            Review Selections
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
            Shopping Bag ({items.reduce((s, i) => s + i.quantity, 0)} items)
          </h1>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-red-600 dark:text-red-400 hover:underline self-start sm:self-auto"
        >
          Clear entire bag
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {/* Free Shipping Alert (Strict > ₹1,000 Rule) */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center justify-between text-xs shadow-xs">
            {isFreeShipping ? (
              <span className="text-[#293B27] dark:text-[#87E64C] font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#87E64C] shrink-0" />
                <span>Your order qualifies for <strong>Free Standard Delivery</strong> across India! (Subtotal &gt; ₹1,000)</span>
              </span>
            ) : (
              <span className="text-[#1F1F1F] dark:text-[#F5F5F5]">
                Add <strong className="text-[#293B27] dark:text-[#87E64C]">₹{amountNeededForFreeShipping}</strong> more to qualify for <strong>Free Delivery</strong>. Otherwise shipping charges will be confirmed by our team on WhatsApp.
              </span>
            )}
            <span className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] font-medium shrink-0 ml-2">Threshold: &gt; ₹1,000</span>
          </div>

          <div className="space-y-3">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="p-4 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div
                    onClick={() => navigate(`/products/${product.slug}`)}
                    className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border border-[#E2EBDC] dark:border-[#3A3A3A] bg-[#F7FEF0] dark:bg-[#1E1E1E] cursor-pointer"
                  >
                    <ProductVisual
                      type={product.illustrationType}
                      productName={product.name}
                      category={product.form}
                      imageUrl={product.imageUrl}
                      size="sm"
                      className="w-full h-full"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0] uppercase font-semibold">
                      {product.category}
                    </p>
                    <h3
                      onClick={() => navigate(`/products/${product.slug}`)}
                      className="text-sm font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer truncate"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-0.5">{product.packSize}</p>
                    <p className="text-xs font-semibold text-[#293B27] dark:text-[#87E64C] tabular-nums mt-1">
                      ₹{product.price} each
                    </p>
                  </div>
                </div>

                {/* Quantity + Item Total + Remove */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E2EBDC] dark:border-[#3A3A3A]">
                  <div className="flex items-center border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg bg-[#FAFDF7] dark:bg-[#1E1E1E]">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="p-1.5 text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#E2EBDC] dark:hover:bg-[#3A3A3A] transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="p-1.5 text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#E2EBDC] dark:hover:bg-[#3A3A3A] transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[70px]">
                    <span className="text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5] tabular-nums">
                      ₹{product.price * quantity}
                    </span>
                  </div>

                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="p-2 text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate('/shop')}
            className="text-xs font-semibold text-[#293B27] dark:text-[#87E64C] hover:underline inline-flex items-center gap-1.5 pt-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </button>
        </div>

        {/* Right Column: Order Summary & Coupon */}
        <div className="lg:col-span-4 space-y-4 sticky top-24">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-sm space-y-4">
            <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-3">
              Order Summary
            </h3>

            {/* Coupon Code Block */}
            <div className="p-3 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-2">
              {appliedCoupon ? (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#293B27] dark:text-[#87E64C] font-semibold flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5 text-[#87E64C]" />
                    Coupon: {appliedCoupon} (-₹{discount})
                  </span>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-red-600 dark:text-red-400 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Coupon Code"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] uppercase focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold hover:bg-[#374E34] dark:hover:bg-[#78d73d] transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  <p className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                    Tip: Use <strong className="text-[#293B27] dark:text-[#87E64C]">AYURVED10</strong> for 10% off.
                  </p>
                </form>
              )}
              {couponError && (
                <p className="text-[11px] text-red-600 dark:text-red-400 font-medium">{couponError}</p>
              )}
            </div>

            {/* Delivery Details Pre-fill (Optional) */}
            <div className="p-3.5 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#293B27] dark:text-[#87E64C]">
                <MapPin className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />
                <span>Delivery Details (Optional Pre-fill)</span>
              </div>
              <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                Enter your details to include in the WhatsApp order message, or confirm them on chat:
              </p>
              <div className="space-y-2 pt-1">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                />
                <input
                  type="tel"
                  placeholder="10-digit Phone Number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                />
                <input
                  type="text"
                  placeholder="Delivery Address"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                />
                <input
                  type="text"
                  placeholder="Postal Pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                />
              </div>
            </div>

            {/* Price Calculations */}
            <div className="space-y-2.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0] border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-4">
              <div className="flex justify-between">
                <span>Subtotal ({items.length} unique items)</span>
                <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold tabular-nums">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#293B27] dark:text-[#87E64C] font-medium">
                  <span>Welcome Discount</span>
                  <span className="tabular-nums">-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span>Shipping</span>
                <span>
                  {isFreeShipping ? (
                    <span className="text-[#293B27] dark:text-[#87E64C] font-bold">FREE (Subtotal &gt; ₹1,000)</span>
                  ) : (
                    <span className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] italic">Shipping charges will be confirmed by our team on WhatsApp</span>
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#1F1F1F] dark:text-[#FFFFFF] pt-2 border-t border-[#E2EBDC]/60 dark:border-[#3A3A3A]">
                <span>Order Total</span>
                <span className="text-lg text-[#293B27] dark:text-[#87E64C] tabular-nums">
                  ₹{subtotal - discount}
                  {!isFreeShipping && <span className="text-xs font-normal text-[#5C6E5A] dark:text-[#A0AFA0] ml-1">(+ shipping to be confirmed)</span>}
                </span>
              </div>
            </div>

            {/* No Cash on Delivery Notice */}
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[11px] text-amber-950 dark:text-amber-100">
                <span className="bg-amber-200/80 dark:bg-amber-900/80 px-1.5 py-0.5 rounded text-[10px] uppercase">No COD</span>
                <span>No Cash on Delivery</span>
              </div>
              <p className="text-[11px] leading-relaxed text-amber-800 dark:text-amber-300">
                Orders are placed exclusively via WhatsApp (+91 98965656400). Payment arrangements and delivery timeline are confirmed directly with the Kanti Veda team.
              </p>
            </div>

            {/* WhatsApp-Only Order Action Button */}
            <button
              type="button"
              onClick={handleOrderOnWhatsApp}
              className="w-full py-3.5 px-4 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] hover:bg-[#1f2d1e] dark:hover:bg-[#78d73d] font-bold text-xs uppercase tracking-wider hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 transition-all duration-200 ease-in-out flex items-center justify-center gap-2 shadow-md cursor-pointer group"
              title="Send order via WhatsApp (+91 98965656400)"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#87E64C] dark:text-[#1F1F1F] group-hover:scale-110 transition-transform shrink-0" />
              <span>Order via WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
