import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_INFO } from '../data/catalog';
import { BackToHome } from '../components/common/BackToHome';
import { ShieldAlert, ChevronRight, FileText, Lock, Truck, RefreshCw } from 'lucide-react';

interface LegalPageProps {
  type: 'disclaimer' | 'privacy' | 'terms' | 'shipping' | 'return';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const { navigate } = useNavigation();

  const configs = {
    disclaimer: {
      title: 'Official Ayurvedic Healthcare & Medical Disclaimer',
      badge: 'Mandatory Compliance & Customer Safety',
      icon: ShieldAlert,
    },
    privacy: {
      title: 'Privacy Policy',
      badge: 'Data Protection & Transparency',
      icon: Lock,
    },
    terms: {
      title: 'Terms & Conditions',
      badge: 'E-Commerce Agreement',
      icon: FileText,
    },
    shipping: {
      title: 'Shipping & Delivery Policy',
      badge: 'Dispatch & Transit Standards',
      icon: Truck,
    },
    return: {
      title: 'Return, Replacement & Refund Policy',
      badge: 'Fair Customer Assurance',
      icon: RefreshCw,
    },
  }[type];

  const Icon = configs.icon;

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8 max-w-4xl">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27]">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA]" />
          <span className="text-[#1F1F1F] font-semibold">{configs.title}</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Header */}
      <div className="border-b border-[#E2EBDC] pb-6 space-y-2">
        <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27]">
          {configs.badge}
        </span>
        <h1 className="text-3xl font-serif font-bold text-[#1F1F1F]">
          {configs.title}
        </h1>
        <p className="text-xs text-[#5C6E5A]">
          Official documentation for Kantiveda Ayurved (“Kanti Veda”). Last updated: October 2026.
        </p>
      </div>

      {/* Content by Type */}
      <div className="p-8 rounded-3xl bg-white border border-[#E2EBDC] shadow-sm space-y-6 text-xs text-[#1F1F1F] leading-relaxed">
        {type === 'disclaimer' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-xs font-bold mb-1">Notice to All Customers:</strong>
                <span>
                  The information provided on this website is for educational and informational purposes only. It is not intended to substitute for the diagnosis, treatment, or professional medical advice of a qualified physician or registered Ayurvedic doctor (B.A.M.S.).
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">1. Informational & Educational Nature</h3>
              <p className="text-[#5C6E5A]">
                All content published on this website—including articles, product descriptions, ingredient spotlights, traditional terminology, dosage suggestions, and FAQs—is curated strictly for educational wellness purposes. None of the statements on this website are intended as individual clinical diagnoses or prescriptions.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">2. No Substitute for Professional Medical Advice</h3>
              <p className="text-[#5C6E5A]">
                You should never disregard qualified medical advice or delay seeking professional medical treatment because of something you have read on this website. Always consult a licensed B.A.M.S. doctor or healthcare practitioner prior to beginning any dietary, herbal, or healthcare regimen.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">3. Risks of Self-Medication & Prescription Interactions</h3>
              <p className="text-[#5C6E5A]">
                Self-medication carries inherent health risks. Individuals diagnosed with medical conditions—including but not limited to Diabetes Mellitus, cardiovascular hypertension, renal dysfunction, or chronic metabolic disorders—and individuals currently taking prescribed allopathic medicines must not alter, reduce, or stop their prescribed medication without explicit physician approval.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">4. Disease Prevention & Treatment Claims</h3>
              <p className="text-[#5C6E5A]">
                Kanti Veda products are classical and proprietary Ayurvedic wellness supplements. Unless specific claims have been formally authorized under applicable regulatory guidelines, our formulations are not represented as diagnosing, treating, curing, or preventing any specific disease or medical condition.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">5. Pregnant, Nursing & Vulnerable Individuals</h3>
              <p className="text-[#5C6E5A]">
                Pregnant women, nursing mothers, individuals under 18 years of age, or persons with known hypersensitivity to specific botanicals must seek qualified professional medical guidance prior to taking any internal Ayurvedic preparation.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">6. No Doctor-Patient Relationship Established</h3>
              <p className="text-[#5C6E5A]">
                Your use of this website, purchase of products, or communication with our customer service team does not create or constitute a doctor-patient relationship.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">7. Visual Representation & Product Variations</h3>
              <p className="text-[#5C6E5A]">
                Because our products utilize natural herbs and classical extracts, natural variations in color, taste, texture, and aroma may occur between batches without impacting botanical quality. Product packaging illustrations and representations are subject to change.
              </p>
            </div>
          </div>
        )}

        {type === 'privacy' && (
          <div className="space-y-5">
            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">1. Information We Collect</h3>
            <p className="text-[#5C6E5A]">
              We collect customer information necessary to process orders, deliver shipments, and provide customer support. This includes your name, delivery address, phone number, email address, and order history.
            </p>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">2. How We Use Your Information</h3>
            <p className="text-[#5C6E5A]">
              Information is used exclusively for order fulfillment, shipment tracking communications, responding to customer care inquiries, and sending optional newsletter updates when explicitly opted in. We never sell, rent, or trade customer data to third-party marketing brokers.
            </p>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">3. Data Security</h3>
            <p className="text-[#5C6E5A]">
              Customer information is stored in secure environments. Sensitive payment credentials are handled exclusively through verified banking gateways and are never stored in plaintext on our web applet servers.
            </p>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">4. Contact Regarding Privacy</h3>
            <p className="text-[#5C6E5A]">
              For privacy queries or requests to update or delete your profile data, email our compliance team at <strong>{BRAND_INFO.email}</strong>.
            </p>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-5">
            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">1. Acceptance of Agreement</h3>
            <p className="text-[#5C6E5A]">
              By accessing, browsing, or placing an order on Kanti Veda (Kantiveda Ayurved), you agree to be bound by these Terms and Conditions and our associated policies.
            </p>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">2. Catalog Accuracy & Pricing</h3>
            <p className="text-[#5C6E5A]">
              Prices, product descriptions, and stock quantities are subject to verification. We reserve the right to correct typographical errors, update product information, or cancel orders placed with inaccurate pricing.
            </p>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">3. User Responsibilities</h3>
            <p className="text-[#5C6E5A]">
              Customers agree to provide accurate, complete shipping information. You are responsible for maintaining the confidentiality of your customer account credentials.
            </p>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">4. Intellectual Property</h3>
            <p className="text-[#5C6E5A]">
              The trademarks “Kanti Veda”, “Kantiveda Ayurved”, and the tagline “Ayurved Ka Anmol Khazana”, as well as website editorial text, graphics, and layout designs, are protected by applicable intellectual property rights.
            </p>
          </div>
        )}

        {type === 'shipping' && (
          <div className="space-y-5">
            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">1. Shipping Coverage & Rates</h3>
            <p className="text-[#5C6E5A]">
              We ship to serviceable pincodes across India. All orders with an eligible product subtotal <strong>greater than ₹1,000</strong> qualify for Free Shipping. For orders of exactly ₹1,000 or less, shipping charges will be confirmed by our team on WhatsApp (+91 98965656400). Please note: <strong>No Cash on Delivery (No COD)</strong> is accepted; all orders and payment arrangements are confirmed directly with our team on WhatsApp.
            </p>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">2. Dispatch Timelines</h3>
            <p className="text-[#5C6E5A]">
              Orders are typically dispatched from our Ayurvedic warehouse facility within 24–48 working hours (excluding Sundays and national holidays).
            </p>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">3. Transit & Estimated Delivery</h3>
            <p className="text-[#5C6E5A]">
              Standard delivery takes approximately 3 to 7 business days, depending on destination distance, regional transit infrastructure, and courier schedules.
            </p>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">4. Tracking & Courier Updates</h3>
            <p className="text-[#5C6E5A]">
              Once your shipment is dispatched, courier tracking information is sent to your registered email and mobile number. For delivery inquiries, contact customer support at <strong>{BRAND_INFO.customerCare}</strong>.
            </p>
          </div>
        )}

        {type === 'return' && (
          <div className="space-y-5">
            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">1. Return Eligibility</h3>
            <p className="text-[#5C6E5A]">
              Because our products are healthcare and personal wellness formulations, opened or consumed products cannot be returned for hygiene and safety reasons. We accept returns or replacements exclusively for:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-[#5C6E5A]">
              <li>Products received in damaged, broken, or tampered outer condition.</li>
              <li>Incorrect products delivered that do not match the confirmed order receipt.</li>
              <li>Products with manufacturing defects in their original unsealed packaging.</li>
            </ul>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">2. Notification Window</h3>
            <p className="text-[#5C6E5A]">
              Damage or delivery discrepancies must be reported to our customer care team within <strong>7 days</strong> of verified delivery with photographic evidence.
            </p>

            <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">3. Refund Processing</h3>
            <p className="text-[#5C6E5A]">
              Approved refunds are credited to the customer’s original payment method or bank account within 5–7 business days following receipt and inspection of the returned parcel.
            </p>
          </div>
        )}
      </div>

      {/* Quick Policy Navigator */}
      <div className="pt-4 border-t border-[#E2EBDC] flex flex-wrap gap-2 text-xs">
        <span className="text-[#5C6E5A] mr-2 py-1 font-semibold">Other Policies:</span>
        <button
          onClick={() => navigate('/medical-disclaimer')}
          className={`px-3 py-1 rounded-lg border ${
            type === 'disclaimer'
              ? 'bg-[#293B27] text-white font-semibold'
              : 'bg-white text-[#1F1F1F] hover:bg-[#F2F9EC]'
          }`}
        >
          Medical Disclaimer
        </button>
        <button
          onClick={() => navigate('/privacy-policy')}
          className={`px-3 py-1 rounded-lg border ${
            type === 'privacy'
              ? 'bg-[#293B27] text-white font-semibold'
              : 'bg-white text-[#1F1F1F] hover:bg-[#F2F9EC]'
          }`}
        >
          Privacy Policy
        </button>
        <button
          onClick={() => navigate('/terms-and-conditions')}
          className={`px-3 py-1 rounded-lg border ${
            type === 'terms'
              ? 'bg-[#293B27] text-white font-semibold'
              : 'bg-white text-[#1F1F1F] hover:bg-[#F2F9EC]'
          }`}
        >
          Terms & Conditions
        </button>
        <button
          onClick={() => navigate('/shipping-policy')}
          className={`px-3 py-1 rounded-lg border ${
            type === 'shipping'
              ? 'bg-[#293B27] text-white font-semibold'
              : 'bg-white text-[#1F1F1F] hover:bg-[#F2F9EC]'
          }`}
        >
          Shipping Policy
        </button>
        <button
          onClick={() => navigate('/return-refund-policy')}
          className={`px-3 py-1 rounded-lg border ${
            type === 'return'
              ? 'bg-[#293B27] text-white font-semibold'
              : 'bg-white text-[#1F1F1F] hover:bg-[#F2F9EC]'
          }`}
        >
          Return & Refund Policy
        </button>
      </div>
    </div>
  );
};
