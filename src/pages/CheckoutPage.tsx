import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAccount } from '../context/AccountContext';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_INFO } from '../data/catalog';
import { BackToHome } from '../components/common/BackToHome';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { 
  buildCartWhatsAppMessage, 
  openWhatsAppOrder, 
  getShippingEligibility 
} from '../utils/whatsapp';
import { 
  ShieldCheck, 
  ChevronRight, 
  Truck, 
  MapPin, 
  Info, 
  ArrowLeft 
} from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { items, subtotal, discount, clearCart } = useCart();
  const { user, addresses, saveAddress, createOrder } = useAccount();
  const { navigate } = useNavigation();

  // Form Fields
  const [fullName, setFullName] = useState(user.fullName || '');
  const [email, setEmail] = useState(user.email || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [addressLine1, setAddressLine1] = useState(addresses[0]?.addressLine1 || '');
  const [addressLine2, setAddressLine2] = useState(addresses[0]?.addressLine2 || '');
  const [city, setCity] = useState(addresses[0]?.city || '');
  const [state, setState] = useState(addresses[0]?.state || 'Delhi');
  const [pincode, setPincode] = useState(addresses[0]?.pincode || '');
  const [termsAgreed, setTermsAgreed] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const finalSubtotal = Math.max(0, subtotal - discount);
  const shippingInfo = getShippingEligibility(finalSubtotal);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#1F1F1F]">No items in cart</h2>
        <p className="text-xs text-[#5C6E5A]">Add formulations to your cart before placing a WhatsApp order.</p>
        <button
          onClick={() => navigate('/shop')}
          className="px-5 py-2.5 rounded-lg bg-[#293B27] text-white text-xs font-semibold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const handleSendWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Field-level validation
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile phone number.');
      return;
    }
    if (!addressLine1.trim() || !city.trim() || !pincode.trim()) {
      setErrorMsg('Please complete your shipping address, city, and 6-digit postal pincode.');
      return;
    }
    if (!termsAgreed) {
      setErrorMsg('Please review and agree to the Terms, Shipping Policy, and Medical Disclaimer.');
      return;
    }

    setIsSubmitting(true);

    // Save address in profile for convenience
    const savedAddr = saveAddress({
      fullName,
      phone,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      isDefault: true,
    });

    // Generate pre-filled WhatsApp order message
    const formattedAddress = `${addressLine1}${addressLine2 ? `, ${addressLine2}` : ''}, ${city}, ${state} - ${pincode}`;
    const whatsappMessage = buildCartWhatsAppMessage(items, subtotal, discount, {
      name: fullName,
      phone: phone,
      address: formattedAddress,
      pincode: pincode,
    });

    // Record order in local store for customer record
    createOrder({
      customer: {
        fullName,
        email: email || 'customer@kantiveda.in',
        phone,
      },
      shippingAddress: savedAddr,
      items: items.map((i) => ({
        product: i.product,
        quantity: i.quantity,
        price: i.product.price,
      })),
      subtotal,
      discount,
      shipping: shippingInfo.isFreeShipping ? 0 : 0,
      total: finalSubtotal,
      paymentMethod: 'whatsapp',
    });

    // Open WhatsApp
    openWhatsAppOrder(whatsappMessage);
    setIsSubmitting(false);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27]">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA]" />
          <button onClick={() => navigate('/cart')} className="hover:text-[#293B27]">Cart</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA]" />
          <span className="text-[#1F1F1F] font-semibold">Confirm WhatsApp Order</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Header */}
      <div className="border-b border-[#E2EBDC] pb-4 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27]">
            Kantiveda Ayurved
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F]">
            Confirm & Order on WhatsApp
          </h1>
          <p className="text-xs text-[#5C6E5A] mt-1">
            Orders are placed exclusively via WhatsApp (+91 98965656400). No Cash on Delivery.
          </p>
        </div>
        <button
          onClick={() => navigate('/cart')}
          className="text-xs text-[#293B27] hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Edit Bag</span>
        </button>
      </div>

      <form onSubmit={handleSendWhatsAppOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Delivery Details & WhatsApp Explanation */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Customer Details */}
          <div className="p-6 rounded-2xl bg-white border border-[#E2EBDC] shadow-sm space-y-4">
            <h3 className="text-base font-serif font-bold text-[#1F1F1F] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#293B27] text-white text-xs flex items-center justify-center font-sans">1</span>
              <span>Customer Contact Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-[#1F1F1F] font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Kumar"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg bg-white focus:outline-none focus:border-[#293B27]"
                />
              </div>

              <div>
                <label className="block text-[#1F1F1F] font-semibold mb-1">Mobile Phone (WhatsApp) *</label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg bg-white focus:outline-none focus:border-[#293B27]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[#1F1F1F] font-semibold mb-1">Email Address (Optional)</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg bg-white focus:outline-none focus:border-[#293B27]"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Shipping Destination */}
          <div className="p-6 rounded-2xl bg-white border border-[#E2EBDC] shadow-sm space-y-4">
            <h3 className="text-base font-serif font-bold text-[#1F1F1F] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#293B27] text-white text-xs flex items-center justify-center font-sans">2</span>
              <span>Delivery Address</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#1F1F1F] font-semibold mb-1">Street Address Line 1 *</label>
                <input
                  type="text"
                  required
                  placeholder="House number, flat, apartment or street name"
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg bg-white focus:outline-none focus:border-[#293B27]"
                />
              </div>

              <div>
                <label className="block text-[#1F1F1F] font-semibold mb-1">Address Line 2 (Optional)</label>
                <input
                  type="text"
                  placeholder="Landmark, suite, floor, area"
                  value={addressLine2}
                  onChange={(e) => setAddressLine2(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg bg-white focus:outline-none focus:border-[#293B27]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[#1F1F1F] font-semibold mb-1">City / Town *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. New Delhi"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg bg-white focus:outline-none focus:border-[#293B27]"
                  />
                </div>

                <div>
                  <label className="block text-[#1F1F1F] font-semibold mb-1">State *</label>
                  <input
                    type="text"
                    required
                    placeholder="State"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg bg-white focus:outline-none focus:border-[#293B27]"
                  />
                </div>

                <div>
                  <label className="block text-[#1F1F1F] font-semibold mb-1">Postal Pincode *</label>
                  <input
                    type="text"
                    required
                    placeholder="6-digit PIN"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E2EBDC] rounded-lg bg-white focus:outline-none focus:border-[#293B27]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: WhatsApp Ordering & Payment Terms */}
          <div className="p-6 rounded-2xl bg-white border border-[#E2EBDC] shadow-sm space-y-4">
            <h3 className="text-base font-serif font-bold text-[#1F1F1F] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#293B27] text-white text-xs flex items-center justify-center font-sans">3</span>
              <span>Ordering Method: WhatsApp Direct</span>
            </h3>

            {/* No Cash on Delivery Notice */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-950">
                <span className="bg-amber-200 text-amber-950 px-2 py-0.5 rounded text-[11px] uppercase tracking-wide">
                  NO CASH ON DELIVERY (NO COD)
                </span>
              </div>
              <p className="leading-relaxed">
                All orders are placed exclusively through WhatsApp (+91 98965656400). Customers confirm payment arrangements directly with the Kanti Veda team on WhatsApp prior to dispatch.
              </p>
            </div>

            {/* WhatsApp Integration Explainer */}
            <div className="p-4 rounded-xl bg-[#F7FEF0] border border-[#E2EBDC] text-xs text-[#293B27] flex items-start gap-3">
              <WhatsAppIcon className="w-6 h-6 text-[#293B27] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <strong className="text-sm">How WhatsApp Ordering Works:</strong>
                <p className="text-[#5C6E5A] leading-relaxed">
                  Clicking <strong>Send Order via WhatsApp</strong> will open WhatsApp (+91 98965656400) with your selected products, quantities, subtotal, and address details pre-filled. You send the message to initiate the order, and our team confirms it with you directly.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & WhatsApp Action */}
        <div className="lg:col-span-5 space-y-4 sticky top-24">
          <div className="p-6 rounded-2xl bg-white border border-[#E2EBDC] shadow-sm space-y-4">
            <h3 className="text-base font-serif font-bold text-[#1F1F1F] border-b border-[#E2EBDC] pb-3">
              Order Summary ({items.length} items)
            </h3>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between items-center text-xs">
                  <div className="min-w-0 pr-2">
                    <p className="font-semibold text-[#1F1F1F] truncate">{product.name}</p>
                    <p className="text-[11px] text-[#5C6E5A]">Qty: {quantity} × ₹{product.price}</p>
                  </div>
                  <span className="font-bold text-[#1F1F1F] tabular-nums whitespace-nowrap">
                    ₹{product.price * quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="pt-3 border-t border-[#E2EBDC] space-y-2 text-xs text-[#5C6E5A]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#1F1F1F] font-semibold tabular-nums">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#293B27] font-medium">
                  <span>Discount Applied</span>
                  <span className="tabular-nums">-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span>Shipping</span>
                <span>
                  {shippingInfo.isFreeShipping ? (
                    <span className="text-[#293B27] font-bold">FREE (Subtotal &gt; ₹1,000)</span>
                  ) : (
                    <span className="text-[11px] text-[#5C6E5A] italic">Shipping charges will be confirmed by our team on WhatsApp</span>
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#1F1F1F] pt-2 border-t border-[#E2EBDC]">
                <span>Order Total</span>
                <span className="text-lg text-[#293B27] tabular-nums">
                  ₹{finalSubtotal}
                  {!shippingInfo.isFreeShipping && <span className="text-xs font-normal text-[#5C6E5A] ml-1">(+ shipping)</span>}
                </span>
              </div>
            </div>

            {/* Terms and Disclaimer Agreement */}
            <div className="pt-2">
              <label className="flex items-start gap-2 cursor-pointer text-[11px] text-[#5C6E5A]">
                <input
                  type="checkbox"
                  checked={termsAgreed}
                  onChange={(e) => setTermsAgreed(e.target.checked)}
                  className="rounded border-[#E2EBDC] text-[#293B27] focus:ring-0 mt-0.5"
                />
                <span>
                  I accept the{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/terms-and-conditions')}
                    className="text-[#293B27] underline"
                  >
                    Terms
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/shipping-policy')}
                    className="text-[#293B27] underline"
                  >
                    Shipping Policy
                  </button>{' '}
                  and acknowledge the{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/medical-disclaimer')}
                    className="text-[#293B27] underline font-semibold"
                  >
                    Medical Disclaimer
                  </button>
                  .
                </span>
              </label>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                {errorMsg}
              </div>
            )}

            {/* Submit Button: Send Order via WhatsApp */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 rounded-xl bg-[#293B27] text-white hover:bg-[#1f2d1e] font-bold text-xs uppercase tracking-wider hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 transition-all duration-200 ease-in-out flex items-center justify-center gap-2 shadow-md cursor-pointer group disabled:opacity-50"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#87E64C] group-hover:scale-110 transition-transform shrink-0" />
              <span>Send Order via WhatsApp (+91 98965656400)</span>
            </button>

            <p className="text-[10px] text-[#5C6E5A] text-center">
              Customer Support WhatsApp: <a href="https://wa.me/9198965656400" target="_blank" rel="noopener noreferrer" className="underline font-medium text-[#293B27]">+91 98965656400</a>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
