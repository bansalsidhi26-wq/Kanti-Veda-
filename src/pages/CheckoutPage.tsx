import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAccount } from '../context/AccountContext';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { BackToHome } from '../components/common/BackToHome';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { ProductVisual } from '../components/common/ProductVisual';
import { 
  buildCartWhatsAppMessage, 
  openWhatsAppOrder, 
  getWhatsAppOrderUrl,
  WHATSAPP_PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE
} from '../utils/whatsapp';
import { 
  ShieldCheck, 
  ChevronRight, 
  Truck, 
  MapPin, 
  ArrowLeft,
  CheckCircle,
  Copy,
  Check,
  ExternalLink,
  Plus,
  Minus,
  Trash2,
  FileText,
  AlertCircle
} from 'lucide-react';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

export const CheckoutPage: React.FC = () => {
  const { items, subtotal, discount, shippingFee, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user, addresses, saveAddress, createOrder } = useAccount();
  const { navigate } = useNavigation();
  const { language, isHindi, getProductName, t } = useLanguage();

  // Form Fields
  const [fullName, setFullName] = useState(user.fullName || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [addressLine1, setAddressLine1] = useState(addresses[0]?.addressLine1 || '');
  const [addressLine2, setAddressLine2] = useState(addresses[0]?.addressLine2 || '');
  const [city, setCity] = useState(addresses[0]?.city || '');
  const [state, setState] = useState(addresses[0]?.state || 'Delhi');
  const [pincode, setPincode] = useState(addresses[0]?.pincode || '');
  const [orderNotes, setOrderNotes] = useState('');
  const [termsAgreed, setTermsAgreed] = useState(true);

  // Flow & Feedback State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasOpenedWhatsApp, setHasOpenedWhatsApp] = useState(false);
  const [lastGeneratedMessage, setLastGeneratedMessage] = useState('');
  const [copiedText, setCopiedText] = useState(false);

  const isFreeShipping = (subtotal - discount) >= FREE_SHIPPING_THRESHOLD;

  if (items.length === 0 && !hasOpenedWhatsApp) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#F7FEF0] border border-[#E2EBDC] flex items-center justify-center text-[#293B27]">
          <Truck className="w-8 h-8 text-[#293B27]" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-[#1F1F1F] dark:text-white">
          {t('cart.empty', 'Your shopping bag is empty')}
        </h2>
        <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] max-w-sm mx-auto">
          {isHindi
            ? 'चेकआउट करने से पहले कृपया अपने बैग में शास्त्रीय आयुर्वेदिक औषधियां या कल्याण उत्पाद जोड़ें।'
            : 'Please add classical Ayurvedic formulations or wellness essentials to your bag before checking out.'}
        </p>
        <button
          onClick={() => navigate('/shop')}
          className="px-6 py-2.5 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold hover:bg-[#1f2d1e] dark:hover:bg-[#78d73d] transition-colors cursor-pointer"
        >
          {isHindi ? 'औषधियां देखें' : 'Explore Formulations'}
        </button>
      </div>
    );
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = isHindi ? 'पूरा नाम आवश्यक है।' : 'Full Name is required.';
    }

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (!cleanPhone) {
      newErrors.phone = isHindi ? 'मोबाइल नंबर आवश्यक है।' : 'Mobile Number is required.';
    } else if (cleanPhone.length < 10) {
      newErrors.phone = isHindi ? 'कृपया मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit mobile number.';
    }

    if (!addressLine1.trim()) {
      newErrors.addressLine1 = isHindi ? 'डिलीवरी का पूरा पता आवश्यक है।' : 'Complete delivery street address is required.';
    }

    if (!city.trim()) {
      newErrors.city = isHindi ? 'शहर / कस्बा आवश्यक है।' : 'City / Town is required.';
    }

    if (!state.trim()) {
      newErrors.state = isHindi ? 'राज्य आवश्यक है।' : 'State is required.';
    }

    const cleanPincode = pincode.replace(/[^0-9]/g, '');
    if (!cleanPincode) {
      newErrors.pincode = isHindi ? 'पिन कोड आवश्यक है।' : 'PIN Code is required.';
    } else if (cleanPincode.length !== 6) {
      newErrors.pincode = isHindi ? 'पिन कोड 6 अंकों का होना चाहिए।' : 'PIN Code must be a 6-digit number.';
    }

    if (!termsAgreed) {
      newErrors.terms = isHindi
        ? 'आगे बढ़ने के लिए कृपया नियम व शर्तें और चिकित्सा अस्वीकरण स्वीकार करें।'
        : 'Please accept the Terms & Medical Disclaimer to proceed.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrderOnWhatsApp = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!validateForm()) {
      const firstError = document.querySelector('[data-error="true"]');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    const fullStreetAddress = `${addressLine1.trim()}${addressLine2.trim() ? `, ${addressLine2.trim()}` : ''}`;

    // Build the structured WhatsApp message with active language
    const message = buildCartWhatsAppMessage(items, subtotal, discount, shippingFee, {
      name: fullName.trim(),
      phone: phone.trim(),
      address: fullStreetAddress,
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      notes: orderNotes.trim(),
      lang: language,
    });

    setLastGeneratedMessage(message);

    // Save address in profile for convenience
    try {
      saveAddress({
        fullName: fullName.trim(),
        phone: phone.trim(),
        addressLine1: addressLine1.trim(),
        addressLine2: addressLine2.trim(),
        city: city.trim(),
        state: state.trim(),
        pincode: pincode.trim(),
        isDefault: true,
      });
    } catch {
      // Ignore safeStorage errors
    }

    // Open WhatsApp
    openWhatsAppOrder(message);

    // Transition to the guidance screen
    setHasOpenedWhatsApp(true);
    setIsSubmitting(false);
  };

  const handleCopyMessage = () => {
    if (!lastGeneratedMessage) return;
    navigator.clipboard.writeText(lastGeneratedMessage).then(() => {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2500);
    });
  };

  const handleCompleteAndClear = () => {
    // Record in local user account history
    try {
      createOrder({
        customer: {
          fullName: fullName.trim(),
          email: user.email || 'customer@kantiveda.in',
          phone: phone.trim(),
        },
        shippingAddress: {
          id: `addr-${Date.now()}`,
          fullName: fullName.trim(),
          phone: phone.trim(),
          addressLine1: addressLine1.trim(),
          addressLine2: addressLine2.trim(),
          city: city.trim(),
          state: state.trim(),
          pincode: pincode.trim(),
          isDefault: true,
        },
        items: items.map((i) => ({
          product: i.product,
          quantity: i.quantity,
          price: i.product.price,
        })),
        subtotal,
        discount,
        shipping: shippingFee,
        total,
        paymentMethod: 'whatsapp',
      });
    } catch {
      // Non-blocking
    }

    clearCart();
    navigate('/account');
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">{t('nav.home', 'Home')}</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <button onClick={() => navigate('/cart')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">{t('nav.cart', 'Cart')}</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#FFFFFF] font-semibold">{isHindi ? 'व्हाट्सएप चेकआउट' : 'WhatsApp Checkout'}</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Header */}
      <div className="border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
            {isHindi ? 'प्रत्यक्ष आयुर्वेदिक ऑर्डर' : 'Direct Ayurvedic Ordering'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
            {isHindi ? 'व्हाट्सएप चेकआउट' : 'WhatsApp Checkout'}
          </h1>
          <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1">
            {isHindi ? (
              <>
                आधिकारिक व्हाट्सएप चैनल: <strong className="text-[#293B27] dark:text-[#87E64C]">{WHATSAPP_PHONE_DISPLAY}</strong> • किसी ऑनलाइन पेमेंट गेटवे की आवश्यकता नहीं।
              </>
            ) : (
              <>
                Official WhatsApp Channel: <strong className="text-[#293B27] dark:text-[#87E64C]">{WHATSAPP_PHONE_DISPLAY}</strong> • No online payment gateway required.
              </>
            )}
          </p>
        </div>
        {!hasOpenedWhatsApp && (
          <button
            onClick={() => navigate('/cart')}
            className="text-xs text-[#293B27] dark:text-[#87E64C] hover:underline flex items-center gap-1 self-start sm:self-auto cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isHindi ? 'बैग पर वापस जाएं' : 'Return to Bag'}</span>
          </button>
        )}
      </div>

      {/* POST-CLICK WHATSAPP GUIDANCE SCREEN */}
      {hasOpenedWhatsApp ? (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#242424] border-2 border-[#87E64C]/60 shadow-lg space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#87E64C]/20 border border-[#87E64C]/40 flex items-center justify-center text-[#293B27] dark:text-[#87E64C] mx-auto animate-pulse">
              <WhatsAppIcon className="w-8 h-8 text-[#293B27] dark:text-[#87E64C]" />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[#F7FEF0] dark:bg-[#1E1E1E] text-[#293B27] dark:text-[#87E64C] text-[11px] font-bold uppercase tracking-wider border border-[#E2EBDC] dark:border-[#3A3A3A]">
                {isHindi ? 'चरण 2 / 2: व्हाट्सएप में पुष्टि करें' : 'Step 2 of 2: Confirm in WhatsApp'}
              </span>
              <h2 className="text-2xl font-serif font-bold text-[#1F1F1F] dark:text-white">
                {isHindi ? 'व्हाट्सएप नई विंडो में खुल गया है!' : 'WhatsApp Opened in New Window!'}
              </h2>
              <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] max-w-lg mx-auto leading-relaxed">
                {isHindi
                  ? 'हमने आपके डिलीवरी पते और उत्पाद चयनों के साथ आपका ऑर्डर तैयार कर दिया है।'
                  : 'We have generated your order with your delivery address and product selections.'}
              </p>
            </div>

            {/* Crucial Instructions Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-left space-y-3">
              <div className="flex items-center gap-2 font-bold text-amber-950 dark:text-amber-200 text-xs sm:text-sm">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{isHindi ? 'महत्वपूर्ण: व्हाट्सएप में "भेजें" (➤) बटन दबाएं' : 'IMPORTANT: Press the "Send" (➤) Button in WhatsApp'}</span>
              </div>
              <ul className="text-xs text-amber-900 dark:text-amber-300 space-y-1.5 list-disc pl-5 leading-relaxed">
                <li>
                  {isHindi
                    ? 'आपका ऑर्डर तब तक पूरा नहीं माना जाता जब तक आप व्हाट्सएप चैट में "भेजें" (Send) नहीं दबाते।'
                    : 'Your order is not finalized until you press Send in the WhatsApp chat.'}
                </li>
                <li>
                  {isHindi
                    ? `हमारी आयुर्वेदिक टीम (${WHATSAPP_PHONE_DISPLAY}) आपके उत्पादों की समीक्षा करेगी और डिलीवरी समय की पुष्टि करेगी।`
                    : `Our Ayurvedic team at ${WHATSAPP_PHONE_DISPLAY} will review your products and confirm dispatch timeline.`}
                </li>
                <li>
                  {isHindi
                    ? 'कोई ऑनलाइन पेमेंट गेटवे नहीं: भुगतान व्यवस्था और डिलीवरी विवरण सीधे हमारी टीम के साथ चैट पर तय होते हैं।'
                    : 'No online payment gateway: Payment arrangements and delivery details are confirmed with you directly on chat.'}
                </li>
                <li>
                  {isHindi
                    ? 'आपका शॉपिंग बैग सुरक्षित रखा गया है ताकि आप कभी भी उत्पाद बदल सकें।'
                    : 'Your shopping cart has been preserved so you can return or adjust items at any time.'}
                </li>
              </ul>
            </div>

            {/* Generated Message Preview & Copy Option */}
            <div className="text-left space-y-2">
              <div className="flex items-center justify-between text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
                <span className="font-semibold text-[#1F1F1F] dark:text-white flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />
                  <span>{isHindi ? 'व्हाट्सएप पर भेजा गया प्री-फिल्ड संदेश:' : 'Pre-filled Order Message Sent to WhatsApp:'}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#293B27] dark:text-[#87E64C] hover:underline cursor-pointer"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-3 h-3 text-[#293B27] dark:text-[#87E64C]" />
                      <span>{isHindi ? 'कॉपी हो गया!' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>{isHindi ? 'टेक्स्ट कॉपी करें' : 'Copy Text'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-[#1A1A1A] border border-[#E2EBDC] dark:border-[#3A3A3A] font-mono text-[11px] text-[#293B27] dark:text-[#A0AFA0] whitespace-pre-wrap max-h-48 overflow-y-auto leading-relaxed">
                {lastGeneratedMessage}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => openWhatsAppOrder(lastGeneratedMessage)}
                className="flex-1 py-3.5 px-4 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] hover:bg-[#1f2d1e] dark:hover:bg-[#78d73d] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#87E64C] dark:text-[#1F1F1F]" />
                <span>{isHindi ? 'व्हाट्सएप चैट दोबारा खोलें' : 'Re-open WhatsApp Chat'}</span>
              </button>

              <button
                type="button"
                onClick={handleCompleteAndClear}
                className="flex-1 py-3.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
              >
                <CheckCircle className="w-4 h-4 text-[#87E64C]" />
                <span>{isHindi ? 'मैंने संदेश भेज दिया है (पूर्ण)' : 'I Have Sent the Message (Done)'}</span>
              </button>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setHasOpenedWhatsApp(false)}
                className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-[#1F1F1F] dark:hover:text-white underline cursor-pointer"
              >
                {isHindi ? '← विवरण संपादित करने या अधिक वस्तुएं जोड़ने के लिए वापस जाएं' : '← Return to Edit Details or Add More Items'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* MAIN CHECKOUT FORM & ORDER SUMMARY */
        <form onSubmit={handlePlaceOrderOnWhatsApp} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Customer & Delivery Details */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Customer Contact Information */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-sm space-y-4">
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs flex items-center justify-center font-sans font-bold">1</span>
                <span>{isHindi ? 'ग्राहक संपर्क विवरण' : 'Customer Contact Information'}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div data-error={Boolean(errors.fullName)}>
                  <label className="block text-[#1F1F1F] dark:text-white font-semibold mb-1">
                    {isHindi ? 'पूरा नाम' : 'Full Name'} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isHindi ? 'उदा. राजेश कुमार' : 'e.g. Rajesh Kumar'}
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                    }}
                    className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none ${
                      errors.fullName ? 'border-red-500 focus:border-red-500' : 'border-[#E2EBDC] dark:border-[#3A3A3A] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                  {errors.fullName && <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>}
                </div>

                <div data-error={Boolean(errors.phone)}>
                  <label className="block text-[#1F1F1F] dark:text-white font-semibold mb-1">
                    {isHindi ? 'मोबाइल नंबर (व्हाट्सएप)' : 'Mobile Number (WhatsApp)'} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder={isHindi ? '10-अंकीय मोबाइल नंबर' : '10-digit mobile number'}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                    }}
                    className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none ${
                      errors.phone ? 'border-red-500 focus:border-red-500' : 'border-[#E2EBDC] dark:border-[#3A3A3A] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
                </div>
              </div>
            </div>

            {/* Step 2: Complete Delivery Address */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-sm space-y-4">
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs flex items-center justify-center font-sans font-bold">2</span>
                <span>{isHindi ? 'भारत में डिलीवरी का पता' : 'Delivery Address in India'}</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div data-error={Boolean(errors.addressLine1)}>
                  <label className="block text-[#1F1F1F] dark:text-white font-semibold mb-1">
                    {isHindi ? 'मकान / फ्लैट नं., भवन व सड़क का पता' : 'House / Flat No., Building & Street Address'} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isHindi ? 'उदा. फ्लैट 402, ग्रीन वैली, एमजी रोड' : 'e.g. Flat 402, Green Valley Apts, MG Road'}
                    value={addressLine1}
                    onChange={(e) => {
                      setAddressLine1(e.target.value);
                      if (errors.addressLine1) setErrors((prev) => ({ ...prev, addressLine1: '' }));
                    }}
                    className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none ${
                      errors.addressLine1 ? 'border-red-500 focus:border-red-500' : 'border-[#E2EBDC] dark:border-[#3A3A3A] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                  {errors.addressLine1 && <p className="text-[11px] text-red-500 mt-1">{errors.addressLine1}</p>}
                </div>

                <div>
                  <label className="block text-[#1F1F1F] dark:text-white font-semibold mb-1">
                    {isHindi ? 'लैंडमार्क / क्षेत्र (वैकल्पिक)' : 'Landmark / Area (Optional)'}
                  </label>
                  <input
                    type="text"
                    placeholder={isHindi ? 'उदा. सिटी हॉस्पिटल के पास, सेक्टर 14' : 'Near City Hospital, Sector 14'}
                    value={addressLine2}
                    onChange={(e) => setAddressLine2(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div data-error={Boolean(errors.city)}>
                    <label className="block text-[#1F1F1F] dark:text-white font-semibold mb-1">
                      {isHindi ? 'शहर / कस्बा' : 'City / Town'} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isHindi ? 'उदा. नई दिल्ली' : 'e.g. New Delhi'}
                      value={city}
                      onChange={(e) => {
                        setCity(e.target.value);
                        if (errors.city) setErrors((prev) => ({ ...prev, city: '' }));
                      }}
                      className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none ${
                        errors.city ? 'border-red-500 focus:border-red-500' : 'border-[#E2EBDC] dark:border-[#3A3A3A] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                      }`}
                    />
                    {errors.city && <p className="text-[11px] text-red-500 mt-1">{errors.city}</p>}
                  </div>

                  <div data-error={Boolean(errors.state)}>
                    <label className="block text-[#1F1F1F] dark:text-white font-semibold mb-1">
                      {isHindi ? 'राज्य' : 'State'} <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={state}
                      onChange={(e) => {
                        setState(e.target.value);
                        if (errors.state) setErrors((prev) => ({ ...prev, state: '' }));
                      }}
                      className="w-full px-3 py-2 border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    {errors.state && <p className="text-[11px] text-red-500 mt-1">{errors.state}</p>}
                  </div>

                  <div data-error={Boolean(errors.pincode)}>
                    <label className="block text-[#1F1F1F] dark:text-white font-semibold mb-1">
                      {isHindi ? 'पिन कोड' : 'PIN Code'} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      placeholder={isHindi ? '6-अंकीय पिन' : '6-digit PIN'}
                      value={pincode}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
                        setPincode(val);
                        if (errors.pincode) setErrors((prev) => ({ ...prev, pincode: '' }));
                      }}
                      className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none ${
                        errors.pincode ? 'border-red-500 focus:border-red-500' : 'border-[#E2EBDC] dark:border-[#3A3A3A] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                      }`}
                    />
                    {errors.pincode && <p className="text-[11px] text-red-500 mt-1">{errors.pincode}</p>}
                  </div>
                </div>

                {/* Optional Order Notes */}
                <div className="pt-1">
                  <label className="block text-[#1F1F1F] dark:text-white font-semibold mb-1">
                    {isHindi ? 'विशेष ऑर्डर निर्देश / परामर्श नोट (वैकल्पिक)' : 'Special Order Notes / Instructions (Optional)'}
                  </label>
                  <textarea
                    rows={2}
                    placeholder={isHindi ? 'उदा. कृपया सुबह 10 से शाम 5 बजे के बीच डिलीवरी करें, या स्वास्थ्य संबंधी विशेष परामर्श।' : 'e.g. Please deliver between 10 AM and 5 PM, or specific health consultation concerns.'}
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] resize-none text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: WhatsApp Ordering Policy & Terms */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-sm space-y-4">
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs flex items-center justify-center font-sans font-bold">3</span>
                <span>{isHindi ? 'भुगतान एवं ऑर्डर शर्तें: केवल व्हाट्सएप' : 'Payment & Ordering Terms: WhatsApp Only'}</span>
              </h3>

              {/* Strict No COD Notice */}
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-amber-950 dark:text-amber-100">
                  <span className="bg-amber-200/80 dark:bg-amber-900/80 px-2 py-0.5 rounded text-[10px] uppercase tracking-wide">
                    {isHindi ? 'कैश ऑन डिलीवरी उपलब्ध नहीं (NO COD)' : 'NO CASH ON DELIVERY (NO COD)'}
                  </span>
                </div>
                <p className="leading-relaxed">
                  {isHindi
                    ? `सभी ऑर्डर केवल आधिकारिक व्हाट्सएप (${WHATSAPP_PHONE_DISPLAY}) द्वारा दिए जाते हैं। कोई ऑनलाइन पेमेंट गेटवे नहीं है। भुगतान व्यवस्था और प्रेषण पुष्टि सीधे हमारी ग्राहक सेवा टीम के साथ की जाती है।`
                    : `All orders are placed exclusively via WhatsApp (${WHATSAPP_PHONE_DISPLAY}). No online payment gateway is connected. Payment arrangements and dispatch confirmation are handled directly with our customer care team on WhatsApp.`}
                </p>
              </div>

              {/* Free Shipping Highlight */}
              <div className="p-3.5 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] text-xs text-[#293B27] dark:text-[#87E64C] flex items-center gap-2.5">
                <Truck className="w-4 h-4 shrink-0 text-[#293B27] dark:text-[#87E64C]" />
                <span className="text-[11px] leading-relaxed">
                  {isHindi ? (
                    <>
                      <strong>शिपिंग नियम:</strong> ₹999 या उससे अधिक के ऑर्डर पर पूरे भारत में <strong>मुफ़्त डिलीवरी</strong> उपलब्ध है। ₹999 से कम के ऑर्डर पर मानक डिलीवरी शुल्क ₹{STANDARD_SHIPPING_FEE} है।
                    </>
                  ) : (
                    <>
                      <strong>Shipping Rule:</strong> Orders of ₹999 or more enjoy <strong>Free Delivery</strong> pan-India. For orders below ₹999, standard delivery is ₹{STANDARD_SHIPPING_FEE}.
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & WhatsApp Action */}
          <div className="lg:col-span-5 space-y-4 sticky top-24">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-3">
                <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-white">
                  {isHindi
                    ? `ऑर्डर सारांश (${items.reduce((s, i) => s + i.quantity, 0)} वस्तुएं)`
                    : `Order Summary (${items.reduce((s, i) => s + i.quantity, 0)} items)`}
                </h3>
                <button
                  type="button"
                  onClick={() => navigate('/cart')}
                  className="text-[11px] text-[#293B27] dark:text-[#87E64C] hover:underline cursor-pointer"
                >
                  {isHindi ? 'बैग बदलें' : 'Edit Cart'}
                </button>
              </div>

              {/* Product Items Breakdown */}
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-center gap-3 text-xs p-2 rounded-xl bg-[#FAFDF7] dark:bg-[#1A1A1A] border border-[#E2EBDC]/60 dark:border-[#3A3A3A]">
                    <div className="w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden border border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#202020]">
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
                      <p className="font-semibold text-[#1F1F1F] dark:text-white truncate">{getProductName(product)}</p>
                      <p className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0]">{product.packSize}</p>
                      <p className="text-[11px] text-[#293B27] dark:text-[#87E64C] font-medium">
                        {isHindi ? `₹${product.price} प्रति नग` : `₹${product.price} each`}
                      </p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-md bg-white dark:bg-[#242424]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-1 hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-white cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-1.5 text-[11px] font-bold text-[#1F1F1F] dark:text-white tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-1 hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-white cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right min-w-[55px]">
                      <span className="font-bold text-[#1F1F1F] dark:text-white tabular-nums">
                        ₹{product.price * quantity}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-red-500 transition-colors p-1 cursor-pointer"
                      title={isHindi ? 'हटाएं' : 'Remove'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Price Calculations */}
              <div className="pt-3 border-t border-[#E2EBDC] dark:border-[#3A3A3A] space-y-2 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
                <div className="flex justify-between">
                  <span>{isHindi ? 'उत्पाद उप-कुल' : 'Product Subtotal'}</span>
                  <span className="text-[#1F1F1F] dark:text-white font-semibold tabular-nums">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#293B27] dark:text-[#87E64C] font-medium">
                    <span>{isHindi ? 'कूपन छूट' : 'Coupon Discount'}</span>
                    <span className="tabular-nums">-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span>{isHindi ? 'शिपिंग शुल्क' : 'Shipping Charges'}</span>
                  <span>
                    {isFreeShipping ? (
                      <span className="text-[#293B27] dark:text-[#87E64C] font-bold">
                        {isHindi ? 'मुफ़्त (₹999 या अधिक पर)' : 'FREE (Orders of ₹999 or more)'}
                      </span>
                    ) : (
                      <span className="text-[#1F1F1F] dark:text-white font-semibold">
                        {isHindi ? `₹${shippingFee} (मानक)` : `₹${shippingFee} (Standard)`}
                      </span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#1F1F1F] dark:text-white pt-2 border-t border-[#E2EBDC] dark:border-[#3A3A3A]">
                  <span>{isHindi ? 'अंतिम कुल ऑर्डर राशि' : 'Final Order Total'}</span>
                  <span className="text-xl text-[#293B27] dark:text-[#87E64C] tabular-nums font-mono">
                    ₹{total}
                  </span>
                </div>
              </div>

              {/* Terms and Medical Disclaimer Agreement */}
              <div className="pt-1" data-error={Boolean(errors.terms)}>
                <label className="flex items-start gap-2 cursor-pointer text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                  <input
                    type="checkbox"
                    checked={termsAgreed}
                    onChange={(e) => {
                      setTermsAgreed(e.target.checked);
                      if (errors.terms) setErrors((prev) => ({ ...prev, terms: '' }));
                    }}
                    className="rounded border-[#E2EBDC] text-[#293B27] focus:ring-0 mt-0.5 cursor-pointer"
                  />
                  <span>
                    {isHindi ? (
                      <>
                        मैं अपने ऑर्डर विवरण की पुष्टि करता/करती हूँ और कांतिवेदा के{' '}
                        <button
                          type="button"
                          onClick={() => navigate('/terms-and-conditions')}
                          className="text-[#293B27] dark:text-[#87E64C] underline cursor-pointer"
                        >
                          नियमों
                        </button>
                        ,{' '}
                        <button
                          type="button"
                          onClick={() => navigate('/shipping-policy')}
                          className="text-[#293B27] dark:text-[#87E64C] underline cursor-pointer"
                        >
                          शिपिंग नीति
                        </button>{' '}
                        तथा{' '}
                        <button
                          type="button"
                          onClick={() => navigate('/medical-disclaimer')}
                          className="text-[#293B27] dark:text-[#87E64C] underline font-semibold cursor-pointer"
                        >
                          चिकित्सा अस्वीकरण
                        </button>{' '}
                        से सहमत हूँ।
                      </>
                    ) : (
                      <>
                        I confirm my order details and agree to Kanti Veda's{' '}
                        <button
                          type="button"
                          onClick={() => navigate('/terms-and-conditions')}
                          className="text-[#293B27] dark:text-[#87E64C] underline cursor-pointer"
                        >
                          Terms
                        </button>
                        ,{' '}
                        <button
                          type="button"
                          onClick={() => navigate('/shipping-policy')}
                          className="text-[#293B27] dark:text-[#87E64C] underline cursor-pointer"
                        >
                          Shipping Policy
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => navigate('/medical-disclaimer')}
                          className="text-[#293B27] dark:text-[#87E64C] underline font-semibold cursor-pointer"
                        >
                          Medical Disclaimer
                        </button>
                        .
                      </>
                    )}
                  </span>
                </label>
                {errors.terms && <p className="text-[11px] text-red-500 mt-1">{errors.terms}</p>}
              </div>

              {/* PROMINENT PLACE ORDER ON WHATSAPP BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-4 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] hover:bg-[#1f2d1e] dark:hover:bg-[#78d73d] font-bold text-sm uppercase tracking-wider hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 transition-all duration-200 ease-in-out flex items-center justify-center gap-2.5 shadow-lg cursor-pointer group disabled:opacity-50"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#87E64C] dark:text-[#1F1F1F] group-hover:scale-110 transition-transform shrink-0" />
                <span>{t('cta.placeOrderWhatsApp', 'PLACE ORDER ON WHATSAPP')}</span>
              </button>

              <div className="text-center space-y-1">
                <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                  {isHindi ? 'आधिकारिक व्हाट्सएप संपर्क: ' : 'Official WhatsApp Contact: '}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-semibold text-[#293B27] dark:text-[#87E64C]"
                  >
                    {WHATSAPP_PHONE_DISPLAY}
                  </a>
                </p>
                <p className="text-[10px] text-[#5C6E5A]/80 dark:text-[#A0AFA0]/80">
                  {isHindi
                    ? 'क्लिक करने पर आपका प्री-फिल्ड ऑर्डर व्हाट्सएप में खुल जाएगा। पूरा करने के लिए "भेजें" दबाएं।'
                    : 'Clicking will open WhatsApp with your pre-filled order. Press "Send" to complete.'}
                </p>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
