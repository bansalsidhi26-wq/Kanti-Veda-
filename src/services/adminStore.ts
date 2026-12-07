import { PRODUCTS, CATEGORIES, BLOG_ARTICLES, BRAND_INFO } from '../data/catalog';
import { Product, Category, BlogArticle, Order, InventoryLog, SiteContent, AdminUser } from '../data/types';
import { calculateFinalPrice, getEffectiveDiscountPercentage } from '../utils/pricing';
import {
  fetchProductsFromFirestore,
  saveProductToFirestore,
  deleteProductFromFirestore,
  fetchCategoriesFromFirestore,
  saveCategoryToFirestore,
  deleteCategoryFromFirestore,
  fetchSiteContentFromFirestore,
  saveSiteContentToFirestore,
  uploadProductImageToFirebaseStorage,
  isCurrentUserFirebaseAdmin,
} from './firebaseService';
import {
  normalizeProductImageUrl,
  isPermanentImageUrl,
  prepareProductImageForUpload,
} from '../utils/productImage';

const PRODUCTS_STORAGE_KEY = 'kanti_veda_admin_products_v10';
const CATEGORIES_STORAGE_KEY = 'kanti_veda_admin_categories_v8';
const BLOG_STORAGE_KEY = 'kanti_veda_admin_blog_v1';
const INQUIRIES_STORAGE_KEY = 'kanti_veda_inquiries_v2';
const ADMIN_TOKEN_KEY = 'kanti_veda_admin_token_v2';
const ADMIN_USER_KEY = 'kanti_veda_admin_user_v2';
const CONTENT_STORAGE_KEY = 'kanti_veda_site_content_v1';

export interface CustomerInquiry {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
  status?: 'unread' | 'read' | 'replied';
  replyNote?: string;
  repliedAt?: string;
}

// ----------------------------------------------------------------
// AUTH TOKEN & SESSION MANAGEMENT (In-Memory Bearer Token)
// ----------------------------------------------------------------
let inMemoryAdminToken: string | null = null;
let inMemoryAdminUser: AdminUser | null = null;

// Purge any legacy browser-stored admin tokens on initialization
try {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(ADMIN_TOKEN_KEY);
    window.localStorage.removeItem(ADMIN_USER_KEY);
    window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    window.sessionStorage.removeItem(ADMIN_USER_KEY);
  }
} catch {}

export function getAdminToken(): string | null {
  return inMemoryAdminToken;
}

export function setAdminToken(token: string | null, _remember = false): void {
  inMemoryAdminToken = token;
}

export function getAdminUser(): AdminUser | null {
  return inMemoryAdminUser;
}

export function setAdminUser(user: AdminUser | null, _remember = false): void {
  inMemoryAdminUser = user;
}

export function clearAdminSession(): void {
  inMemoryAdminToken = null;
  inMemoryAdminUser = null;
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(ADMIN_TOKEN_KEY);
      window.localStorage.removeItem(ADMIN_USER_KEY);
      window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      window.sessionStorage.removeItem(ADMIN_USER_KEY);
    }
  } catch {}
}

const LEGACY_CATEGORY_SLUGS = new Set([
  'bati',
  'tablets',
  'pure-herbs',
  'granules',
  'syrup',
  'syrups',
  'rasayan',
  'loh',
  'bhasma',
  'guggulu',
  'mandur',
  'ayurvedic-tablets',
  'ayurvedic-granules',
  'ayurvedic-powders',
  'ayurvedic-syrups',
  'ayurvedic-rasayan',
  'herbal-products',
]);

const CANONICAL_PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));
const CANONICAL_PRODUCT_BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));

