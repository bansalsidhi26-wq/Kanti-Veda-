import { PRODUCTS, CATEGORIES, BLOG_ARTICLES, BRAND_INFO } from '../data/catalog';
import { Product, Category, BlogArticle, Order, InventoryLog, SiteContent, AdminUser } from '../data/types';

const PRODUCTS_STORAGE_KEY = 'kanti_veda_admin_products_v4';
const CATEGORIES_STORAGE_KEY = 'kanti_veda_admin_categories_v4';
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
// AUTH TOKEN & SESSION MANAGEMENT
// ----------------------------------------------------------------
export function getAdminToken(): string | null {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY) || localStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token: string | null, remember = false): void {
  try {
    if (token) {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
      if (remember) {
        localStorage.setItem(ADMIN_TOKEN_KEY, token);
      }
    } else {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      localStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {}
}

export function getAdminUser(): AdminUser | null {
  try {
    const raw = sessionStorage.getItem(ADMIN_USER_KEY) || localStorage.getItem(ADMIN_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setAdminUser(user: AdminUser | null, remember = false): void {
  try {
    if (user) {
      const serialized = JSON.stringify(user);
      sessionStorage.setItem(ADMIN_USER_KEY, serialized);
      if (remember) {
        localStorage.setItem(ADMIN_USER_KEY, serialized);
      }
    } else {
      sessionStorage.removeItem(ADMIN_USER_KEY);
      localStorage.removeItem(ADMIN_USER_KEY);
    }
  } catch {}
}

export function clearAdminSession(): void {
  setAdminToken(null);
  setAdminUser(null);
}

// ----------------------------------------------------------------
// PRODUCTS LOCAL & REMOTE SYNC
// ----------------------------------------------------------------
export function getStoredProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const existingIds = new Set(parsed.map((p) => p.id));
        const missing = PRODUCTS.filter((p) => !existingIds.has(p.id));
        if (missing.length > 0) {
          const merged = [...parsed, ...missing];
          try {
            localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(merged));
          } catch {}
          return merged;
        }
        return parsed;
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
  try {
    const res = await fetch('/api/products');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        saveStoredProducts(data);
        return data;
      }
    }
  } catch (err) {
    console.warn('Using local products store:', err);
  }
  return getStoredProducts();
}

export async function apiSaveProduct(productData: Partial<Product>, isNew = false): Promise<Product> {
  const token = getAdminToken();
  const url = isNew ? '/api/admin/products' : `/api/admin/products/${productData.id}`;
  const method = isNew ? 'POST' : 'PUT';

  try {
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(productData),
    });

    if (res.ok) {
      const saved: Product = await res.json();
      const current = getStoredProducts();
      let updated: Product[];
      if (isNew) {
        updated = [saved, ...current];
      } else {
        updated = current.map((p) => (p.id === saved.id ? saved : p));
      }
      saveStoredProducts(updated);
      return saved;
    }
  } catch (err) {
    console.warn('API save product failed, using fallback:', err);
  }

  // Fallback local save
  const current = getStoredProducts();
  const saved: Product = {
    ...productData,
    id: productData.id || `kv-prod-${Date.now()}`,
    slug: productData.slug || (productData.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: productData.name || 'Untitled Formulation',
    category: productData.category || 'Bati',
    categorySlug: productData.categorySlug || 'bati',
    subtitle: productData.subtitle || '',
    price: Number(productData.price) || 299,
    mrp: Number(productData.mrp) || 399,
    inStock: productData.inStock !== false && (Number(productData.stockCount) ?? 10) > 0,
    stockCount: Number(productData.stockCount) || 25,
    packSize: productData.packSize || '60 Tablets',
    form: productData.form || 'Tablet',
    shortDesc: productData.shortDesc || '',
    fullDesc: productData.fullDesc || '',
    keyBenefits: productData.keyBenefits || [],
    ingredients: productData.ingredients || [],
    dosageGuideline: productData.dosageGuideline || '1-2 tablets twice daily with warm water',
    storage: productData.storage || 'Store in a cool, dry place away from direct sunlight',
    precautions: productData.precautions || ['Keep out of reach of children.'],
    faqs: productData.faqs || [],
    accentColor: productData.accentColor || '#87E64C',
    illustrationType: productData.illustrationType || 'tablet-bottle',
  };

  const updated = isNew ? [saved, ...current] : current.map((p) => (p.id === saved.id ? saved : p));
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
      const current = getStoredProducts().filter((p) => p.id !== id);
      saveStoredProducts(current);
      return true;
    }
  } catch (err) {
    console.warn('API delete product fallback:', err);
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
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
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
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        saveStoredCategories(data);
        return data;
      }
    }
  } catch (err) {
    console.warn('Using local categories store:', err);
  }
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
      const data = await res.json();
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(data));
      return data;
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
      return true;
    }
  } catch {}
  return false;
}

// ----------------------------------------------------------------
// IMAGE UPLOAD
// ----------------------------------------------------------------
export async function apiUploadImage(dataUrl: string, filename?: string): Promise<string | null> {
  const token = getAdminToken();
  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ dataUrl, filename }),
    });
    if (res.ok) {
      const data = await res.json();
      return data.url;
    }
  } catch (err) {
    console.error('Image upload failed:', err);
  }
  // Return the data URL directly as a robust fallback
  return dataUrl;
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
