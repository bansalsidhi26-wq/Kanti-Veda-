import { CustomerReview } from '../data/types';

export interface SubmitReviewPayload {
  productId: string;
  productName: string;
  reviewerName: string;
  reviewerEmail?: string;
  location?: string;
  rating: number;
  title: string;
  comment: string;
}

export interface ReviewSubmitResult {
  review: CustomerReview;
  persistedToServer: boolean;
}

export async function fetchCustomerReviews(productId?: string): Promise<CustomerReview[]> {
  try {
    const query = productId ? `?productId=${encodeURIComponent(productId)}` : '';
    const res = await fetch(`/api/reviews${query}`);
    if (!res.ok) return [];
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function submitCustomerReview(payload: SubmitReviewPayload): Promise<ReviewSubmitResult> {
  const res = await fetch('/api/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      'Review submission requires the live backend API server. You can also share your feedback directly with our team on WhatsApp (+91 9896565400).'
    );
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Unable to submit your review. Please check all fields and try again.');
  }

  return {
    review: data.review,
    persistedToServer: true,
  };
}

export async function subscribeNewsletter(email: string): Promise<{ message: string; alreadySubscribed?: boolean }> {
  const res = await fetch('/api/newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      'Newsletter sign-up requires the live backend service. Please connect with us on WhatsApp (+91 9896565400) or email kantiveda02@gmail.com to receive updates.'
    );
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Unable to process subscription right now.');
  }

  return {
    message: data.message || 'Thank you for subscribing to Kantiveda Wellness Notes.',
    alreadySubscribed: Boolean(data.alreadySubscribed),
  };
}