function normalizeRenamedProducts(list: Product[]): Product[] {
  return list.map((p) => {
    let next = p;
    if (next.id === 'kv-s2-019' && next.name === 'Detox Veda Tablet') {
      const replaceOldName = (text: string) => text.replace(/Detox Veda Tablet/g, 'Detoxi Veda');
      next = {
        ...next,
        name: 'Detoxi Veda',
        shortDesc: next.shortDesc ? replaceOldName(next.shortDesc) : next.shortDesc,
        fullDesc: next.fullDesc ? replaceOldName(next.fullDesc) : next.fullDesc,
        faqs: Array.isArray(next.faqs)
          ? next.faqs.map((faq) => ({
              question: replaceOldName(faq.question),
              answer: replaceOldName(faq.answer),
            }))
          : next.faqs,
      };
    }

    // Automatically upgrade legacy category assignments (e.g. from older Firestore snapshots)
    // to the official 13 Kanti Veda categories while keeping custom admin categories intact.
    const canonical =
      CANONICAL_PRODUCT_BY_ID.get(next.id) || CANONICAL_PRODUCT_BY_SLUG.get(next.slug);
    if (
      canonical &&
      (LEGACY_CATEGORY_SLUGS.has(String(next.categorySlug || '').toLowerCase()) ||
        (next.categorySlug === 'parpati' && canonical.categorySlug !== 'parpati'))
    ) {
      next = {
        ...next,
        category: canonical.category,
        categorySlug: canonical.categorySlug,
      };
    }

    return next;
  });
}

function normalizeCategoriesList(list: Category[]): Category[] {
  const canonicalIds = new Set(CATEGORIES.map((c) => c.id));
  const canonicalSlugs = new Set(CATEGORIES.map((c) => c.slug));
  const hasLegacy = list.some((c) => LEGACY_CATEGORY_SLUGS.has(String(c.slug || '').toLowerCase()));
  const missingOfficial = CATEGORIES.some((c) => !list.some((item) => item.slug === c.slug));

  if (!hasLegacy && !missingOfficial) {
    // Ensure canonical categories carry their official imageUrl if omitted in remote store
    const bySlug = new Map(CATEGORIES.map((c) => [c.slug, c]));
    return list.map((c) => {
      const canonical = bySlug.get(c.slug);
      return canonical && !c.imageUrl && canonical.imageUrl
        ? { ...c, imageUrl: canonical.imageUrl }
        : c;
    });
  }

  const customCategories = list.filter(
    (c) =>
      !LEGACY_CATEGORY_SLUGS.has(String(c.slug || '').toLowerCase()) &&
      !canonicalIds.has(c.id) &&
      !canonicalSlugs.has(c.slug)
  );
  return [...CATEGORIES, ...customCategories];
}

// ----------------------------------------------------------------
// PRODUCTS LOCAL & REMOTE SYNC
// ----------------------------------------------------------------
export function getStoredProducts(): Product[] {
  try {
    // Clean legacy cache versions so the 13 official categories & linked images load immediately
    localStorage.removeItem('kanti_veda_admin_products_v4');
    localStorage.removeItem('kanti_veda_admin_categories_v4');
    localStorage.removeItem('kanti_veda_admin_products_v5');
    localStorage.removeItem('kanti_veda_admin_categories_v5');
    localStorage.removeItem('kanti_veda_admin_products_v6');
    localStorage.removeItem('kanti_veda_admin_categories_v6');
    localStorage.removeItem('kanti_veda_admin_products_v7');
    localStorage.removeItem('kanti_veda_admin_categories_v7');
    localStorage.removeItem('kanti_veda_admin_products_v8');
    localStorage.removeItem('kanti_veda_admin_products_v9');
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return normalizeRenamedProducts(parsed);
      }
    }
  } catch {}
  return PRODUCTS;
}

export function saveStoredProducts(products: Product[]): void {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    window.dispatchEvent(new Event('kanti_veda_products_updated'));
  } catch {}
}

