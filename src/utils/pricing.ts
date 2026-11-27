/**
 * Centralized pricing & discount calculation utilities for Kanti Veda.
 * Ensures consistent automatic discount calculation and whole-rupee rounding
 * across the storefront, cart, WhatsApp checkout, Admin Panel, and backend API.
 *
 * Formula: Final Selling Price = Math.round(Original Price * (1 - Discount Percentage / 100))
 * Rounding rule: standard nearest-rupee rounding (.50 and above rounds up, below .50 rounds down).
 * Decimal values are never stored or displayed.
 */

export function calculateFinalPrice(originalPrice: number, discountPercentage: number = 15): number {
  const mrp = Math.max(0, Number(originalPrice) || 0);
  const discount = Math.min(100, Math.max(0, Number(discountPercentage) || 0));
  return Math.round(mrp * (1 - discount / 100));
}

export function getEffectiveDiscountPercentage(
  mrp: number,
  price: number,
  explicitDiscount?: number
): number {
  if (typeof explicitDiscount === 'number' && !Number.isNaN(explicitDiscount)) {
    return Math.min(100, Math.max(0, Math.round(explicitDiscount)));
  }
  const safeMrp = Math.max(0, Number(mrp) || 0);
  const safePrice = Math.max(0, Number(price) || 0);
  if (safeMrp > 0 && safeMrp > safePrice) {
    return Math.round(((safeMrp - safePrice) / safeMrp) * 100);
  }
  return 0;
}

export function formatWholeRupee(amount: number): string {
  const rounded = Math.round(Number(amount) || 0);
  return `₹${rounded}`;
}
