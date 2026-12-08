import React, { useEffect } from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { CartProvider } from './context/CartContext';
import { AccountProvider } from './context/AccountContext';
import { WishlistProvider } from './context/WishlistContext';
import { RecentlyViewedProvider } from './context/RecentlyViewedContext';
import { WebsiteTourProvider } from './context/WebsiteTourContext';
import { CatalogProvider, useCatalog } from './context/CatalogContext';
import { FirebaseProvider } from './context/FirebaseContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { SearchModal } from './components/search/SearchModal';
import { FloatingControls } from './components/common/FloatingControls';
import { WebsiteTourModal } from './components/common/WebsiteTourModal';
import { BrandedPreloader } from './components/common/BrandedPreloader';

// Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { AccountPage } from './pages/AccountPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { QualityControlPage } from './pages/QualityControlPage';
import { BlogListPage } from './pages/BlogListPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPages';
import { AdminPage } from './pages/AdminPage';
import { AdminLoginPage } from './pages/AdminLoginPage';

// Data for SEO titles
import { BLOG_ARTICLES, BRAND_INFO, GENERAL_FAQS } from './data/catalog';

const AppContent: React.FC = () => {
  const { currentPath, navigate } = useNavigation();
  const { products, categories } = useCatalog();

  // Dynamic SEO Page Title & Canonical Management
  useEffect(() => {
    let title = `${BRAND_INFO.name} | ${BRAND_INFO.tagline} — Taking Ayurveda to Every Home`;
    let desc = 'Authentic Ayurvedic healthcare, herbal wellness, and natural personal care formulations.';

    if (currentPath === '/') {
      title = `${BRAND_INFO.name} — ${BRAND_INFO.tagline} | Authentic Ayurvedic Wellness`;
      desc = 'Taking Ayurveda to Every Home with expert-guided formulations, traditional knowledge, and carefully selected botanicals.';
    } else if (currentPath === '/shop') {
      title = `Shop Ayurvedic Formulations & Natural Medicines | ${BRAND_INFO.name}`;
      desc = 'Browse our complete catalog of classical Ayurvedic tablets, oils, kwaths, and churnas guided by B.A.M.S. doctors.';
    } else if (currentPath.startsWith('/wellness')) {
      title = `Ayurvedic Wellness & Vitality Formulations | ${BRAND_INFO.name}`;
      desc = 'Curated Rasayanas, herbal churnas, and daily vitality tonics to nourish Ojas and maintain dosha balance.';
    } else if (currentPath.startsWith('/immunity')) {
      title = `Ayurvedic Immunity & Respiratory Defense | ${BRAND_INFO.name}`;
      desc = 'Classical herbo-mineral preparations and protective herbal blends for robust bodily resilience.';
    } else if (currentPath.startsWith('/new-arrivals')) {
      title = `New Arrivals & Classical Formulations | ${BRAND_INFO.name}`;
      desc = 'Explore the newest classical Ayurvedic additions to Kanti Veda.';
    } else if (currentPath.startsWith('/categories/')) {
      const slug = currentPath.replace('/categories/', '').split('/')[0];
      const cat = categories.find((c) => c.slug === slug);
      if (cat) {
        title = `${cat.name} — Ayurvedic Care | ${BRAND_INFO.name}`;
        desc = cat.description;
      }
    } else if (currentPath.startsWith('/products/')) {
      const slug = currentPath.replace('/products/', '').split('/')[0];
      const prod = products.find((p) => p.slug === slug);
      if (prod) {
        title = `${prod.name} (₹${Math.round(prod.price)}) | ${BRAND_INFO.name}`;
        desc = `${prod.name}: ${prod.subtitle}. 100% botanical ingredients under Ayurveda doctor guidance.`;
      }
    } else if (currentPath === '/cart') {
      title = `Shopping Bag | ${BRAND_INFO.name}`;
      desc = 'Review your selected Kanti Veda Ayurvedic formulations before checkout. Shipping charges depend on your delivery location.';
    } else if (currentPath === '/wishlist') {
      title = `My Saved Formulations & Wishlist | ${BRAND_INFO.name}`;
      desc = 'View your saved Ayurvedic formulations, herbal remedies, and personal care products.';
    } else if (currentPath === '/checkout') {
      title = `Secure Checkout | ${BRAND_INFO.name}`;
      desc = 'Complete your Kanti Veda Ayurvedic order securely. Applicable shipping charges are calculated based on your delivery location.';
    } else if (currentPath.startsWith('/order-confirmation')) {
      title = `Order Confirmed | ${BRAND_INFO.name}`;
      desc = 'View your Kanti Veda Ayurvedic order reference, summary, and WhatsApp order confirmation details.';
    } else if (currentPath === '/account') {
      title = `My Account & Orders | ${BRAND_INFO.name}`;
      desc = 'Manage your Kanti Veda profile, saved delivery addresses, and Ayurvedic order history.';
    } else if (currentPath === '/about-us') {
      title = `About Us — Taking Ayurveda to Every Home | ${BRAND_INFO.name}`;
      desc = 'Discover Kantiveda Ayurved, our vision of Taking Ayurveda to Every Home, and our 14 specialized natural health and wellness offerings.';
    } else if (currentPath === '/quality-control') {
      title = `Quality Control & Uncompromising Quality Promise | ${BRAND_INFO.name}`;
      desc = 'Explore Kantiveda Ayurved quality control, expert guidance, standardized manufacturing practices, and fresh herbal ingredient evaluation.';
    } else if (currentPath === '/blog') {
      title = `Ayurvedic Wellness Blog & Educational Notes | ${BRAND_INFO.name}`;
      desc = 'Articles on Ritucharya, herbal ingredient spotlights, and balanced living reviewed by Ayurvedic advisors.';
    } else if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '').split('/')[0];
      const article = BLOG_ARTICLES.find((a) => a.slug === slug);
      if (article) {
        title = `${article.title} | ${BRAND_INFO.name} Wellness Blog`;
        desc = article.excerpt;
      }
    } else if (currentPath === '/contact') {
      title = `Contact Customer Care (+91 9896565400) | ${BRAND_INFO.name}`;
      desc = 'Get in touch with Kanti Veda customer care via phone, WhatsApp, or email.';
    } else if (currentPath === '/faq') {
      title = `Frequently Asked Questions | ${BRAND_INFO.name}`;
      desc = 'Answers to common questions about ordering, shipping charges by delivery location, payment policy, order tracking, and Kanti Veda Ayurvedic products.';
    } else if (currentPath === '/admin/login') {
      title = `Admin Login — Kantiveda Ayurved Security`;
      desc = 'Authorized administrator access portal for Kantiveda Ayurved.';
    } else if (currentPath === '/admin' || currentPath.startsWith('/admin')) {
      title = `Admin Operations Console — Kantiveda Ayurved`;
      desc = 'Storefront operations and catalog management portal for Kantiveda Ayurved.';
    } else if (currentPath === '/medical-disclaimer') {
      title = `Terms & Medical Disclaimer | ${BRAND_INFO.name}`;
      desc = 'Read the official Terms and Medical Disclaimer for Kantiveda Ayurved regarding Ayurvedic wellness products and informational content.';
    } else if (currentPath === '/privacy-policy') {
      title = `Privacy Policy | ${BRAND_INFO.name}`;
      desc = 'Learn how Kanti Veda (Kantiveda Ayurved) handles, protects, and uses customer information for order fulfillment and support.';
    } else if (currentPath === '/terms-and-conditions') {
      title = `Terms & Conditions | ${BRAND_INFO.name}`;
      desc = 'Read the Terms & Conditions for Kanti Veda (Kantiveda Ayurved) covering website usage, pricing, WhatsApp ordering, shipping, privacy, and legal jurisdiction.';
    } else if (currentPath === '/shipping-policy') {
      title = `Shipping & Delivery Policy | ${BRAND_INFO.name}`;
      desc = 'Shipping charges depend on your delivery location. The applicable shipping charges will be calculated and displayed at checkout.';
    } else if (currentPath === '/return-refund-policy') {
      title = `Return & Refund Policy | ${BRAND_INFO.name}`;
      desc = 'Review Kanti Veda return, cancellation, damaged-item reporting, and refund policy guidelines for Ayurvedic healthcare orders.';
    }

    document.title = title;
    const canonicalBase = 'https://kantiveda.com';
    const canonicalPath = currentPath === '/' ? '/' : currentPath.replace(/\/+$/, '');
    const canonicalUrl = `${canonicalBase}${canonicalPath}`;

    const setMetaAttr = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    setMetaAttr('meta[name="description"]', 'content', desc);
    setMetaAttr('meta[property="og:title"]', 'content', title);
    setMetaAttr('meta[property="og:description"]', 'content', desc);
    setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl);
    setMetaAttr('meta[name="twitter:title"]', 'content', title);
    setMetaAttr('meta[name="twitter:description"]', 'content', desc);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = canonicalUrl;

    // Sync Schema.org Product JSON-LD structured data on product detail routes
    const jsonLdId = 'kv-product-jsonld';
    const existingScript = document.getElementById(jsonLdId);
    if (currentPath.startsWith('/products/')) {
      const slug = currentPath.replace('/products/', '').split('/')[0];
      const prod = products.find((p) => p.slug === slug || p.id === slug);
      if (prod) {
        const productSchema = {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: prod.name,
          description: prod.shortDesc || prod.subtitle,
          sku: prod.id,
          category: prod.category,
          brand: {
            '@type': 'Brand',
            name: BRAND_INFO.name,
          },
          ...(prod.imageUrl
            ? {
                image: prod.imageUrl.startsWith('http')
                  ? prod.imageUrl
                  : `${canonicalBase}${prod.imageUrl}`,
              }
            : {}),
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: String(Math.round(prod.price)),
            availability: prod.inStock
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
            url: canonicalUrl,
          },
        };
        const scriptEl =
          (existingScript as HTMLScriptElement | null) || document.createElement('script');
        scriptEl.id = jsonLdId;
        scriptEl.type = 'application/ld+json';
        scriptEl.textContent = JSON.stringify(productSchema);
        if (!existingScript) {
          document.head.appendChild(scriptEl);
        }
      } else if (existingScript) {
        existingScript.remove();
      }
    } else if (existingScript) {
      existingScript.remove();
    }

    // Sync Schema.org FAQPage JSON-LD on /faq and Homepage
    const faqLdId = 'kv-faq-jsonld';
    const existingFaqScript = document.getElementById(faqLdId);
    if (currentPath === '/faq' || currentPath === '/') {
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: GENERAL_FAQS.flatMap((group) =>
          group.items.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          }))
        ),
      };
      const faqScriptEl =
        (existingFaqScript as HTMLScriptElement | null) || document.createElement('script');
      faqScriptEl.id = faqLdId;
      faqScriptEl.type = 'application/ld+json';
      faqScriptEl.textContent = JSON.stringify(faqSchema);
      if (!existingFaqScript) {
        document.head.appendChild(faqScriptEl);
      }
    } else if (existingFaqScript) {
      existingFaqScript.remove();
    }
  }, [currentPath, products, categories]);

  // Route Resolution
  const renderRoute = () => {
    // 1. Home
    if (currentPath === '/' || currentPath === '') {
      return <HomePage />;
    }

    // 2. Shop & Curations
    if (currentPath === '/shop') {
      return <ShopPage />;
    }
    if (currentPath === '/wellness' || currentPath.startsWith('/wellness')) {
      return (
        <ShopPage
          badge="Wellness & Vitality"
          pageTitle="Ayurvedic Wellness & Vitality Formulations"
          pageSubtitle="Curated Rasayanas, herbal churnas, and daily vitality tonics to nourish Ojas and maintain dosha balance."
          initialFilter="wellness"
        />
      );
    }
    if (currentPath === '/immunity' || currentPath.startsWith('/immunity')) {
      return (
        <ShopPage
          badge="Immunity & Defense"
          pageTitle="Immunity & Respiratory Defense Formulations"
          pageSubtitle="Classical micro-processed herbo-mineral preparations and protective herbal blends for robust bodily resilience."
          initialFilter="immunity"
        />
      );
    }
    if (currentPath === '/new-arrivals' || currentPath.startsWith('/new-arrivals')) {
      return (
        <ShopPage
          badge="Fresh From Pharmacy"
          pageTitle="New Arrivals & Classical Formulations"
          pageSubtitle="Explore newly added formulations from our authentic Ayurvedic pharmacopeia, guided by experienced Vaidyas."
          initialFilter="new-arrivals"
        />
      );
    }

    // 3. Category Archive
    if (currentPath.startsWith('/categories/')) {
      const slug = currentPath.replace('/categories/', '').split('/')[0];
      return <CategoryPage categorySlug={slug} />;
    }

    // 4. Product Detail
    if (currentPath.startsWith('/products/')) {
      const slug = currentPath.replace('/products/', '').split('/')[0];
      return <ProductDetailPage productSlug={slug} />;
    }

    // 5. Cart
    if (currentPath === '/cart') {
      return <CartPage />;
    }

    // 5b. Wishlist
    if (currentPath === '/wishlist') {
      return <WishlistPage />;
    }

    // 6. Checkout
    if (currentPath === '/checkout') {
      return <CheckoutPage />;
    }

    // 7. Order Confirmation
    if (currentPath.startsWith('/order-confirmation')) {
      const parts = currentPath.split('/');
      const orderId = parts[2] || '';
      return <OrderConfirmationPage orderId={orderId} />;
    }

    // 8. Account
    if (currentPath === '/account') {
      return <AccountPage />;
    }

    // 9. About Us
    if (currentPath === '/about-us') {
      return <AboutUsPage />;
    }

    // 10. Quality Control
    if (currentPath === '/quality-control') {
      return <QualityControlPage />;
    }

    // 11. Blog & Article Detail
    if (currentPath === '/blog' || currentPath === '/blogs') {
      return <BlogListPage />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '').split('/')[0];
      return <BlogDetailPage articleSlug={slug} />;
    }

    // 12. Contact Us
    if (currentPath === '/contact') {
      return <ContactUsPage />;
    }

    // 13. FAQ
    if (currentPath === '/faq') {
      return <FaqPage />;
    }

    // 14. Admin Portal
    if (currentPath === '/admin/login') {
      return <AdminLoginPage />;
    }
    if (currentPath === '/admin' || currentPath.startsWith('/admin')) {
      return <AdminPage />;
    }

    // 15. Legal Pages
    if (currentPath === '/medical-disclaimer') {
      return <LegalPage type="disclaimer" />;
    }
    if (currentPath === '/privacy-policy') {
      return <LegalPage type="privacy" />;
    }
    if (currentPath === '/terms-and-conditions') {
      return <LegalPage type="terms" />;
    }
    if (currentPath === '/shipping-policy') {
      return <LegalPage type="shipping" />;
    }
    if (currentPath === '/return-refund-policy') {
      return <LegalPage type="return" />;
    }

    // Fallback 404 State
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-4">
        <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27]">404 Error</span>
        <h2 className="text-3xl font-serif font-bold text-[#1F1F1F]">Page Not Found</h2>
        <p className="text-xs text-[#5C6E5A] max-w-sm mx-auto">
          The requested Ayurvedic page or product could not be found. Please check the URL or browse our catalog.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="px-5 py-2.5 rounded-xl bg-[#293B27] text-white text-xs font-semibold hover:bg-[#374E34] transition-colors"
          >
            Back to Home
          </button>
          <button
            onClick={() => navigate('/shop')}
            className="px-5 py-2.5 rounded-xl border border-[#293B27] text-[#293B27] text-xs font-semibold hover:bg-[#F2F9EC] transition-colors"
          >
            Explore Catalog
          </button>
        </div>
      </div>
    );
  };

  // Dedicated admin workspace layout without customer overlays
  const isAdminRoute = currentPath === '/admin' || currentPath.startsWith('/admin');
  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-[#F9FFF5] dark:bg-[#121212] text-[#1F1F1F] dark:text-[#F5F5F5]">
        <ErrorBoundary level="section" sectionName="Admin Workspace">
          {renderRoute()}
        </ErrorBoundary>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FFF5] dark:bg-[#121212] text-[#1F1F1F] dark:text-[#F5F5F5] selection:bg-[#87E64C] selection:text-[#1F1F1F] animate-fade-in">
      <BrandedPreloader />
      <Header />
      <main key={currentPath} className="flex-1 overflow-x-clip animate-page-enter">
        <ErrorBoundary level="section" sectionName={`Page: ${currentPath}`}>
          {renderRoute()}
        </ErrorBoundary>
      </main>
      <Footer />

      {/* Global Overlays & Floating Tools */}
      <CartDrawer />
      <SearchModal />
      <FloatingControls />
      <WebsiteTourModal />
    </div>
  );
};

export default function App() {
  return (
    <FirebaseProvider>
      <ThemeProvider>
        <LanguageProvider>
          <NavigationProvider>
            <AccountProvider>
              <CatalogProvider>
                <CartProvider>
                  <WishlistProvider>
                    <RecentlyViewedProvider>
                      <WebsiteTourProvider>
                        <AppContent />
                      </WebsiteTourProvider>
                    </RecentlyViewedProvider>
                  </WishlistProvider>
                </CartProvider>
              </CatalogProvider>
            </AccountProvider>
          </NavigationProvider>
        </LanguageProvider>
      </ThemeProvider>
    </FirebaseProvider>
  );
}