export async function fetchProductsFromApi(): Promise<Product[]> {
  let apiProducts: Product[] | null = null;

  try {
    const res = await fetch('/api/products');
    if (res.ok) {
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (Array.isArray(data)) {
          apiProducts = normalizeRenamedProducts(data);
        }
      }
    }
  } catch (err) {
    console.warn('Express API unavailable, checking Firestore:', err);
  }

  // On static Firebase Hosting (where /api/products is unavailable), load directly from Firestore.
  // When both Express API and Firestore are available, merge any Firestore-only admin products
  // so products saved through Firebase Auth never vanish on refresh.
  if (apiProducts) {
    try {
      const firestoreProducts = await fetchProductsFromFirestore();
      if (Array.isArray(firestoreProducts) && firestoreProducts.length > 0) {
        const normalizedFs = normalizeRenamedProducts(firestoreProducts);
        const byId = new Map(apiProducts.map((p) => [p.id, p]));
        const merged = [...apiProducts];
        for (const fsProd of normalizedFs) {
          const existing = byId.get(fsProd.id);
          if (!existing) {
            merged.unshift(fsProd);
          } else if (
            fsProd.imageUrl &&
            isPermanentImageUrl(fsProd.imageUrl) &&
            (!existing.imageUrl ||
              fsProd.imageUrl.startsWith('https://firebasestorage.googleapis.com/'))
          ) {
            const idx = merged.findIndex((p) => p.id === fsProd.id);
            if (idx !== -1) merged[idx] = { ...existing, imageUrl: fsProd.imageUrl };
          }
        }
        saveStoredProducts(merged);
        return merged;
      }
    } catch {
      // Firestore unavailable or offline — Express catalog remains authoritative
    }
    saveStoredProducts(apiProducts);
    return apiProducts;
  }

  // Fallback to Cloud Firestore (supports static Firebase Hosting)
  try {
    const firestoreProducts = await fetchProductsFromFirestore();
    if (Array.isArray(firestoreProducts) && firestoreProducts.length > 0) {
      const normalized = normalizeRenamedProducts(firestoreProducts);
      saveStoredProducts(normalized);
      return normalized;
    }
  } catch (err) {
    console.warn('Firestore products read fallback to local store:', err);
  }

  return getStoredProducts();
}

