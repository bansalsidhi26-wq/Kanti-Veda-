import React, { useMemo, useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BLOG_ARTICLES } from '../data/catalog';
import { BackToHome } from '../components/common/BackToHome';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { buildSafeImageSrc } from '../utils/productImage';
import { ChevronRight, ArrowRight, Clock, Calendar } from 'lucide-react';

export const BlogListPage: React.FC = () => {
  const { navigate } = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)));
    return ['All', ...unique];
  }, []);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-10">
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
          <span className="text-[#1F1F1F] dark:text-[#F5F5F5] font-semibold">
            Ayurvedic Knowledge Journal
          </span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Header */}
      <div className="space-y-5">
        <ScrollReveal variant="fade-up" className="max-w-3xl space-y-3">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#293B27] dark:text-[#87E64C]">
            Ayurvedic Knowledge & Education
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#293B27] dark:text-white">
            Kanti Veda Knowledge Journal
          </h1>
          <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#A0AFA0] leading-relaxed">
            Educational articles on Ayurveda basics, traditional botanicals, classical dosage forms, and mindful storage &amp; quality practices reviewed by B.A.M.S. advisors.
          </p>
        </ScrollReveal>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F]'
                    : 'bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A] text-[#3A4D38] dark:text-[#D4E4CF] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <ScrollReveal variant="line-reveal" delay={100}>
          <div className="h-px w-full bg-[#E2FAD3] dark:bg-[#2E382F]" />
        </ScrollReveal>
      </div>

      {/* Blog Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredArticles.map((article, idx) => (
          <ScrollReveal
            key={article.id}
            variant="fade-up"
            delay={(idx % 3) * 80}
            className="h-full"
          >
            <article
              onClick={() => navigate(`/blog/${article.slug}`)}
              className="group h-full rounded-2xl bg-white dark:bg-[#242424] border border-[#E2FAD3] dark:border-[#3A3A3A] hover:border-[#87E64C] hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(41,59,39,0.2)] transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between"
            >
              <div>
                {article.coverImage && (
                  <div className="h-44 bg-[#F7FEF0] dark:bg-[#192018] border-b border-[#E2FAD3] dark:border-[#324230] p-4 flex items-center justify-center overflow-hidden">
                    <img
                      src={buildSafeImageSrc(article.coverImage)}
                      alt={article.title}
                      loading="lazy"
                      className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0]">
                    <span className="font-bold text-[#293B27] dark:text-[#87E64C] uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="text-lg font-serif font-bold text-[#293B27] dark:text-white group-hover:text-[#1F1F1F] dark:group-hover:text-[#87E64C] transition-colors leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-xs text-[#4A5E48] dark:text-[#A0AFA0] leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-[#E2FAD3]/80 dark:border-[#3A3A3A] flex items-center justify-between text-xs font-semibold text-[#293B27] dark:text-[#87E64C]">
                <span className="text-[11px] font-normal text-[#5C6E5A] dark:text-[#A0AFA0] inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {article.publishedDate}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
};
