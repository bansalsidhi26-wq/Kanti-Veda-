import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useCatalog } from '../context/CatalogContext';
import { BLOG_ARTICLES } from '../data/catalog';
import { ProductCard } from '../components/shop/ProductCard';
import { BackToHome } from '../components/common/BackToHome';
import { buildSafeImageSrc } from '../utils/productImage';
import {
  ChevronRight,
  Clock,
  Calendar,
  UserCheck,
  CheckCircle2,
  ArrowLeft,
  Share2,
} from 'lucide-react';

interface BlogDetailPageProps {
  articleSlug: string;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ articleSlug }) => {
  const { navigate } = useNavigation();
  const { products } = useCatalog();
  const [copied, setCopied] = useState(false);

  const article = BLOG_ARTICLES.find((a) => a.slug === articleSlug);

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#293B27] dark:text-white">
          Article Not Found
        </h2>
        <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
          The requested knowledge article could not be located.
        </p>
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="px-5 py-2.5 rounded-lg bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-semibold cursor-pointer"
        >
          Return to Knowledge Journal
        </button>
      </div>
    );
  }

  const relatedProducts = products.filter((p) => article.relatedProducts.includes(p.slug));

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-10 max-w-4xl">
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
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer"
          >
            Knowledge Journal
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA] dark:text-[#5C6E5A]" />
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold truncate max-w-xs">
            {article.title}
          </span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Article Header */}
      <header className="space-y-4 border-b border-[#E2FAD3] dark:border-[#3A3A3A] pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
          <span className="font-bold text-[#293B27] dark:text-[#87E64C] uppercase tracking-wider">
            {article.category}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {article.publishedDate}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#293B27] dark:text-[#FFFFFF] leading-tight">
          {article.title}
        </h1>

        <div className="p-4 rounded-xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A] flex items-center justify-between gap-3 text-xs flex-wrap">
          <div className="flex items-center gap-2.5">
            <UserCheck className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
            <div>
              <strong className="text-[#293B27] dark:text-[#F5F5F5]">{article.author}</strong>
              <span className="text-[#5C6E5A] dark:text-[#A0AFA0] block sm:inline sm:ml-1.5">
                ({article.authorRole})
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#293B27] dark:text-[#87E64C] hover:underline cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copied ? 'Link Copied!' : 'Share Article'}</span>
          </button>
        </div>
      </header>

      {/* Authentic Cover Image Showcase */}
      {article.coverImage && (
        <div className="rounded-3xl bg-[#F7FEF0] dark:bg-[#192018] border border-[#E2FAD3] dark:border-[#324230] p-6 sm:p-8 flex items-center justify-center max-h-80 overflow-hidden">
          <img
            src={buildSafeImageSrc(article.coverImage)}
            alt={article.title}
            className="max-h-64 w-auto object-contain"
          />
        </div>
      )}

      {/* Key Takeaways Card */}
      <div className="p-6 rounded-2xl bg-[#F7FEF0] dark:bg-[#1E251D] border border-[#E2FAD3] dark:border-[#324230] space-y-3">
        <h3 className="text-sm font-serif font-bold text-[#293B27] dark:text-[#87E64C] uppercase tracking-wider">
          Key Ayurvedic Insights
        </h3>
        <ul className="space-y-2 text-xs sm:text-sm text-[#1F1F1F] dark:text-[#F5F5F5]">
          {article.keyTakeaways.map((takeaway, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] flex-shrink-0 mt-0.5" />
              <span>{takeaway}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Article Body Sections */}
      <div className="space-y-8 text-sm text-[#1F1F1F] dark:text-[#F5F5F5] leading-relaxed">
        {article.sections.map((section, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#293B27] dark:text-[#FFFFFF]">
              {section.heading}
            </h2>
            <p className="text-[#4A5E48] dark:text-[#B6C7B3] leading-relaxed text-sm sm:text-base">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      {/* Responsible Medical Note */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A] text-xs text-[#5C6E5A] dark:text-[#A0AFA0] space-y-1">
        <strong className="text-[#293B27] dark:text-[#FFFFFF] block">Educational Disclaimer:</strong>
        <p>
          This article is compiled for educational and informational purposes only. It does not replace personal medical advice, diagnosis, or clinical consultation with a qualified Ayurvedic doctor (B.A.M.S.) or healthcare professional.
        </p>
      </div>

      {/* Related Products if applicable */}
      {relatedProducts.length > 0 && (
        <div className="pt-10 border-t border-[#E2FAD3] dark:border-[#3A3A3A] space-y-5">
          <h3 className="text-xl font-serif font-bold text-[#293B27] dark:text-[#FFFFFF]">
            Related Formulations Mentioned in this Article
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="pt-6 border-t border-[#E2FAD3] dark:border-[#3A3A3A] flex justify-between items-center text-xs">
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="text-[#293B27] dark:text-[#87E64C] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Articles</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="text-[#293B27] dark:text-[#87E64C] font-semibold hover:underline cursor-pointer"
        >
          Explore All Products →
        </button>
      </div>
    </div>
  );
};
