import React, { useState, useRef, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigation } from '../../context/NavigationContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAccount } from '../../context/AccountContext';
import { BRAND_INFO } from '../../data/catalog';
import { useCatalog } from '../../context/CatalogContext';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Phone,
  MessageCircle,
  Instagram,
  Mail,
  Leaf,
  ArrowRight,
  ChevronRight,
  User,
  Heart,
} from 'lucide-react';
import { ThemeSwitcher } from '../common/ThemeSwitcher';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { useLanguage } from '../../context/LanguageContext';

export const Header: React.FC = () => {
  const { currentPath, navigate } = useNavigation();
  const { totalItemsCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user } = useAccount();
  const { categories, products } = useCatalog();
  const { isHindi, getCategoryName } = useLanguage();

  // Navigation & Dropdown States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);

  // Search Bar States
  const [searchQuery, setSearchQuery] = useState('');
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const isDropdownToggleActionRef = useRef<boolean>(false);

  // Image logo error fallback tracker
  const [logoImageError, setLogoImageError] = useState(false);

  // Mutually-exclusive Navigation Item Key
  type NavKey =
    | 'home'
    | 'shop'
    | 'categories'
    | 'about'
    | 'quality'
    | 'terms'
    | 'faq'
    | 'contact'
    | 'none';

  // Strict mutually exclusive active navigation resolution
  const activeNav = useMemo<NavKey>(() => {
    if (categoryDropdownOpen) return 'categories';
    if (currentPath === '/' || currentPath === '') return 'home';
    if (currentPath === '/shop' || currentPath.startsWith('/shop?')) return 'shop';
    if (currentPath.startsWith('/categories/')) return 'categories';
    if (currentPath === '/about-us' || currentPath.startsWith('/about-us/')) return 'about';
    if (currentPath === '/quality-control' || currentPath.startsWith('/quality-control/')) return 'quality';
    if (currentPath === '/terms-and-conditions' || currentPath.startsWith('/terms-and-conditions/')) return 'terms';
    if (currentPath === '/faq' || currentPath.startsWith('/faq/')) return 'faq';
    if (currentPath === '/contact' || currentPath.startsWith('/contact/')) return 'contact';
    return 'none';
  }, [currentPath, categoryDropdownOpen]);

  // General path helper for row 1 action buttons (account, wishlist)
  const isActive = (path: string) => currentPath === path || currentPath.startsWith(path);

  // Desktop navigation item class
  const getNavItemClass = (key: NavKey) => {
    const active = activeNav === key;
    return `relative font-bold font-[700] text-[11px] xl:text-sm tracking-wider uppercase whitespace-nowrap py-2.5 transition-colors duration-250 ease-out cursor-pointer select-none after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2.5px] after:bg-[#87E64C] after:rounded-full after:origin-left after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] ${
      active
        ? 'text-[#293B27] dark:text-[#87E64C] after:scale-x-100'
        : 'text-[#1F1F1F] dark:text-[#E0E0E0] hover:text-[#293B27] dark:hover:text-[#87E64C] after:scale-x-0 hover:after:scale-x-100 focus-visible:after:scale-x-100'
    }`;
  };

  // Mobile/Tablet drawer navigation item class
  const getDrawerItemClass = (key: NavKey) => {
    const active = activeNav === key;
    return `w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl transition-colors flex items-center justify-between text-xs font-bold tracking-wider uppercase cursor-pointer ${
      active
        ? 'bg-[#293B27] text-white dark:bg-[#1E2E1B] dark:text-[#87E64C] shadow-xs'
        : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#222B21] hover:text-[#293B27] dark:hover:text-[#87E64C]'
    }`;
  };

  const handleLinkClick = (path: string) => {
    isDropdownToggleActionRef.current = false;
    setCategoryDropdownOpen(false);
    setMobileCategoryOpen(false);
    setMobileMenuOpen(false);
    setSearchDropdownOpen(false);
    setMobileSearchOpen(false);
    navigate(path);
  };

  // Auto-close all dropdowns, submenus, and drawers on route change
  useEffect(() => {
    if (isDropdownToggleActionRef.current) {
      isDropdownToggleActionRef.current = false;
      return;
    }
    setCategoryDropdownOpen(false);
    setMobileCategoryOpen(false);
    setMobileMenuOpen(false);
    setSearchDropdownOpen(false);
    setMobileSearchOpen(false);
  }, [currentPath]);

  // Lock background scrolling, handle Escape key, and close drawer if resized to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  // Close desktop dropdowns and search on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(target)) {
        setCategoryDropdownOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(target)) {
        setSearchDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter products for functional search bar
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.ingredients.some(
            (i) => i.name.toLowerCase().includes(q) || i.botanicalName.toLowerCase().includes(q)
          )
      )
      .slice(0, 5);
  }, [searchQuery, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchDropdownOpen(false);
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
    navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleSelectSearchResult = (slug: string) => {
    setSearchQuery('');
    setSearchDropdownOpen(false);
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
    navigate(`/products/${slug}`);
  };

  // Right-side slide-in drawer rendered in document.body portal so it is never trapped
  // by <header>'s backdrop-filter containing block.
  const mobileDrawerPortal =
    typeof document !== 'undefined'
      ? createPortal(
          <div
            className={`lg:hidden fixed inset-0 z-[70] overflow-hidden transition-opacity duration-300 ease-out ${
              mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={!mobileMenuOpen}
          >
            {/* Dark Backdrop Overlay — tap/click closes drawer */}
            <div
              id="mobile-nav-backdrop"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-[#1F1F1F]/60 backdrop-blur-[2px]"
            />

            {/* Right-Side Slide-In Drawer Panel */}
            <aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={isHindi ? 'मोबाइल नेविगेशन मेनू' : 'Mobile Navigation Menu'}
              className={`absolute top-0 right-0 bottom-0 w-[86vw] max-w-[360px] bg-white dark:bg-[#161816] text-[#1F1F1F] dark:text-[#F5F5F5] shadow-2xl border-l border-[#E2FAD3] dark:border-[#2E3A2D] flex flex-col transform transition-transform duration-300 ease-out ${
                mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
              }`}
            >
              {/* Drawer Sticky Header */}
              <div className="px-4 py-3.5 border-b border-[#E2FAD3] dark:border-[#2E3A2D] bg-[#F7FEF0] dark:bg-[#1A2119] flex items-center justify-between gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleLinkClick('/')}
                  className="flex items-center gap-2.5 text-left min-w-0 focus:outline-none focus:ring-2 focus:ring-[#87E64C] rounded-lg"
                >
                  {!logoImageError ? (
                    <img
                      src="/Images/KANTI%20VEDA%20LOGO.jpeg"
                      alt="Kanti Veda"
                      onError={() => setLogoImageError(true)}
                      className="h-9 w-auto max-w-[140px] object-contain rounded-sm shrink-0"
                    />
                  ) : (
                    <span className="text-lg font-serif font-black text-[#293B27] dark:text-[#87E64C] truncate">
                      Kanti Veda
                    </span>
                  )}
                </button>
                <button
                  id="mobile-menu-close"
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 rounded-xl bg-white dark:bg-[#222B21] border border-[#E2FAD3] dark:border-[#374E34] text-[#293B27] dark:text-[#87E64C] hover:bg-[#87E64C] hover:text-[#1F1F1F] dark:hover:bg-[#87E64C] dark:hover:text-[#1F1F1F] flex items-center justify-center transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4">
                {/* Search inside Drawer */}
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isHindi ? 'आयुर्वेदिक औषधियाँ खोजें...' : 'Search for products...'}
                    className="w-full pl-9 pr-9 py-2.5 text-xs bg-[#F7FEF0] dark:bg-[#1E221E] border border-[#E2FAD3] dark:border-[#374E34] rounded-xl text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#5C6E5A] dark:placeholder-[#9AA898] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                    aria-label="Search for products"
                  />
                  <Search className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C6E5A] dark:text-[#9AA898] hover:text-[#1F1F1F] dark:hover:text-white"
                      aria-label="Clear search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </form>

                {/* Primary Navigation Links */}
                <nav
                  aria-label={isHindi ? 'मुख्य मेनू' : 'Primary Menu'}
                  className="flex flex-col space-y-1"
                >
                  {/* 1. Home */}
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/')}
                    className={getDrawerItemClass('home')}
                  >
                    <span>{isHindi ? 'मुख्य पृष्ठ' : 'Home'}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                  </button>

                  {/* 2. Shop */}
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/shop')}
                    className={getDrawerItemClass('shop')}
                  >
                    <span>{isHindi ? 'सभी उत्पाद' : 'Shop'}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                  </button>

                  {/* 3. Categories (Expandable Accordion) */}
                  <div className="rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMobileCategoryOpen((prev) => !prev)}
                      aria-expanded={mobileCategoryOpen}
                      className={getDrawerItemClass('categories')}
                    >
                      <span>{isHindi ? 'श्रेणियाँ' : 'Categories'}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          mobileCategoryOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {mobileCategoryOpen && (
                      <div className="mt-1 ml-2 pl-2 pr-1 py-1.5 space-y-1 bg-[#F7FEF0] dark:bg-[#1C231B] rounded-xl border border-[#E2FAD3] dark:border-[#2E3A2D]">
                        {categories.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleLinkClick(`/shop?category=${encodeURIComponent(cat.slug)}`)}
                            className="w-full min-h-[38px] text-left px-2.5 py-1.5 rounded-lg text-xs text-[#293B27] dark:text-[#E2FAD3] hover:bg-[#E2FAD3] dark:hover:bg-[#293B27] flex items-center justify-between font-medium transition-colors cursor-pointer"
                          >
                            <span className="truncate pr-2">{getCategoryName(cat)}</span>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/80 dark:bg-[#141A13] text-[#293B27] dark:text-[#87E64C] shrink-0 tabular-nums">
                              {cat.productCount ?? 0}
                            </span>
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => handleLinkClick('/shop')}
                          className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:underline flex items-center justify-between"
                        >
                          <span>{isHindi ? 'संपूर्ण कैटलॉग देखें' : 'View All Formulations'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* 4. About Us */}
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/about-us')}
                    className={getDrawerItemClass('about')}
                  >
                    <span>{isHindi ? 'हमारे बारे में' : 'About Us'}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                  </button>

                  {/* 5. Quality Control */}
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/quality-control')}
                    className={getDrawerItemClass('quality')}
                  >
                    <span>{isHindi ? 'गुणवत्ता नियंत्रण' : 'Quality Control'}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                  </button>

                  {/* 6. Terms & Conditions */}
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/terms-and-conditions')}
                    className={getDrawerItemClass('terms')}
                  >
                    <span>{isHindi ? 'नियम एवं शर्तें' : 'Terms & Conditions'}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                  </button>

                  {/* 7. FAQ */}
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/faq')}
                    className={getDrawerItemClass('faq')}
                  >
                    <span>{isHindi ? 'सामान्य प्रश्न' : 'FAQ'}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                  </button>

                  {/* 8. Contact Us */}
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/contact')}
                    className={getDrawerItemClass('contact')}
                  >
                    <span>{isHindi ? 'संपर्क करें' : 'Contact Us'}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                  </button>
                </nav>

                {/* Quick Account & Wishlist Links */}
                <div className="pt-3 border-t border-[#E2FAD3] dark:border-[#2E3A2D] space-y-1">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/wishlist')}
                    className={`w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl transition-colors flex items-center justify-between text-xs font-bold uppercase tracking-wider cursor-pointer ${
                      isActive('/wishlist')
                        ? 'bg-[#E2FAD3] dark:bg-[#1E2E1B] text-[#293B27] dark:text-[#87E64C]'
                        : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#222B21]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Heart
                        className={`w-4 h-4 ${
                          wishlistCount > 0 ? 'text-red-500 fill-red-500' : 'text-[#293B27] dark:text-[#87E64C]'
                        }`}
                      />
                      <span>{isHindi ? `इच्छा-सूची (${wishlistCount})` : `Wishlist (${wishlistCount})`}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-60" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLinkClick('/account')}
                    className={`w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl transition-colors flex items-center justify-between text-xs font-bold uppercase tracking-wider cursor-pointer ${
                      isActive('/account')
                        ? 'bg-[#E2FAD3] dark:bg-[#1E2E1B] text-[#293B27] dark:text-[#87E64C]'
                        : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#222B21]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <User className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
                      <span>
                        {user.isLoggedIn
                          ? user.fullName || (isHindi ? 'मेरा खाता' : 'My Account')
                          : isHindi
                            ? 'लॉगिन / साइन इन'
                            : 'Login / Account'}
                      </span>
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-60" />
                  </button>
                </div>

                {/* Theme & Language Preferences */}
                <div className="pt-3 border-t border-[#E2FAD3] dark:border-[#2E3A2D] space-y-3">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#5C6E5A] dark:text-[#A3A3A3] mb-1.5">
                      {isHindi ? 'वेबसाइट थीम' : 'Website Theme'}
                    </span>
                    <ThemeSwitcher variant="segmented" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#5C6E5A] dark:text-[#A3A3A3] mb-1.5">
                      {isHindi ? 'वेबसाइट भाषा' : 'Website Language'}
                    </span>
                    <LanguageSwitcher variant="segmented" />
                  </div>
                </div>
              </div>

              {/* Drawer Sticky Footer Actions */}
              <div className="p-4 border-t border-[#E2FAD3] dark:border-[#2E3A2D] bg-[#F7FEF0]/70 dark:bg-[#1A2119] space-y-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleLinkClick('/cart')}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#293B27] dark:bg-[#1E2E1B] text-white hover:bg-[#374E34] dark:hover:bg-[#293B27] text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#87E64C]" />
                  <span>
                    {isHindi
                      ? `शॉपिंग बैग खोलें (${totalItemsCount})`
                      : `Open Cart (${totalItemsCount} ${totalItemsCount === 1 ? 'item' : 'items'})`}
                  </span>
                </button>
                <a
                  href={BRAND_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[42px] py-2 px-4 rounded-xl bg-[#87E64C] hover:bg-[#76d83a] text-[#1F1F1F] text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Care: +91 9896565400</span>
                </a>
              </div>
            </aside>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/98 dark:bg-[#121212]/98 backdrop-blur-md border-b border-[#E2EBDC] dark:border-[#3A3A3A] shadow-xs transition-colors">
        {/* ========================================================================= */}
        {/* TOP ANNOUNCEMENT BAR (Preserved layout & 4 contacts)                      */}
        {/* ========================================================================= */}
        <div className="bg-[#293B27] dark:bg-[#0D160C] text-[#F7FEF0] dark:text-[#F5F5F5] text-xs px-3 sm:px-4 py-2 border-b border-[#374E34]/50 dark:border-[#1E2E1B] transition-colors">
          <div className="container mx-auto flex items-center justify-between gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {/* Main Announcement */}
            <div className="flex items-center gap-2 whitespace-nowrap shrink-0 text-[11px] sm:text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#87E64C] animate-pulse shrink-0" aria-hidden="true" />
              <span className="font-bold tracking-wider uppercase text-[#87E64C]">
                {isHindi
                  ? 'कैश ऑन डिलीवरी उपलब्ध नहीं | ₹999 या अधिक के ऑर्डर पर मुफ़्त डिलीवरी'
                  : 'NO CASH ON DELIVERY | FREE SHIPPING ON ORDERS OF ₹999 OR MORE'}
              </span>
            </div>

            {/* Right Side: 4 Contacts in a single horizontal row */}
            <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-3.5 text-[11px] whitespace-nowrap shrink-0">
              <a
                href={`tel:${BRAND_INFO.customerCareTel}`}
                className="group flex items-center gap-1.5 text-white/90 hover:text-[#87E64C] transition-colors focus:outline-none focus:ring-1 focus:ring-[#87E64C] rounded-sm cursor-pointer"
                aria-label="Call Customer Care: +91 9896565400"
                title="Call Customer Care: +91 9896565400"
              >
                <Phone className="w-3 h-3 text-[#87E64C] shrink-0 group-hover:scale-120 transition-transform duration-200" />
                <span className="font-medium">+91 9896565400</span>
              </a>

              <span className="text-white/30" aria-hidden="true">|</span>

              <a
                href={BRAND_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-white/90 hover:text-[#87E64C] transition-colors focus:outline-none focus:ring-1 focus:ring-[#87E64C] rounded-sm cursor-pointer"
                aria-label="Chat on WhatsApp: +91 9896565400"
                title="WhatsApp: +91 9896565400"
              >
                <MessageCircle className="w-3 h-3 text-[#87E64C] shrink-0 group-hover:scale-120 transition-transform duration-200" />
                <span className="font-medium">+91 9896565400</span>
              </a>

              <span className="text-white/30" aria-hidden="true">|</span>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-white/90 hover:text-[#87E64C] transition-colors focus:outline-none focus:ring-1 focus:ring-[#87E64C] rounded-sm cursor-pointer"
                aria-label="Follow Kanti Veda on Instagram: @kanti_veda_official"
                title="Instagram: @kanti_veda_official"
              >
                <Instagram className="w-3 h-3 text-[#87E64C] shrink-0 group-hover:scale-120 transition-transform duration-200" />
                <span className="font-medium">@kanti_veda_official</span>
              </a>

              <span className="text-white/30" aria-hidden="true">|</span>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="group flex items-center gap-1.5 text-white/90 hover:text-[#87E64C] transition-colors focus:outline-none focus:ring-1 focus:ring-[#87E64C] rounded-sm cursor-pointer"
                aria-label="Email Customer Care: kantiveda02@gmail.com"
                title="Email: kantiveda02@gmail.com"
              >
                <Mail className="w-3 h-3 text-[#87E64C] shrink-0 group-hover:scale-120 transition-transform duration-200" />
                <span className="font-medium">kantiveda02@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 1. FIRST ROW – MAIN HEADER                                                */}
        {/*    Mobile (<768px):                                                       */}
        {/*      LEFT: Kanti Veda Logo                                                */}
        {/*      RIGHT: Search, Wishlist, Cart, Visible Hamburger Menu Icon           */}
        {/*    Tablet (768px-1023px):                                                 */}
        {/*      LEFT: Logo | CENTER: Search | RIGHT: Account, Wishlist, Cart, Menu   */}
        {/*    Desktop (1024px+):                                                     */}
        {/*      LEFT: Logo | CENTER: Search | RIGHT: Theme, Lang, Account, Wish, Cart*/}
        {/* ========================================================================= */}
        <div className="container mx-auto px-3 sm:px-5 lg:px-6 py-2.5 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-3 lg:gap-5">
          {/* LEFT: Kanti Veda Logo */}
          <div className="flex items-center shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => handleLinkClick('/')}
              className="text-left group flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#87E64C] rounded-lg p-0.5 transition-transform cursor-pointer"
              aria-label="Kanti Veda Homepage"
            >
              {!logoImageError ? (
                <img
                  src="/Images/KANTI%20VEDA%20LOGO.jpeg"
                  alt="Kanti Veda - Ayurveda ka anmol khazana"
                  onError={() => setLogoImageError(true)}
                  className="h-9 sm:h-11 md:h-12 lg:h-14 w-auto max-w-[118px] sm:max-w-[170px] md:max-w-[195px] lg:max-w-[235px] object-contain rounded-md transition-transform duration-200 group-hover:scale-102"
                />
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#293B27] to-[#1C281B] border border-[#87E64C]/50 flex items-center justify-center shadow-xs shrink-0">
                    <Leaf className="w-4 h-4 text-[#87E64C]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base sm:text-xl font-serif font-black text-[#1F1F1F] dark:text-white tracking-tight leading-none">
                      Kanti Veda
                    </span>
                    <span className="text-[8px] sm:text-[10px] tracking-wider text-[#5C6E5A] dark:text-[#A3A3A3] uppercase font-semibold mt-0.5 hidden sm:block">
                      Ayurveda ka anmol khazana
                    </span>
                  </div>
                </div>
              )}
            </button>
          </div>

          {/* CENTER: Wide Search Bar on Tablet & Desktop (md+) */}
          <div
            id="header-search-bar"
            ref={searchContainerRef}
            className="relative flex-1 min-w-0 max-w-sm lg:max-w-lg xl:max-w-2xl mx-1 lg:mx-2 hidden md:block"
          >
            <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full group">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchDropdownOpen(true);
                }}
                onFocus={() => {
                  if (searchQuery.trim()) setSearchDropdownOpen(true);
                }}
                placeholder="Search for products..."
                className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-[#F7FEF0] dark:bg-[#1C1C1C] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] rounded-full text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#5C6E5A] dark:placeholder-[#8E8E8E] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] focus:bg-white dark:focus:bg-[#242424] focus:ring-2 focus:ring-[#87E64C]/30 transition-all duration-200 shadow-2xs cursor-text"
                aria-label="Search for products..."
              />
              <button
                type="submit"
                className="absolute left-3.5 p-0.5 text-[#5C6E5A] dark:text-[#8E8E8E] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] hover:scale-115 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-none"
                title="Search catalog"
                aria-label="Search catalog"
              >
                <Search className="w-4 h-4 transition-transform duration-200" />
              </button>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchDropdownOpen(false);
                  }}
                  className="absolute right-3 text-[#5C6E5A] dark:text-[#8E8E8E] hover:text-[#1F1F1F] dark:hover:text-white hover:scale-115 active:scale-95 transition-all duration-200 p-0.5 rounded-full cursor-pointer focus:outline-none"
                  title="Clear search"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            {/* Autocomplete Results Dropdown */}
            {searchDropdownOpen && searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-[#242424] rounded-2xl shadow-2xl border border-[#E2EBDC] dark:border-[#3A3A3A] py-2 z-50 animate-dropdown">
                <div className="px-4 py-2 text-[11px] font-semibold text-[#5C6E5A] dark:text-[#A3A3A3] uppercase tracking-wider border-b border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center justify-between">
                  <span>Matching Formulations ({searchResults.length})</span>
                  <span className="text-[10px] text-[#293B27] dark:text-[#87E64C] font-bold">Ayurvedic Catalog</span>
                </div>

                {searchResults.length === 0 ? (
                  <div className="p-4 text-center text-xs text-[#5C6E5A] dark:text-[#A3A3A3]">
                    No formulations found for “{searchQuery}”.
                  </div>
                ) : (
                  <div className="divide-y divide-[#E2EBDC]/50 dark:divide-[#3A3A3A]/50 max-h-72 overflow-y-auto">
                    {searchResults.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => handleSelectSearchResult(product.slug)}
                        className="w-full p-2.5 px-4 text-left hover:bg-[#F2F9EC] dark:hover:bg-[#2C2C2C] transition-colors flex items-center gap-3 group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FAFDF7] dark:bg-[#1E1E1E] border border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center justify-center text-[#293B27] dark:text-[#87E64C] shrink-0">
                          <Leaf className="w-4 h-4 text-[#87E64C]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] truncate">
                            {product.name}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] text-[#5C6E5A] dark:text-[#A3A3A3] bg-[#F7FEF0] dark:bg-[#1A1A1A] px-1.5 py-0.2 rounded border border-[#E2EBDC] dark:border-[#3A3A3A]">
                              {product.category}
                            </span>
                            <span className="text-[11px] font-bold text-[#293B27] dark:text-[#87E64C]">
                              ₹{product.price}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#C2D4BA] dark:text-[#5A5A5A] group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="border-t border-[#E2EBDC] dark:border-[#3A3A3A] p-2.5 bg-[#F7FEF0]/50 dark:bg-[#1E1E1E] text-center">
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>View all results in Shop</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#87E64C]" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-2.5 shrink-0">
            {/* Mobile Search Icon Button (<768px) */}
            <button
              id="header-mobile-search-btn"
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              className={`md:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer ${
                mobileSearchOpen
                  ? 'bg-[#E2FAD3] dark:bg-[#1E2E1B] text-[#293B27] dark:text-[#87E64C]'
                  : 'text-[#293B27] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#242424]'
              }`}
              aria-label="Toggle Search"
              aria-expanded={mobileSearchOpen}
              title="Search"
            >
              <Search className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
            </button>

            {/* Desktop Theme Switcher (lg+ — also inside Mobile/Tablet Drawer) */}
            <div id="header-theme-toggle" className="hidden lg:block shrink-0">
              <ThemeSwitcher variant="icon-button" showLabel={true} />
            </div>

            {/* Desktop Language Switcher (lg+ — also inside Mobile/Tablet Drawer) */}
            <div id="header-language-toggle" className="hidden lg:block shrink-0">
              <LanguageSwitcher variant="icon-button" showLabel={true} />
            </div>

            {/* Account Login Button (Tablet md+ & Desktop lg+ — also inside Mobile Drawer) */}
            <button
              id="header-account-btn"
              type="button"
              onClick={() => handleLinkClick('/account')}
              className={`hidden md:flex group items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs lg:text-sm font-semibold transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer ${
                isActive('/account')
                  ? 'text-[#293B27] dark:text-[#87E64C] bg-[#F2F9EC] dark:bg-[#1E2E1B] font-bold shadow-xs'
                  : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#242424] hover:text-[#293B27] dark:hover:text-[#87E64C] hover:shadow-xs'
              }`}
              aria-label="Account Login"
              title={user.isLoggedIn ? `Logged in as ${user.fullName}` : 'Login to your account'}
            >
              <User className="w-4 h-4 lg:w-4.5 lg:h-4.5 text-[#293B27] dark:text-[#87E64C] group-hover:scale-110 transition-transform duration-200 ease-in-out" />
              <span className="hidden xl:inline">
                {user.isLoggedIn
                  ? user.fullName.split(' ')[0] || (isHindi ? 'खाता' : 'Account')
                  : isHindi
                    ? 'लॉगिन'
                    : 'Login'}
              </span>
            </button>

            {/* Wishlist Icon Button (Always Visible) */}
            <button
              id="header-wishlist-btn"
              type="button"
              onClick={() => handleLinkClick('/wishlist')}
              className={`group relative w-9 h-9 sm:w-10 sm:h-10 lg:w-auto lg:h-auto lg:px-2.5 xl:px-3 lg:py-2 rounded-xl text-xs lg:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer ${
                isActive('/wishlist')
                  ? 'text-[#293B27] dark:text-[#87E64C] bg-[#F2F9EC] dark:bg-[#1E2E1B] font-bold shadow-xs'
                  : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#242424] hover:text-[#293B27] dark:hover:text-[#87E64C] hover:shadow-xs'
              }`}
              aria-label={`Wishlist with ${wishlistCount} saved items`}
              title="View Wishlist"
            >
              <div className="relative">
                <Heart
                  className={`w-[18px] h-[18px] sm:w-5 sm:h-5 lg:w-4.5 lg:h-4.5 group-hover:scale-115 transition-transform duration-200 ease-in-out ${
                    wishlistCount > 0 ? 'text-red-500 fill-red-500' : 'text-[#293B27] dark:text-[#87E64C]'
                  }`}
                />
                {wishlistCount > 0 && (
                  <span className="xl:hidden absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#87E64C] text-[#1F1F1F] text-[9px] font-bold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </div>
              <span className="hidden xl:inline">{isHindi ? 'इच्छा-सूची' : 'Wishlist'}</span>
              {wishlistCount > 0 && (
                <span className="hidden xl:inline-flex w-5 h-5 rounded-full bg-[#F2F9EC] dark:bg-[#1E2E1B] border border-[#E2EBDC] dark:border-[#3A3A3A] text-[#293B27] dark:text-[#87E64C] text-[10px] font-bold items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Button (Always Visible) */}
            <button
              id="header-cart-btn"
              type="button"
              onClick={() => handleLinkClick('/cart')}
              className="group relative h-9 sm:h-10 px-2.5 sm:px-3 lg:px-3.5 rounded-xl bg-[#293B27] dark:bg-[#1E2E1B] text-white hover:bg-[#374E34] dark:hover:bg-[#293B27] border border-transparent dark:border-[#3A3A3A] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out flex items-center justify-center gap-1.5 sm:gap-2 focus:outline-none focus:ring-2 focus:ring-[#87E64C] shrink-0 cursor-pointer"
              aria-label={`Shopping Cart with ${totalItemsCount} items`}
              title="Open Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#87E64C] group-hover:scale-115 transition-transform duration-200 ease-in-out shrink-0" />
              <span className="hidden lg:inline text-xs xl:text-sm font-semibold">
                {isHindi ? 'शॉपिंग बैग' : 'Cart'}
              </span>
              {totalItemsCount > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#87E64C] text-[#1F1F1F] text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* Visible Mobile & Tablet Hamburger Menu Icon (Right side, always visible < 1024px) */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#E2FAD3] dark:bg-[#1E2E1B] border border-[#87E64C]/80 dark:border-[#87E64C]/60 text-[#293B27] dark:text-[#87E64C] hover:bg-[#87E64C] hover:text-[#1F1F1F] dark:hover:bg-[#87E64C] dark:hover:text-[#1F1F1F] active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#87E64C] shrink-0 shadow-2xs cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[2.5]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[2.5]" />
              )}
            </button>
          </div>
        </div>

        {/* Expandable Mobile Search Bar when toggled on mobile (<768px) */}
        {mobileSearchOpen && (
          <div className="md:hidden px-3 sm:px-4 pb-3 pt-2 border-t border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#161816]">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full pl-9 pr-9 py-2.5 text-xs bg-[#F7FEF0] dark:bg-[#1E221E] border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-xl text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#5C6E5A] dark:placeholder-[#9AA898] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                autoFocus
              />
              <Search className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] absolute left-3 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-[#5C6E5A] dark:text-[#9AA898] p-0.5"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            {searchQuery.trim() && searchResults.length > 0 && (
              <div className="mt-2 bg-[#FAFDF7] dark:bg-[#1E221E] rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] p-2 space-y-1">
                {searchResults.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectSearchResult(p.slug)}
                    className="w-full text-left p-2 rounded-lg hover:bg-white dark:hover:bg-[#293B27] text-xs flex items-center justify-between"
                  >
                    <span className="font-medium text-[#1F1F1F] dark:text-[#F5F5F5] truncate pr-2">{p.name}</span>
                    <span className="text-[11px] text-[#293B27] dark:text-[#87E64C] font-bold shrink-0">₹{p.price}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* 2. SECOND ROW – DESKTOP NAVIGATION MENU (1024px+ / lg+)                   */}
        {/* ========================================================================= */}
        <div
          id="header-nav-row"
          className="hidden lg:block border-t border-[#E2EBDC]/80 dark:border-[#3A3A3A] bg-[#FAFDF7]/60 dark:bg-[#181818]/90"
        >
          <div className="container mx-auto px-4 sm:px-6">
            <nav
              style={{ fontWeight: 700 }}
              aria-label="Desktop Navigation"
              className="flex items-center justify-center gap-4 xl:gap-7 text-[11px] xl:text-sm font-bold font-[700] tracking-wider text-[#1F1F1F] dark:text-[#F5F5F5] uppercase py-2.5"
            >
              {/* 1. Home */}
              <button type="button" onClick={() => handleLinkClick('/')} className={getNavItemClass('home')}>
                {isHindi ? 'मुख्य पृष्ठ' : 'Home'}
              </button>

              {/* 2. Shop */}
              <button type="button" onClick={() => handleLinkClick('/shop')} className={getNavItemClass('shop')}>
                {isHindi ? 'सभी उत्पाद' : 'Shop'}
              </button>

              {/* 3. Categories (WITH dropdown arrow) */}
              <div ref={categoryDropdownRef} className="relative">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const nextState = !categoryDropdownOpen;
                    setCategoryDropdownOpen(nextState);
                    if (nextState) {
                      isDropdownToggleActionRef.current = true;
                      navigate('/shop');
                    }
                  }}
                  className={`flex items-center gap-1.5 ${getNavItemClass('categories')}`}
                  aria-expanded={categoryDropdownOpen}
                  aria-haspopup="true"
                >
                  <span>{isHindi ? 'श्रेणियाँ' : 'Categories'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#5C6E5A] dark:text-[#A3A3A3] transition-transform duration-200 ${
                      categoryDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {categoryDropdownOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-72 rounded-2xl bg-white dark:bg-[#242424] shadow-xl border border-[#E2EBDC] dark:border-[#3A3A3A] py-2 z-50 animate-dropdown normal-case">
                    <div className="px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#5C6E5A] dark:text-[#A3A3A3] uppercase border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
                      {isHindi ? 'शास्त्रीय आयुर्वेदिक श्रेणियाँ' : 'Classical Ayurvedic Categories'}
                    </div>
                    <div className="max-h-96 overflow-y-auto py-1">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setCategoryDropdownOpen(false);
                            handleLinkClick(`/shop?category=${encodeURIComponent(cat.slug)}`);
                          }}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2C2C2C] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors flex items-center justify-between cursor-pointer"
                        >
                          <span className="font-bold text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#293B27] dark:hover:text-[#87E64C]">
                            {getCategoryName(cat)}
                          </span>
                          <span className="text-[10px] text-[#5C6E5A] dark:text-[#A3A3A3] bg-[#F7FEF0] dark:bg-[#1E1E1E] px-1.5 py-0.5 rounded border border-[#E2EBDC] dark:border-[#3A3A3A] font-semibold tabular-nums">
                            {cat.productCount ?? 0} {cat.productCount === 1 ? 'item' : 'items'}
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-[#E2EBDC] dark:border-[#3A3A3A] p-2 bg-[#F7FEF0]/50 dark:bg-[#1E1E1E]">
                      <button
                        type="button"
                        onClick={() => {
                          setCategoryDropdownOpen(false);
                          handleLinkClick('/shop');
                        }}
                        className="w-full text-center text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:underline"
                      >
                        {isHindi ? 'संपूर्ण कैटलॉग देखें →' : 'View Complete Catalog →'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 4. About Us */}
              <button type="button" onClick={() => handleLinkClick('/about-us')} className={getNavItemClass('about')}>
                {isHindi ? 'हमारे बारे में' : 'About Us'}
              </button>

              {/* 5. Quality Control */}
              <button
                type="button"
                onClick={() => handleLinkClick('/quality-control')}
                className={getNavItemClass('quality')}
              >
                {isHindi ? 'गुणवत्ता नियंत्रण' : 'Quality Control'}
              </button>

              {/* 6. Terms & Conditions */}
              <button
                type="button"
                onClick={() => handleLinkClick('/terms-and-conditions')}
                className={getNavItemClass('terms')}
              >
                {isHindi ? 'नियम एवं शर्तें' : 'Terms & Conditions'}
              </button>

              {/* 7. FAQ */}
              <button type="button" onClick={() => handleLinkClick('/faq')} className={getNavItemClass('faq')}>
                {isHindi ? 'सामान्य प्रश्न' : 'FAQ'}
              </button>

              {/* 8. Contact Us */}
              <button
                type="button"
                onClick={() => handleLinkClick('/contact')}
                className={getNavItemClass('contact')}
              >
                {isHindi ? 'संपर्क करें' : 'Contact Us'}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Portal-mounted Right-Side Slide-In Mobile & Tablet Navigation Drawer */}
      {mobileDrawerPortal}
    </>
  );
};
