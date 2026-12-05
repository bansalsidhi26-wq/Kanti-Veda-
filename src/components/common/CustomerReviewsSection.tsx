import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Star, CheckCircle2, MessageSquarePlus, ShieldCheck, Loader2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CustomerReview } from '../../data/types';
import { fetchCustomerReviews, submitCustomerReview } from '../../services/reviewsService';
import { useCatalog } from '../../context/CatalogContext';
import { useAccount } from '../../context/AccountContext';
import { useLanguage } from '../../context/LanguageContext';
import { ScrollReveal } from './ScrollReveal';

interface CustomerReviewsSectionProps {
  productId?: string;
  productName?: string;
  compact?: boolean;
}

export const CustomerReviewsSection: React.FC<CustomerReviewsSectionProps> = ({
  productId,
  productName,
  compact = false,
}) => {
  const { products } = useCatalog();
  const { user } = useAccount();
  const { isHindi } = useLanguage();

  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    if (!carouselRef.current) return;
    const step = Math.max(carouselRef.current.clientWidth * 0.85, 280);
    carouselRef.current.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  // Form state
  const [selectedProductId, setSelectedProductId] = useState<string>(productId || products[0]?.id || '');
  const [customerName, setCustomerName] = useState<string>(user?.fullName || '');
  const [customerLocation, setCustomerLocation] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>(user?.email || '');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [title, setTitle] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    if (productId) {
      setSelectedProductId(productId);
    } else if (!selectedProductId && products.length > 0) {
      setSelectedProductId(products[0].id);
    }
  }, [productId, products, selectedProductId]);

  useEffect(() => {
    if (user?.isLoggedIn) {
      setCustomerName((prev: string) => prev || user.fullName || '');
      setCustomerEmail((prev: string) => prev || user.email || '');
    }
  }, [user]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchCustomerReviews(productId)
      .then((data) => {
        if (active) setReviews(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [productId]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return null;
    const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
    return Number((sum / reviews.length).toFixed(1));
  }, [reviews]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const targetId = productId || selectedProductId;
    const matchedProd = products.find((p) => p.id === targetId);
    const targetName = productName || matchedProd?.name || 'Kanti Veda Product';

    if (!targetId) {
      setFeedback({ type: 'error', message: 'Please choose a product to review.' });
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitCustomerReview({
        productId: targetId,
        productName: targetName,
        reviewerName: customerName.trim(),
        location: customerLocation.trim() || undefined,
        reviewerEmail: customerEmail.trim() || undefined,
        rating,
        title: title.trim(),
        comment: comment.trim(),
      });

      setReviews((prev) => [result.review, ...prev]);
      setTitle('');
      setComment('');
      setRating(5);
      setFeedback({
        type: 'success',
        message: isHindi
          ? 'आपकी वास्तविक समीक्षा साझा करने के लिए धन्यवाद।'
          : 'Thank you for sharing your genuine review with the Kanti Veda community.',
      });
      setShowForm(false);
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err?.message || 'Unable to submit review right now. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return '';
    }
  };

  return (
    <section
      aria-label="Genuine Customer Reviews"
      className={compact ? 'py-10 sm:py-12 border-t border-[#E2FAD3] dark:border-[#2E3C2B]' : 'py-16 sm:py-24 bg-white dark:bg-[#171C16] transition-colors'}
    >
      <div className={compact ? 'space-y-7' : 'container mx-auto px-4 sm:px-6 space-y-10'}>
        {/* Header */}
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2FAD3] dark:border-[#2E3C2B] pb-6"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#293B27] dark:text-[#87E64C]">
              {isHindi ? 'वास्तविक ग्राहक अनुभव' : 'Genuine Customer Voices'}
            </p>
            <h2 className={`${compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'} font-serif font-bold text-[#293B27] dark:text-white tracking-tight`}>
              {productName
                ? isHindi
                  ? `${productName} — ग्राहक समीक्षाएँ`
                  : `Customer Reviews for ${productName}`
                : isHindi
                ? 'ग्राहक समीक्षाएँ'
                : 'Customer Reviews'}
            </h2>
            <p className="text-sm text-[#4A5E48] dark:text-[#B6C7B3] leading-relaxed">
              {isHindi
                ? 'हम केवल ग्राहकों द्वारा स्वयं लिखी गई वास्तविक समीक्षाएँ प्रकाशित करते हैं — कोई बनावटी रेटिंग या काल्पनिक प्रशंसापत्र नहीं।'
                : 'We publish only genuine customer feedback submitted directly by real shoppers—never fabricated ratings or synthetic testimonials.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {averageRating !== null && (
              <div className="flex items-center gap-2.5 pr-4 border-r border-[#DCEACC] dark:border-[#2E3C2B]">
                <span className="text-3xl font-serif font-bold text-[#293B27] dark:text-white">
                  {averageRating}
                </span>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-0.5 text-[#293B27] dark:text-[#87E64C]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= Math.round(averageRating)
                            ? 'fill-[#87E64C] text-[#293B27] dark:text-[#87E64C]'
                            : 'text-[#C8D9C3] dark:text-[#3A4A38]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#9BB098]">
                    Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev);
                setFeedback(null);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#293B27] hover:bg-[#374E34] dark:bg-[#87E64C] dark:hover:bg-[#77d63d] text-white dark:text-[#1F1F1F] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {showForm ? <X className="w-3.5 h-3.5" /> : <MessageSquarePlus className="w-3.5 h-3.5" />}
              <span>
                {showForm
                  ? isHindi
                    ? 'फॉर्म बंद करें'
                    : 'Close Form'
                  : isHindi
                  ? 'अपनी समीक्षा लिखें'
                  : 'Write a Review'}
              </span>
            </button>
          </div>
        </ScrollReveal>

        {/* Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={`p-4 rounded-2xl border text-xs sm:text-sm flex items-center gap-2.5 ${
              feedback.type === 'success'
                ? 'bg-[#F7FEF0] dark:bg-[#1E2B1C] border-[#87E64C] text-[#293B27] dark:text-[#D9F9C4]'
                : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-800 dark:text-red-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedback.message}</span>
          </div>
        )}

        {/* Review Submission Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-[#F7FEF0] dark:bg-[#20291F] border border-[#E2FAD3] dark:border-[#324230] p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-serif font-bold text-[#293B27] dark:text-white">
                  {isHindi ? 'अपना अनुभव साझा करें' : 'Share Your Experience'}
                </h3>
                <p className="text-xs text-[#5C6E5A] dark:text-[#9BB098] mt-0.5">
                  {isHindi
                    ? 'यदि आप अपने ऑर्डर वाला ईमेल दर्ज करते हैं, तो सत्यापित खरीदारी (Verified Purchase) स्वतः चिह्नित हो जाएगी।'
                    : 'Optional: enter the email associated with your order so verified purchases can be automatically recognized. Your email is never displayed publicly.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {!productId && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#293B27] dark:text-[#D4E4CF] mb-1.5">
                    Select Product *
                  </label>
                  <select
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#171C16] border border-[#DCEACC] dark:border-[#324230] text-sm text-[#1F1F1F] dark:text-white focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.packSize})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#293B27] dark:text-[#D4E4CF] mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Ananya Verma"
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#171C16] border border-[#DCEACC] dark:border-[#324230] text-sm text-[#1F1F1F] dark:text-white focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#293B27] dark:text-[#D4E4CF] mb-1.5">
                  City / State (Optional)
                </label>
                <input
                  type="text"
                  maxLength={80}
                  value={customerLocation}
                  onChange={(e) => setCustomerLocation(e.target.value)}
                  placeholder="e.g., Jaipur, Rajasthan"
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#171C16] border border-[#DCEACC] dark:border-[#324230] text-sm text-[#1F1F1F] dark:text-white focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#293B27] dark:text-[#D4E4CF] mb-1.5">
                  Email (Optional · Kept Private)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="For order verification only"
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#171C16] border border-[#DCEACC] dark:border-[#324230] text-sm text-[#1F1F1F] dark:text-white focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#293B27] dark:text-[#D4E4CF] mb-1.5">
                  Your Rating *
                </label>
                <div className="flex items-center gap-1.5 py-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      className="p-1 cursor-pointer focus:outline-none"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          star <= (hoverRating || rating)
                            ? 'fill-[#87E64C] text-[#293B27] dark:text-[#87E64C]'
                            : 'text-[#C8D9C3] dark:text-[#3A4A38]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-semibold text-[#293B27] dark:text-[#D4E4CF] ml-2">
                    {rating} / 5
                  </span>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#293B27] dark:text-[#D4E4CF] mb-1.5">
                  Review Headline *
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Summarize your experience in a few words"
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#171C16] border border-[#DCEACC] dark:border-[#324230] text-sm text-[#1F1F1F] dark:text-white focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#293B27] dark:text-[#D4E4CF] mb-1.5">
                  Your Review *
                </label>
                <textarea
                  required
                  minLength={10}
                  maxLength={1200}
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share details on packaging quality, aroma, taste, or your experience with Kanti Veda..."
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#171C16] border border-[#DCEACC] dark:border-[#324230] text-sm text-[#1F1F1F] dark:text-white focus:outline-none focus:border-[#293B27] dark:focus:border-[#87E64C]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2.5 rounded-xl border border-[#DCEACC] dark:border-[#324230] text-xs font-semibold text-[#3A4D38] dark:text-[#D4E4CF] hover:bg-white dark:hover:bg-[#171C16] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 rounded-xl bg-[#87E64C] hover:bg-[#77d63d] text-[#1F1F1F] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{submitting ? 'Submitting...' : 'Submit Genuine Review'}</span>
              </button>
            </div>
          </form>
        )}

        {/* Review List OR Honest Empty State */}
        {loading ? (
          <div className="py-10 flex items-center justify-center gap-2 text-xs text-[#5C6E5A] dark:text-[#9BB098]">
            <Loader2 className="w-4 h-4 animate-spin text-[#87E64C]" />
            <span>Loading verified customer feedback...</span>
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-3xl bg-[#F7FEF0] dark:bg-[#20291F] border border-[#E2FAD3] dark:border-[#324230] p-8 sm:p-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#171C16] border border-[#E2FAD3] dark:border-[#324230] mx-auto flex items-center justify-center text-[#293B27] dark:text-[#87E64C]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 max-w-lg mx-auto">
              <h3 className="text-lg sm:text-xl font-serif font-bold text-[#293B27] dark:text-white">
                {productName
                  ? isHindi
                    ? `${productName} के लिए अभी तक कोई समीक्षा नहीं है`
                    : `No customer reviews yet for ${productName}`
                  : isHindi
                  ? 'अपना वास्तविक अनुभव साझा करने वाले पहले ग्राहक बनें'
                  : 'Be the First to Share Your Authentic Experience'}
              </h3>
              <p className="text-xs sm:text-sm text-[#4A5E48] dark:text-[#B6C7B3] leading-relaxed">
                {isHindi
                  ? 'कांतिवेदा कभी भी बनावटी समीक्षाएँ प्रदर्शित नहीं करता। यदि आपने हमारे उत्पाद का उपयोग किया है, तो कृपया अपनी ईमानदार राय लिखकर अन्य परिवारों की मदद करें।'
                  : 'Kanti Veda never displays synthetic testimonials or inflated ratings. If you have used our Ayurvedic formulations, your honest feedback helps other families choose mindfully.'}
              </p>
            </div>
            {!showForm && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="px-6 py-3 rounded-xl bg-[#87E64C] hover:bg-[#77d63d] text-[#1F1F1F] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>{isHindi ? 'पहली समीक्षा लिखें' : 'Write the First Review'}</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.length > 2 && (
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel('prev')}
                  aria-label="Previous customer reviews"
                  className="w-9 h-9 rounded-xl bg-[#F7FEF0] dark:bg-[#20291F] border border-[#E2FAD3] dark:border-[#324230] text-[#293B27] dark:text-[#87E64C] hover:bg-[#87E64C] hover:text-[#1F1F1F] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('next')}
                  aria-label="Next customer reviews"
                  className="w-9 h-9 rounded-xl bg-[#F7FEF0] dark:bg-[#20291F] border border-[#E2FAD3] dark:border-[#324230] text-[#293B27] dark:text-[#87E64C] hover:bg-[#87E64C] hover:text-[#1F1F1F] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <div
              ref={carouselRef}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {reviews.slice(0, compact ? 12 : 9).map((rev) => (
                <article
                  key={rev.id}
                  className="snap-start shrink-0 w-[86vw] sm:w-[340px] md:w-[360px] rounded-2xl bg-[#F7FEF0] dark:bg-[#20291F] border border-[#E2FAD3] dark:border-[#324230] p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= rev.rating
                                ? 'fill-[#87E64C] text-[#293B27] dark:text-[#87E64C]'
                                : 'text-[#C8D9C3] dark:text-[#3A4A38]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-[#5C6E5A] dark:text-[#9BB098]">
                        {formatDate(rev.createdAt)}
                      </span>
                    </div>

                    {!productId && rev.productName && (
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4E6E47] dark:text-[#87E64C]">
                        {rev.productName}
                      </p>
                    )}

                    <h3 className="font-serif font-bold text-base text-[#293B27] dark:text-white leading-snug">
                      {rev.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#3A4D38] dark:text-[#D4E4CF] leading-relaxed">
                      “{rev.comment}”
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#DCEACC] dark:border-[#324230] flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#293B27] dark:text-white">
                        {rev.reviewerName}
                      </p>
                      {rev.location && (
                        <p className="text-[11px] text-[#5C6E5A] dark:text-[#9BB098]">
                          {rev.location}
                        </p>
                      )}
                    </div>
                    {rev.verifiedPurchase && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#293B27] dark:text-[#87E64C]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#87E64C]" />
                        <span>Verified Purchase</span>
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
