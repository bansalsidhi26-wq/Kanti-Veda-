import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BLOG_ARTICLES } from '../data/catalog';
import { BackToHome } from '../components/common/BackToHome';
import { ChevronRight, ArrowRight, BookOpen, Clock, UserCheck } from 'lucide-react';

export const BlogListPage: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-10">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27]">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA]" />
          <span className="text-[#1F1F1F] font-semibold">Wellness Blog</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Header */}
      <div className="border-b border-[#E2EBDC] pb-6 max-w-3xl space-y-3">
        <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27]">
          Ayurvedic Knowledge & Education
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1F1F]">
          Kanti Veda Wellness Blog
        </h1>
        <p className="text-xs sm:text-sm text-[#5C6E5A] leading-relaxed">
          Educational articles, seasonal Ritucharya guides, and classical ingredient spotlights reviewed by qualified Ayurvedic B.A.M.S. advisors for everyday well-being.
        </p>
      </div>

      {/* Blog Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_ARTICLES.map((article) => (
          <article
            key={article.id}
            onClick={() => navigate(`/blog/${article.slug}`)}
            className="group p-6 rounded-2xl bg-white border border-[#E2EBDC] hover:border-[#87E64C] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[11px] text-[#5C6E5A]">
                <span className="font-semibold text-[#293B27] uppercase">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {article.readTime}
                </span>
              </div>

              <h2 className="text-lg font-serif font-bold text-[#1F1F1F] group-hover:text-[#293B27] transition-colors leading-snug">
                {article.title}
              </h2>

              <p className="text-xs text-[#5C6E5A] leading-relaxed line-clamp-3">
                {article.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E2EBDC] mt-6 flex items-center justify-between text-xs font-semibold text-[#293B27]">
              <span>Read Full Article</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
