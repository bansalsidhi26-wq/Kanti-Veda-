import React, { useState, useMemo, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useCatalog } from '../context/CatalogContext';
import { useLanguage } from '../context/LanguageContext';
import { ProductCard } from '../components/shop/ProductCard';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { Search, Filter, RotateCcw, ChevronRight } from 'lucide-react';

export interface ShopPageProps {
  initialFilter?: 'all' | 'wellness' | 'immunity' | 'new-arrivals';
  pageTitle?: string;
  pageSubtitle?: string;
  badge?: string;
}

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
  const [priceMax, setPriceMax] = useState<number>(5000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');
  const [localSearch, setLocalSearch] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(24);

  // Sync search query from header search submission
  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const q = urlParams.get('q');
      if (q) {
        setLocalSearch(q);
      }
    } catch {}
  }, [currentPath]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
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

      // Category filter
      if (selectedCategory !== 'all' && product.categorySlug !== selectedCategory) {
        return false;
      }
      // Price filter
      if (product.price > priceMax) {
        return false;
      }
      // Availability filter
      if (inStockOnly && !product.inStock) {
        return false;
      }
      // Text search (supports hyphen/space-insensitive matching e.g. Madhu-Meh Veda / Madhumeh Veda)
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
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [products, initialFilter, selectedCategory, priceMax, inStockOnly, sortBy, localSearch]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const resetFilters = () => {
    setSelectedCategory('all');
    setPriceMax(5000);
    setInStockOnly(false);
    setSortBy('featured');
    setLocalSearch('');
    setVisibleCount(24);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Breadcrumb Navigation & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27] dark:hover:text-[#87E64C]">{t('nav.home', 'Home')}</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">{pageTitle || (isHindi ? 'सभी उत्पाद' : 'Shop All Products')}</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Page Header */}
      <ScrollReveal variant="fade-up" className="border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-6">
        <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
          {badge || (isHindi ? 'कांतिवेदा स्टोर' : 'Kanti Veda Store')}
        </span>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF] mt-1">
          {pageTitle || (isHindi ? 'प्रामाणिक शास्त्रीय आयुर्वेदिक योग' : 'Authentic Ayurvedic Formulations')}
        </h1>
        <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] mt-2 max-w-2xl leading-relaxed">
          {pageSubtitle || (isHindi
            ? 'अनुभवी आयुर्वेद आचार्यों एवं बी.ए.एम.एस. डॉक्टरों के मार्गदर्शन में तैयार शास्त्रीय औषधियाँ, वटियाँ, औषधीय तैल एवं रस रसायन।'
            : 'Explore our range of classical herbal preparations, tablets, medicated oils, and revitalizing rasayanas developed under the guidance of Ayurveda Acharyas and B.A.M.S. doctors.')}
        </p>
      </ScrollReveal>

      {/* Main Grid: Filters Sidebar + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Filters Sidebar */}
        <ScrollReveal variant="slide-left" className="lg:col-span-1 lg:sticky lg:top-24">
          <aside className="bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-2xl p-5 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E2EBDC] dark:border-[#3A3A3A] pb-3">
            <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
              <Filter className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
              <span>{isHindi ? 'फ़िल्टर एवं खोज' : 'Filters & Search'}</span>
            </div>
            <button
              onClick={resetFilters}
              className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-[#293B27] dark:hover:text-[#87E64C] flex items-center gap-1"
              title="Reset all filters"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{isHindi ? 'रीसेट' : 'Reset'}</span>
            </button>
          </div>

          {/* Search filter input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">{isHindi ? 'कीवर्ड द्वारा खोज' : 'Keyword Search'}</label>
            <div className="relative">
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder={isHindi ? 'जड़ी-बूटी, नाम खोजें...' : 'Search herbs, names...'}
                className="w-full pl-8 pr-3 py-2 text-xs border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C] bg-[#FAFDF7] dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#5C6E5A] dark:placeholder-[#A0AFA0]"
              />
              <Search className="w-3.5 h-3.5 text-[#5C6E5A] dark:text-[#A0AFA0] absolute left-2.5 top-2.5" />
            </div>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">{isHindi ? 'श्रेणियाँ' : 'Category'}</label>
            <div className="space-y-1 max-h-72 overflow-y-auto pr-1">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                  selectedCategory === 'all'
                    ? 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] font-semibold'
                    : 'text-[#5C6E5A] dark:text-[#A0AFA0] hover:bg-[#F2F9EC] dark:hover:bg-[#1E1E1E]'
                }`}
              >
                <span>{t('nav.allCategories', 'All Categories')}</span>
                <span>{products.length}</span>
              </button>
              {categories.map((cat) => {
                const count = products.filter((p) => p.categorySlug === cat.slug || p.category === cat.name).length;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      selectedCategory === cat.slug
                        ? 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] font-semibold'
                        : 'text-[#5C6E5A] dark:text-[#A0AFA0] hover:bg-[#F2F9EC] dark:hover:bg-[#1E1E1E]'
                    }`}
                  >
                    <span className="truncate pr-2">{getCategoryName(cat)}</span>
                    <span className="text-[10px] opacity-75">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">
              <span>{isHindi ? 'अधिकतम मूल्य' : 'Max Price'}</span>
              <span className="text-[#293B27] dark:text-[#87E64C] font-bold tabular-nums">₹{priceMax}</span>
            </div>
            <input
              type="range"
              min="100"
              max="5000"
              step="50"
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full accent-[#293B27] dark:accent-[#87E64C]"
            />
            <div className="flex justify-between text-[10px] text-[#5C6E5A] dark:text-[#A0AFA0]">
              <span>₹100</span>
              <span>₹5,000</span>
            </div>
          </div>

          {/* Availability Toggle */}
          <div className="pt-2 border-t border-[#E2EBDC] dark:border-[#3A3A3A]">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-[#1F1F1F] dark:text-[#F5F5F5] font-medium">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-[#E2EBDC] dark:border-[#3A3A3A] text-[#293B27] dark:text-[#87E64C] focus:ring-0"
              />
              <span>{isHindi ? 'केवल उपलब्ध उत्पाद' : 'Available Items Only'}</span>
            </label>
          </div>
          </aside>
        </ScrollReveal>

        {/* Products Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top Sort and Results Counter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A]">
            <span className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
              {isHindi ? (
                <>कुल <strong className="text-[#1F1F1F] dark:text-[#F5F5F5]">{filteredProducts.length}</strong> में से <strong className="text-[#1F1F1F] dark:text-[#F5F5F5]">{displayedProducts.length}</strong> प्रमाणित औषधियाँ</>
              ) : (
                <>Showing <strong className="text-[#1F1F1F] dark:text-[#F5F5F5]">{displayedProducts.length}</strong> of{' '}
                <strong className="text-[#1F1F1F] dark:text-[#F5F5F5]">{filteredProducts.length}</strong> verified formulations</>
              )}
            </span>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#5C6E5A] dark:text-[#A0AFA0] whitespace-nowrap">{isHindi ? 'क्रमबद्ध करें:' : 'Sort by:'}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-2.5 py-1.5 border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-lg bg-[#FAFDF7] dark:bg-[#1E1E1E] text-xs text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
              >
                <option value="featured">{isHindi ? 'प्रमुख पहले' : 'Featured First'}</option>
                <option value="price-asc">{isHindi ? 'मूल्य: कम से अधिक' : 'Price: Low to High'}</option>
                <option value="price-desc">{isHindi ? 'मूल्य: अधिक से कम' : 'Price: High to Low'}</option>
                <option value="name">{isHindi ? 'नाम (A-Z)' : 'Product Name (A-Z)'}</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-[#242424] rounded-2xl border border-[#E2EBDC] dark:border-[#3A3A3A] p-8 space-y-4 animate-fade-in">
              <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                {isHindi ? 'आपके चयनित फ़िल्टर से कोई उत्पाद मेल नहीं खाता' : 'No products match your selected filters'}
              </h3>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] max-w-sm mx-auto">
                {isHindi
                  ? 'मूल्य सीमा विस्तृत करें, खोज शब्द हटाएं या "सभी श्रेणियाँ" चुनें।'
                  : 'Try widening your price range, clearing the search term, or selecting “All Categories”.'}
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-lg bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold hover:bg-[#374E34] dark:hover:bg-[#78d73d] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                {isHindi ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedProducts.map((product, idx) => (
                <ScrollReveal
                  key={product.id}
                  variant="fade-up"
                  delay={(idx % 3) * 80}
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
                onClick={() => setVisibleCount((prev) => prev + 24)}
                className="px-6 py-2.5 rounded-xl border border-[#293B27] dark:border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#293B27] dark:hover:bg-[#87E64C] hover:text-white dark:hover:text-[#1F1F1F] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer shadow-xs"
              >
                {isHindi
                  ? `और औषधियाँ देखें (${filteredProducts.length - visibleCount} शेष)`
                  : `Load More Formulations (${filteredProducts.length - visibleCount} remaining)`}
              </button>
              <button
                onClick={() => setVisibleCount(filteredProducts.length)}
                className="px-5 py-2.5 rounded-xl bg-[#F2F9EC] dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] text-[#293B27] dark:text-[#87E64C] text-xs font-semibold hover:bg-[#87E64C] hover:text-[#1F1F1F] transition-all duration-200 cursor-pointer"
              >
                {isHindi ? `सभी ${filteredProducts.length} देखें` : `Show All (${filteredProducts.length})`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
