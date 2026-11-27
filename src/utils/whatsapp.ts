import { Product, CartItem } from '../data/types';

export const WHATSAPP_NUMBER = '9198965656400';
export const WHATSAPP_PHONE_DISPLAY = '+91 98965656400';
export const WHATSAPP_LINK_BASE = 'https://wa.me/9198965656400';
export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 60;

export interface ShippingEligibility {
  isFreeShipping: boolean;
  shippingFee: number;
  shippingLabel: string;
  orderTotalText: string;
}

export interface DeliveryDetails {
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  notes?: string;
  lang?: 'en' | 'hi';
}

/**
 * Calculates shipping eligibility per the strict rules:
 * - Cart subtotal of ₹999 or above (>= 999) qualifies for Free Shipping.
 * - Cart subtotal below ₹999 (< 999) incurs standard nominal shipping (₹60).
 * - Clearly displayed before order submission.
 */
export function getShippingEligibility(subtotal: number, isHindi = false): ShippingEligibility {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    return {
      isFreeShipping: true,
      shippingFee: 0,
      shippingLabel: isHindi ? 'मुफ़्त (₹999 या अधिक पर)' : 'FREE (Orders of ₹999 or more)',
      orderTotalText: `₹${subtotal.toLocaleString('en-IN')}`,
    };
  }

  return {
    isFreeShipping: false,
    shippingFee: STANDARD_SHIPPING_FEE,
    shippingLabel: isHindi
      ? `₹${STANDARD_SHIPPING_FEE} (मानक डिलीवरी शुल्क)`
      : `₹${STANDARD_SHIPPING_FEE} (Standard Delivery across India)`,
    orderTotalText: `₹${(subtotal + STANDARD_SHIPPING_FEE).toLocaleString('en-IN')}`,
  };
}

/**
 * Generates dynamically pre-filled WhatsApp message for a single product order.
 */
export function buildSingleProductWhatsAppMessage(
  product: Product,
  quantity: number = 1,
  deliveryDetails?: DeliveryDetails
): string {
  const isHindi = deliveryDetails?.lang === 'hi';
  const unitPrice = Math.round(product.price);
  const productTotal = Math.round(unitPrice * quantity);
  const shipping = getShippingEligibility(productTotal, isHindi);
  const finalTotal = Math.round(productTotal + shipping.shippingFee);

  const fullAddress = [
    deliveryDetails?.address,
    deliveryDetails?.city,
    deliveryDetails?.state ? `${deliveryDetails.state}${deliveryDetails?.pincode ? ` - ${deliveryDetails.pincode}` : ''}` : deliveryDetails?.pincode,
  ].filter(Boolean).join(', ');

  if (isHindi) {
    const lines = [
      '🌿 *कांतिवेदा आयुर्वेद - नया ऑर्डर* 🌿',
      '--------------------------------',
      'नमस्ते! मैं व्हाट्सएप के माध्यम से ऑर्डर करना चाहता/चाहती हूँ:',
      '',
      '👤 *ग्राहक विवरण (Customer Details):*',
      `• नाम: ${deliveryDetails?.name || 'ग्राहक'}`,
      `• मोबाइल: ${deliveryDetails?.phone || 'उपलब्ध नहीं'}`,
      '',
      '📍 *डिलीवरी का पता (Delivery Address):*',
      `• पता: ${fullAddress || 'चैट पर साझा किया जाएगा'}`,
      ...(deliveryDetails?.city ? [`• शहर: ${deliveryDetails.city}`] : []),
      ...(deliveryDetails?.state ? [`• राज्य: ${deliveryDetails.state}`] : []),
      ...(deliveryDetails?.pincode ? [`• पिन कोड: ${deliveryDetails.pincode}`] : []),
      '',
      '📦 *चयनित उत्पाद (Selected Product):*',
      `1. *${product.name}*${product.packSize ? ` (${product.packSize})` : ''}`,
      `   • मात्रा: ${quantity} × ₹${unitPrice.toLocaleString('en-IN')} = ₹${productTotal.toLocaleString('en-IN')}`,
      '',
      '💰 *बिलिंग विवरण (Billing Summary):*',
      `• उत्पाद उप-कुल (Subtotal): ₹${productTotal.toLocaleString('en-IN')}`,
      `• शिपिंग शुल्क: ${shipping.shippingLabel}`,
      `• *अंतिम कुल ऑर्डर राशि: ₹${finalTotal.toLocaleString('en-IN')}*`,
      '',
      ...(deliveryDetails?.notes?.trim() ? [
        '📝 *विशेष निर्देश / परामर्श नोट:*',
        `• ${deliveryDetails.notes.trim()}`,
        '',
      ] : []),
      '--------------------------------',
      '✅ *ऑर्डर माध्यम:* केवल आधिकारिक व्हाट्सएप (+91 98965656400)',
      'ℹ️ *सूचना:* कैश ऑन डिलीवरी (COD) उपलब्ध नहीं है। भुगतान एवं डिलीवरी का समन्वय सीधे हमारी टीम द्वारा किया जाता है।',
      '🙏 कृपया मेरे ऑर्डर की पुष्टि करें और भुगतान विवरण साझा करें।',
    ];
    return lines.join('\n');
  }

  const lines = [
    '🌿 *KANTI VEDA - NEW ORDER* 🌿',
    '--------------------------------',
    'Namaste! I would like to place an order via WhatsApp:',
    '',
    '👤 *CUSTOMER DETAILS:*',
    `• Name: ${deliveryDetails?.name || 'Customer'}`,
    `• Mobile: ${deliveryDetails?.phone || 'Not provided'}`,
    '',
    '📍 *DELIVERY ADDRESS:*',
    `• Address: ${fullAddress || 'To be shared on chat'}`,
    ...(deliveryDetails?.city ? [`• City: ${deliveryDetails.city}`] : []),
    ...(deliveryDetails?.state ? [`• State: ${deliveryDetails.state}`] : []),
    ...(deliveryDetails?.pincode ? [`• PIN Code: ${deliveryDetails.pincode}`] : []),
    '',
    '📦 *SELECTED PRODUCT:*',
    `1. *${product.name}*${product.packSize ? ` (${product.packSize})` : ''}`,
    `   • Qty: ${quantity} × ₹${unitPrice.toLocaleString('en-IN')} = ₹${productTotal.toLocaleString('en-IN')}`,
    '',
    '💰 *BILLING SUMMARY:*',
    `• Product Subtotal: ₹${productTotal.toLocaleString('en-IN')}`,
    `• Shipping: ${shipping.shippingLabel}`,
    `• *FINAL ORDER TOTAL: ₹${finalTotal.toLocaleString('en-IN')}*`,
    '',
    ...(deliveryDetails?.notes?.trim() ? [
      '📝 *ORDER NOTES:*',
      `• ${deliveryDetails.notes.trim()}`,
      '',
    ] : []),
    '--------------------------------',
    '✅ *Order Channel:* WhatsApp Only (+91 98965656400)',
    'ℹ️ *Notice:* No Cash on Delivery. Payment & dispatch arrangements are confirmed directly with our team.',
    '🙏 Please confirm my order and share payment instructions.',
  ];

  return lines.join('\n');
}

