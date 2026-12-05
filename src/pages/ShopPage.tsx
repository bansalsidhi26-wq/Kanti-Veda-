import React, { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigation } from '../context/NavigationContext';
import { useCatalog } from '../context/CatalogContext';
import { useLanguage } from '../context/LanguageContext';
import { ProductCard } from '../components/shop/ProductCard';
import { RecentlyViewedSection } from '../components/shop/RecentlyViewedSection';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { buildSafeImageSrc } from '../utils/productImage';
import { Search, Filter, RotateCcw, ChevronRight, X, ArrowUpRight, SlidersHorizontal } from 'lucide-react';

export interface ShopPageProps {
  initialFilter?: 'all' | 'wellness' | 'immunity' | 'new-arrivals';
  pageTitle?: string;
  pageSubtitle?: string;
  badge?: string;
}

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name';

const PRICE_PRESETS: { label: string; hindiLabel: string; min: number; max: number }[] = [
  { label: 'All', hindiLabel: 'सभी', min: 0, max: 5000 },
  { label: 'Under ₹200', hindiLabel: '₹200 से कम', min: 0, max: 200 },
  { label: '₹200 – ₹400', hindiLabel: '₹200 – ₹400', min: 200, max: 400 },
  { label: '₹400+', hindiLabel: '₹400+', min: 400, max: 5000 },
];

const CONCERN_LABELS: Record<string, string> = {
  digestive: 'Digestive Wellness',
  'skin-care': 'Skin Care',
  daily: 'Daily Wellness',
  'herbal-care': 'Herbal Care',
};

