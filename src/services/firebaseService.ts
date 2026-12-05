import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  serverTimestamp,
  query,
  where,
  writeBatch,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, auth, storage, OperationType, handleFirestoreError, BOOTSTRAPPED_ADMIN_EMAIL } from '../firebase';
import { Product, Category, SiteContent } from '../data/types';
import { PRODUCTS, CATEGORIES } from '../data/catalog';
import { calculateFinalPrice, getEffectiveDiscountPercentage } from '../utils/pricing';
import { normalizeProductImageUrl, isPermanentImageUrl, MAX_PRODUCT_IMAGE_BYTES } from '../utils/productImage';

const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
const SLUG_PATTERN = /^[a-z0-9-]+$/;

function clampString(value: unknown, maxLength: number, fallback = ''): string {
  const raw = typeof value === 'string' ? value.trim() : fallback;
  return raw.slice(0, maxLength);
}

function sanitizeId(raw: unknown, prefix: string): string {
  const candidate = typeof raw === 'string' ? raw.trim().replace(/[^a-zA-Z0-9_-]/g, '-') : '';
  const cleaned = candidate.slice(0, 128);
  if (cleaned && ID_PATTERN.test(cleaned)) {
    return cleaned;
  }
  return `${prefix}-${Date.now()}`;
}

function sanitizeSlug(raw: unknown, fallbackName: string): string {
  const base = (typeof raw === 'string' && raw.trim() ? raw : fallbackName)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
    .slice(0, 128);
  return base && SLUG_PATTERN.test(base) ? base : `item-${Date.now()}`;
}

export function isCurrentUserFirebaseAdmin(): boolean {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return false;
  return user.email === BOOTSTRAPPED_ADMIN_EMAIL;
}

/**
 * Sanitizes a Product payload so it strictly conforms to firebase-blueprint.json & firestore.rules.
 */
function buildProductFirestorePayload(product: Partial<Product>, isCreate: boolean) {
  const id = sanitizeId(product.id, 'kv-prod');
  const name = clampString(product.name, 160, 'Ayurvedic Formulation') || 'Ayurvedic Formulation';
  const slug = sanitizeSlug(product.slug, name);
  const category = clampString(product.category, 80, 'Tablets') || 'Tablets';
  const categorySlug = sanitizeSlug(product.categorySlug, category).slice(0, 80);
  const mrp = Math.max(0, Math.min(1000000, Math.round(Number(product.mrp ?? product.price ?? 0))));
  const rawPrice = Number(product.price);
  const hasValidPrice = Number.isFinite(rawPrice) && rawPrice > 0 && (mrp === 0 || rawPrice <= mrp);
  const discountPercentage = Math.max(
    0,
    Math.min(
      100,
      getEffectiveDiscountPercentage(
        mrp,
        hasValidPrice ? Math.round(rawPrice) : mrp,
        product.discountPercentage
      )
    )
  );
  const price = hasValidPrice ? Math.round(rawPrice) : calculateFinalPrice(mrp, discountPercentage);
  const stockCount = Math.max(0, Math.min(1000000, Math.round(Number(product.stockCount ?? 50))));
  const inStock = product.inStock !== false && stockCount > 0;
  const packSize = clampString(product.packSize, 60, '60 Tab.') || '60 Tab.';
  const form = clampString(product.form, 60, 'Tablet') || 'Tablet';

  const payload: Record<string, unknown> = {
    id,
    slug,
    name,
    category,
    categorySlug,
    price,
    mrp,
    discountPercentage,
    inStock,
    stockCount,
    packSize,
    form,
    updatedAt: serverTimestamp(),
  };

  if (isCreate) {
    payload.createdAt = serverTimestamp();
  }
  if (product.sanskritName) payload.sanskritName = clampString(product.sanskritName, 160);
  if (product.subtitle) payload.subtitle = clampString(product.subtitle, 240);
  if (product.shortDesc) payload.shortDesc = clampString(product.shortDesc, 600);
  if (product.fullDesc) payload.fullDesc = clampString(product.fullDesc, 3000);
  if (Array.isArray(product.keyBenefits)) {
    payload.keyBenefits = product.keyBenefits
      .filter((b): b is string => typeof b === 'string')
      .slice(0, 12)
      .map((b) => b.slice(0, 200));
  }
  if (Array.isArray(product.ingredients)) {
    payload.ingredients = product.ingredients
      .filter((ing) => ing && typeof ing === 'object')
      .slice(0, 20);
  }
  if (product.dosageGuideline) payload.dosageGuideline = clampString(product.dosageGuideline, 500);
  if (product.storage) payload.storage = clampString(product.storage, 300);
  if (Array.isArray(product.precautions)) {
    payload.precautions = product.precautions
      .filter((p): p is string => typeof p === 'string')
      .slice(0, 10)
      .map((p) => p.slice(0, 240));
  }
  if (Array.isArray(product.faqs)) {
    payload.faqs = product.faqs.filter((f) => f && typeof f === 'object').slice(0, 10);
  }
  if (typeof product.featured === 'boolean') payload.featured = product.featured;
  if (typeof product.bestseller === 'boolean') payload.bestseller = product.bestseller;
  if (product.accentColor) payload.accentColor = clampString(product.accentColor, 32);
  if (product.illustrationType) payload.illustrationType = clampString(product.illustrationType, 40);
  if (product.imageUrl) {
    const normalizedImg = normalizeProductImageUrl(product.imageUrl);
    if (isPermanentImageUrl(normalizedImg)) {
      payload.imageUrl = clampString(normalizedImg, 2048);
    }
  }

  return { id, payload };
}

