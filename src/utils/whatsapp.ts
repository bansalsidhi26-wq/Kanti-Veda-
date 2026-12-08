import { Product, CartItem } from '../data/types';
import {
  SHIPPING_POLICY_MESSAGE,
  SHIPPING_POLICY_MESSAGE_HI,
  SHIPPING_LABEL_SHORT,
  SHIPPING_LABEL_SHORT_HI,
} from './shipping';

export const WHATSAPP_NUMBER = '919896565400';
export const WHATSAPP_PHONE_DISPLAY = '+91 9896565400';
export const WHATSAPP_LINK_BASE = 'https://wa.me/919896565400';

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
 * Generates dynamically pre-filled WhatsApp message for a single product order.
 * Shipping charges are never hardcoded or invented; they depend on delivery location.
 */
export function buildSingleProductWhatsAppMessage(
  product: Product,
  quantity: number = 1,
  deliveryDetails?: DeliveryDetails
): string {
  const isHindi = deliveryDetails?.lang === 'hi';
  const unitPrice = Math.round(product.price);
  const productTotal = Math.round(unitPrice * quantity);

  const fullAddress = [
    deliveryDetails?.address,
    deliveryDetails?.city,
    deliveryDetails?.state
      ? `${deliveryDetails.state}${deliveryDetails?.pincode ? ` - ${deliveryDetails.pincode}` : ''}`
      : deliveryDetails?.pincode,
  ]
    .filter(Boolean)
    .join(', ');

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
      `• उत्पाद उप-कुल (Product Subtotal): ₹${productTotal.toLocaleString('en-IN')}`,
      `• शिपिंग शुल्क: ${SHIPPING_LABEL_SHORT_HI}`,
      `• *उत्पाद देय राशि (शिपिंग को छोड़कर): ₹${productTotal.toLocaleString('en-IN')}*`,
      `• शिपिंग नीति: ${SHIPPING_POLICY_MESSAGE_HI}`,
      '',
      ...(deliveryDetails?.notes?.trim()
        ? ['📝 *विशेष निर्देश / परामर्श नोट:*', `• ${deliveryDetails.notes.trim()}`, '']
        : []),
      '--------------------------------',
      '✅ *ऑर्डर माध्यम:* केवल आधिकारिक व्हाट्सएप (+91 9896565400)',
      'ℹ️ *सूचना:* कैश ऑन डिलीवरी (COD) उपलब्ध नहीं है। भुगतान, लागू शिपिंग शुल्क व डिलीवरी की पुष्टि हमारी टीम द्वारा सीधे की जाती है।',
      '🙏 कृपया मेरे ऑर्डर और डिलीवरी स्थान के अनुसार लागू शिपिंग शुल्क की पुष्टि करें।',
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
    `• Shipping Charges: ${SHIPPING_LABEL_SHORT}`,
    `• *PRODUCT PAYABLE TOTAL (excl. location-based shipping): ₹${productTotal.toLocaleString('en-IN')}*`,
    `• Shipping Policy: ${SHIPPING_POLICY_MESSAGE}`,
    '',
    ...(deliveryDetails?.notes?.trim()
      ? ['📝 *ORDER NOTES:*', `• ${deliveryDetails.notes.trim()}`, '']
      : []),
    '--------------------------------',
    '✅ *Order Channel:* WhatsApp Only (+91 9896565400)',
    'ℹ️ *Notice:* No Cash on Delivery. Applicable shipping charges and payment instructions are confirmed directly with our team.',
    '🙏 Please confirm my order, applicable shipping charges for my delivery location, and payment instructions.',
  ];

  return lines.join('\n');
}

/**
 * Generates dynamically pre-filled WhatsApp message for a multi-item cart order.
 * Preserves backward-compatible parameter signature while never inventing fixed shipping rates.
 */
export function buildCartWhatsAppMessage(
  items: CartItem[],
  subtotal: number,
  discount: number = 0,
  shippingOrDetails?: number | DeliveryDetails,
  maybeDetails?: DeliveryDetails
): string {
  const deliveryDetails: DeliveryDetails | undefined =
    typeof shippingOrDetails === 'number'
      ? maybeDetails
      : typeof shippingOrDetails === 'object' && shippingOrDetails !== null
        ? shippingOrDetails
        : undefined;

  const isHindi = deliveryDetails?.lang === 'hi';
  const roundedSubtotal = Math.round(subtotal);
  const roundedDiscount = Math.round(discount);
  const productPayableTotal = Math.max(0, roundedSubtotal - roundedDiscount);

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
    deliveryDetails?.state
      ? `${deliveryDetails.state}${deliveryDetails?.pincode ? ` - ${deliveryDetails.pincode}` : ''}`
      : deliveryDetails?.pincode,
  ]
    .filter(Boolean)
    .join(', ');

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
      `• शिपिंग शुल्क: ${SHIPPING_LABEL_SHORT_HI}`,
      `• *उत्पाद देय राशि (शिपिंग को छोड़कर): ₹${productPayableTotal.toLocaleString('en-IN')}*`,
      `• शिपिंग नीति: ${SHIPPING_POLICY_MESSAGE_HI}`,
      '',
      ...(deliveryDetails?.notes?.trim()
        ? ['📝 *विशेष निर्देश / परामर्श नोट:*', `• ${deliveryDetails.notes.trim()}`, '']
        : []),
      '--------------------------------',
      '✅ *ऑर्डर माध्यम:* केवल आधिकारिक व्हाट्सएप (+91 9896565400)',
      'ℹ️ *सूचना:* कैश ऑन डिलीवरी (COD) उपलब्ध नहीं है। भुगतान, लागू शिपिंग शुल्क व डिलीवरी की पुष्टि हमारी टीम द्वारा सीधे की जाती है।',
      '🙏 कृपया मेरे ऑर्डर और डिलीवरी स्थान के अनुसार लागू शिपिंग शुल्क की पुष्टि करें।',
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
    `• Shipping Charges: ${SHIPPING_LABEL_SHORT}`,
    `• *PRODUCT PAYABLE TOTAL (excl. location-based shipping): ₹${productPayableTotal.toLocaleString('en-IN')}*`,
    `• Shipping Policy: ${SHIPPING_POLICY_MESSAGE}`,
    '',
    ...(deliveryDetails?.notes?.trim()
      ? ['📝 *ORDER NOTES / SPECIAL INSTRUCTIONS:*', `• ${deliveryDetails.notes.trim()}`, '']
      : []),
    '--------------------------------',
    '✅ *Order Channel:* WhatsApp Only (+91 9896565400)',
    'ℹ️ *Notice:* No Cash on Delivery. Applicable shipping charges and payment instructions are confirmed directly with our team.',
    '🙏 Please confirm my order, applicable shipping charges for my delivery location, and payment instructions.',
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