/**
 * Generates dynamically pre-filled WhatsApp message for a multi-item cart order.
 * Accepts optional shippingFee and deliveryDetails while maintaining backward compatibility.
 */
export function buildCartWhatsAppMessage(
  items: CartItem[],
  subtotal: number,
  discount: number = 0,
  shippingOrDetails?: number | DeliveryDetails,
  maybeDetails?: DeliveryDetails
): string {
  let shippingFee = 0;
  let deliveryDetails: DeliveryDetails | undefined = undefined;

  if (typeof shippingOrDetails === 'number') {
    shippingFee = shippingOrDetails;
    deliveryDetails = maybeDetails;
  } else if (typeof shippingOrDetails === 'object' && shippingOrDetails !== null) {
    deliveryDetails = shippingOrDetails;
    const isFree = (subtotal - discount) >= FREE_SHIPPING_THRESHOLD;
    shippingFee = isFree ? 0 : STANDARD_SHIPPING_FEE;
  } else {
    const isFree = (subtotal - discount) >= FREE_SHIPPING_THRESHOLD;
    shippingFee = isFree ? 0 : STANDARD_SHIPPING_FEE;
  }

  const isHindi = deliveryDetails?.lang === 'hi';
  const roundedSubtotal = Math.round(subtotal);
  const roundedDiscount = Math.round(discount);
  const finalSubtotal = Math.max(0, roundedSubtotal - roundedDiscount);
  const isFree = finalSubtotal >= FREE_SHIPPING_THRESHOLD;
  const computedShippingFee = isFree ? 0 : Math.round(shippingFee > 0 ? shippingFee : STANDARD_SHIPPING_FEE);
  const finalTotal = Math.round(finalSubtotal + (finalSubtotal > 0 ? computedShippingFee : 0));

  const productLines = items.map((item, index) => {
    const unitPrice = Math.round(item.product.price);
    const itemTotal = Math.round(unitPrice * item.quantity);
    const pack = item.product.packSize ? ` (${item.product.packSize})` : '';
    const qtyLabel = isHindi ? 'मात्रा' : 'Qty';
    return `${index + 1}. *${item.product.name}*${pack}\n   • ${qtyLabel}: ${item.quantity} × ₹${unitPrice.toLocaleString('en-IN')} = ₹${itemTotal.toLocaleString('en-IN')}`;
  });

  const fullAddress = [
    deliveryDetails?.address,
    deliveryDetails?.city,
    deliveryDetails?.state ? `${deliveryDetails.state}${deliveryDetails?.pincode ? ` - ${deliveryDetails.pincode}` : ''}` : deliveryDetails?.pincode,
  ].filter(Boolean).join(', ');

  if (isHindi) {
    const lines = [
      '🌿 *कांतिवेदा आयुर्वेद - नया ऑर्डर* 🌿',
      '--------------------------------',
      'नमस्ते! मैं व्हाट्सएप के माध्यम से ऑर्डर करना चाहता/चाहती हूँ:',
      '',
      '👤 *ग्राहक विवरण (Customer Details):*',
      `• नाम: ${deliveryDetails?.name || 'ग्राहक'}`,
      `• मोबाइल: ${deliveryDetails?.phone || 'उपलब्ध नहीं'}`,
      '',
      '📍 *डिलीवरी का पता (Delivery Address):*',
      `• पता: ${fullAddress || 'चैट पर साझा किया जाएगा'}`,
      ...(deliveryDetails?.city ? [`• शहर: ${deliveryDetails.city}`] : []),
      ...(deliveryDetails?.state ? [`• राज्य: ${deliveryDetails.state}`] : []),
      ...(deliveryDetails?.pincode ? [`• पिन कोड: ${deliveryDetails.pincode}`] : []),
      '',
      '📦 *चयनित उत्पाद (Selected Products):*',
      ...productLines,
      '',
      '💰 *बिलिंग विवरण (Billing Summary):*',
      `• उप-कुल (Subtotal, ${items.reduce((s, i) => s + i.quantity, 0)} उत्पाद): ₹${roundedSubtotal.toLocaleString('en-IN')}`,
      ...(roundedDiscount > 0 ? [`• कूपन छूट: -₹${roundedDiscount.toLocaleString('en-IN')}`] : []),
      `• शिपिंग शुल्क: ${isFree ? 'मुफ़्त (₹999 या अधिक के ऑर्डर पर)' : `₹${computedShippingFee.toLocaleString('en-IN')} (मानक डिलीवरी शुल्क)`}`,
      `• *अंतिम कुल ऑर्डर राशि: ₹${finalTotal.toLocaleString('en-IN')}*`,
      '',
      ...(deliveryDetails?.notes?.trim() ? [
        '📝 *विशेष निर्देश / परामर्श नोट:*',
        `• ${deliveryDetails.notes.trim()}`,
        '',
      ] : []),
      '--------------------------------',
      '✅ *ऑर्डर माध्यम:* केवल आधिकारिक व्हाट्सएप (+91 98965656400)',
      'ℹ️ *सूचना:* कैश ऑन डिलीवरी (COD) उपलब्ध नहीं है। भुगतान एवं डिलीवरी का समन्वय सीधे हमारी टीम द्वारा किया जाता है।',
      '🙏 कृपया मेरे ऑर्डर की पुष्टि करें और भुगतान विवरण साझा करें।',
    ];
    return lines.join('\n');
  }

  const lines = [
    '🌿 *KANTI VEDA - NEW ORDER* 🌿',
    '--------------------------------',
    'Namaste! I would like to place an order via WhatsApp:',
    '',
    '👤 *CUSTOMER DETAILS:*',
    `• Name: ${deliveryDetails?.name || 'Customer'}`,
    `• Mobile: ${deliveryDetails?.phone || 'Not provided'}`,
    '',
    '📍 *DELIVERY ADDRESS:*',
    `• Address: ${fullAddress || 'To be shared on chat'}`,
    ...(deliveryDetails?.city ? [`• City: ${deliveryDetails.city}`] : []),
    ...(deliveryDetails?.state ? [`• State: ${deliveryDetails.state}`] : []),
    ...(deliveryDetails?.pincode ? [`• PIN Code: ${deliveryDetails.pincode}`] : []),
    '',
    '📦 *SELECTED PRODUCTS:*',
    ...productLines,
    '',
    '💰 *BILLING SUMMARY:*',
    `• Subtotal (${items.reduce((s, i) => s + i.quantity, 0)} items): ₹${roundedSubtotal.toLocaleString('en-IN')}`,
    ...(roundedDiscount > 0 ? [`• Coupon Discount: -₹${roundedDiscount.toLocaleString('en-IN')}`] : []),
    `• Shipping Charges: ${isFree ? 'FREE (Orders of ₹999 or more)' : `₹${computedShippingFee.toLocaleString('en-IN')} (Standard Delivery)`}`,
    `• *FINAL ORDER TOTAL: ₹${finalTotal.toLocaleString('en-IN')}*`,
    '',
    ...(deliveryDetails?.notes?.trim() ? [
      '📝 *ORDER NOTES / SPECIAL INSTRUCTIONS:*',
      `• ${deliveryDetails.notes.trim()}`,
      '',
    ] : []),
    '--------------------------------',
    '✅ *Order Channel:* WhatsApp Only (+91 98965656400)',
    'ℹ️ *Notice:* No Cash on Delivery. Payment & dispatch arrangements are confirmed directly with our team.',
    '🙏 Please confirm my order and share payment instructions.',
  ];

  return lines.join('\n');
}

/**
 * Builds the complete WhatsApp direct URL with encoded prefilled text.
 */
export function getWhatsAppOrderUrl(message: string): string {
  return `${WHATSAPP_LINK_BASE}?text=${encodeURIComponent(message)}`;
}

/**
 * Opens WhatsApp order link in a new tab safely.
 */
export function openWhatsAppOrder(message: string): void {
  const url = getWhatsAppOrderUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}

