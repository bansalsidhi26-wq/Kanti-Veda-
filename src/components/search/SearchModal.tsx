import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BLOG_ARTICLES } from '../../data/catalog';
import { useCatalog } from '../../context/CatalogContext';
import { ProductVisual } from '../common/ProductVisual';
import { Search, X, ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { isSearchModalOpen, setIsSearchModalOpen, navigate } = useNavigation();
  const { products } = useCatalog();
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchTerm('');
    }
  }, [isSearchModalOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchModalOpen) {
        setIsSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchModalOpen, setIsSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const query = searchTerm.trim().toLowerCase();

  const matchingProducts = query
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.shortDesc.toLowerCase().includes(query) ||
          p.ingredients.some(
            (i) =>
              i.name.toLowerCase().includes(query) ||
              i.botanicalName.toLowerCase().includes(query)
          )
      )
    : products.slice(0, 4); // show featured/trending items initially

  const matchingArticles = query
    ? BLOG_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(query) ||
          a.category.toLowerCase().includes(query) ||
          a.excerpt.toLowerCase().includes(query)
      )
    : BLOG_ARTICLES.slice(0, 2);

  const handleSelectProduct = (slug: string) => {
    setIsSearchModalOpen(false);
    navigate(`/products/${slug}`);
  };

  const handleSelectArticle = (slug: string) => {
    setIsSearchModalOpen(false);
    navigate(`/blog/${slug}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsSearchModalOpen(false)}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#242424] text-[#1F1F1F] dark:text-[#F5F5F5] rounded-2xl shadow-2xl border border-[#E2EBDC] dark:border-[#3A3A3A] overflow-hidden z-10 flex flex-col max-h-[85vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[#E2EBDC] dark:border-[#3A3A3A] flex items-center gap-3 bg-[#F7FEF0] dark:bg-[#1C1C1C]">
          <Search className="w-5 h-5 text-[#293B27] dark:text-[#87E64C]" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by product, herb (e.g. Gudmar, Shallaki, Triphala), or condition..."
            className="flex-1 bg-transparent text-sm text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#5C6E5A] dark:placeholder-[#8E8E8E] focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 text-[#5C6E5A] dark:text-[#8E8E8E] hover:text-[#1F1F1F] dark:hover:text-white rounded-md"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="text-xs px-2.5 py-1 text-[#5C6E5A] dark:text-[#A3A3A3] hover:text-[#1F1F1F] dark:hover:text-white border border-[#E2EBDC] dark:border-[#3A3A3A] rounded-md bg-white dark:bg-[#2A2A2A]"
          >
            ESC
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-4 py-2 border-b border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#202020] text-[11px] text-[#5C6E5A] dark:text-[#A3A3A3] flex items-center gap-2 overflow-x-auto">
          <span className="font-semibold uppercase tracking-wider text-[#293B27] dark:text-[#87E64C] whitespace-nowrap">
            Popular:
          </span>
          {['Madhumeh', 'Chandraprabha', 'Churna', 'Triphala', 'Safed Musli', 'Ortho'].map((term) => (
            <button
              key={term}
              onClick={() => setSearchTerm(term)}
              className="px-2 py-0.5 rounded-md bg-[#F2F9EC] dark:bg-[#2C2C2C] text-[#293B27] dark:text-[#87E64C] hover:bg-[#87E64C]/30 transition-colors whitespace-nowrap"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Products Results */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#5C6E5A] dark:text-[#A3A3A3] uppercase tracking-wider mb-3">
              <span>{query ? `Products (${matchingProducts.length})` : 'Featured Formulations'}</span>
              {matchingProducts.length > 0 && (
                <button
                  onClick={() => {
                    setIsSearchModalOpen(false);
                    navigate('/shop');
                  }}
                  className="text-[#293B27] dark:text-[#87E64C] hover:underline"
                >
                  View full shop
                </button>
              )}
            </div>

            {matchingProducts.length === 0 ? (
              <p className="text-xs text-[#5C6E5A] dark:text-[#A3A3A3] py-3 text-center">
                No Ayurvedic products found matching “{searchTerm}”. Try another herb or category.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handleSelectProduct(p.slug)}
                    className="flex gap-3 p-2.5 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] bg-[#FAFDF7] dark:bg-[#1E1E1E] hover:bg-white dark:hover:bg-[#282828] cursor-pointer transition-colors group"
                  >
                    <div className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden border border-[#E2EBDC]/60 dark:border-[#3A3A3A] bg-white dark:bg-[#181818]">
                      <ProductVisual
                        type={p.illustrationType}
                        productName={p.name}
                        category={p.form}
                        imageUrl={p.imageUrl}
                        size="sm"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <p className="text-[10px] text-[#5C6E5A] dark:text-[#A3A3A3] uppercase font-medium truncate">
                        {p.category} · {p.packSize}
                      </p>
                      <h4 className="text-xs font-semibold text-[#1F1F1F] dark:text-white group-hover:text-[#293B27] dark:group-hover:text-[#87E64C] truncate">
                        {p.name}
                      </h4>
                      <p className="text-xs font-bold text-[#293B27] dark:text-[#87E64C] tabular-nums mt-0.5">
                        ₹{Math.round(p.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Educational Articles Results */}
          <div>
            <div className="text-xs font-semibold text-[#5C6E5A] dark:text-[#A3A3A3] uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C]" />
              <span>{query ? `Wellness Guides (${matchingArticles.length})` : 'Recommended Reading'}</span>
            </div>

            {matchingArticles.length === 0 ? (
              <p className="text-xs text-[#5C6E5A] dark:text-[#A3A3A3] py-2">No educational articles found for this topic.</p>
            ) : (
              <div className="space-y-2">
                {matchingArticles.map((article) => (
                  <div
                    key={article.id}
                    onClick={() => handleSelectArticle(article.slug)}
                    className="p-3 rounded-lg border border-[#E2EBDC] dark:border-[#3A3A3A] bg-[#FAFDF7] dark:bg-[#1E1E1E] hover:bg-[#F2F9EC] dark:hover:bg-[#282828] cursor-pointer transition-colors flex items-center justify-between"
                  >
                    <div>
                      <p className="text-[10px] text-[#5C6E5A] dark:text-[#A3A3A3] uppercase font-medium">
                        {article.category} · {article.readTime}
                      </p>
                      <h5 className="text-xs font-semibold text-[#1F1F1F] dark:text-white hover:text-[#293B27] dark:hover:text-[#87E64C]">
                        {article.title}
                      </h5>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 ml-3" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