export async function apiSaveProduct(productData: Partial<Product>, isNew = false): Promise<Product> {
  const token = getAdminToken();
  const url = isNew ? '/api/admin/products' : `/api/admin/products/${productData.id}`;
  const method = isNew ? 'POST' : 'PUT';

  // Enforce permanent image URLs only — never persist temporary blob: or raw Base64 data: URLs
  let cleanImageUrl: string | undefined;
  if (typeof productData.imageUrl === 'string' && productData.imageUrl.trim()) {
    const normalizedImg = normalizeProductImageUrl(productData.imageUrl);
    if (!isPermanentImageUrl(normalizedImg)) {
      throw new Error(
        'Product image must be permanently uploaded (Firebase Storage, /Images/..., /uploads/..., or an https:// URL). Temporary browser previews cannot be saved.'
      );
    }
    cleanImageUrl = normalizedImg;
  } else {
    cleanImageUrl = '';
  }

  const normalizedMrp = Math.max(1, Math.round(Number(productData.mrp ?? productData.price ?? 399)));
  const rawPrice = productData.price !== undefined ? Number(productData.price) : NaN;
  const hasExplicitPrice = Number.isFinite(rawPrice) && rawPrice > 0 && rawPrice <= normalizedMrp;
  const normalizedDiscount =
    productData.discountPercentage !== undefined && Number.isFinite(Number(productData.discountPercentage))
      ? Math.max(0, Math.min(100, Number(productData.discountPercentage)))
      : getEffectiveDiscountPercentage(normalizedMrp, hasExplicitPrice ? Math.round(rawPrice) : normalizedMrp, 15);
  const normalizedPrice = hasExplicitPrice
    ? Math.round(rawPrice)
    : calculateFinalPrice(normalizedMrp, normalizedDiscount);

  const payload: Partial<Product> = {
    ...productData,
    imageUrl: cleanImageUrl,
    mrp: normalizedMrp,
    discountPercentage: normalizedDiscount,
    price: normalizedPrice,
  };

  let savedViaExpress: Product | null = null;

  if (token) {
    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        savedViaExpress = await res.json();
      } else if (res.status === 400 && contentType.includes('application/json')) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || 'Invalid product data. Please verify all fields and try again.');
      }
    } catch (err) {
      if (err instanceof Error && err.message.includes('Invalid')) {
        throw err;
      }
      console.warn('Express API save unavailable, attempting Firestore persistence:', err);
    }
  }

  if (savedViaExpress) {
    const current = getStoredProducts();
    const updated = isNew
      ? [savedViaExpress, ...current.filter((p) => p.id !== savedViaExpress!.id)]
      : current.map((p) => (p.id === savedViaExpress!.id ? savedViaExpress! : p));
    saveStoredProducts(updated);
    if (isCurrentUserFirebaseAdmin()) {
      saveProductToFirestore(savedViaExpress, isNew).catch((err) => {
        console.warn('Background Firestore product sync warning:', err);
      });
    }
    return savedViaExpress;
  }

  // Build normalized persistent product record for Firestore + local store
  const current = getStoredProducts();
  const stockCount = Math.max(0, Math.round(Number(payload.stockCount ?? 25)));
  const saved: Product = {
    ...payload,
    id: payload.id || `kv-prod-${Date.now()}`,
    slug:
      payload.slug ||
      (payload.name || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '') ||
      `product-${Date.now()}`,
    name: (payload.name || 'Untitled Formulation').trim(),
    category: payload.category || 'Patent',
    categorySlug: payload.categorySlug || 'patent',
    subtitle: payload.subtitle || '',
    price: normalizedPrice,
    mrp: normalizedMrp,
    discountPercentage: normalizedDiscount,
    inStock: payload.inStock !== false && stockCount > 0,
    stockCount,
    packSize: payload.packSize || '60 Tab.',
    form: payload.form || 'Tablet',
    shortDesc: payload.shortDesc || '',
    fullDesc: payload.fullDesc || '',
    keyBenefits: payload.keyBenefits || [],
    ingredients: payload.ingredients || [],
    dosageGuideline: payload.dosageGuideline || '1-2 tablets twice daily with warm water',
    storage: payload.storage || 'Store in a cool, dry place away from direct sunlight',
    precautions: payload.precautions || ['Keep out of reach of children.'],
    faqs: payload.faqs || [],
    accentColor: payload.accentColor || '#87E64C',
    illustrationType: payload.illustrationType || 'tablet-bottle',
    imageUrl: cleanImageUrl || undefined,
  };

  if (isCurrentUserFirebaseAdmin()) {
    await saveProductToFirestore(saved, isNew);
  }

  const updated = isNew
    ? [saved, ...current.filter((p) => p.id !== saved.id)]
    : current.map((p) => (p.id === saved.id ? saved : p));
  saveStoredProducts(updated);
  return saved;
}

