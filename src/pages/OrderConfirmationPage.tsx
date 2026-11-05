import React from 'react';
import { useAccount } from '../context/AccountContext';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_INFO } from '../data/catalog';
import { BackToHome } from '../components/common/BackToHome';
import { 
  CheckCircle, 
  Package, 
  MapPin, 
  Calendar, 
  Phone, 
  ArrowRight, 
  Printer, 
  MessageCircle 
} from 'lucide-react';

interface OrderConfirmationPageProps {
  orderId: string;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ orderId }) => {
  const { getOrderById, orders } = useAccount();
  const { navigate } = useNavigation();

  // Find order or fallback to most recent
  const order = getOrderById(orderId) || orders[0];

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#1F1F1F]">Order Reference Not Found</h2>
        <p className="text-xs text-[#5C6E5A]">No active order details found for reference: {orderId}</p>
        <button
          onClick={() => navigate('/shop')}
          className="px-5 py-2.5 rounded-lg bg-[#293B27] text-white text-xs font-semibold"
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
      <div className="text-center space-y-3 bg-white p-8 rounded-3xl border border-[#E2EBDC] shadow-sm">
        <div className="w-16 h-16 rounded-full bg-[#87E64C]/25 text-[#293B27] flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8 text-[#293B27]" />
        </div>
        <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27]">
          Kantiveda Ayurved Order Confirmation
        </span>
        <h1 className="text-3xl font-serif font-bold text-[#1F1F1F]">
          Thank You, {order.customer.fullName}!
        </h1>
        <p className="text-xs sm:text-sm text-[#5C6E5A] max-w-md mx-auto leading-relaxed">
          Your order has been recorded and is now <strong className="text-[#293B27]">Confirmed - Preparing Shipment</strong> at our Ayurvedic warehouse.
        </p>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F7FEF0] border border-[#E2EBDC] text-xs text-[#1F1F1F]">
          <span>Order Number:</span>
          <strong className="font-mono text-sm text-[#293B27]">{order.orderNumber}</strong>
        </div>
      </div>

      {/* Order Info & Delivery Timeline Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="p-5 rounded-2xl bg-white border border-[#E2EBDC] space-y-2">
          <div className="flex items-center gap-2 font-bold text-[#1F1F1F]">
            <MapPin className="w-4 h-4 text-[#293B27]" />
            <span>Shipping To:</span>
          </div>
          <p className="font-semibold text-[#1F1F1F]">{order.shippingAddress.fullName}</p>
          <p className="text-[#5C6E5A]">
            {order.shippingAddress.addressLine1}
            {order.shippingAddress.addressLine2 ? `, ${order.shippingAddress.addressLine2}` : ''}
          </p>
          <p className="text-[#5C6E5A]">
            {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
          </p>
          <p className="text-[#5C6E5A]">Phone: {order.shippingAddress.phone}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E2EBDC] space-y-2">
          <div className="flex items-center gap-2 font-bold text-[#1F1F1F]">
            <Calendar className="w-4 h-4 text-[#293B27]" />
            <span>Estimated Delivery:</span>
          </div>
          <p className="text-[#1F1F1F] font-semibold">3 to 7 Business Days</p>
          <p className="text-[#5C6E5A]">
            Order Channel: <strong className="text-[#293B27] font-semibold">WhatsApp (+91 98965656400)</strong>
          </p>
          <p className="text-[#5C6E5A]">
            A confirmation receipt was sent to <strong className="text-[#1F1F1F]">{order.customer.email}</strong>
          </p>
        </div>
      </div>

      {/* Itemized Order Receipt */}
      <div className="p-6 rounded-2xl bg-white border border-[#E2EBDC] shadow-sm space-y-4">
        <h3 className="text-base font-serif font-bold text-[#1F1F1F] border-b border-[#E2EBDC] pb-3 flex items-center justify-between">
          <span>Itemized Receipt</span>
          <button
            onClick={handlePrint}
            className="text-xs text-[#5C6E5A] hover:text-[#293B27] flex items-center gap-1 font-sans"
            title="Print receipt"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Invoice</span>
          </button>
        </h3>

        <div className="space-y-3">
          {order.items.map(({ product, quantity, price }, idx) => (
            <div key={idx} className="flex justify-between items-center text-xs py-1 border-b border-[#E2EBDC]/60 last:border-0">
              <div>
                <p className="font-semibold text-[#1F1F1F]">{product.name}</p>
                <p className="text-[11px] text-[#5C6E5A]">{product.packSize} · Qty: {quantity}</p>
              </div>
              <span className="font-bold text-[#1F1F1F] tabular-nums">
                ₹{price * quantity}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-[#E2EBDC] space-y-1.5 text-xs text-[#5C6E5A]">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="tabular-nums">₹{order.subtotal}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[#293B27] font-medium">
              <span>Discount</span>
              <span className="tabular-nums">-₹{order.discount}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="tabular-nums">{order.shipping === 0 ? 'FREE' : `₹${order.shipping}`}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-[#1F1F1F] pt-2 border-t border-[#E2EBDC]">
            <span>Total Amount</span>
            <span className="text-lg text-[#293B27] tabular-nums">₹{order.total}</span>
          </div>
        </div>
      </div>

      {/* Customer Assistance Action */}
      <div className="p-4 rounded-2xl bg-[#F7FEF0] border border-[#E2EBDC] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div>
          <p className="font-bold text-[#1F1F1F]">Have questions about your order?</p>
          <p className="text-[#5C6E5A]">Our customer support team is available via Phone and WhatsApp.</p>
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
          onClick={() => navigate('/shop')}
          className="px-6 py-3 rounded-xl bg-[#293B27] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#374E34] transition-colors"
        >
          Continue Shopping
        </button>
        <button
          onClick={() => navigate('/account')}
          className="px-6 py-3 rounded-xl border border-[#293B27] text-[#293B27] text-xs font-semibold hover:bg-white transition-colors"
        >
          View Order in My Account
        </button>
      </div>
    </div>
  );
};