export const ShopPage: React.FC<ShopPageProps> = ({
  initialFilter = 'all',
  pageTitle,
  pageSubtitle,
  badge,
}) => {
  const { currentPath, navigate } = useNavigation();
  const { products, categories } = useCatalog();
  const { t, isHindi, getCategoryName } = useLanguage();

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [activeConcern, setActiveConcern] = useState<string>('');
  const [priceMin, setPriceMin] = useState<number>(0);
  const [priceMax, setPriceMax] = useState<number>(5000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>(
    initialFilter === 'new-arrivals' ? 'newest' : 'featured'
  );
  const [localSearch, setLocalSearch] = useState<string>('');
  const [searchFocused, setSearchFocused] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(24);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  // Dynamic list of unique product dosage forms/types from real catalog
  const productTypes = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => {
      const form = (p.form || '').trim();
      if (form) {
        map.set(form, (map.get(form) || 0) + 1);
      }
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [products]);

  // Sync default sort when switching to/from New Arrivals route
  useEffect(() => {
    setSortBy(initialFilter === 'new-arrivals' ? 'newest' : 'featured');
  }, [initialFilter]);

  // Sync search (?q=...) and concern (?concern=...) from URL
  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const q = urlParams.get('q');
      const concern = urlParams.get('concern');
      setLocalSearch(q || '');
      setActiveConcern(concern || '');
    } catch {}
  }, [currentPath]);

  // Lock body scroll & handle Escape when mobile filter drawer is open
  useEffect(() => {
    if (!mobileFilterOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFilterOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileFilterOpen]);

  // Close suggestions dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Smart live search suggestions (top 6 matches)
  const searchSuggestions = useMemo(() => {
    const query = localSearch.toLowerCase().trim();
    if (query.length < 2) return [];
    const normalizedQuery = query.replace(/[^a-z0-9]/g, '');
    return products
      .filter((p) => {
        const nameMatch =
          p.name.toLowerCase().includes(query) ||
          (normalizedQuery.length > 0 &&
            p.name.toLowerCase().replace(/[^a-z0-9]/g, '').includes(normalizedQuery));
        const catMatch = p.category.toLowerCase().includes(query);
        const ingMatch = p.ingredients.some(
          (i) =>
            i.name.toLowerCase().includes(query) ||
            i.botanicalName.toLowerCase().includes(query)
        );
        return nameMatch || catMatch || ingMatch;
      })
      .slice(0, 6);
  }, [products, localSearch]);

  // Stable order index for "newest arrivals" sorting
  const productOrderMap = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p, idx) => map.set(p.id, idx));
    return map;
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Curated filter when accessed from specific navigation link
        if (initialFilter === 'wellness' && selectedCategory === 'all' && !localSearch) {
          const wellnessCategories = ['pure-herbs', 'granules', 'tablets', 'bati', 'guggulu'];
          if (!wellnessCategories.includes(product.categorySlug) && !product.featured) {
            return false;
          }
        } else if (initialFilter === 'immunity' && selectedCategory === 'all' && !localSearch) {
          const isImmunity =
            product.categorySlug === 'pure-herbs' ||
            product.categorySlug === 'bhasma' ||
            product.name.toLowerCase().includes('rasayan') ||
            product.name.toLowerCase().includes('nimbadi') ||
            product.name.toLowerCase().includes('lavangadi') ||
            product.name.toLowerCase().includes('prawal') ||
            product.name.toLowerCase().includes('kaunch');
          if (!isImmunity) return false;
        }

        // Concern filter from Shop by Concern links
        if (activeConcern) {
          const text = `${product.name} ${product.category} ${product.shortDesc}`.toLowerCase();
          if (activeConcern === 'digestive') {
            const match =
              product.categorySlug === 'granules' ||
              product.categorySlug === 'parpati' ||
              /hing|lavang|harad|triphala|chitrak|digest|agni|avipattikar|shankh|abhay|pachan|detox/.test(text);
            if (!match) return false;
          } else if (activeConcern === 'skin-care') {
            const match =
              /neem|nimbadi|manjistha|khadir|arogyavardhini|gandhak|skin|twacha|kaishor|mahamanjisth|detox|haldi|turmeric|aloe|sandal/.test(
                text
              ) || product.categorySlug === 'guggulu';
            if (!match) return false;
          } else if (activeConcern === 'herbal-care') {
            if (product.categorySlug !== 'pure-herbs' && product.categorySlug !== 'bhasma') {
              return false;
            }
          }
        }

        // Category filter
        if (selectedCategory !== 'all' && product.categorySlug !== selectedCategory) {
          return false;
        }
        // Product Type / Dosage Form filter
        if (selectedType !== 'all' && product.form !== selectedType) {
          return false;
        }
        // Price range filter
        if (product.price < priceMin || product.price > priceMax) {
          return false;
        }
        // Availability filter
        if (inStockOnly && !product.inStock) {
          return false;
        }
        // Text search
        if (localSearch.trim()) {
          const query = localSearch.toLowerCase().trim();
          const normalizedQuery = query.replace(/[^a-z0-9]/g, '');
          const matchesName =
            product.name.toLowerCase().includes(query) ||
            (normalizedQuery.length > 0 &&
              product.name.toLowerCase().replace(/[^a-z0-9]/g, '').includes(normalizedQuery));
          const matchesCat = product.category.toLowerCase().includes(query);
          const matchesPack = (product.packSize || '').toLowerCase().includes(query);
          const matchesIng = product.ingredients.some(
            (i) =>
              i.name.toLowerCase().includes(query) ||
              i.botanicalName.toLowerCase().includes(query)
          );
          if (!matchesName && !matchesCat && !matchesPack && !matchesIng) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'newest') {
          return (productOrderMap.get(b.id) ?? 0) - (productOrderMap.get(a.id) ?? 0);
        }
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [
    products,
    initialFilter,
    activeConcern,
    selectedCategory,
    selectedType,
    priceMin,
    priceMax,
    inStockOnly,
    sortBy,
    localSearch,
    productOrderMap,
  ]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'all') count += 1;
    if (selectedType !== 'all') count += 1;
    if (activeConcern) count += 1;
    if (priceMin > 0 || priceMax < 5000) count += 1;
    if (inStockOnly) count += 1;
    if (localSearch.trim()) count += 1;
    return count;
  }, [selectedCategory, selectedType, activeConcern, priceMin, priceMax, inStockOnly, localSearch]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedType('all');
    setActiveConcern('');
    setPriceMin(0);
    setPriceMax(5000);
    setInStockOnly(false);
    setSortBy(initialFilter === 'new-arrivals' ? 'newest' : 'featured');
    setLocalSearch('');
    setVisibleCount(24);
  };

  // Shared Filter Panel Body (used in Desktop Sidebar & Mobile Slide-In Filter Drawer)
  const renderFilterControls = (isDrawer = false) => (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#E2FAD3] dark:border-[#3A3A3A] pb-3">
        <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#293B27] dark:text-[#FFFFFF]">
          <Filter className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
          <span>{isHindi ? 'फ़िल्टर एवं खोज' : 'Filters & Search'}</span>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          className="text-[11px] font-semibold text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-[#293B27] dark:hover:text-[#87E64C] flex items-center gap-1 cursor-pointer"
          title="Clear all filters"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{isHindi ? 'फ़िल्टर साफ़ करें' : 'Clear Filters'}</span>
        </button>
      </div>

      {/* Smart Search with Live Suggestions */}
      <div className="space-y-1.5" ref={!isDrawer ? searchBoxRef : undefined}>
        <label className="text-xs font-semibold text-[#293B27] dark:text-[#F5F5F5]">
          {isHindi ? 'स्मार्ट उत्पाद खोज' : 'Smart Product Search'}
        </label>
        <div className="relative">
          <input
            type="text"
            value={localSearch}
            onFocus={() => !isDrawer && setSearchFocused(true)}
            onChange={(e) => {
              setLocalSearch(e.target.value);
              if (!isDrawer) setSearchFocused(true);
            }}
            placeholder={isHindi ? 'जड़ी-बूटी, नाम खोजें...' : 'Search herbs, tablets, powders...'}
            className="w-full pl-8 pr-8 py-2.5 text-xs border border-[#DCEACC] dark:border-[#3A3A3A] rounded-xl focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] bg-[#F7FEF0] dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#5C6E5A] dark:placeholder-[#A0AFA0]"
          />
          <Search className="w-3.5 h-3.5 text-[#5C6E5A] dark:text-[#A0AFA0] absolute left-2.5 top-3" />
          {localSearch && (
            <button
              type="button"
              onClick={() => setLocalSearch('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-2.5 text-[#5C6E5A] hover:text-[#1F1F1F] dark:hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {!isDrawer && searchFocused && searchSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-xl bg-white dark:bg-[#1E241E] border border-[#DCEACC] dark:border-[#354434] shadow-xl overflow-hidden">
              <div className="px-3 py-1.5 bg-[#F7FEF0] dark:bg-[#171D17] border-b border-[#E2FAD3] dark:border-[#2E3C2B] text-[10px] font-bold uppercase tracking-wider text-[#4E6E47] dark:text-[#87E64C]">
                {isHindi ? 'सुझाए गए उत्पाद' : 'Quick Suggestions'}
              </div>
              <ul className="divide-y divide-[#E2FAD3]/60 dark:divide-[#2E3C2B] max-h-64 overflow-y-auto">
                {searchSuggestions.map((item) => (
                  <li key={`sug-${item.id}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        navigate(`/products/${item.slug}`);
                      }}
                      className="w-full px-3 py-2 flex items-center gap-2.5 text-left hover:bg-[#F7FEF0] dark:hover:bg-[#273226] transition-colors cursor-pointer"
                    >
                      <img
                        src={buildSafeImageSrc(item.imageUrl)}
                        alt={item.name}
                        className="w-8 h-8 rounded-md object-contain bg-[#F7FEF0] dark:bg-[#171D17] p-0.5 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-serif font-bold text-[#293B27] dark:text-white truncate">
                          {item.name}
                        </div>
                        <div className="text-[10px] text-[#5C6E5A] dark:text-[#9BB098] truncate">
                          {item.category} · ₹{item.price}
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#5C6E5A] shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-[#293B27] dark:text-[#F5F5F5]">
          {isHindi ? 'उत्पाद श्रेणी' : 'Product Category'}
        </label>
        <div className="space-y-1 max-h-60 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] font-semibold'
                : 'text-[#4A5E48] dark:text-[#A0AFA0] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E]'
            }`}
          >
            <span>{t('nav.allCategories', 'All Categories')}</span>
            <span className="tabular-nums">{products.length}</span>
          </button>
          {categories.map((cat) => {
            const count = products.filter(
              (p) => p.categorySlug === cat.slug || p.category === cat.name
            ).length;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] font-semibold'
                    : 'text-[#4A5E48] dark:text-[#A0AFA0] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E]'
                }`}
              >
                <span className="truncate pr-2">{getCategoryName(cat)}</span>
                <span className="text-[10px] opacity-75 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Type / Dosage Form Filter */}
      {productTypes.length > 1 && (
        <div className="space-y-2 pt-2 border-t border-[#E2FAD3] dark:border-[#3A3A3A]">
          <label className="text-xs font-semibold text-[#293B27] dark:text-[#F5F5F5]">
            {isHindi ? 'उत्पाद प्रकार' : 'Product Type'}
          </label>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedType('all')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                selectedType === 'all'
                  ? 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] border-[#293B27] dark:border-[#87E64C]'
                  : 'bg-[#F7FEF0] dark:bg-[#1E1E1E] text-[#3A4D38] dark:text-[#D4E4CF] border-[#E2FAD3] dark:border-[#3A3A3A] hover:border-[#87E64C]'
              }`}
            >
              All Types
            </button>
            {productTypes.map(([formName, count]) => (
              <button
                key={formName}
                type="button"
                onClick={() => setSelectedType(formName)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                  selectedType === formName
                    ? 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] border-[#293B27] dark:border-[#87E64C]'
                    : 'bg-[#F7FEF0] dark:bg-[#1E1E1E] text-[#3A4D38] dark:text-[#D4E4CF] border-[#E2FAD3] dark:border-[#3A3A3A] hover:border-[#87E64C]'
                }`}
              >
                {formName} ({count})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Range Filter */}
      <div className="space-y-3 pt-2 border-t border-[#E2FAD3] dark:border-[#3A3A3A]">
        <div className="flex items-center justify-between text-xs font-semibold text-[#293B27] dark:text-[#F5F5F5]">
          <span>{isHindi ? 'मूल्य सीमा' : 'Price Range'}</span>
          <span className="text-[#293B27] dark:text-[#87E64C] font-bold tabular-nums">
            ₹{priceMin} – ₹{priceMax}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const isActive = priceMin === preset.min && priceMax === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setPriceMin(preset.min);
                  setPriceMax(preset.max);
                }}
                className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] border-[#293B27] dark:border-[#87E64C]'
                    : 'bg-[#F7FEF0] dark:bg-[#1E1E1E] text-[#3A4D38] dark:text-[#D4E4CF] border-[#E2FAD3] dark:border-[#3A3A3A] hover:border-[#87E64C]'
                }`}
              >
                {isHindi ? preset.hindiLabel : preset.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0] block mb-0.5">
              {isHindi ? 'न्यूनतम (₹)' : 'Min (₹)'}
            </label>
            <input
              type="number"
              min={0}
              max={priceMax}
              step={25}
              value={priceMin}
              onChange={(e) => setPriceMin(Math.max(0, Math.min(Number(e.target.value) || 0, priceMax)))}
              className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#DCEACC] dark:border-[#3A3A3A] bg-[#F7FEF0] dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-white"
            />
          </div>
          <div>
            <label className="text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0] block mb-0.5">
              {isHindi ? 'अधिकतम (₹)' : 'Max (₹)'}
            </label>
            <input
              type="number"
              min={priceMin}
              max={5000}
              step={25}
              value={priceMax}
              onChange={(e) => setPriceMax(Math.max(priceMin, Math.min(Number(e.target.value) || 5000, 5000)))}
              className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#DCEACC] dark:border-[#3A3A3A] bg-[#F7FEF0] dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-white"
            />
          </div>
        </div>

        <input
          type="range"
          min="100"
          max="5000"
          step="50"
          value={priceMax}
          onChange={(e) => setPriceMax(Math.max(priceMin, Number(e.target.value)))}
          className="w-full accent-[#293B27] dark:accent-[#87E64C]"
          aria-label="Maximum price slider"
        />
      </div>

      {/* Availability Toggle */}
      <div className="pt-2 border-t border-[#E2FAD3] dark:border-[#3A3A3A]">
        <label className="flex items-center gap-2 cursor-pointer text-xs text-[#1F1F1F] dark:text-[#F5F5F5] font-medium">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="rounded border-[#E2FAD3] dark:border-[#3A3A3A] accent-[#293B27] dark:accent-[#87E64C]"
          />
          <span>{isHindi ? 'केवल उपलब्ध उत्पाद' : 'Available Items Only'}</span>
        </label>
      </div>
    </div>
  );

  // Mobile Filter Drawer rendered via portal to avoid containing-block clipping
  const mobileFilterDrawer =
    typeof document !== 'undefined'
      ? createPortal(
          <div
            className={`lg:hidden fixed inset-0 z-[72] overflow-hidden transition-opacity duration-300 ${
              mobileFilterOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={!mobileFilterOpen}
          >
            <div
              onClick={() => setMobileFilterOpen(false)}
              className="absolute inset-0 bg-[#1F1F1F]/60 backdrop-blur-[2px]"
            />
            <aside
              id="mobile-shop-filter-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Filter Ayurvedic Products"
              className={`absolute top-0 left-0 bottom-0 w-[86vw] max-w-[360px] bg-white dark:bg-[#181B18] border-r border-[#E2FAD3] dark:border-[#2E3A2D] shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
                mobileFilterOpen ? 'translate-x-0' : '-translate-x-full'
              }`}
            >
              <div className="px-4 py-3.5 border-b border-[#E2FAD3] dark:border-[#2E3A2D] bg-[#F7FEF0] dark:bg-[#1E251D] flex items-center justify-between shrink-0">
                <span className="font-serif font-bold text-base text-[#293B27] dark:text-white">
                  {isHindi ? 'उत्पाद फ़िल्टर करें' : 'Filter Formulations'}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close Filter Drawer"
                  className="w-9 h-9 rounded-xl bg-white dark:bg-[#242C23] border border-[#E2FAD3] dark:border-[#374E34] text-[#293B27] dark:text-[#87E64C] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto overscroll-contain p-4">
                {renderFilterControls(true)}
              </div>
              <div className="p-4 border-t border-[#E2FAD3] dark:border-[#2E3A2D] bg-[#F7FEF0] dark:bg-[#1E251D] flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2.5 rounded-xl border border-[#293B27]/35 dark:border-[#87E64C]/50 text-[#293B27] dark:text-[#87E64C] text-xs font-bold cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Show {filteredProducts.length} Products
                </button>
              </div>
            </aside>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Breadcrumb Navigation & Back to Home */}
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
            {t('nav.home', 'Home')}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">
            {activeConcern && CONCERN_LABELS[activeConcern]
              ? CONCERN_LABELS[activeConcern]
              : pageTitle || (isHindi ? 'सभी उत्पाद' : 'Shop All Products')}
          </span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Page Header */}
      <ScrollReveal variant="fade-up" className="border-b border-[#E2FAD3] dark:border-[#3A3A3A] pb-6">
        <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#293B27] dark:text-[#87E64C]">
          {activeConcern && CONCERN_LABELS[activeConcern]
            ? 'Shop by Concern'
            : badge || (isHindi ? 'कांतिवेदा स्टोर' : 'Kanti Veda Store')}
        </span>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#293B27] dark:text-[#FFFFFF] mt-1">
          {activeConcern && CONCERN_LABELS[activeConcern]
            ? CONCERN_LABELS[activeConcern]
            : pageTitle || (isHindi ? 'प्रामाणिक शास्त्रीय आयुर्वेदिक योग' : 'Authentic Ayurvedic Formulations')}
        </h1>
        <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A0AFA0] mt-2 max-w-2xl leading-relaxed">
          {pageSubtitle ||
            (isHindi
              ? 'अनुभवी आयुर्वेद आचार्यों एवं बी.ए.एम.एस. डॉक्टरों के मार्गदर्शन में तैयार शास्त्रीय औषधियाँ, वटियाँ, शुद्ध चूर्ण एवं रसायन।'
              : 'Explore our complete catalog of classical herbal preparations, tablets, pure single-herb powders, and revitalizing rasayanas.')}
        </p>
      </ScrollReveal>

      {/* Main Grid: Desktop Sticky Filters Sidebar + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Filters Sidebar */}
        <ScrollReveal variant="slide-left" className="hidden lg:block lg:col-span-1 lg:sticky lg:top-24">
          <aside className="bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A] rounded-2xl p-5 shadow-xs">
            {renderFilterControls(false)}
          </aside>
        </ScrollReveal>

        {/* Products Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top Sort, Mobile Filter Drawer Trigger & Results Counter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A]">
            <div className="flex items-center justify-between sm:justify-start gap-3">
              {/* Mobile/Tablet Filter Drawer Button */}
              <button
                id="mobile-filter-trigger"
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F7FEF0] dark:bg-[#1E261D] border border-[#87E64C]/70 text-[#293B27] dark:text-[#87E64C] text-xs font-bold cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{isHindi ? 'फ़िल्टर' : 'Filters'}</span>
                {activeFilterCount > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-[10px] font-bold flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <span className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
                {isHindi ? (
                  <>
                    कुल <strong className="text-[#293B27] dark:text-[#F5F5F5]">{filteredProducts.length}</strong> में से{' '}
                    <strong className="text-[#293B27] dark:text-[#F5F5F5]">{displayedProducts.length}</strong> उत्पाद
                  </>
                ) : (
                  <>
                    Showing <strong className="text-[#293B27] dark:text-[#F5F5F5]">{displayedProducts.length}</strong> of{' '}
                    <strong className="text-[#293B27] dark:text-[#F5F5F5]">{filteredProducts.length}</strong> authentic formulations
                  </>
                )}
              </span>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2 text-xs">
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[11px] font-bold text-[#293B27] dark:text-[#87E64C] hover:underline mr-2 cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
              <span className="text-[#5C6E5A] dark:text-[#A0AFA0] whitespace-nowrap">
                {isHindi ? 'क्रमबद्ध करें:' : 'Sort by:'}
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort formulations"
                className="px-2.5 py-1.5 border border-[#DCEACC] dark:border-[#3A3A3A] rounded-lg bg-[#F7FEF0] dark:bg-[#1E1E1E] text-xs text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
              >
                <option value="featured">{isHindi ? 'प्रमुख पहले' : 'Featured First'}</option>
                <option value="newest">{isHindi ? 'नए उत्पाद (New Arrivals)' : 'New Arrivals'}</option>
                <option value="price-asc">{isHindi ? 'मूल्य: कम से अधिक' : 'Price: Low to High'}</option>
                <option value="price-desc">{isHindi ? 'मूल्य: अधिक से कम' : 'Price: High to Low'}</option>
                <option value="name">{isHindi ? 'वर्णमाला A–Z' : 'Alphabetical A–Z'}</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-[#242424] rounded-2xl border border-[#E2FAD3] dark:border-[#3A3A3A] p-8 space-y-4 animate-fade-in">
              <h3 className="text-base font-serif font-bold text-[#293B27] dark:text-[#F5F5F5]">
                {isHindi ? 'आपके चयनित फ़िल्टर से कोई उत्पाद मेल नहीं खाता' : 'No products match your selected filters'}
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] max-w-sm mx-auto">
                {isHindi
                  ? 'मूल्य सीमा विस्तृत करें, खोज शब्द हटाएं या "सभी श्रेणियाँ" चुनें।'
                  : 'Try widening your price range, clearing the search term, or selecting “All Categories”.'}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-lg bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold hover:bg-[#374E34] dark:hover:bg-[#78d73d] transition-all duration-200 cursor-pointer"
              >
                {isHindi ? 'फ़िल्टर साफ़ करें' : 'Clear Filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedProducts.map((product, idx) => (
                <ScrollReveal
                  key={product.id}
                  variant="fade-up"
                  delay={(idx % 3) * 70}
                  className="h-full"
                >
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          )}

          {/* Load More / Show All Buttons */}
          {visibleCount < filteredProducts.length && (
            <div className="flex items-center justify-center gap-3 flex-wrap pt-6">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 24)}
                className="px-6 py-2.5 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#293B27] dark:hover:bg-[#87E64C] hover:text-white dark:hover:text-[#1F1F1F] transition-all duration-200 cursor-pointer shadow-xs"
              >
                {isHindi
                  ? `और औषधियाँ देखें (${filteredProducts.length - visibleCount} शेष)`
                  : `Load More Formulations (${filteredProducts.length - visibleCount} remaining)`}
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredProducts.length)}
                className="px-5 py-2.5 rounded-xl bg-[#F7FEF0] dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#87E64C] hover:text-[#1F1F1F] transition-all duration-200 cursor-pointer"
              >
                {isHindi ? `सभी ${filteredProducts.length} देखें` : `Show All (${filteredProducts.length})`}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Recently Viewed Products */}
      <RecentlyViewedSection />

      {/* Mobile Filter Drawer */}
      {mobileFilterDrawer}
    </div>
  );
};