export async function apiDeleteProduct(id: string): Promise<boolean> {
  const token = getAdminToken();
  try {
    const res = await fetch(`/api/admin/products/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.ok) {
      if (isCurrentUserFirebaseAdmin()) {
        deleteProductFromFirestore(id).catch(() => {});
      }
      const current = getStoredProducts().filter((p) => p.id !== id);
      saveStoredProducts(current);
      return true;
    }
  } catch (err) {
    console.warn('API delete product fallback:', err);
  }

  if (isCurrentUserFirebaseAdmin()) {
    try {
      await deleteProductFromFirestore(id);
    } catch {}
  }

  const current = getStoredProducts().filter((p) => p.id !== id);
  saveStoredProducts(current);
  return true;
}

// ----------------------------------------------------------------
// CATEGORIES LOCAL & REMOTE SYNC
// ----------------------------------------------------------------
export function getStoredCategories(): Category[] {
  try {
    const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return normalizeCategoriesList(parsed);
      }
    }
  } catch {}
  return CATEGORIES;
}

export function saveStoredCategories(categories: Category[]): void {
  try {
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
    window.dispatchEvent(new Event('kanti_veda_categories_updated'));
  } catch {}
}

export async function fetchCategoriesFromApi(): Promise<Category[]> {
  try {
    const res = await fetch('/api/categories');
    if (res.ok) {
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const normalized = normalizeCategoriesList(data);
          saveStoredCategories(normalized);
          return normalized;
        }
      }
    }
  } catch (err) {
    console.warn('Express categories API unavailable, checking Firestore:', err);
  }

  try {
    const firestoreCats = await fetchCategoriesFromFirestore();
    if (Array.isArray(firestoreCats) && firestoreCats.length > 0) {
      const normalized = normalizeCategoriesList(firestoreCats);
      saveStoredCategories(normalized);
      return normalized;
    }
  } catch {}

  return getStoredCategories();
}

export async function apiSaveCategory(catData: Partial<Category>, isNew = false): Promise<Category> {
  const token = getAdminToken();
  const url = isNew ? '/api/admin/categories' : `/api/admin/categories/${catData.id}`;
  const method = isNew ? 'POST' : 'PUT';

  try {
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(catData),
    });

    if (res.ok) {
      const saved: Category = await res.json();
      const current = getStoredCategories();
      const updated = isNew ? [...current, saved] : current.map((c) => (c.id === saved.id ? saved : c));
      saveStoredCategories(updated);
      if (isCurrentUserFirebaseAdmin()) {
        saveCategoryToFirestore(saved).catch(() => {});
      }
      return saved;
    }
  } catch (err) {
    console.warn('API save category fallback:', err);
  }

  const current = getStoredCategories();
  const saved: Category = {
    ...catData,
    id: catData.id || `cat-${Date.now()}`,
    name: catData.name || 'Classical Formulation',
    slug: catData.slug || (catData.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    tagline: catData.tagline || 'Classical Ayurvedic Preparation',
    description: catData.description || 'Traditional Ayurvedic formulation prepared according to classical texts.',
    icon: catData.icon || 'Leaf',
    productCount: catData.productCount || 0,
  };

  if (isCurrentUserFirebaseAdmin()) {
    try {
      await saveCategoryToFirestore(saved);
    } catch {}
  }

  const updated = isNew ? [...current, saved] : current.map((c) => (c.id === saved.id ? saved : c));
  saveStoredCategories(updated);
  return saved;
}

export async function apiDeleteCategory(id: string): Promise<boolean> {
  const token = getAdminToken();
  try {
    await fetch(`/api/admin/categories/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {}

  if (isCurrentUserFirebaseAdmin()) {
    deleteCategoryFromFirestore(id).catch(() => {});
  }

  const current = getStoredCategories().filter((c) => c.id !== id);
  saveStoredCategories(current);
  return true;
}

export async function apiReorderCategories(categoryIds: string[]): Promise<Category[]> {
  const token = getAdminToken();
  try {
    const res = await fetch('/api/admin/categories-reorder', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ categoryIds }),
    });
    if (res.ok) {
      const data = await res.json();
      saveStoredCategories(data);
      return data;
    }
  } catch {}

  const current = getStoredCategories();
  const orderMap = new Map(categoryIds.map((id, index) => [id, index]));
  const sorted = [...current].sort((a, b) => {
    const oA = orderMap.get(a.id) ?? 999;
    const oB = orderMap.get(b.id) ?? 999;
    return oA - oB;
  });
  saveStoredCategories(sorted);
  return sorted;
}