/**
 * Uploads an optimized product image blob permanently to Firebase Storage
 * under `product-images/` and returns its permanent HTTPS download URL.
 */
export async function uploadProductImageToFirebaseStorage(
  blob: Blob,
  filename: string,
  contentType?: string
): Promise<string> {
  const mime = (contentType || blob.type || 'image/webp').toLowerCase();
  if (!/^image\/(jpeg|jpg|png|webp|gif)$/.test(mime)) {
    throw new Error('Only JPG, PNG, WebP, and GIF images are allowed.');
  }
  if (blob.size <= 0 || blob.size > MAX_PRODUCT_IMAGE_BYTES) {
    throw new Error('Product image must be under 5 MB.');
  }

  const ext =
    mime === 'image/png'
      ? 'png'
      : mime === 'image/webp'
        ? 'webp'
        : mime === 'image/gif'
          ? 'gif'
          : 'jpg';
  const cleanBase = filename
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/(^-|-$)+/g, '')
    .toLowerCase()
    .slice(0, 60) || 'product-image';
  const objectName = `${cleanBase}-${Date.now()}.${ext}`;
  const storageRef = ref(storage, `product-images/${objectName}`);

  await uploadBytes(storageRef, blob, {
    contentType: mime,
    cacheControl: 'public, max-age=31536000, immutable',
  });

  const downloadUrl = await getDownloadURL(storageRef);
  if (!isPermanentImageUrl(downloadUrl)) {
    throw new Error('Firebase Storage returned an invalid download URL.');
  }
  return downloadUrl;
}

function buildCategoryFirestorePayload(category: Partial<Category>) {
  const id = sanitizeId(category.id, 'cat');
  const name = clampString(category.name, 80, 'Tablets') || 'Tablets';
  const slug = sanitizeSlug(category.slug, name).slice(0, 80);

  const payload: Record<string, unknown> = {
    id,
    name,
    slug,
    updatedAt: serverTimestamp(),
  };

  if (category.tagline) payload.tagline = clampString(category.tagline, 200);
  if (category.description) payload.description = clampString(category.description, 800);
  if (category.icon) payload.icon = clampString(category.icon, 40);
  if (typeof category.productCount === 'number' && Number.isFinite(category.productCount)) {
    payload.productCount = Math.max(0, Math.min(10000, Math.round(category.productCount)));
  }

  return { id, payload };
}

