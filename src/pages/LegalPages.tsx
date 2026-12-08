import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_INFO } from '../data/catalog';
import { BackToHome } from '../components/common/BackToHome';
import { ShieldAlert, ChevronRight, FileText, Lock, Truck, RefreshCw, Scale } from 'lucide-react';

interface LegalPageProps {
  type: 'disclaimer' | 'privacy' | 'terms' | 'shipping' | 'return';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const { navigate } = useNavigation();

  const configs = {
    disclaimer: {
      title: 'Terms & Medical Disclaimer',
      badge: 'Official Legal & Medical Notice',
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
        <nav
          className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]"
          aria-label="Breadcrumb"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">{configs.title}</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Document Header */}
      <header className="border-b border-[#E2FAD3] dark:border-[#2E3C2B] pb-6 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#293B27] dark:text-[#87E64C]">
          <Icon className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
          <span>{configs.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white leading-tight">
          {configs.title}
        </h1>
        <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0]">
          Official legal documentation for Kantiveda Ayurved (“Kanti Veda”). Please read carefully
          before using this website or ordering products.
        </p>
      </header>

      {/* Main Legal Document Card */}
      <article className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#1E221E] border border-[#E2FAD3] dark:border-[#2E3C2B] shadow-xs space-y-7 text-sm text-[#1F1F1F] dark:text-[#E6EDE5] leading-relaxed">
        {type === 'disclaimer' && (
          <div className="space-y-6">
            {/* Key Notice Callout */}
            <div className="p-5 rounded-2xl bg-[#F7FEF0] dark:bg-[#172116] border border-[#87E64C]/50 dark:border-[#374E34] text-[#293B27] dark:text-[#D7E8D4] flex items-start gap-3.5">
              <ShieldAlert className="w-5 h-5 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="text-base font-serif font-bold text-[#293B27] dark:text-white">
                  Disclaimer
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed">
                  The information, text, graphics, images, and other materials available on this
                  website are provided for educational and informational purposes only. They are not
                  intended to replace professional medical advice, diagnosis, or treatment.
                </p>
              </div>
            </div>

            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                1. Professional Medical Consultation
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Always seek the advice of a Registered Medical Practitioner or other qualified
                healthcare professional regarding any medical condition or before using any product
                mentioned on this website. Never disregard or delay seeking professional medical
                advice because of information you have read here.
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                2. Self-Medication &amp; User Responsibility
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Any self-medication or use of any generic or proprietary product mentioned on this
                website is entirely at the user’s own risk. Kantiveda Ayurved shall not be liable
                for any consequences arising from such use.
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                3. Ayurvedic Principles &amp; Regulatory Scope
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Our products are based on the principles of Ayurveda. They are not intended to
                diagnose, treat, cure, or prevent any disease, unless specifically approved under
                applicable laws and regulations.
              </p>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Individuals who are pregnant, nursing, taking prescription medications, or suffering
                from any medical condition should consult their healthcare provider before using any
                of our products.
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                4. Information Accuracy &amp; General Awareness
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                We strive to ensure that all information available on{' '}
                <span className="font-semibold text-[#293B27] dark:text-white">
                  www.kantiveda.com
                </span>{' '}
                is accurate and up to date. However, we make no warranties or representations,
                express or implied, regarding the completeness, accuracy, reliability, suitability,
                or availability of any information contained on this website.
              </p>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Information regarding medical conditions, treatments, or Ayurvedic products on this
                website is intended for general awareness only and should not be considered a
                complete source for medical decision-making. Professional medical advice should
                always be obtained for individual healthcare needs.
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                5. No Doctor-Patient Relationship &amp; External Links
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Accessing or using this website does not create a doctor-patient relationship
                between the user and Devshri Ayurveda Pvt. Ltd. or any healthcare professional
                associated with the company.
              </p>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                This website may contain links to third-party websites for additional information.
                Devshri Ayurveda Pvt. Ltd. does not control or endorse the content, products,
                services, or information available on such external websites and accepts no
                responsibility for them.
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                6. Illustrative Packaging &amp; Professional Information
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Product images, labels, packaging, colours, designs, and other packaging materials
                displayed on this website are for illustrative purposes only and may differ from the
                actual products.
              </p>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Certain product-related information available on this website may be intended
                primarily for Registered Medical Practitioners, distributors, or healthcare
                professionals, wherever applicable.
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                7. Amendments, Acceptance &amp; Jurisdiction
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Devshri Ayurveda Pvt. Ltd. reserves the right to modify, amend, update, or remove
                any part of this Disclaimer or the website content at any time without prior notice.
                Users are advised to review this page periodically.
              </p>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                By accessing and using{' '}
                <span className="font-semibold text-[#293B27] dark:text-white">
                  www.kantiveda.com
                </span>
                , you acknowledge that you have read, understood, and agreed to the terms and
                conditions contained in this Disclaimer.
              </p>
              <div className="p-4 rounded-xl bg-[#F7FEF0] dark:bg-[#172116] border border-[#E2FAD3] dark:border-[#2E3C2B] flex items-start gap-3">
                <Scale className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-medium text-[#293B27] dark:text-[#D7E8D4]">
                  All disputes shall be subject exclusively to the jurisdiction of the competent
                  courts at Kaithal – 136027, Haryana, India.
                </p>
              </div>
            </section>
          </div>
        )}

        {type === 'privacy' && (
          <div className="space-y-5">
            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              1. Information We Collect
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              We collect customer information necessary to process orders, deliver shipments, and
              provide customer support. This includes your name, delivery address, phone number,
              email address, and order history.
            </p>

            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              2. How We Use Your Information
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              Information is used exclusively for order fulfillment, shipment tracking
              communications, responding to customer care inquiries, and sending optional newsletter
              updates when explicitly opted in. We never sell, rent, or trade customer data to
              third-party marketing brokers.
            </p>

            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              3. Data Security
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              Customer information is stored in secure environments. Sensitive payment credentials
              are handled exclusively through verified banking channels and are never stored in
              plaintext on our web servers.
            </p>

            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              4. Contact Regarding Privacy
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              For privacy queries or requests to update or delete your profile data, email our
              compliance team at <strong className="text-[#293B27] dark:text-white">{BRAND_INFO.email}</strong>.
            </p>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-7">
            {/* Document Overview Callout */}
            <div className="p-5 rounded-2xl bg-[#F7FEF0] dark:bg-[#172116] border border-[#87E64C]/55 dark:border-[#374E34] text-[#293B27] dark:text-[#D7E8D4] flex items-start gap-3.5">
              <FileText className="w-5 h-5 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <h2 className="text-base font-serif font-bold text-[#293B27] dark:text-white">
                  Terms &amp; Conditions — Kanti Veda (Kantiveda Ayurved)
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed">
                  Please read these Terms &amp; Conditions carefully before browsing this website or
                  placing an order. Sections marked as{' '}
                  <strong className="font-semibold text-[#293B27] dark:text-[#87E64C]">
                    Draft — Subject to Business &amp; Legal Review
                  </strong>{' '}
                  reflect standard working placeholders until final legal terms are confirmed by the
                  business.
                </p>
              </div>
            </div>

            {/* 1. Website Usage & Acceptance of Terms */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                1. Website Usage and Acceptance of Terms
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                By accessing, browsing, creating an account, or placing an order on the Kanti Veda
                (“Kantiveda Ayurved”) website, you confirm that you have read, understood, and agree
                to be bound by these Terms &amp; Conditions along with our Privacy Policy and our
                separate{' '}
                <button
                  type="button"
                  onClick={() => navigate('/medical-disclaimer')}
                  className="font-semibold text-[#293B27] dark:text-[#87E64C] underline cursor-pointer"
                >
                  Medical Disclaimer
                </button>
                . If you do not agree with any part of these terms, please discontinue using the
                website.
              </p>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                You agree to use this website solely for lawful personal shopping and informational
                purposes and not to misuse, disrupt, or attempt unauthorized access to any website
                feature, account, or catalog system.
              </p>
            </section>

            {/* 2. Product Information & Descriptions */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                2. Product Information and Descriptions
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Kanti Veda offers traditional Ayurvedic formulations, single-herb powders, tablets,
                granules, and herbal wellness products. Product descriptions, ingredient lists, net
                quantities, and usage directions are provided for general awareness and informational
                purposes.
              </p>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Because our formulations are derived from natural botanical ingredients, minor
                variations in natural color, aroma, texture, or packaging appearance may occur
                between batches. Product images displayed on the website are for illustrative
                reference.
              </p>
            </section>

            {/* 3. Product Pricing & Payment */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                3. Product Pricing and Payment
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                All product prices listed on the Kanti Veda website are displayed in Indian Rupees
                (INR / ₹) and are subject to updates without prior notice. Applicable discounts or
                promotional offers are shown alongside the MRP on product pages.
              </p>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                As announced on our website,{' '}
                <strong className="text-[#293B27] dark:text-white">
                  Cash on Delivery (COD) is not available
                </strong>
                . Payment instructions and accepted payment options are confirmed directly by our
                customer care team during order confirmation.
              </p>
              <p className="text-xs px-3.5 py-2.5 rounded-xl bg-[#F7FEF0] dark:bg-[#172116] border border-[#E2FAD3] dark:border-[#2E3C2B] text-[#5C6E5A] dark:text-[#A6B8A4]">
                <strong className="text-[#293B27] dark:text-[#87E64C]">
                  Draft — Subject to Business &amp; Legal Review:
                </strong>{' '}
                Specific accepted digital payment modes, invoicing details, and GST/registration
                particulars should be inserted here once finalized by Kanti Veda management.
              </p>
            </section>

            {/* 4. Orders & Order Confirmation */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                4. Orders and Order Confirmation
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Submitting an order inquiry through the website cart, checkout, or WhatsApp
                constitutes a request to purchase the selected products. All orders remain subject to
                stock availability, pricing verification, and explicit confirmation from our team.
              </p>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Customers are responsible for providing accurate name, contact number, and complete
                delivery address details so orders can be processed without delay. We reserve the
                right to correct typographical errors or decline orders in case of inaccurate pricing
                or unserviceable locations.
              </p>
            </section>

            {/* 5. WhatsApp Ordering Process */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                5. WhatsApp Ordering Process
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Kanti Veda supports direct personal order assistance through our official WhatsApp
                number{' '}
                <a
                  href={BRAND_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#293B27] dark:text-[#87E64C] underline"
                >
                  {BRAND_INFO.customerCare}
                </a>
                . When you tap “WhatsApp” on a product card, product page, or shopping bag, a
                pre-filled message containing your selected product names, quantities, and listed
                prices opens in WhatsApp.
              </p>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Your WhatsApp order is finalized only after our customer care team verifies product
                availability, confirms shipping eligibility and final payable total, and confirms
                receipt of payment. Please ensure you communicate exclusively with our official
                number ({BRAND_INFO.customerCare}) or email ({BRAND_INFO.email}).
              </p>
            </section>

            {/* 6. Shipping & Delivery */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                6. Shipping and Delivery
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                <strong className="text-[#293B27] dark:text-white">
                  Shipping charges depend on your delivery location. The applicable shipping charges
                  will be calculated and displayed at checkout.
                </strong>{' '}
                Orders are shipped to serviceable postal PIN codes across India, and final shipping
                charges and dispatch details are confirmed clearly with you before payment and
                dispatch. Please also review our dedicated{' '}
                <button
                  type="button"
                  onClick={() => navigate('/shipping-policy')}
                  className="font-semibold text-[#293B27] dark:text-[#87E64C] underline cursor-pointer"
                >
                  Shipping Policy
                </button>
                .
              </p>
              <p className="text-xs px-3.5 py-2.5 rounded-xl bg-[#F9FFF5] dark:bg-[#172116] border border-[#E2FAD3] dark:border-[#2E3C2B] text-[#5C6E5A] dark:text-[#A6B8A4]">
                <strong className="text-[#293B27] dark:text-[#87E64C]">
                  Delivery Note:
                </strong>{' '}
                Serviceability, courier partners, and transit times vary by delivery destination and
                are communicated directly by Kanti Veda customer care once your order is confirmed.
              </p>
            </section>

            {/* 7. Cancellation, Returns & Refunds */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                7. Cancellation, Returns and Refunds
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Due to the personal healthcare and consumable nature of Ayurvedic products, opened,
                unsealed, or used items cannot generally be accepted for return for hygiene and
                safety reasons. If you wish to request an order cancellation prior to dispatch, or
                report a damaged, tampered, or incorrect delivery, please contact our team promptly
                via phone/WhatsApp at{' '}
                <strong className="text-[#293B27] dark:text-white">
                  {BRAND_INFO.customerCare}
                </strong>{' '}
                or email{' '}
                <strong className="text-[#293B27] dark:text-white">{BRAND_INFO.email}</strong>. You
                may also review our{' '}
                <button
                  type="button"
                  onClick={() => navigate('/return-refund-policy')}
                  className="font-semibold text-[#293B27] dark:text-[#87E64C] underline cursor-pointer"
                >
                  Return &amp; Refund Policy
                </button>
                .
              </p>
              <p className="text-xs px-3.5 py-2.5 rounded-xl bg-[#F7FEF0] dark:bg-[#172116] border border-[#E2FAD3] dark:border-[#2E3C2B] text-[#5C6E5A] dark:text-[#A6B8A4]">
                <strong className="text-[#293B27] dark:text-[#87E64C]">
                  Draft — Subject to Business &amp; Legal Review:
                </strong>{' '}
                Final eligibility windows, cancellation cut-offs, replacement approvals, and refund
                processing timelines should be reviewed and confirmed by Kanti Veda before being
                treated as binding commercial guarantees.
              </p>
            </section>

            {/* 8. Intellectual Property & Website Content */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                8. Intellectual Property and Website Content
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                All content published on this website — including the brand names “Kanti Veda” and
                “Kantiveda Ayurved”, the tagline “Ayurveda ka anmol khazana”, logos, product
                photographs, editorial copy, layout, and design elements — is protected under
                applicable intellectual property laws. No part of this website may be copied,
                reproduced, redistributed, or commercially exploited without prior written consent.
              </p>
            </section>

            {/* 9. Privacy & Customer Information */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                9. Privacy and Customer Information
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                We respect your privacy and use customer details (such as name, phone number, email,
                and delivery address) to process orders, provide customer support, and manage your
                account experience. You are responsible for maintaining the confidentiality of your
                login credentials. Please review our dedicated{' '}
                <button
                  type="button"
                  onClick={() => navigate('/privacy-policy')}
                  className="font-semibold text-[#293B27] dark:text-[#87E64C] underline cursor-pointer"
                >
                  Privacy Policy
                </button>{' '}
                for full details on how customer information is handled.
              </p>
            </section>

            {/* 10. Medical Disclaimer & Product-Use Precautions */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                10. Medical Disclaimer and Product-Use Precautions
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                All Ayurvedic products listed on Kanti Veda are rooted in traditional Ayurvedic
                principles and are intended to support general health and wellness. Website content
                is strictly informational and does not constitute professional medical advice,
                diagnosis, or treatment. Individuals who are pregnant, nursing, taking prescription
                medications, or managing an existing medical condition should consult a qualified
                healthcare practitioner before using any product.
              </p>
              <div className="p-4 rounded-xl bg-[#F7FEF0] dark:bg-[#172116] border border-[#E2FAD3] dark:border-[#2E3C2B] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-[#293B27] dark:text-[#D7E8D4] font-medium">
                  For complete medical notices and self-medication disclaimers, please read our
                  separate Medical Disclaimer page.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/medical-disclaimer')}
                  className="px-4 py-2 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
                >
                  Read Medical Disclaimer →
                </button>
              </div>
            </section>

            {/* 11. Limitation of Liability */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                11. Limitation of Liability
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                To the fullest extent permitted by applicable law, Kanti Veda (Kantiveda Ayurved)
                shall not be liable for any indirect, incidental, special, or consequential damages
                arising from your use of or inability to use this website, third-party links,
                temporary technical interruptions, or any self-medication or improper use of
                products contrary to label instructions or professional medical advice.
              </p>
            </section>

            {/* 12. Changes to Terms & Conditions */}
            <section className="space-y-2.5">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                12. Changes to Terms and Conditions
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                Kanti Veda reserves the right to revise, update, or modify these Terms &amp;
                Conditions at any time without prior individual notice. Any changes will take effect
                once published on this page, and your continued use of the website following any
                update signifies acceptance of the revised terms.
              </p>
            </section>

            {/* 13. Governing Law & Jurisdiction */}
            <section className="space-y-3">
              <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
                13. Governing Law and Jurisdiction
              </h3>
              <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
                These Terms &amp; Conditions shall be governed by and construed in accordance with
                the laws of India.
              </p>
              <div className="p-4 rounded-xl bg-[#F7FEF0] dark:bg-[#172116] border border-[#E2FAD3] dark:border-[#2E3C2B] flex items-start gap-3">
                <Scale className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs sm:text-sm text-[#293B27] dark:text-[#D7E8D4]">
                  <p className="font-medium">
                    All disputes arising out of or in connection with these Terms &amp; Conditions
                    or use of this website shall be subject to the exclusive jurisdiction of the
                    competent courts at Kaithal – 136027, Haryana, India.
                  </p>
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A6B8A4]">
                    Legal Review Note: Governing entity details and Kaithal, Haryana jurisdiction
                    are included as supplied and remain subject to formal legal verification prior
                    to final publication.
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A6B8A4] pt-1">
                Questions regarding these Terms &amp; Conditions may be directed to Kanti Veda
                Customer Care at{' '}
                <strong className="text-[#293B27] dark:text-white">
                  {BRAND_INFO.customerCare}
                </strong>{' '}
                or{' '}
                <strong className="text-[#293B27] dark:text-white">{BRAND_INFO.email}</strong>.
              </p>
            </section>
          </div>
        )}

        {type === 'shipping' && (
          <div className="space-y-5">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F9FFF5] dark:bg-[#172116] border border-[#E2FAD3] dark:border-[#2E3C2B]">
              <p className="text-sm sm:text-base font-semibold text-[#293B27] dark:text-[#87E64C] leading-relaxed">
                Shipping charges depend on your delivery location. The applicable shipping charges
                will be calculated and displayed at checkout.
              </p>
            </div>

            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              1. Shipping Coverage &amp; Location-Based Charges
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              Kanti Veda delivers to serviceable postal PIN codes across India. Shipping charges
              depend on your delivery location. The applicable shipping charges will be calculated
              and displayed at checkout, and our customer care team confirms the complete order and
              shipping details clearly with you on WhatsApp ({BRAND_INFO.customerCare}) prior to
              payment and dispatch. Please note:{' '}
              <strong className="text-[#293B27] dark:text-white">
                No Cash on Delivery (No COD)
              </strong>{' '}
              is accepted; all orders operate on a prepaid basis confirmed directly with our team.
            </p>

            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              2. How Delivery Location Affects Shipping
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              Applicable shipping charges, courier availability, and transit duration vary based on
              your city, state, postal PIN code, parcel weight, and regional courier serviceability.
              To confirm serviceability for your PIN code in advance, you may contact our support
              team on WhatsApp at{' '}
              <strong className="text-[#293B27] dark:text-white">{BRAND_INFO.customerCare}</strong>.
            </p>

            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              3. Order Verification &amp; Dispatch
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              Once your order details, delivery address, applicable shipping charges, and payment
              are confirmed, your products are carefully packed and handed over to our delivery
              partner. Dispatch updates are shared directly with you.
            </p>

            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              4. Tracking &amp; Customer Support
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              After dispatch, tracking details are communicated directly via WhatsApp or your
              registered contact details so you can stay informed about your shipment. For any
              shipping or delivery inquiry, contact Kanti Veda Customer Care at{' '}
              <strong className="text-[#293B27] dark:text-white">{BRAND_INFO.customerCare}</strong>{' '}
              or email{' '}
              <strong className="text-[#293B27] dark:text-white">{BRAND_INFO.email}</strong>.
            </p>
          </div>
        )}

        {type === 'return' && (
          <div className="space-y-5">
            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              1. Return Eligibility &amp; Hygiene Standards
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              Because our products are Ayurvedic healthcare and personal wellness formulations,
              opened, unsealed, or partially consumed packs cannot be returned for hygiene and
              safety reasons. Requests for return or replacement review are considered for:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#3A4D38] dark:text-[#C9D8C5]">
              <li>Products received in damaged, leaked, or tampered outer condition.</li>
              <li>Incorrect products delivered that do not match the confirmed order details.</li>
              <li>Sealed products with verified packaging or manufacturing defects.</li>
            </ul>

            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              2. Reporting a Delivery Issue
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              If your order arrives damaged, leaked, or incorrect, please notify our customer care
              team promptly after delivery via WhatsApp ({BRAND_INFO.customerCare}) or email (
              {BRAND_INFO.email}) with your order reference and clear photographs of the outer
              parcel and product condition.
            </p>

            <h3 className="text-lg font-serif font-bold text-[#293B27] dark:text-[#87E64C]">
              3. Review, Replacement &amp; Refund Coordination
            </h3>
            <p className="text-[#3A4D38] dark:text-[#C9D8C5]">
              Once your request and supporting photographs are reviewed by our support team, we
              coordinate directly with you regarding replacement or eligible refund resolution.
              Order modifications or cancellations may also be requested prior to dispatch by
              contacting{' '}
              <strong className="text-[#293B27] dark:text-white">{BRAND_INFO.customerCare}</strong>.
            </p>
          </div>
        )}
      </article>

      {/* Quick Policy Navigator */}
      <div className="pt-4 border-t border-[#E2FAD3] dark:border-[#2E3C2B] flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[#5C6E5A] dark:text-[#A0AFA0] mr-2 py-1 font-semibold">
          Other Policies:
        </span>
        {[
          { key: 'disclaimer' as const, path: '/medical-disclaimer', label: 'Terms & Medical Disclaimer' },
          { key: 'privacy' as const, path: '/privacy-policy', label: 'Privacy Policy' },
          { key: 'terms' as const, path: '/terms-and-conditions', label: 'Terms & Conditions' },
          { key: 'shipping' as const, path: '/shipping-policy', label: 'Shipping Policy' },
          { key: 'return' as const, path: '/return-refund-policy', label: 'Return & Refund Policy' },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => navigate(item.path)}
            className={`px-3.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              type === item.key
                ? 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] border-[#293B27] dark:border-[#87E64C] font-bold'
                : 'bg-white dark:bg-[#1E221E] text-[#1F1F1F] dark:text-[#E6EDE5] border-[#E2FAD3] dark:border-[#2E3C2B] hover:bg-[#F7FEF0] dark:hover:bg-[#253024]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};