// ----------------------------------------------------------------
// ORDERS LOCAL & REMOTE SYNC
// ----------------------------------------------------------------
export async function fetchOrdersFromApi(): Promise<Order[]> {
  const token = getAdminToken();
  try {
    const res = await fetch('/api/admin/orders', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {}

  // Fallback
  try {
    const stored = localStorage.getItem('kanti_veda_orders_v1');
    if (stored) return JSON.parse(stored);
  } catch {}
  return [];
}

export async function apiUpdateOrderStatus(id: string, status: string, paymentStatus?: string): Promise<boolean> {
  const token = getAdminToken();
  try {
    const res = await fetch(`/api/admin/orders/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status, paymentStatus }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function apiUpdateOrderTracking(id: string, trackingCourier: string, trackingNumber: string): Promise<boolean> {
  const token = getAdminToken();
  try {
    const res = await fetch(`/api/admin/orders/${id}/tracking`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ trackingCourier, trackingNumber }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ----------------------------------------------------------------
// INVENTORY LOGS & STOCK ADJUSTMENT
// ----------------------------------------------------------------
export async function fetchInventoryLogs(): Promise<InventoryLog[]> {
  const token = getAdminToken();
  try {
    const res = await fetch('/api/admin/inventory/logs', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {}
  return [];
}

export async function apiAdjustInventory(productId: string, adjustment: { change?: number; newStock?: number; reason: string }): Promise<boolean> {
  const token = getAdminToken();
  try {
    const res = await fetch('/api/admin/inventory/adjust', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ productId, ...adjustment }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.product) {
        const current = getStoredProducts();
        const updated = current.map((p) => (p.id === data.product.id ? { ...p, stockCount: data.product.stockCount, inStock: data.product.inStock } : p));
        saveStoredProducts(updated);
      }
      return true;
    }
  } catch {}
  return false;
}

// ----------------------------------------------------------------
// CUSTOMER INQUIRIES
// ----------------------------------------------------------------
export function getStoredInquiries(): CustomerInquiry[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

export function saveStoredInquiries(inquiries: CustomerInquiry[]): void {
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
  } catch {}
}

export async function fetchInquiriesFromApi(): Promise<CustomerInquiry[]> {
  const token = getAdminToken();
  try {
    const res = await fetch('/api/admin/inquiries', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      saveStoredInquiries(data);
      return data;
    }
  } catch {}
  return getStoredInquiries();
}

export async function apiUpdateInquiryStatus(id: string, status: 'unread' | 'read' | 'replied'): Promise<boolean> {
  const token = getAdminToken();
  try {
    const res = await fetch(`/api/admin/inquiries/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function apiReplyInquiry(id: string, replyNote: string): Promise<boolean> {
  const token = getAdminToken();
  try {
    const res = await fetch(`/api/admin/inquiries/${id}/reply`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ replyNote }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ----------------------------------------------------------------
// WEBSITE CONTENT MANAGEMENT
// ----------------------------------------------------------------
export async function fetchSiteContent(): Promise<SiteContent> {
  try {
    const res = await fetch('/api/content');
    if (res.ok) {
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(data));
        return data;
      }
    }
  } catch {}

  try {
    const firestoreContent = await fetchSiteContentFromFirestore();
    if (firestoreContent) {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(firestoreContent));
      return firestoreContent;
    }
  } catch {}

  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}

  return {
    heroTitle: 'Ayurved Ka Anmol Khazana',
    heroSubtitle: 'Taking Ayurveda to Every Home',
    heroTagline: 'Pure, classical herbo-mineral preparations and doctor-guided formulations crafted strictly in accordance with authentic Charaka, Sushruta, and Sharangdhara Samhitas.',
    heroBadge: 'Classical Ayurvedic Formulations & Authentic Pharmacopeia',
    announcementText: 'Namaste! Free Pan-India Delivery on all Ayurvedic orders above ₹999. Formulated under guidance of B.A.M.S. Acharyas.',
    announcementActive: true,
    announcementLink: '/shop',
    customerCarePhone: BRAND_INFO.customerCare,
    customerCareWhatsapp: BRAND_INFO.whatsappNumber,
    customerCareEmail: BRAND_INFO.email,
    aboutUsSnippet: 'Kantiveda Ayurved was founded with a singular conviction: taking genuine, unadulterated Ayurveda to every home.',
    faqs: [
      {
        id: 'faq-1',
        question: 'Are Kanti Veda formulations prepared according to classical Ayurvedic texts?',
        answer: 'Yes. All classical formulations are prepared according to referenced Samhitas without synthetic additives or artificial colorants.',
        category: 'Formulations',
      },
    ],
  };
}

export async function apiSaveSiteContent(content: Partial<SiteContent>): Promise<boolean> {
  const token = getAdminToken();
  try {
    const res = await fetch('/api/admin/content', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(content),
    });
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(data));
      window.dispatchEvent(new Event('kanti_veda_content_updated'));
      if (isCurrentUserFirebaseAdmin()) {
        saveSiteContentToFirestore(data).catch(() => {});
      }
      return true;
    }
  } catch {}

  if (isCurrentUserFirebaseAdmin()) {
    try {
      await saveSiteContentToFirestore(content);
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
      window.dispatchEvent(new Event('kanti_veda_content_updated'));
      return true;
    } catch {}
  }
  return false;
}