export async function fetchProductsFromFirestore(): Promise<Product[]> {
  const path = 'products';
  try {
    const snap = await getDocs(collection(db, path));
    const list: Product[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Record<string, any>;
      const mrp = Math.max(0, Math.round(Number(data.mrp ?? data.price ?? 0)));
      const rawPrice = Number(data.price);
      const hasValidPrice = Number.isFinite(rawPrice) && rawPrice > 0 && (mrp === 0 || rawPrice <= mrp);
      const discountPercentage = getEffectiveDiscountPercentage(
        mrp,
        hasValidPrice ? Math.round(rawPrice) : mrp,
        data.discountPercentage
      );
      list.push({
        ...(data as Product),
        id: data.id || docSnap.id,
        mrp,
        discountPercentage,
        price: hasValidPrice ? Math.round(rawPrice) : calculateFinalPrice(mrp, discountPercentage),
        keyBenefits: Array.isArray(data.keyBenefits) ? data.keyBenefits : [],
        ingredients: Array.isArray(data.ingredients) ? data.ingredients : [],
        precautions: Array.isArray(data.precautions) ? data.precautions : [],
        faqs: Array.isArray(data.faqs) ? data.faqs : [],
        illustrationType: data.illustrationType || 'tablet-bottle',
        accentColor: data.accentColor || '#87E64C',
      });
    });
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveProductToFirestore(
  product: Partial<Product>,
  isNew = false
): Promise<boolean> {
  const { id, payload } = buildProductFirestorePayload(product, isNew);
  const path = `products/${id}`;
  try {
    const ref = doc(db, 'products', id);
    if (isNew) {
      await setDoc(ref, payload);
    } else {
      const existingSnap = await getDoc(ref);
      if (existingSnap.exists()) {
        const existingData = existingSnap.data();
        const updatePayload = { ...payload };
        if (existingData.createdAt) {
          updatePayload.createdAt = existingData.createdAt;
        }
        await setDoc(ref, updatePayload);
      } else {
        await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
      }
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteProductFromFirestore(id: string): Promise<boolean> {
  const cleanId = sanitizeId(id, 'kv-prod');
  const path = `products/${cleanId}`;
  try {
    await deleteDoc(doc(db, 'products', cleanId));
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchCategoriesFromFirestore(): Promise<Category[]> {
  const path = 'categories';
  try {
    const snap = await getDocs(collection(db, path));
    const list: Category[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Category;
      list.push({ ...data, id: data.id || docSnap.id });
    });
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCategoryToFirestore(category: Partial<Category>): Promise<boolean> {
  const { id, payload } = buildCategoryFirestorePayload(category);
  const path = `categories/${id}`;
  try {
    await setDoc(doc(db, 'categories', id), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCategoryFromFirestore(id: string): Promise<boolean> {
  const cleanId = sanitizeId(id, 'cat');
  const path = `categories/${cleanId}`;
  try {
    await deleteDoc(doc(db, 'categories', cleanId));
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchSiteContentFromFirestore(): Promise<SiteContent | null> {
  const path = 'siteContent/main';
  try {
    const snap = await getDoc(doc(db, 'siteContent', 'main'));
    if (!snap.exists()) return null;
    return snap.data() as SiteContent;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveSiteContentToFirestore(content: Partial<SiteContent>): Promise<boolean> {
  const path = 'siteContent/main';
  const payload: Record<string, unknown> = {
    heroTitle: clampString(content.heroTitle, 160, 'Ayurved Ka Anmol Khazana') || 'Ayurved Ka Anmol Khazana',
    customerCarePhone: clampString(content.customerCarePhone, 40, '+91 9896565400') || '+91 9896565400',
    customerCareEmail: clampString(content.customerCareEmail, 160, 'kantiveda02@gmail.com') || 'kantiveda02@gmail.com',
    updatedAt: serverTimestamp(),
  };
  if (content.heroSubtitle !== undefined) payload.heroSubtitle = clampString(content.heroSubtitle, 240);
  if (content.heroTagline !== undefined) payload.heroTagline = clampString(content.heroTagline, 600);
  if (content.heroBadge !== undefined) payload.heroBadge = clampString(content.heroBadge, 160);
  if (content.announcementText !== undefined) payload.announcementText = clampString(content.announcementText, 400);
  if (typeof content.announcementActive === 'boolean') payload.announcementActive = content.announcementActive;
  if (content.announcementLink !== undefined) payload.announcementLink = clampString(content.announcementLink, 200);
  if (content.customerCareWhatsapp !== undefined) payload.customerCareWhatsapp = clampString(content.customerCareWhatsapp, 40);
  if (content.aboutUsSnippet !== undefined) payload.aboutUsSnippet = clampString(content.aboutUsSnippet, 1500);
  if (Array.isArray(content.faqs)) payload.faqs = content.faqs.slice(0, 30);

  try {
    await setDoc(doc(db, 'siteContent', 'main'), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Seeds or syncs any missing official Kanti Veda products & categories into Firestore
 * without duplicating or modifying existing documents.
 * Runs strictly when an authenticated verified Firebase admin is signed in.
 */
export async function seedCatalogToFirestoreIfEmpty(): Promise<void> {
  if (!isCurrentUserFirebaseAdmin()) return;

  const path = 'products';
  try {
    const [existingProductsSnap, existingCategoriesSnap] = await Promise.all([
      getDocs(collection(db, path)),
      getDocs(collection(db, 'categories')),
    ]);

    const normalizeName = (val: unknown) =>
      String(val || '')
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');

    const existingProdIds = new Set<string>();
    const existingProdNames = new Set<string>();
    existingProductsSnap.forEach((d) => {
      const data = d.data() as Record<string, any>;
      existingProdIds.add(d.id);
      if (data.id) existingProdIds.add(String(data.id));
      if (data.name) existingProdNames.add(normalizeName(data.name));
    });

    const existingCatIds = new Set<string>();
    const existingCatSlugs = new Set<string>();
    existingCategoriesSnap.forEach((d) => {
      const data = d.data() as Record<string, any>;
      existingCatIds.add(d.id);
      if (data.slug) existingCatSlugs.add(String(data.slug));
    });

    const batch = writeBatch(db);
    let pendingWrites = 0;

    for (const product of PRODUCTS) {
      const { id, payload } = buildProductFirestorePayload(product, true);
      const normName = normalizeName(product.name);
      if (!existingProdIds.has(id) && !existingProdNames.has(normName)) {
        batch.set(doc(db, 'products', id), payload);
        existingProdIds.add(id);
        existingProdNames.add(normName);
        pendingWrites++;
      }
    }

    for (const cat of CATEGORIES) {
      const { id, payload } = buildCategoryFirestorePayload(cat);
      if (!existingCatIds.has(id) && !existingCatSlugs.has(cat.slug)) {
        batch.set(doc(db, 'categories', id), payload);
        existingCatIds.add(id);
        existingCatSlugs.add(cat.slug);
        pendingWrites++;
      }
    }

    if (pendingWrites > 0) {
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUserOrdersFromFirestore(userId: string) {
  const path = 'orders';
  try {
    const q = query(collection(db, path), where('userId', '==', userId));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export interface FirestoreUserProfile {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

/**
 * Creates or updates a customer's profile document in `users/{uid}`.
 * Strictly excludes passwords and conforms to firebase-blueprint.json maxLength limits.
 */
export async function saveUserProfileToFirestore(
  profile: FirestoreUserProfile
): Promise<boolean> {
  const uid = sanitizeId(profile.uid, 'user');
  const path = `users/${uid}`;
  const fullName = clampString(profile.fullName, 120, 'Customer') || 'Customer';
  const email = clampString(profile.email, 160).toLowerCase();
  const phone = clampString(profile.phone, 24);

  const payload: Record<string, unknown> = {
    uid,
    fullName,
    email,
    phone,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (profile.address) payload.address = clampString(profile.address, 400);
  if (profile.city) payload.city = clampString(profile.city, 80);
  if (profile.state) payload.state = clampString(profile.state, 80);
  if (profile.pincode) payload.pincode = clampString(profile.pincode, 12);

  try {
    await setDoc(doc(db, 'users', uid), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Retrieves a customer's profile document from `users/{uid}`.
 */
export async function getUserProfileFromFirestore(
  uid: string
): Promise<FirestoreUserProfile | null> {
  const cleanUid = sanitizeId(uid, 'user');
  const path = `users/${cleanUid}`;
  try {
    const snap = await getDoc(doc(db, 'users', cleanUid));
    if (!snap.exists()) return null;
    const data = snap.data() as Record<string, any>;
    return {
      uid: data.uid || cleanUid,
      fullName: typeof data.fullName === 'string' ? data.fullName : '',
      email: typeof data.email === 'string' ? data.email : '',
      phone: typeof data.phone === 'string' ? data.phone : '',
      address: typeof data.address === 'string' ? data.address : undefined,
      city: typeof data.city === 'string' ? data.city : undefined,
      state: typeof data.state === 'string' ? data.state : undefined,
      pincode: typeof data.pincode === 'string' ? data.pincode : undefined,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

