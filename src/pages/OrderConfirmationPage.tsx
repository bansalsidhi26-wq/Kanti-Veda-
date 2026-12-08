import React from 'react';
import { useAccount } from '../context/AccountContext';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_INFO } from '../data/catalog';
import { BackToHome } from '../components/common/BackToHome';
import { SHIPPING_POLICY_MESSAGE, SHIPPING_LABEL_SHORT } from '../utils/shipping';
import {
  CheckCircle,
  MapPin,
  Truck,
  Phone,
  Printer,
  MessageCircle,
} from 'lucide-react';

interface OrderConfirmationPageProps {
  orderId: string;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ orderId }) => {
  const { getOrderById, orders } = useAccount();
  const { navigate } = useNavigation();

  const order = getOrderById(orderId) || orders[0];

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#1F1F1F] dark:text-white">
          Order Reference Not Found
        </h2>
        <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
          No active order details found for reference: {orderId}
        </p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="px-5 py-2.5 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold cursor-pointer"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-10 pb-16 max-w-3xl space-y-8">
      <div className="flex justify-between items-center">
        <BackToHome variant="button" />
      </div>

      {/* Success Hero Header */}
      <div className="text-center space-y-3 bg-white dark:bg-[#222422] p-8 rounded-3xl border border-[#E2FAD3] dark:border-[#343B35] shadow-sm">
        <div className="w-16 h-16 rounded-full bg-[#E2FAD3] dark:bg-[#1E2E1B] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8" />
        </div>
        <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
          Kantiveda Ayurved Order Summary
        </span>
        <h1 className="text-3xl font-serif font-bold text-[#1F1F1F] dark:text-white">
          Thank You, {order.customer.fullName}!
        </h1>
        <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] max-w-md mx-auto leading-relaxed">
          Your order summary has been recorded. Our customer care team confirms final shipping
          charges, payment instructions, and dispatch details directly via WhatsApp (
          <strong className="text-[#293B27] dark:text-[#87E64C]">{BRAND_INFO.customerCare}</strong>
          ).
        </p>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F9FFF5] dark:bg-[#191E19] border border-[#E2FAD3] dark:border-[#343B35] text-xs text-[#1F1F1F] dark:text-[#F5F5F5]">
          <span>Order Number:</span>
          <strong className="font-mono text-sm text-[#293B27] dark:text-[#87E64C]">
            {order.orderNumber}
          </strong>
        </div>
      </div>

      {/* Order Info & Location-Based Shipping Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] space-y-2">
          <div className="flex items-center gap-2 font-bold text-[#1F1F1F] dark:text-white">
            <MapPin className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
            <span>Shipping To:</span>
          </div>
          <p className="font-semibold text-[#1F1F1F] dark:text-white">
            {order.shippingAddress.fullName}
          </p>
          <p className="text-[#5C6E5A] dark:text-[#A0AFA0]">
            {order.shippingAddress.addressLine1}
            {order.shippingAddress.addressLine2 ? `, ${order.shippingAddress.addressLine2}` : ''}
          </p>
          <p className="text-[#5C6E5A] dark:text-[#A0AFA0]">
            {order.shippingAddress.city}, {order.shippingAddress.state} -{' '}
            {order.shippingAddress.pincode}
          </p>
          <p className="text-[#5C6E5A] dark:text-[#A0AFA0]">Phone: {order.shippingAddress.phone}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] space-y-2">
          <div className="flex items-center gap-2 font-bold text-[#1F1F1F] dark:text-white">
            <Truck className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
            <span>Shipping &amp; Confirmation:</span>
          </div>
          <p className="text-[#3A4D38] dark:text-[#D4E4CF] leading-relaxed">
            {SHIPPING_POLICY_MESSAGE}
          </p>
          <p className="text-[#5C6E5A] dark:text-[#A0AFA0]">
            Order Channel:{' '}
            <strong className="text-[#293B27] dark:text-[#87E64C] font-semibold">
              WhatsApp ({BRAND_INFO.customerCare})
            </strong>
          </p>
          <p className="text-[#5C6E5A] dark:text-[#A0AFA0]">
            Payment Mode: <strong className="text-[#1F1F1F] dark:text-white">Prepaid Only (No COD)</strong>
          </p>
        </div>
      </div>

      {/* Itemized Order Receipt */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#222422] border border-[#E2FAD3] dark:border-[#343B35] shadow-sm space-y-4">
        <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-white border-b border-[#E2FAD3] dark:border-[#343B35] pb-3 flex items-center justify-between">
          <span>Itemized Order Summary</span>
          <button
            type="button"
            onClick={handlePrint}
            className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-[#293B27] dark:hover:text-[#87E64C] flex items-center gap-1 font-sans cursor-pointer"
            title="Print receipt"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Summary</span>
          </button>
        </h3>

        <div className="space-y-3">
          {order.items.map(({ product, quantity, price }, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center text-xs py-1.5 border-b border-[#E2FAD3]/60 dark:border-[#343B35] last:border-0"
            >
              <div>
                <p className="font-semibold text-[#1F1F1F] dark:text-white">{product.name}</p>
                <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                  {product.packSize} · Qty: {quantity}
                </p>
              </div>
              <span className="font-bold text-[#1F1F1F] dark:text-white tabular-nums">
                ₹{Math.round(price * quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-[#E2FAD3] dark:border-[#343B35] space-y-2 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
          <div className="flex justify-between">
            <span>Product Subtotal</span>
            <span className="tabular-nums font-semibold text-[#1F1F1F] dark:text-white">
              ₹{Math.round(order.subtotal)}
            </span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[#293B27] dark:text-[#87E64C] font-medium">
              <span>Discount</span>
              <span className="tabular-nums">-₹{Math.round(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between items-center gap-2">
            <span>Shipping Charges</span>
            <span className="font-semibold text-[#293B27] dark:text-[#87E64C] text-right">
              {order.shipping > 0 ? `₹${Math.round(order.shipping)}` : SHIPPING_LABEL_SHORT}
            </span>
          </div>
          <div className="flex justify-between text-base font-bold text-[#1F1F1F] dark:text-white pt-2 border-t border-[#E2FAD3] dark:border-[#343B35]">
            <span>Product Payable Total</span>
            <span className="text-lg text-[#293B27] dark:text-[#87E64C] tabular-nums">
              ₹{Math.round(order.total)}
            </span>
          </div>
          <p className="text-[11px] leading-relaxed bg-[#F9FFF5] dark:bg-[#191E19] px-3 py-2 rounded-xl border border-[#E2FAD3] dark:border-[#2E3C2B] text-[#4A5E48] dark:text-[#B6C7B3]">
            {SHIPPING_POLICY_MESSAGE}
          </p>
        </div>
      </div>

      {/* Customer Assistance Action */}
      <div className="p-4 rounded-2xl bg-[#F9FFF5] dark:bg-[#1B221B] border border-[#E2FAD3] dark:border-[#2E3C2B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div>
          <p className="font-bold text-[#1F1F1F] dark:text-white">
            Have questions about your order?
          </p>
          <p className="text-[#5C6E5A] dark:text-[#A0AFA0]">
            Our customer support team is available via Phone and WhatsApp.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={BRAND_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-lg bg-[#87E64C] text-[#1F1F1F] font-semibold flex items-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Care</span>
          </a>
          <a
            href={`tel:${BRAND_INFO.customerCareTel}`}
            className="px-3.5 py-2 rounded-lg bg-[#293B27] text-white font-semibold flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-[#87E64C]" />
            <span>Call Care</span>
          </a>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="px-6 py-3 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider hover:bg-[#374E34] dark:hover:bg-[#77d63d] transition-colors cursor-pointer"
        >
          Continue Shopping
        </button>
        <button
          type="button"
          onClick={() => navigate('/account')}
          className="px-6 py-3 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-white dark:hover:bg-[#222422] transition-colors cursor-pointer"
        >
          View Order in My Account
        </button>
      </div>
    </div>
  );
};
