import React, { useState, useRef, useEffect, useMemo } from 'react';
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
  Heart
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
  const { isHindi, t, getCategoryName } = useLanguage();
  
  // Navigation & Dropdown States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [wellnessDropdownOpen, setWellnessDropdownOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);

  // Search Bar States
  const [searchQuery, setSearchQuery] = useState('');
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const wellnessDropdownRef = useRef<HTMLDivElement>(null);
  const isDropdownToggleActionRef = useRef<boolean>(false);

  // Image logo error fallback tracker
  const [logoImageError, setLogoImageError] = useState(false);

  // Mutually-exclusive Navigation Item Key
  type NavKey = 'home' | 'about' | 'shop' | 'categories' | 'wellness' | 'quality' | 'blogs' | 'faq' | 'contact' | 'none';

  // Strict mutually exclusive active navigation resolution:
  // ONLY ONE navigation item can ever receive the active state at any time.
  const activeNav = useMemo<NavKey>(() => {
    // If Category dropdown is open, 'categories' is active
    if (categoryDropdownOpen) return 'categories';

    // If Wellness dropdown is open, 'wellness' is active
    if (wellnessDropdownOpen) return 'wellness';

    // 1. HOME: exact match '/' or ''
    if (currentPath === '/' || currentPath === '') return 'home';

    // 2. ABOUT US: /about-us
    if (currentPath === '/about-us' || currentPath.startsWith('/about-us/')) return 'about';

    // 3. SHOP ALL: /shop (without category slug)
    if (currentPath === '/shop' || currentPath.startsWith('/shop?')) return 'shop';

    // 4. SHOP BY CATEGORY: /categories/...
    if (currentPath.startsWith('/categories/')) return 'categories';

    // 5. WELLNESS: /wellness
    if (currentPath === '/wellness' || currentPath.startsWith('/wellness/') || currentPath.startsWith('/wellness?')) return 'wellness';

    // 6. OUR QUALITY: /quality-control
    if (currentPath === '/quality-control' || currentPath.startsWith('/quality-control/')) return 'quality';

    // 7. BLOGS: /blog or /blogs
    if (currentPath === '/blog' || currentPath.startsWith('/blog/') || currentPath === '/blogs' || currentPath.startsWith('/blogs/')) return 'blogs';

    // 8. FAQ: /faq
    if (currentPath === '/faq' || currentPath.startsWith('/faq/')) return 'faq';

    // 9. CONTACT US: /contact
    if (currentPath === '/contact' || currentPath.startsWith('/contact/')) return 'contact';

    return 'none';
  }, [currentPath, categoryDropdownOpen, wellnessDropdownOpen]);

  // General path helper for row 1 action buttons (account, wishlist)
  const isActive = (path: string) => currentPath === path || currentPath.startsWith(path);

  // Helper for desktop navigation button styling:
  // - All 8 navigation menu labels are strictly BOLD (font-bold / font-weight 700) in ALL states
  // - Active item displays a solid green underline ('after:w-full after:bg-[#87E64C]')
  // - Inactive items display an animated expanding green underline on hover ('after:w-0 hover:after:w-full')
  // - Text subtly changes to primary brand forest green ('hover:text-[#293B27]')
  const getNavItemClass = (key: NavKey) => {
    const isActive = activeNav === key;
    return `relative font-bold font-[700] text-xs xl:text-sm tracking-wider uppercase whitespace-nowrap py-2.5 transition-colors duration-250 ease-out cursor-pointer select-none after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2.5px] after:bg-[#87E64C] after:rounded-full after:origin-left after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isActive
        ? 'text-[#293B27] dark:text-[#87E64C] after:scale-x-100'
        : 'text-[#1F1F1F] dark:text-[#E0E0E0] hover:text-[#293B27] dark:hover:text-[#87E64C] after:scale-x-0 hover:after:scale-x-100 focus-visible:after:scale-x-100'
    }`;
  };

  const handleLinkClick = (path: string) => {
    isDropdownToggleActionRef.current = false;
    setCategoryDropdownOpen(false);
    setWellnessDropdownOpen(false);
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
    setWellnessDropdownOpen(false);
    setMobileCategoryOpen(false);
    setMobileMenuOpen(false);
    setSearchDropdownOpen(false);
    setMobileSearchOpen(false);
  }, [currentPath]);

  // Close dropdowns and search on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(target)) {
        setCategoryDropdownOpen(false);
      }
      if (wellnessDropdownRef.current && !wellnessDropdownRef.current.contains(target)) {
        setWellnessDropdownOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(target)) {
        setSearchDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter products for functional search bar (by name or category or description)
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => 
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q) ||
      p.ingredients.some(i => i.name.toLowerCase().includes(q) || i.botanicalName.toLowerCase().includes(q))
    ).slice(0, 5);
  }, [searchQuery, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchDropdownOpen(false);
    setMobileSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleSelectSearchResult = (slug: string) => {
    setSearchQuery('');
    setSearchDropdownOpen(false);
    setMobileSearchOpen(false);
    navigate(`/products/${slug}`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/98 dark:bg-[#121212]/98 backdrop-blur-md border-b border-[#E2EBDC] dark:border-[#3A3A3A] shadow-xs transition-colors">
      
      {/* ========================================================================= */}
      {/* TOP ANNOUNCEMENT BAR (Preserved layout & 4 contacts)                      */}
      {/* ========================================================================= */}
      <div className="bg-[#293B27] dark:bg-[#0D160C] text-[#F7FEF0] dark:text-[#F5F5F5] text-xs px-3 sm:px-4 py-2 border-b border-[#374E34]/50 dark:border-[#1E2E1B] transition-colors">
        <div className="container mx-auto flex items-center justify-between gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* Main Announcement: Exact required message */}
          <div className="flex items-center gap-2 whitespace-nowrap shrink-0 text-[11px] sm:text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#87E64C] animate-pulse shrink-0" aria-hidden="true" />
            <span className="font-bold tracking-wider uppercase text-[#87E64C]">
              {isHindi ? 'कैश ऑन डिलीवरी उपलब्ध नहीं | ₹999 या अधिक के ऑर्डर पर मुफ़्त डिलीवरी' : 'NO CASH ON DELIVERY | FREE SHIPPING ON ORDERS OF ₹999 OR MORE'}
            </span>
          </div>

          {/* Right Side: 4 Contacts in a single horizontal row */}
          <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-3.5 text-[11px] whitespace-nowrap shrink-0">

            {/* 1. Phone */}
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

            {/* 2. WhatsApp */}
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

            {/* 3. Instagram */}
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

            {/* 4. Email */}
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
      {/* 1. FIRST ROW – MAIN HEADER (Single Horizontal Line Left to Right)         */}
      {/*    1. Kanti Veda Logo (Extreme Left, ample space for uploaded logo)       */}
      {/*    2. Wide Search Bar ("Search for products...")                          */}
      {/*    3. Theme Switcher (White Theme / Black Theme)                          */}
      {/*    4. Account Login (User icon + "Login" label)                           */}
      {/*    5. Wishlist (Heart icon + "Wishlist" label + dynamic count)            */}
      {/*    6. Shopping Cart (Cart icon + "Cart" label + dynamic item count)       */}
      {/* ========================================================================= */}
      <div className="container mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 sm:gap-4 lg:gap-6">
        
        {/* 1. Kanti Veda Logo: Extreme Left with dedicated space for uploaded logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 -ml-2 rounded-lg text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#242424] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo Container: User's official Kanti Veda logo image */}
          <button
            onClick={() => handleLinkClick('/')}
            className="text-left group flex items-center gap-2.5 sm:gap-3 focus:outline-none focus:ring-2 focus:ring-[#87E64C] rounded-lg p-0.5 transition-transform"
            aria-label="Kanti Veda Homepage"
          >
            {!logoImageError ? (
              <img
                src="/Images/KANTI%20VEDA%20LOGO.jpeg"
                alt="Kanti Veda - Ayurveda ka anmol khazana"
                onError={() => setLogoImageError(true)}
                className="h-11 sm:h-12 md:h-14 w-auto max-w-[180px] sm:max-w-[220px] md:max-w-[250px] object-contain rounded-md transition-transform duration-200 group-hover:scale-102"
              />
            ) : (
              /* High-fidelity fallback if image cannot be loaded */
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#293B27] to-[#1C281B] border border-[#87E64C]/50 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform shrink-0">
                  <Leaf className="w-5 h-5 text-[#87E64C]" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl sm:text-2xl font-serif font-black text-[#1F1F1F] dark:text-white tracking-tight group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] transition-colors leading-none">
                      Kanti Veda
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#87E64C] hidden sm:inline-block"></span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] tracking-wider text-[#5C6E5A] dark:text-[#A3A3A3] uppercase font-semibold mt-0.5">
                    Ayurveda ka anmol khazana
                  </span>
                </div>
              </div>
            )}
          </button>
        </div>

        {/* 2. Wide Search Bar: immediately after logo with search icon & placeholder */}
        <div id="header-search-bar" ref={searchContainerRef} className="relative flex-1 max-w-xl xl:max-w-2xl mx-2 hidden md:block">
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

        {/* Action Controls (Right side of Row 1): Theme Toggle, Login, Wishlist, Cart in one line */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0">
          
          {/* Mobile search toggle button */}
          <button
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className="md:hidden p-2 rounded-xl text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#242424] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors"
            aria-label="Toggle Mobile Search"
            title="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Theme Switcher Toggle (White Theme / Black Theme) */}
          <div id="header-theme-toggle" className="shrink-0">
            <ThemeSwitcher variant="icon-button" showLabel={true} />
          </div>

          {/* Language Switcher Toggle (English / हिंदी) */}
          <div id="header-language-toggle" className="shrink-0">
            <LanguageSwitcher variant="icon-button" showLabel={true} />
          </div>

          {/* 3. Account Login: User icon + "Login" label */}
          <button
            id="header-account-btn"
            onClick={() => handleLinkClick('/account')}
            className={`group flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#87E64C] ${
              isActive('/account')
                ? 'text-[#293B27] dark:text-[#87E64C] bg-[#F2F9EC] dark:bg-[#1E2E1B] font-bold shadow-xs'
                : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#242424] hover:text-[#293B27] dark:hover:text-[#87E64C] hover:shadow-xs'
            }`}
            aria-label="Account Login"
            title={user.isLoggedIn ? `Logged in as ${user.fullName}` : 'Login to your account'}
          >
            <User className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#293B27] dark:text-[#87E64C] group-hover:scale-110 transition-transform duration-200 ease-in-out" />
            <span className="hidden sm:inline">
              {user.isLoggedIn ? (user.fullName.split(' ')[0] || (isHindi ? 'खाता' : 'Account')) : (isHindi ? 'लॉगिन' : 'Login')}
            </span>
          </button>

          {/* 4. Wishlist: Heart icon + "Wishlist" label */}
          <button
            id="header-wishlist-btn"
            onClick={() => handleLinkClick('/wishlist')}
            className={`group relative flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#87E64C] ${
              isActive('/wishlist')
                ? 'text-[#293B27] dark:text-[#87E64C] bg-[#F2F9EC] dark:bg-[#1E2E1B] font-bold shadow-xs'
                : 'text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#242424] hover:text-[#293B27] dark:hover:text-[#87E64C] hover:shadow-xs'
            }`}
            aria-label={`Wishlist with ${wishlistCount} saved items`}
            title="View Wishlist"
          >
            <div className="relative">
              <Heart className={`w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:scale-115 transition-transform duration-200 ease-in-out ${wishlistCount > 0 ? 'text-red-500 fill-red-500' : 'text-[#293B27] dark:text-[#87E64C]'}`} />
              {wishlistCount > 0 && (
                <span className="sm:hidden absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#87E64C] text-[#1F1F1F] text-[9px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">{isHindi ? 'इच्छा-सूची' : 'Wishlist'}</span>
            {wishlistCount > 0 && (
              <span className="hidden sm:inline-flex w-5 h-5 rounded-full bg-[#F2F9EC] dark:bg-[#1E2E1B] border border-[#E2EBDC] dark:border-[#3A3A3A] text-[#293B27] dark:text-[#87E64C] text-[10px] font-bold items-center justify-center group-hover:scale-105 transition-transform">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* 5. Shopping Cart: Cart icon + "Cart" label + actual dynamic cart item count */}
          <button
            id="header-cart-btn"
            onClick={() => handleLinkClick('/cart')}
            className="group relative px-3 sm:px-3.5 py-2 rounded-xl bg-[#293B27] dark:bg-[#1E2E1B] text-white hover:bg-[#374E34] dark:hover:bg-[#293B27] border border-transparent dark:border-[#3A3A3A] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#87E64C] shrink-0"
            aria-label={`Shopping Cart with ${totalItemsCount} items`}
            title="Open Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 text-[#87E64C] group-hover:scale-115 transition-transform duration-200 ease-in-out" />
            <span className="hidden sm:inline text-xs sm:text-sm font-semibold">{isHindi ? 'शॉपिंग बैग' : 'Cart'}</span>
            {totalItemsCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#87E64C] text-[#1F1F1F] text-[11px] font-bold flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform duration-200">
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Search Bar when toggled on mobile */}
      {mobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 pt-1 border-t border-[#E2EBDC] bg-white animate-in slide-in-from-top-2 duration-150">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products..."
              className="w-full pl-9 pr-9 py-2 text-xs bg-[#F7FEF0] border border-[#E2EBDC] rounded-xl text-[#1F1F1F] placeholder-[#5C6E5A] focus:outline-none focus:border-[#293B27]"
              autoFocus
            />
            <Search className="w-4 h-4 text-[#5C6E5A] absolute left-3 pointer-events-none" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-[#5C6E5A] p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {/* Mobile search quick results */}
          {searchQuery.trim() && searchResults.length > 0 && (
            <div className="mt-2 bg-[#FAFDF7] rounded-xl border border-[#E2EBDC] p-2 space-y-1">
              {searchResults.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectSearchResult(p.slug)}
                  className="w-full text-left p-2 rounded-lg hover:bg-white text-xs flex items-center justify-between"
                >
                  <span className="font-medium text-[#1F1F1F]">{p.name}</span>
                  <span className="text-[10px] text-[#293B27] font-bold">₹{p.price}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. SECOND ROW – NAVIGATION MENU (Directly Below Row 1)                     */}
      {/*    Horizontally Centered with Exact 8 Items in Exact Order                */}
      {/*    Dropdown arrows ONLY on SHOP BY CATEGORY and WELLNESS                  */}
      {/* ========================================================================= */}
      <div id="header-nav-row" className="hidden lg:block border-t border-[#E2EBDC]/80 dark:border-[#3A3A3A] bg-[#FAFDF7]/60 dark:bg-[#181818]/90">
        <div className="container mx-auto px-4 sm:px-6">
          <nav
            style={{ fontWeight: 700 }}
            className="flex items-center justify-center gap-5 xl:gap-8 text-xs xl:text-sm font-bold font-[700] tracking-wider text-[#1F1F1F] dark:text-[#F5F5F5] uppercase py-2.5"
          >
            
            {/* 1. HOME */}
            <button
              onClick={() => handleLinkClick('/')}
              className={getNavItemClass('home')}
            >
              {isHindi ? 'मुख्य पृष्ठ' : 'HOME'}
            </button>

            {/* 2. ABOUT US */}
            <button
              onClick={() => handleLinkClick('/about-us')}
              className={getNavItemClass('about')}
            >
              {isHindi ? 'हमारे बारे में' : 'ABOUT US'}
            </button>

            {/* 3. SHOP ALL */}
            <button
              onClick={() => handleLinkClick('/shop')}
              className={getNavItemClass('shop')}
            >
              {isHindi ? 'सभी उत्पाद' : 'SHOP ALL'}
            </button>

            {/* 4. SHOP BY CATEGORY (WITH dropdown arrow) */}
            <div
              ref={categoryDropdownRef}
              className="relative"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setWellnessDropdownOpen(false);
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
                <span>{isHindi ? 'श्रेणियाँ' : 'SHOP BY CATEGORY'}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-[#5C6E5A] dark:text-[#A3A3A3] transition-transform duration-200 ${categoryDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {categoryDropdownOpen && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-72 rounded-2xl bg-white dark:bg-[#242424] shadow-xl border border-[#E2EBDC] dark:border-[#3A3A3A] py-2 z-50 animate-dropdown normal-case"
                >
                  <div className="px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#5C6E5A] dark:text-[#A3A3A3] uppercase border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
                    {isHindi ? 'शास्त्रीय आयुर्वेदिक श्रेणियाँ' : 'Classical Ayurvedic Categories'}
                  </div>
                  <div className="max-h-80 overflow-y-auto py-1">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setCategoryDropdownOpen(false);
                          handleLinkClick(`/categories/${cat.slug}`);
                        }}
                        className="w-full text-left px-3.5 py-2 text-xs text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2C2C2C] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors flex items-center justify-between"
                      >
                        <span className="font-bold text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#293B27] dark:hover:text-[#87E64C]">{getCategoryName(cat)}</span>
                        <span className="text-[10px] text-[#5C6E5A] dark:text-[#A3A3A3] bg-[#F7FEF0] dark:bg-[#1E1E1E] px-1.5 py-0.5 rounded border border-[#E2EBDC] dark:border-[#3A3A3A] font-semibold">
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

            {/* 5. WELLNESS (WITH dropdown arrow) */}
            <div
              ref={wellnessDropdownRef}
              className="relative"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCategoryDropdownOpen(false);
                  const nextState = !wellnessDropdownOpen;
                  setWellnessDropdownOpen(nextState);
                  if (nextState) {
                    isDropdownToggleActionRef.current = true;
                    navigate('/wellness');
                  }
                }}
                className={`flex items-center gap-1.5 ${getNavItemClass('wellness')}`}
                aria-expanded={wellnessDropdownOpen}
                aria-haspopup="true"
              >
                <span>{isHindi ? 'स्वास्थ्य एवं स्फूर्ति' : 'WELLNESS'}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-[#5C6E5A] dark:text-[#A3A3A3] transition-transform duration-200 ${wellnessDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {wellnessDropdownOpen && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-64 rounded-2xl bg-white dark:bg-[#242424] shadow-xl border border-[#E2EBDC] dark:border-[#3A3A3A] py-2 z-50 animate-dropdown normal-case"
                >
                  <div className="px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#5C6E5A] dark:text-[#A3A3A3] uppercase border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
                    Ayurvedic Wellness Disciplines
                  </div>
                  <div className="py-1">
                    <button
                      type="button"
                      onClick={() => {
                        setWellnessDropdownOpen(false);
                        handleLinkClick('/wellness?focus=vitality');
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2C2C2C] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors font-bold"
                    >
                      General Vitality & Ojas
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWellnessDropdownOpen(false);
                        handleLinkClick('/wellness?focus=digestive');
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2C2C2C] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors font-bold"
                    >
                      Digestive Harmony (Agni)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWellnessDropdownOpen(false);
                        handleLinkClick('/wellness?focus=metabolic');
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2C2C2C] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors font-bold"
                    >
                      Metabolic & Glycemic Balance
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWellnessDropdownOpen(false);
                        handleLinkClick('/wellness?focus=joint');
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2C2C2C] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors font-bold"
                    >
                      Joint & Mobility Care
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWellnessDropdownOpen(false);
                        handleLinkClick('/wellness?focus=respiratory');
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-[#1F1F1F] dark:text-[#F5F5F5] hover:bg-[#F2F9EC] dark:hover:bg-[#2C2C2C] hover:text-[#293B27] dark:hover:text-[#87E64C] transition-colors font-bold"
                    >
                      Respiratory Defense
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 6. OUR QUALITY (No dropdown arrow) */}
            <button
              onClick={() => handleLinkClick('/quality-control')}
              className={getNavItemClass('quality')}
            >
              {isHindi ? 'गुणवत्ता संकल्प' : 'OUR QUALITY'}
            </button>

            {/* 7. BLOGS (No dropdown arrow) */}
            <button
              onClick={() => handleLinkClick('/blog')}
              className={getNavItemClass('blogs')}
            >
              {isHindi ? 'ब्लॉग' : 'BLOGS'}
            </button>

            {/* 8. FAQ (No dropdown arrow) */}
            <button
              onClick={() => handleLinkClick('/faq')}
              className={getNavItemClass('faq')}
            >
              {isHindi ? 'सामान्य प्रश्न' : 'FAQ'}
            </button>

            {/* 9. CONTACT US (No dropdown arrow) */}
            <button
              onClick={() => handleLinkClick('/contact')}
              className={getNavItemClass('contact')}
            >
              {isHindi ? 'संपर्क करें' : 'CONTACT US'}
            </button>
          </nav>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. MOBILE HAMBURGER DRAWER MENU                                           */}
      {/* ========================================================================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[100px] bottom-0 bg-black/60 z-50 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] h-full max-w-sm w-full p-5 shadow-2xl overflow-y-auto flex flex-col justify-between border-r border-transparent dark:border-[#3A3A3A]">
            <div className="space-y-4">
              
              {/* Brand Header inside Drawer */}
              <div className="border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-3 flex items-center justify-between">
                <div>
                  <img
                    src="/Images/KANTI%20VEDA%20LOGO.jpeg"
                    alt="Kanti Veda"
                    className="h-9 w-auto object-contain rounded-sm mb-1.5"
                  />
                  <p className="text-xs font-semibold text-[#5C6E5A] dark:text-[#A3A3A3] uppercase tracking-wider">
                    Ayurveda ka anmol khazana
                  </p>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-[#1F1F1F] dark:hover:text-white hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] transition-colors"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Theme Selector inside Mobile Drawer */}
              <div className="py-2.5 px-0.5 border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6E5A] dark:text-[#A3A3A3]">
                    {isHindi ? 'वेबसाइट थीम' : 'Website Theme'}
                  </span>
                </div>
                <ThemeSwitcher variant="segmented" />
              </div>

              {/* Language Selector inside Mobile Drawer */}
              <div className="py-2.5 px-0.5 border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6E5A] dark:text-[#A3A3A3]">
                    {isHindi ? 'वेबसाइट भाषा' : 'Website Language'}
                  </span>
                </div>
                <LanguageSwitcher variant="segmented" />
              </div>

              {/* Functional Search inside Drawer */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isHindi ? 'शास्त्रीय आयुर्वेदिक औषधियाँ खोजें...' : 'Search for products...'}
                  className="w-full pl-9 pr-4 py-2 text-xs bg-[#F7FEF0] dark:bg-[#141414] border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-xl text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#5C6E5A] dark:placeholder-[#8E8E8E] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                />
                <Search className="w-4 h-4 text-[#5C6E5A] dark:text-[#8E8E8E] absolute left-3 top-2.5" />
              </form>

              {/* Exact 8 Items in Mobile Menu */}
              <div className="flex flex-col space-y-1 text-xs font-bold tracking-wider uppercase">
                {/* 1. HOME */}
                <button
                  onClick={() => handleLinkClick('/')}
                  className={`text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between font-bold ${
                    activeNav === 'home'
                      ? 'bg-[#293B27] text-white dark:bg-[#1E2E1B] dark:text-[#87E64C]'
                      : 'hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5]'
                  }`}
                >
                  <span>{isHindi ? 'मुख्य पृष्ठ' : 'HOME'}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                {/* 2. ABOUT US */}
                <button
                  onClick={() => handleLinkClick('/about-us')}
                  className={`text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between font-bold ${
                    activeNav === 'about' 
                      ? 'bg-[#293B27] text-white dark:bg-[#1E2E1B] dark:text-[#87E64C]' 
                      : 'hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5]'
                  }`}
                >
                  <span>{isHindi ? 'हमारे बारे में' : 'ABOUT US'}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                {/* 3. SHOP ALL */}
                <button
                  onClick={() => handleLinkClick('/shop')}
                  className={`text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between font-bold ${
                    activeNav === 'shop' 
                      ? 'bg-[#293B27] text-white dark:bg-[#1E2E1B] dark:text-[#87E64C]' 
                      : 'hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5]'
                  }`}
                >
                  <span>{isHindi ? 'सभी उत्पाद' : 'SHOP ALL'}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                {/* 4. SHOP BY CATEGORY (with expander) */}
                <div>
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleLinkClick('/shop')}
                      className={`text-left px-3 py-2.5 flex-1 rounded-xl transition-colors font-bold ${
                        activeNav === 'categories' 
                          ? 'bg-[#293B27] text-white dark:bg-[#1E2E1B] dark:text-[#87E64C]' 
                          : 'hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5]'
                      }`}
                    >
                      {isHindi ? 'श्रेणियाँ' : 'SHOP BY CATEGORY'}
                    </button>
                    <button
                      onClick={() => setMobileCategoryOpen(!mobileCategoryOpen)}
                      className="p-2.5 text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-[#1F1F1F] dark:hover:text-white"
                      aria-label="Toggle Categories"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileCategoryOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>

                  {mobileCategoryOpen && (
                    <div className="pl-4 pr-1 py-1 space-y-1 bg-[#FAFDF7] dark:bg-[#181818] rounded-xl my-1 border border-[#E2EBDC] dark:border-[#3A3A3A]">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => handleLinkClick(`/categories/${cat.slug}`)}
                          className="w-full text-left px-2.5 py-1.5 rounded text-[11px] normal-case text-[#3A4D38] dark:text-[#D4E4CF] hover:bg-[#F2F9EC] dark:hover:bg-[#242424] flex items-center justify-between font-medium"
                        >
                          <span>{getCategoryName(cat)}</span>
                          <span className="text-[10px] text-[#5C6E5A] dark:text-[#A3A3A3]">{cat.productCount ?? 0}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* 5. WELLNESS */}
                <button
                  onClick={() => handleLinkClick('/wellness')}
                  className={`text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between font-bold ${
                    activeNav === 'wellness' 
                      ? 'bg-[#293B27] text-white dark:bg-[#1E2E1B] dark:text-[#87E64C]' 
                      : 'hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5]'
                  }`}
                >
                  <span>{isHindi ? 'स्वास्थ्य एवं स्फूर्ति' : 'WELLNESS'}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                {/* 6. OUR QUALITY */}
                <button
                  onClick={() => handleLinkClick('/quality-control')}
                  className={`text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between font-bold ${
                    activeNav === 'quality' 
                      ? 'bg-[#293B27] text-white dark:bg-[#1E2E1B] dark:text-[#87E64C]' 
                      : 'hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5]'
                  }`}
                >
                  <span>{isHindi ? 'गुणवत्ता संकल्प' : 'OUR QUALITY'}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                {/* 7. BLOGS */}
                <button
                  onClick={() => handleLinkClick('/blog')}
                  className={`text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between font-bold ${
                    activeNav === 'blogs' 
                      ? 'bg-[#293B27] text-white dark:bg-[#1E2E1B] dark:text-[#87E64C]' 
                      : 'hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5]'
                  }`}
                >
                  <span>{isHindi ? 'ब्लॉग' : 'BLOGS'}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                {/* 8. FAQ */}
                <button
                  onClick={() => handleLinkClick('/faq')}
                  className={`text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between font-bold ${
                    activeNav === 'faq' 
                      ? 'bg-[#293B27] text-white dark:bg-[#1E2E1B] dark:text-[#87E64C]' 
                      : 'hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5]'
                  }`}
                >
                  <span>{isHindi ? 'सामान्य प्रश्न' : 'FAQ'}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                {/* 9. CONTACT US */}
                <button
                  onClick={() => handleLinkClick('/contact')}
                  className={`text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between font-bold ${
                    activeNav === 'contact' 
                      ? 'bg-[#293B27] text-white dark:bg-[#1E2E1B] dark:text-[#87E64C]' 
                      : 'hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5]'
                  }`}
                >
                  <span>{isHindi ? 'संपर्क करें' : 'CONTACT US'}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                {/* Mobile Quick Links: Wishlist & Account */}
                <div className="pt-2 border-t border-[#E2EBDC] dark:border-[#3A3A3A] space-y-1">
                  <button
                    onClick={() => handleLinkClick('/wishlist')}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5] flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-red-500" />
                      <span>{isHindi ? `इच्छा-सूची (${wishlistCount})` : `MY WISHLIST (${wishlistCount})`}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>

                  <button
                    onClick={() => handleLinkClick('/account')}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#F2F9EC] dark:hover:bg-[#2A2A2A] text-[#1F1F1F] dark:text-[#F5F5F5] flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <User className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
                      <span>{user.isLoggedIn ? (isHindi ? 'मेरा खाता' : 'MY ACCOUNT') : (isHindi ? 'लॉगिन / साइन इन' : 'LOGIN / SIGN IN')}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Contact Quick Actions at Bottom */}
            <div className="pt-4 border-t border-[#E2EBDC] dark:border-[#3A3A3A] space-y-2">
              <button
                onClick={() => handleLinkClick('/cart')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#293B27] dark:bg-[#1E2E1B] text-white hover:bg-[#374E34] dark:hover:bg-[#293B27] text-xs font-semibold flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#87E64C]" />
                <span>{isHindi ? `शॉपिंग बैग खोलें (${totalItemsCount} वस्तुएं)` : `Open Cart (${totalItemsCount} items)`}</span>
              </button>
              <a
                href={BRAND_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#87E64C] text-[#1F1F1F] text-xs font-bold flex items-center justify-center gap-2"
              >
                <span>WhatsApp Care: +91 9896565400</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
