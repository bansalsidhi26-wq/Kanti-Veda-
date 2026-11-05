import { Product, CartItem } from '../data/types';

export const WHATSAPP_NUMBER = '9198965656400';
export const WHATSAPP_PHONE_DISPLAY = '+91 98965656400';
export const WHATSAPP_LINK_BASE = 'https://wa.me/9198965656400';
export const FREE_SHIPPING_THRESHOLD = 1000;

export interface ShippingEligibility {
  isFreeShipping: boolean;
  shippingLabel: string;
  orderTotalText: string;
}

/**
 * Calculates shipping eligibility per the strict rules:
 * - Product subtotal strictly GREATER than ₹1,000 (> 1000) qualifies for Free Shipping.
 * - Orders of exactly ₹1,000 or less (<= 1000) do not qualify.
 * - For orders that do not qualify: "Shipping charges will be confirmed by our team on WhatsApp."
 * - No invented shipping rates or delivery timelines.
 */
export function getShippingEligibility(subtotal: number): ShippingEligibility {
  if (subtotal > FREE_SHIPPING_THRESHOLD) {
    return {
      isFreeShipping: true,
      shippingLabel: 'Free Shipping',
      orderTotalText: `₹${subtotal.toLocaleString('en-IN')}`,
    };
  }

  return {
    isFreeShipping: false,
    shippingLabel: 'Shipping charges will be confirmed by our team on WhatsApp',
    orderTotalText: `₹${subtotal.toLocaleString('en-IN')} (Shipping charges will be confirmed by our team on WhatsApp)`,
  };
}

/**
 * Generates dynamically pre-filled WhatsApp message for a single product order.
 */
export function buildSingleProductWhatsAppMessage(
  product: Product,
  quantity: number = 1,
  deliveryDetails?: {
    name?: string;
    phone?: string;
    address?: string;
    pincode?: string;
  }
): string {
  const productTotal = product.price * quantity;
  const shipping = getShippingEligibility(productTotal);

  const lines = [
    'Hello Kanti Veda! I would like to place an order.',
    '',
    `Product: ${product.name}${product.packSize ? ` (${product.packSize})` : ''}`,
    `Quantity: ${quantity}`,
    `Product Total: ₹${productTotal.toLocaleString('en-IN')}`,
    `Shipping: ${shipping.shippingLabel}`,
    `Order Total: ${shipping.orderTotalText}`,
    '',
    'Please assist me with confirming my order.',
    '',
    'Delivery Details:',
    `Name: ${deliveryDetails?.name || ''}`,
    `Phone: ${deliveryDetails?.phone || ''}`,
    `Delivery Address: ${deliveryDetails?.address || ''}`,
    `Postal Pincode: ${deliveryDetails?.pincode || ''}`,
  ];

  return lines.join('\n');
}

/**
 * Generates dynamically pre-filled WhatsApp message for a multi-item cart order.
 */
export function buildCartWhatsAppMessage(
  items: CartItem[],
  subtotal: number,
  discount: number = 0,
  deliveryDetails?: {
    name?: string;
    phone?: string;
    address?: string;
    pincode?: string;
  }
): string {
  const finalSubtotal = Math.max(0, subtotal - discount);
  const shipping = getShippingEligibility(finalSubtotal);

  const productLines = items.map(
    (item, index) =>
      `${index + 1}. ${item.product.name}${item.product.packSize ? ` (${item.product.packSize})` : ''} - Qty: ${item.quantity} - ₹${(
        item.product.price * item.quantity
      ).toLocaleString('en-IN')}`
  );

  const lines = [
    'Hello Kanti Veda! I would like to place an order.',
    '',
    'Products:',
    ...productLines,
    '',
    `Product Total: ₹${subtotal.toLocaleString('en-IN')}`,
    ...(discount > 0 ? [`Discount: -₹${discount.toLocaleString('en-IN')}`, `Subtotal: ₹${finalSubtotal.toLocaleString('en-IN')}`] : []),
    `Shipping: ${shipping.shippingLabel}`,
    `Order Total: ${shipping.orderTotalText}`,
    '',
    'Please assist me with confirming my order.',
    '',
    'Delivery Details:',
    `Name: ${deliveryDetails?.name || ''}`,
    `Phone: ${deliveryDetails?.phone || ''}`,
    `Delivery Address: ${deliveryDetails?.address || ''}`,
    `Postal Pincode: ${deliveryDetails?.pincode || ''}`,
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