// ----------------------------------------------------------------
// PERMANENT PRODUCT IMAGE UPLOAD (Firebase Storage + Server /uploads)
// ----------------------------------------------------------------
export interface PermanentImageUploadResult {
  url: string;
  provider: 'firebase-storage' | 'server-uploads';
}

/**
 * Compresses and permanently uploads a selected product image file.
 * - Uses Firebase Storage when signed in as a verified Firebase Admin (works on live Firebase Hosting).
 * - Falls back to the Express `/api/upload` endpoint (writes permanently to `public/uploads/`,
 *   which Vite automatically bundles into `dist/uploads/` on `npm run build`).
 * - Never returns temporary `blob:` or raw Base64 `data:` URLs.
 */
export async function uploadProductImagePermanent(
  file: File
): Promise<PermanentImageUploadResult> {
  const prepared = await prepareProductImageForUpload(file);
  let firebaseError: string | null = null;
  let serverError: string | null = null;

  // 1. Prefer Firebase Storage for permanent cloud URLs compatible with Firebase Hosting
  if (isCurrentUserFirebaseAdmin()) {
    try {
      const downloadUrl = await uploadProductImageToFirebaseStorage(
        prepared.blob,
        prepared.filename,
        prepared.contentType
      );
      return { url: downloadUrl, provider: 'firebase-storage' };
    } catch (err) {
      firebaseError = err instanceof Error ? err.message : 'Firebase Storage upload failed.';
      console.warn('Firebase Storage upload unavailable, trying Express server upload:', err);
    }
  }

  // 2. Upload to Express server (`public/uploads/` — served live & copied into `dist/` on build)
  const token = getAdminToken();
  if (token) {
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          dataUrl: prepared.dataUrl,
          filename: prepared.filename,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (typeof data?.url === 'string' && isPermanentImageUrl(data.url)) {
          return { url: data.url, provider: 'server-uploads' };
        }
      } else if (contentType.includes('application/json')) {
        const errData = await res.json().catch(() => ({}));
        serverError = errData?.error || `Upload failed (HTTP ${res.status})`;
      } else {
        serverError = `Upload endpoint unavailable (HTTP ${res.status})`;
      }
    } catch (err) {
      serverError = err instanceof Error ? err.message : 'Server upload failed.';
    }
  }

  throw new Error(
    firebaseError ||
      serverError ||
      'Unable to permanently upload image. Sign in with your verified Firebase admin account or Admin Portal session, or paste a permanent /Images/... or https:// URL.'
  );
}

export async function apiUploadImage(dataUrl: string, filename?: string): Promise<string | null> {
  const token = getAdminToken();
  if (!token) return null;
  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ dataUrl, filename }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      if (typeof data?.url === 'string' && isPermanentImageUrl(data.url)) {
        return data.url;
      }
    }
  } catch (err) {
    console.error('Image upload failed:', err);
  }
  return null;
}

// Articles helper
export function getStoredArticles(): BlogArticle[] {
  try {
    const raw = localStorage.getItem(BLOG_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return BLOG_ARTICLES;
}

export function saveStoredArticles(articles: BlogArticle[]): void {
  try {
    localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(articles));
  } catch {}
}
