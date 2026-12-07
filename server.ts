import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import fs from 'fs';
import { createClient } from '@supabase/supabase-js';
import { PRODUCTS, CATEGORIES, BRAND_INFO } from './src/data/catalog.ts';
import { calculateFinalPrice, getEffectiveDiscountPercentage } from './src/utils/pricing.ts';
import {
  generateKantiVedaChatReply,
  streamKantiVedaChatReply,
  classifyGeminiError,
  getGeminiClient,
} from './server/aiAssistant.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// ----------------------------------------------------
// SUPABASE BACKEND INTEGRATION
// ----------------------------------------------------
const DEFAULT_SUPABASE_URL = 'https://aiwblifvtsnuormgvfda.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_DYb-ygIbLb_leEKFfdLLMA_V8xr7I0K';

function sanitizeSupabaseUrl(rawUrl?: string | null): string {
  if (!rawUrl || typeof rawUrl !== 'string') return DEFAULT_SUPABASE_URL;
  let trimmed = rawUrl.trim().replace(/^["']|["']$/g, '').trim();
  if (
    !trimmed || 
    trimmed === 'undefined' || 
    trimmed === 'null' || 
    trimmed.includes('your-project') ||
    trimmed === 'MY_SUPABASE_URL'
  ) {
    return DEFAULT_SUPABASE_URL;
  }
  // Auto-prepend https:// if protocol is omitted
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return trimmed;
    }
  } catch {
    // Malformed URL, fall back safely
  }
  return DEFAULT_SUPABASE_URL;
}

function sanitizeSupabaseKey(rawKey?: string | null): string {
  if (!rawKey || typeof rawKey !== 'string') return DEFAULT_SUPABASE_ANON_KEY;
  const trimmed = rawKey.trim().replace(/^["']|["']$/g, '').trim();
  if (
    !trimmed || 
    trimmed === 'undefined' || 
    trimmed === 'null' || 
    trimmed.includes('your-anon-key') ||
    trimmed === 'MY_SUPABASE_KEY'
  ) {
    return DEFAULT_SUPABASE_ANON_KEY;
  }
  return trimmed;
}

const SUPABASE_PROJECT_ID = 'aiwblifvtsnuormgvfda';
const SUPABASE_URL = sanitizeSupabaseUrl(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL);
const SUPABASE_ANON_KEY = sanitizeSupabaseKey(process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY);

function createSafeSupabaseServerClient() {
  try {
    return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  } catch (err: any) {
    console.warn('[Supabase Server] Initializing default client fallback:', err?.message);
    try {
      return createClient(DEFAULT_SUPABASE_URL, DEFAULT_SUPABASE_ANON_KEY, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
    } catch {
      return {
        from: () => ({
          insert: () => ({ select: async () => ({ data: null, error: { message: 'Supabase client unavailable' } }) }),
          select: () => ({ limit: async () => ({ data: null, error: { message: 'Supabase client unavailable' } }) }),
        }),
      } as any;
    }
  }
}

const supabaseServer = createSafeSupabaseServerClient();

async function syncOrderToSupabase(order: any) {
  try {
    const payload = {
      order_number: order.orderNumber,
      customer_name: order.customer?.fullName || 'Guest Customer',
      customer_email: order.customer?.email || '',
      customer_phone: order.customer?.phone || '',
      shipping_address: order.shippingAddress,
      items: order.items,
      subtotal: order.subtotal,
      discount: order.discount || 0,
      shipping: order.shipping || 0,
      total: order.total,
      payment_method: order.paymentMethod,
      payment_status: order.paymentStatus || 'Pending',
      status: order.status || 'Confirmed - Preparing Shipment',
      order_data: order,
      created_at: order.createdAt || new Date().toISOString(),
    };

    const { data, error } = await supabaseServer.from('orders').insert([payload]).select();
    if (error) {
      console.warn('[Supabase Server Sync Notice]', error.message, `(Code: ${error.code})`);
      return { success: false, error: error.message, code: error.code };
    }
    console.log('[Supabase Server Sync Success] Saved order to Supabase:', order.orderNumber);
    return { success: true, data };
  } catch (err: any) {
    console.warn('[Supabase Server Sync Exception]', err?.message);
    return { success: false, error: err?.message };
  }
}

async function syncInquiryToSupabase(inquiry: any) {
  try {
    const payload = {
      full_name: inquiry.fullName,
      email: inquiry.email,
      phone: inquiry.phone || '',
      subject: inquiry.subject || 'Consultation Inquiry',
      message: inquiry.message,
      created_at: inquiry.createdAt || new Date().toISOString(),
    };
    const { data, error } = await supabaseServer.from('inquiries').insert([payload]).select();
    if (error) {
      console.warn('[Supabase Server Inquiry Notice]', error.message, error.code);
      return { success: false, error: error.message };
    }
    return { success: true, data };
  } catch (err: any) {
    return { success: false, error: err?.message };
  }
}

// High body limit for image uploads
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Ensure persistent directories exist
const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOADS_DIR = path.resolve(__dirname, 'public', 'uploads');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Serve public uploaded assets statically
app.use('/uploads', express.static(UPLOADS_DIR));

// Serve optimized product images from public/Images (with transparent .png -> .webp fallback)
const PUBLIC_IMAGES_DIR = path.resolve(__dirname, 'public', 'Images');
const ROOT_IMAGES_DIR = path.resolve(__dirname, 'Images');
if (fs.existsSync(PUBLIC_IMAGES_DIR)) {
  app.use('/Images', (req, res, next) => {
    if (/\.png$/i.test(req.path)) {
      const decodedRel = decodeURIComponent(req.path).replace(/^\/+/, '');
      const webpCandidate = path.resolve(PUBLIC_IMAGES_DIR, decodedRel.replace(/\.png$/i, '.webp'));
      if (webpCandidate.startsWith(PUBLIC_IMAGES_DIR) && fs.existsSync(webpCandidate)) {
        return res.sendFile(webpCandidate);
      }
    }
    return next();
  });
  app.use('/Images', express.static(PUBLIC_IMAGES_DIR));
}
if (fs.existsSync(ROOT_IMAGES_DIR)) {
  app.use('/Images', express.static(ROOT_IMAGES_DIR));
}

// ----------------------------------------------------
// PERSISTENT DATABASE MANAGEMENT (store-db.json)
// ----------------------------------------------------
const DB_FILE = path.resolve(DATA_DIR, 'store-db.json');

interface AdminUserRecord {
  id: string;
  email: string;
  passwordHash: string;
  fullName: string;
  role: 'Super Administrator' | 'Catalog Manager' | 'Orders Specialist';
  permissions: string[];
  status?: 'active' | 'disabled';
  lastLogin?: string;
  lastPasswordReset?: string;
}

interface StoredSession {
  token: string;
  email: string;
  role: string;
  fullName: string;
  permissions: string[];
  expiresAt: number;
  createdAt: string;
}

interface StoreDatabase {
  adminUsers: AdminUserRecord[];
  activeSessions?: StoredSession[];
  passwordResetRequests: Array<{
    id: string;
    email: string;
    token: string;
    createdAt: string;
    expiresAt?: number;
    status: 'pending' | 'resolved';
  }>;
  products: any[];
  categories: any[];
  orders: any[];
  inquiries: any[];
  inventoryLogs: any[];
  reviews?: Array<{
    id: string;
    productId: string;
    productName: string;
    reviewerName: string;
    location?: string;
    rating: number;
    title: string;
    comment: string;
    verifiedPurchase: boolean;
    createdAt: string;
  }>;
  newsletterSubscribers?: Array<{
    email: string;
    subscribedAt: string;
  }>;
  catalogSyncVersion?: string;
  siteContent: {
    heroTitle: string;
    heroSubtitle: string;
    heroTagline: string;
    heroBadge: string;
    announcementText: string;
    announcementActive: boolean;
    announcementLink: string;
    customerCarePhone: string;
    customerCareWhatsapp: string;
    customerCareEmail: string;
    aboutUsSnippet: string;
    faqs: Array<{ id: string; question: string; answer: string; category: string }>;
  };
}

function sanitizeAdminEmail(raw?: string | null): string {
  const fallback = 'bansalsidhi26@gmail.com';
  if (!raw || typeof raw !== 'string') return fallback;
  const cleaned = raw.trim().replace(/^["']|["']$/g, '').trim().toLowerCase();
  if (
    !cleaned ||
    !cleaned.includes('@') ||
    cleaned === 'admin@yourdomain.com' ||
    cleaned === 'my_admin_email'
  ) {
    return fallback;
  }
  return cleaned;
}

const PRIMARY_ADMIN_EMAIL = sanitizeAdminEmail(process.env.ADMIN_EMAIL);

function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${derivedKey}`;
}

function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.startsWith('scrypt:')) return false;
  const parts = storedHash.split(':');
  if (parts.length !== 3) return false;
  const [, salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  try {
    const expected = Buffer.from(keyHex, 'hex');
    const derived = crypto.scryptSync(password, salt, expected.length);
    return expected.length === derived.length && crypto.timingSafeEqual(expected, derived);
  } catch {
    return false;
  }
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function getEnvAdminPassword(): string | null {
  const raw = process.env.ADMIN_PASSWORD;
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim().replace(/^["']|["']$/g, '').trim();
  if (
    !trimmed ||
    trimmed === 'YourSecurePasswordHere' ||
    trimmed === 'MY_ADMIN_PASSWORD' ||
    trimmed === 'changeme' ||
    trimmed === 'undefined' ||
    trimmed === 'null'
  ) {
    return null;
  }
  return trimmed;
}

function isEnvAdminPasswordConfigured(): boolean {
  return getEnvAdminPassword() !== null;
}

function isAdminCredentialsClaimed(db: StoreDatabase): boolean {
  if (isEnvAdminPasswordConfigured()) return true;
  return db.adminUsers.some(
    (u) =>
      u.status !== 'disabled' &&
      typeof u.passwordHash === 'string' &&
      u.passwordHash.startsWith('scrypt:')
  );
}

const DEFAULT_ADMIN_USERS: AdminUserRecord[] = [
  {
    id: 'admin-super-bansal',
    email: PRIMARY_ADMIN_EMAIL,
    passwordHash: '',
    fullName: 'Sidhi Bansal',
    role: 'Super Administrator',
    status: 'active',
    permissions: ['all', 'products', 'categories', 'orders', 'inventory', 'inquiries', 'content', 'security', 'supabase'],
  },
];

const INITIAL_ORDERS = [
  {
    id: 'order-1730000001',
    orderNumber: 'KV-2026-849201',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    customer: {
      fullName: 'Vikramaditya Sengupta',
      email: 'vikram.sengupta@example.com',
      phone: '+91 9820011223',
    },
    shippingAddress: {
      id: 'addr-seed-1',
      fullName: 'Vikramaditya Sengupta',
      phone: '+91 9820011223',
      addressLine1: 'Villa 14, Lotus Palms, Sector 54',
      addressLine2: 'Golf Course Road',
      city: 'Gurugram',
      state: 'Haryana',
      pincode: '122002',
    },
    items: [
      {
        product: PRODUCTS[0],
        quantity: 2,
        price: PRODUCTS[0]?.price || 349,
      },
      {
        product: PRODUCTS[1],
        quantity: 1,
        price: PRODUCTS[1]?.price || 289,
      },
    ],
    subtotal: 987,
    discount: 0,
    shipping: 70,
    total: 1057,
    paymentMethod: 'upi',
    paymentStatus: 'Paid',
    status: 'Shipped',
    trackingCourier: 'BlueDart Express',
    trackingNumber: 'BLUEDART-882910394IN',
    notes: 'Please leave with security if unavailable.',
  },
  {
    id: 'order-1730000002',
    orderNumber: 'KV-2026-621045',
    createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
    customer: {
      fullName: 'Sunita Nambiar',
      email: 'sunita.nambiar@example.com',
      phone: '+91 9845098765',
    },
    shippingAddress: {
      id: 'addr-seed-2',
      fullName: 'Sunita Nambiar',
      phone: '+91 9845098765',
      addressLine1: 'B-304, Emerald Greens, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
    },
    items: [
      {
        product: PRODUCTS[2] || PRODUCTS[0],
        quantity: 1,
        price: PRODUCTS[2]?.price || 269,
      },
    ],
    subtotal: 269,
    discount: 0,
    shipping: 70,
    total: 339,
    paymentMethod: 'cod',
    paymentStatus: 'Pending',
    status: 'Confirmed - Preparing Shipment',
    trackingCourier: 'Delhivery Surface',
    trackingNumber: 'DEL-294021940',
    notes: 'Call before dispatch.',
  },
  {
    id: 'order-1730000003',
    orderNumber: 'KV-2026-193822',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    customer: {
      fullName: 'Rajeshwar Patil',
      email: 'r.patil@example.com',
      phone: '+91 9922334455',
    },
    shippingAddress: {
      id: 'addr-seed-3',
      fullName: 'Rajeshwar Patil',
      phone: '+91 9922334455',
      addressLine1: '78 Shivaji Nagar, FC Road',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411005',
    },
    items: [
      {
        product: PRODUCTS[3] || PRODUCTS[0],
        quantity: 2,
        price: PRODUCTS[3]?.price || 449,
      },
    ],
    subtotal: 898,
    discount: 0,
    shipping: 70,
    total: 968,
    paymentMethod: 'card',
    paymentStatus: 'Paid',
    status: 'Delivered',
    trackingCourier: 'DTDC Courier',
    trackingNumber: 'DTDC-774019283',
    notes: 'Delivered safely.',
  },
];

const INITIAL_INQUIRIES = [
  {
    id: 'inq-seed-1',
    fullName: 'Ananya Deshmukh',
    email: 'ananya.d@example.com',
    phone: '+91 9820123456',
    subject: 'Consultation for Chandraprabha Bati & Vata Balance',
    message: 'Namaste Vaidya ji, I have mild joint stiffness during early mornings and occasional urinary irritation. Can Chandraprabha Bati No.1 be taken along with warm cow milk or lukewarm water?',
    createdAt: new Date(Date.now() - 3600000 * 14).toISOString(),
    status: 'unread',
  },
  {
    id: 'inq-seed-2',
    fullName: 'Mohit Raghav',
    email: 'mohit.raghav@example.com',
    phone: '+91 9811445566',
    subject: 'Bulk order inquiry for Ayurvedic Clinic',
    message: 'Hello Kantiveda Team, we run an Ayurvedic clinic in Jaipur and would like to procure Dadimashtak Churna and Shuddh Kaunch Beej Powder in bulk packs. Please share the clinic discount structure.',
    createdAt: new Date(Date.now() - 86400000 * 1.5).toISOString(),
    status: 'read',
    replyNote: 'Requested clinic B.A.M.S. registration credentials before sharing institutional catalog.',
  },
  {
    id: 'inq-seed-3',
    fullName: 'Pooja Bhattacharya',
    email: 'pooja.b@example.com',
    phone: '+91 9830556677',
    subject: 'Storage instructions for Mahatriphala Ghrit',
    message: 'Should Mahatriphala Ghrit be kept inside a refrigerator in humid coastal climates, or at room temperature away from direct sunlight?',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    status: 'replied',
    replyNote: 'Advised room temperature storage in airtight jar away from moisture, never freeze medicated ghritas.',
  },
];

const INITIAL_INVENTORY_LOGS = [
  {
    id: 'inv-log-1',
    timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
    productId: PRODUCTS[0]?.id || 'kv-prod-chandraprabha-bati',
    productName: PRODUCTS[0]?.name || 'Chandraprabha Bati No.1',
    previousStock: 20,
    newStock: 45,
    change: 25,
    reason: 'New GMP pharmacy batch received (Lot #KP-2026-B1)',
    adjustedBy: 'A. Shastri (Catalog Manager)',
  },
  {
    id: 'inv-log-2',
    timestamp: new Date(Date.now() - 86400000 * 1).toISOString(),
    productId: PRODUCTS[1]?.id || 'kv-prod-agnitundi-bati',
    productName: PRODUCTS[1]?.name || 'Agnitundi Bati',
    previousStock: 10,
    newStock: 35,
    change: 25,
    reason: 'Stock replenishment from central pharmacy warehouse',
    adjustedBy: 'Dr. V. Sharma (Super Administrator)',
  },
];

const INITIAL_SITE_CONTENT = {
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
  aboutUsSnippet: 'Kantiveda Ayurved was founded with a singular conviction: taking genuine, unadulterated Ayurveda to every home. Every classical tablet, medicated oil, and calcined herbo-mineral formulation is prepared following rigorous Samhita protocols.',
  faqs: [
    {
      id: 'faq-1',
      question: 'Are Kanti Veda formulations prepared according to classical Ayurvedic texts?',
      answer: 'Yes. All classical formulations—including Chandraprabha Bati, Agnitundi Bati, Mahatriphala Ghrit, and Dadimashtak Churna—are prepared according to referenced Samhitas (Charaka Samhita, Sharangdhara Samhita, and Bhaishajya Ratnavali) without synthetic additives or artificial colorants.',
      category: 'Formulations',
    },
    {
      id: 'faq-2',
      question: 'How does Kanti Veda handle quality assurance and heavy metal testing?',
      answer: 'Every botanical raw ingredient undergoes identity verification, organoleptic analysis, and classical Shodhana (purification) processes. Finished herbo-mineral batches undergo strict testing to ensure compliance with Ayurvedic Pharmacopoeia of India standards.',
      category: 'Quality',
    },
    {
      id: 'faq-3',
      question: 'What is the standard shipping timeline across India?',
      answer: 'Orders are dispatched within 24 to 48 business hours via leading express couriers. Standard delivery timeline ranges from 3 to 7 business days depending on delivery pincode.',
      category: 'Shipping',
    },
  ],
};

let sessionsHydrated = false;

// Initialize DB file
function loadDatabase(): StoreDatabase {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const data = JSON.parse(raw);
      // Ensure primary administrator record exists with hardened scrypt-only hashing
      if (!Array.isArray(data.adminUsers) || data.adminUsers.length === 0) {
        data.adminUsers = DEFAULT_ADMIN_USERS.map((u) => ({ ...u }));
      } else {
        // Keep only the primary admin or accounts explicitly upgraded to salted scrypt
        data.adminUsers = data.adminUsers.filter(
          (u: AdminUserRecord) =>
            u.email.toLowerCase() === PRIMARY_ADMIN_EMAIL ||
            (typeof u.passwordHash === 'string' && u.passwordHash.startsWith('scrypt:'))
        );

        const primaryRecord = data.adminUsers.find(
          (u: AdminUserRecord) => u.email.toLowerCase() === PRIMARY_ADMIN_EMAIL
        );
        if (!primaryRecord) {
          data.adminUsers.unshift({
            id: 'admin-super-bansal',
            email: PRIMARY_ADMIN_EMAIL,
            passwordHash: '',
            fullName: 'Sidhi Bansal',
            role: 'Super Administrator',
            status: 'active',
            permissions: ['all', 'products', 'categories', 'orders', 'inventory', 'inquiries', 'content', 'security', 'supabase'],
          });
        } else {
          primaryRecord.status = primaryRecord.status || 'active';
          primaryRecord.role = 'Super Administrator';
          if (primaryRecord.passwordHash && !primaryRecord.passwordHash.startsWith('scrypt:')) {
            primaryRecord.passwordHash = '';
          }
        }
      }

      if (!data.products || data.products.length === 0) data.products = PRODUCTS;
      if (!data.categories || data.categories.length === 0) data.categories = CATEGORIES;
      if (!data.orders) data.orders = INITIAL_ORDERS;
      if (!data.inquiries) data.inquiries = INITIAL_INQUIRIES;
      if (!data.inventoryLogs) data.inventoryLogs = INITIAL_INVENTORY_LOGS;
      if (!data.siteContent) data.siteContent = INITIAL_SITE_CONTENT;
      if (!data.passwordResetRequests) data.passwordResetRequests = [];
      if (!data.activeSessions) data.activeSessions = [];

      // One-time idempotent sync for Kanti Veda 13 official Ayurvedic categories & product assignments
      const TARGET_CATALOG_SYNC_VERSION = 'categories-v6';
      if (data.catalogSyncVersion !== TARGET_CATALOG_SYNC_VERSION) {
        const normalizeName = (val: unknown) =>
          String(val || '')
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '');

        const legacyCategorySlugs = new Set([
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
          'parpati',
          'ayurvedic-tablets',
          'ayurvedic-granules',
          'ayurvedic-powders',
          'ayurvedic-syrups',
          'ayurvedic-rasayan',
          'herbal-products',
        ]);
        const catalogCatIds = new Set(CATEGORIES.map((c) => c.id));
        const catalogCatSlugs = new Set(CATEGORIES.map((c) => c.slug));
        const customCategories = (Array.isArray(data.categories) ? data.categories : []).filter(
          (c: any) =>
            !legacyCategorySlugs.has(String(c.slug || '').toLowerCase()) &&
            !catalogCatIds.has(c.id) &&
            !catalogCatSlugs.has(c.slug)
        );
        data.categories = [...CATEGORIES, ...customCategories];

        const catalogById = new Map(PRODUCTS.map((p) => [p.id, p]));
        const catalogBySlug = new Map(PRODUCTS.map((p) => [p.slug, p]));
        const catalogByNormName = new Map(PRODUCTS.map((p) => [normalizeName(p.name), p]));

        // Update categories and newly linked official /Images/* photos on existing catalog records
        data.products = (Array.isArray(data.products) ? data.products : []).map((stored: any) => {
          const match =
            catalogById.get(stored.id) ||
            catalogBySlug.get(stored.slug) ||
            catalogByNormName.get(normalizeName(stored.name));
          if (!match) return stored;

          const hasCustomUploadedImage =
            typeof stored.imageUrl === 'string' &&
            (stored.imageUrl.startsWith('/uploads/') ||
              /^https?:\/\//i.test(stored.imageUrl));
          const nextImageUrl = hasCustomUploadedImage
            ? stored.imageUrl
            : match.imageUrl || stored.imageUrl;

          const updatedRecord: any = {
            ...stored,
            category: match.category,
            categorySlug: match.categorySlug,
          };
          if (nextImageUrl) {
            updatedRecord.imageUrl = nextImageUrl;
          }
          if (String(stored.id || '').startsWith('kv-s2-')) {
            updatedRecord.subtitle = match.subtitle;
            updatedRecord.shortDesc = match.shortDesc;
            updatedRecord.fullDesc = match.fullDesc;
            updatedRecord.keyBenefits = match.keyBenefits;
          }
          return updatedRecord;
        });

        // Add any missing catalog products without creating duplicates
        const existingProdIds = new Set(data.products.map((p: any) => p.id));
        const existingProdSlugs = new Set(data.products.map((p: any) => p.slug));
        const existingProdNames = new Set(data.products.map((p: any) => normalizeName(p.name)));
        for (const prod of PRODUCTS) {
          const norm = normalizeName(prod.name);
          if (!existingProdIds.has(prod.id) && !existingProdSlugs.has(prod.slug) && !existingProdNames.has(norm)) {
            data.products.push(prod);
            existingProdIds.add(prod.id);
            existingProdSlugs.add(prod.slug);
            existingProdNames.add(norm);
          }
        }

        data.catalogSyncVersion = TARGET_CATALOG_SYNC_VERSION;
        try {
          fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
        } catch (syncWriteErr) {
          console.error('Failed to persist synced catalog categories:', syncWriteErr);
        }
      }

      // Hydrate memory active sessions map once on initial startup
      if (!sessionsHydrated) {
        const now = Date.now();
        data.activeSessions.forEach((s: StoredSession) => {
          if (s.expiresAt > now) {
            activeSessions.set(s.token, {
              email: s.email,
              role: s.role,
              fullName: s.fullName,
              permissions: s.permissions,
              expiresAt: s.expiresAt,
            });
          }
        });
        sessionsHydrated = true;
      }

      return data;
    }
  } catch (err) {
    console.error('Error loading store database:', err);
  }

  const initialDb: StoreDatabase = {
    adminUsers: DEFAULT_ADMIN_USERS,
    activeSessions: [],
    passwordResetRequests: [],
    products: PRODUCTS,
    categories: CATEGORIES,
    orders: INITIAL_ORDERS,
    inquiries: INITIAL_INQUIRIES,
    inventoryLogs: INITIAL_INVENTORY_LOGS,
    catalogSyncVersion: 'categories-v2',
    siteContent: INITIAL_SITE_CONTENT,
  };

  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write initial store database:', err);
  }
  return initialDb;
}

function saveDatabase(db: StoreDatabase): void {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save store database:', err);
  }
}

// In-Memory Active Sessions Map: token -> { email, role, fullName, permissions, expiresAt }
interface ActiveSession {
  email: string;
  role: string;
  fullName: string;
  permissions: string[];
  expiresAt: number;
}
const activeSessions = new Map<string, ActiveSession>();

// Middleware to protect administrative routes
const requireAdminAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing administrative authorization token.' });
  }
  const token = authHeader.split(' ')[1];

  let session = activeSessions.get(token);
  if (!session) {
    // Check persisted sessions in database
    try {
      const db = loadDatabase();
      const stored = (db.activeSessions || []).find((s) => s.token === token && s.expiresAt > Date.now());
      if (stored) {
        session = {
          email: stored.email,
          role: stored.role,
          fullName: stored.fullName,
          permissions: stored.permissions,
          expiresAt: stored.expiresAt,
        };
        activeSessions.set(token, session);
      }
    } catch {}
  }

  if (!session || session.expiresAt < Date.now()) {
    if (session) activeSessions.delete(token);
    return res.status(403).json({ error: 'Forbidden: Session expired or invalid. Please re-authenticate.' });
  }

  (req as any).adminSession = session;
  next();
};

// ----------------------------------------------------
// 1. KANTI VEDA AI ASSISTANT BACKEND (GEMINI STREAMING + JSON)
// ----------------------------------------------------
const aiChatRateBuckets = new Map<string, { count: number; resetAt: number }>();
const AI_RATE_WINDOW_MS = 60 * 1000;
const AI_RATE_MAX_REQUESTS = 40;

function checkAiChatRateLimit(ipKey: string): boolean {
  const now = Date.now();
  const bucket = aiChatRateBuckets.get(ipKey);
  if (!bucket || bucket.resetAt <= now) {
    aiChatRateBuckets.set(ipKey, { count: 1, resetAt: now + AI_RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= AI_RATE_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function validateAiChatBody(body: any): { error?: string; message?: string; conversationHistory?: any[] } {
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (!message) {
    return { error: 'Please enter a message before sending.' };
  }
  if (message.length > 4000) {
    return { error: 'Message is too long. Please keep questions under 4,000 characters.' };
  }
  const conversationHistory = Array.isArray(body?.conversationHistory)
    ? body.conversationHistory.slice(-30)
    : [];
  return { message, conversationHistory };
}

function getLiveStoreSnapshot() {
  const db = loadDatabase();
  return {
    products: Array.isArray(db.products) && db.products.length > 0 ? db.products : PRODUCTS,
    categories: Array.isArray(db.categories) && db.categories.length > 0 ? db.categories : CATEGORIES,
  };
}

app.post('/api/ai/chat/stream', async (req, res) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (!checkAiChatRateLimit(clientIp)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a moment before sending another message.',
      code: 'RATE_LIMITED',
    });
  }

  const parsed = validateAiChatBody(req.body);
  if (parsed.error || !parsed.message) {
    return res.status(400).json({ error: parsed.error || 'Invalid request', code: 'BAD_REQUEST' });
  }

  if (!getGeminiClient()) {
    return res.status(503).json({
      error: 'Kanti Veda AI is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
      code: 'API_KEY_MISSING',
    });
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const abortController = new AbortController();
  let clientClosed = false;
  res.on('close', () => {
    if (!res.writableEnded) {
      clientClosed = true;
      abortController.abort();
    }
  });

  const sendEvent = (event: string, payload: unknown) => {
    if (clientClosed || res.writableEnded) return;
    res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    const store = getLiveStoreSnapshot();
    await streamKantiVedaChatReply(
      {
        message: parsed.message,
        conversationHistory: parsed.conversationHistory,
      },
      store,
      {
        onChunk: (delta) => {
          sendEvent('chunk', { delta });
        },
        onComplete: (cleanText, products) => {
          if (products.length > 0) {
            sendEvent('products', { products });
          }
          sendEvent('done', { reply: cleanText, products });
        },
      },
      abortController.signal
    );
  } catch (error: any) {
    if (!clientClosed) {
      console.error('Error streaming Kanti Veda AI response:', error);
      const classified = classifyGeminiError(error);
      sendEvent('error', {
        error: classified.message,
        code: classified.code,
        status: classified.status,
      });
    }
  } finally {
    if (!res.writableEnded) {
      res.end();
    }
  }
});

app.post('/api/ai/chat', async (req, res) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (!checkAiChatRateLimit(clientIp)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a moment before sending another message.',
      code: 'RATE_LIMITED',
    });
  }

  const parsed = validateAiChatBody(req.body);
  if (parsed.error || !parsed.message) {
    return res.status(400).json({ error: parsed.error || 'Invalid request', code: 'BAD_REQUEST' });
  }

  if (!getGeminiClient()) {
    return res.status(503).json({
      error: 'Kanti Veda AI is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
      code: 'API_KEY_MISSING',
    });
  }

  try {
    const store = getLiveStoreSnapshot();
    const result = await generateKantiVedaChatReply(
      {
        message: parsed.message,
        conversationHistory: parsed.conversationHistory,
      },
      store
    );
    return res.json(result);
  } catch (error: any) {
    console.error('Error generating Kanti Veda AI response:', error);
    const classified = classifyGeminiError(error);
    return res.status(classified.status).json({
      error: classified.message,
      code: classified.code,
    });
  }
});

// ----------------------------------------------------
// 2. ADMIN AUTHENTICATION & SECURITY ROUTES
// ----------------------------------------------------

// Lightweight in-memory brute-force protection for admin login
const adminLoginAttempts = new Map<string, { count: number; resetAt: number }>();
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 15;

function checkLoginRateLimit(ipKey: string): boolean {
  const now = Date.now();
  const entry = adminLoginAttempts.get(ipKey);
  if (!entry || entry.resetAt <= now) {
    adminLoginAttempts.set(ipKey, { count: 0, resetAt: now + LOGIN_WINDOW_MS });
    return true;
  }
  return entry.count < MAX_LOGIN_ATTEMPTS;
}

function recordFailedLoginAttempt(ipKey: string): void {
  const now = Date.now();
  const entry = adminLoginAttempts.get(ipKey);
  if (!entry || entry.resetAt <= now) {
    adminLoginAttempts.set(ipKey, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearLoginAttempts(ipKey: string): void {
  adminLoginAttempts.delete(ipKey);
}

function issueAdminSession(db: StoreDatabase, user: AdminUserRecord): string {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + 86400000 * 7; // 7 days validity
  const sessionData: ActiveSession = {
    email: user.email,
    role: user.role,
    fullName: user.fullName,
    permissions: user.permissions || ['all'],
    expiresAt,
  };

  activeSessions.set(token, sessionData);

  if (!db.activeSessions) db.activeSessions = [];
  db.activeSessions = db.activeSessions.filter((s) => s.expiresAt > Date.now());
  db.activeSessions.push({
    token,
    email: user.email,
    role: user.role,
    fullName: user.fullName,
    permissions: user.permissions || ['all'],
    expiresAt,
    createdAt: new Date().toISOString(),
  });

  user.lastLogin = new Date().toISOString();
  saveDatabase(db);
  return token;
}

// Check whether first-run admin credential setup is required
app.get('/api/admin/setup-status', (_req, res) => {
  try {
    const db = loadDatabase();
    return res.json({
      setupRequired: !isAdminCredentialsClaimed(db),
      adminEmail: PRIMARY_ADMIN_EMAIL,
      managedByEnv: isEnvAdminPasswordConfigured(),
    });
  } catch (err) {
    console.error('[Admin Auth] Failed to inspect setup status:', err);
    return res.status(500).json({ error: 'Unable to check administrator setup status.' });
  }
});

// One-time atomic first-run admin credential claim (locked once claimed or when ADMIN_PASSWORD is set)
app.post('/api/admin/bootstrap', (req, res) => {
  try {
    const db = loadDatabase();
    if (isAdminCredentialsClaimed(db)) {
      return res.status(403).json({
        error: 'Administrator credentials are already configured.',
      });
    }

    const { email, password } = req.body || {};
    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ error: 'Administrator email is required.' });
    }
    if (!password || typeof password !== 'string' || password.trim().length < 8) {
      return res.status(400).json({
        error: 'Security password must be at least 8 characters long.',
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail !== PRIMARY_ADMIN_EMAIL) {
      return res.status(403).json({
        error: 'Only the registered primary administrator email may complete initial setup.',
      });
    }

    let user = db.adminUsers.find((u) => u.email.toLowerCase() === PRIMARY_ADMIN_EMAIL);
    if (!user) {
      user = {
        id: 'admin-super-bansal',
        email: PRIMARY_ADMIN_EMAIL,
        passwordHash: '',
        fullName: 'Sidhi Bansal',
        role: 'Super Administrator',
        status: 'active',
        permissions: ['all', 'products', 'categories', 'orders', 'inventory', 'inquiries', 'content', 'security', 'supabase'],
      };
      db.adminUsers.unshift(user);
    }

    user.passwordHash = hashPasswordScrypt(password.trim());
    user.lastPasswordReset = new Date().toISOString();

    const token = issueAdminSession(db, user);
    return res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        permissions: user.permissions,
      },
      message: 'Administrator credentials configured securely.',
    });
  } catch (err) {
    console.error('[Admin Auth] Bootstrap error:', err);
    return res.status(500).json({ error: 'Unable to complete administrator setup.' });
  }
});

// Admin Login (strict server-side verification via ADMIN_PASSWORD env override or salted scrypt hash)
app.post('/api/admin/login', (req, res) => {
  try {
    const ipKey = String(req.ip || req.socket.remoteAddress || 'unknown');
    if (!checkLoginRateLimit(ipKey)) {
      return res.status(429).json({
        error: 'Too many failed login attempts. Please wait 15 minutes and try again.',
      });
    }

    const { email, password } = req.body || {};

    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ error: 'Administrator email is required.' });
    }
    if (!password || typeof password !== 'string' || !password.trim()) {
      return res.status(400).json({ error: 'Security password is required.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    let db: StoreDatabase;
    try {
      db = loadDatabase();
    } catch (dbErr) {
      console.error('[Admin Auth] Database error during login:', dbErr);
      return res.status(500).json({
        error: 'Unable to access administrator registry.',
      });
    }

    if (!isAdminCredentialsClaimed(db)) {
      return res.status(409).json({
        error: 'Administrator password has not been set yet. Please complete first-run setup.',
        setupRequired: true,
      });
    }

    const user = db.adminUsers.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user || user.status === 'disabled') {
      recordFailedLoginAttempt(ipKey);
      return res.status(401).json({
        error: 'Invalid administrator email or security password.',
      });
    }

    // Configured process.env.ADMIN_PASSWORD always overrides any stored fallback hash
    let isMatch = false;
    const envPass = getEnvAdminPassword();
    if (envPass && cleanEmail === PRIMARY_ADMIN_EMAIL) {
      isMatch = timingSafeStringEqual(cleanPassword, envPass);
    } else {
      isMatch = verifyPasswordScrypt(cleanPassword, user.passwordHash);
    }

    if (!isMatch) {
      recordFailedLoginAttempt(ipKey);
      return res.status(401).json({
        error: 'Invalid administrator email or security password.',
      });
    }

    clearLoginAttempts(ipKey);
    const token = issueAdminSession(db, user);

    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        permissions: user.permissions,
      },
      message: `Authentication successful! Welcome, ${user.fullName}.`,
    });
  } catch (err) {
    console.error('[Admin Auth] Server error during login:', err);
    return res.status(500).json({
      error: 'Authentication server error. Please try again.',
    });
  }
});

// Authenticated password rotation for signed-in administrators
app.post('/api/admin/change-password', requireAdminAuth, (req, res) => {
  try {
    if (isEnvAdminPasswordConfigured()) {
      return res.status(400).json({
        error: 'Administrator password is managed via environment secrets (ADMIN_PASSWORD). Update it in Settings -> Secrets.',
      });
    }

    const session = (req as any).adminSession as ActiveSession;
    const { currentPassword, newPassword } = req.body || {};

    if (!currentPassword || typeof currentPassword !== 'string') {
      return res.status(400).json({ error: 'Current password is required.' });
    }
    if (!newPassword || typeof newPassword !== 'string' || newPassword.trim().length < 8) {
      return res.status(400).json({ error: 'New password must be at least 8 characters long.' });
    }

    const db = loadDatabase();
    const user = db.adminUsers.find((u) => u.email.toLowerCase() === session.email.toLowerCase());
    if (!user || !verifyPasswordScrypt(currentPassword.trim(), user.passwordHash)) {
      return res.status(401).json({ error: 'Current password is incorrect.' });
    }

    user.passwordHash = hashPasswordScrypt(newPassword.trim());
    user.lastPasswordReset = new Date().toISOString();

    // Rotate active sessions for this administrator
    if (db.activeSessions) {
      db.activeSessions = db.activeSessions.filter(
        (s) => s.email.toLowerCase() !== session.email.toLowerCase()
      );
    }
    for (const [key, active] of activeSessions.entries()) {
      if (active.email.toLowerCase() === session.email.toLowerCase()) {
        activeSessions.delete(key);
      }
    }

    const token = issueAdminSession(db, user);
    return res.json({
      success: true,
      token,
      message: 'Administrator password updated securely.',
    });
  } catch (err) {
    console.error('[Admin Auth] Password change error:', err);
    return res.status(500).json({ error: 'Unable to update administrator password.' });
  }
});

// Unauthenticated password reset endpoints disabled to prevent unauthorized account takeover
app.post('/api/admin/reset-password-request', (_req, res) => {
  return res.status(403).json({
    error: 'Self-service unauthenticated admin resets are disabled. Update ADMIN_PASSWORD in Settings -> Secrets to recover access.',
  });
});

app.post('/api/admin/reset-password', (_req, res) => {
  return res.status(403).json({
    error: 'Self-service unauthenticated admin resets are disabled. Update ADMIN_PASSWORD in Settings -> Secrets to recover access.',
  });
});

// Verify token
app.get('/api/admin/verify', requireAdminAuth, (req, res) => {
  const session = (req as any).adminSession as ActiveSession;
  return res.json({
    valid: true,
    user: {
      email: session.email,
      role: session.role,
      fullName: session.fullName,
      permissions: session.permissions,
    },
  });
});

// Admin Logout
app.post('/api/admin/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const db = loadDatabase();
      if (db.activeSessions) {
        db.activeSessions = db.activeSessions.filter((s) => s.token !== token);
        saveDatabase(db);
      }
    } catch {}
    activeSessions.delete(token);
  }
  return res.json({ success: true, message: 'Logged out successfully.' });
});

// ----------------------------------------------------
// 3. PRODUCTS CRUD API
// ----------------------------------------------------
app.get('/api/products', (_req, res) => {
  const db = loadDatabase();
  const normalized = db.products.map((p: any) => {
    const mrp = Math.max(0, Math.round(Number(p.mrp ?? p.price ?? 0)));
    const rawPrice = Number(p.price);
    const hasValidPrice = Number.isFinite(rawPrice) && rawPrice > 0 && (mrp === 0 || rawPrice <= mrp);
    const discountPercentage = getEffectiveDiscountPercentage(
      mrp,
      hasValidPrice ? Math.round(rawPrice) : mrp,
      p.discountPercentage
    );
    const price = hasValidPrice ? Math.round(rawPrice) : calculateFinalPrice(mrp, discountPercentage);
    return {
      ...p,
      mrp,
      discountPercentage,
      price,
    };
  });
  return res.json(normalized);
});

app.post('/api/admin/products', requireAdminAuth, (req, res) => {
  const productData = req.body;
  const rawMrp = productData.mrp !== undefined ? Number(productData.mrp) : Number(productData.price);
  if (!productData.name || !String(productData.name).trim() || !Number.isFinite(rawMrp) || rawMrp <= 0) {
    return res.status(400).json({ error: 'Product name and valid original price are required' });
  }

  const db = loadDatabase();
  const baseSlug = (
    productData.slug ||
    String(productData.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
  ) || `product-${Date.now()}`;

  let slug = baseSlug;
  let suffix = 2;
  while (db.products.some((p: any) => p.slug === slug)) {
    slug = `${baseSlug}-${suffix++}`;
  }

  const requestedId = productData.id && !db.products.some((p: any) => p.id === productData.id)
    ? productData.id
    : `kv-prod-${Date.now()}`;

  const mrp = Math.max(1, Math.round(rawMrp));
  const rawPrice = productData.price !== undefined ? Number(productData.price) : NaN;
  const hasExplicitPrice = Number.isFinite(rawPrice) && rawPrice > 0 && rawPrice <= mrp;
  const discountPercentage =
    productData.discountPercentage !== undefined && Number.isFinite(Number(productData.discountPercentage))
      ? Math.max(0, Math.min(100, Number(productData.discountPercentage)))
      : hasExplicitPrice
        ? getEffectiveDiscountPercentage(mrp, Math.round(rawPrice))
        : 15;
  const price = hasExplicitPrice ? Math.round(rawPrice) : calculateFinalPrice(mrp, discountPercentage);
  const stockCount = Math.max(0, Math.round(Number(productData.stockCount ?? 50)));

  const sanitizePermanentImageUrl = (raw: unknown): { value?: string; error?: string } => {
    const trimmed = typeof raw === 'string' ? raw.trim() : '';
    if (!trimmed) return { value: '' };
    if (/^(blob|data|javascript|vbscript|file):/i.test(trimmed)) {
      return {
        error: 'Temporary blob/data URLs cannot be saved. Upload the image first to obtain a permanent URL.',
      };
    }
    if (trimmed.length > 2048) {
      return { error: 'Image URL is too long. Please upload the image or use a shorter permanent URL.' };
    }
    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : trimmed
          .replace(/\\/g, '/')
          .replace(/^\.\//, '')
          .replace(/^\/?public\//i, '/')
          .replace(/^\/?images\//i, '/Images/')
          .replace(/^\/?uploads\//i, '/uploads/')
          .replace(/^([^/])/, '/$1');
    if (normalized.includes('..') || /[\u0000-\u001F\u007F]/.test(normalized)) {
      return { error: 'Invalid image path.' };
    }
    return { value: normalized };
  };

  const imgCheck = sanitizePermanentImageUrl(productData.imageUrl);
  if (imgCheck.error) {
    return res.status(400).json({ error: imgCheck.error });
  }
  const normalizedImageUrl = imgCheck.value || '';

  const newProduct = {
    ...productData,
    name: String(productData.name).trim(),
    id: requestedId,
    slug,
    mrp,
    discountPercentage,
    price,
    stockCount,
    inStock: productData.inStock !== false && stockCount > 0,
    imageUrl: normalizedImageUrl,
    createdAt: new Date().toISOString(),
  };

  db.products.unshift(newProduct);

  // Add initial inventory log
  const session = (req as any).adminSession;
  db.inventoryLogs.unshift({
    id: `inv-log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    productId: newProduct.id,
    productName: newProduct.name,
    previousStock: 0,
    newStock: newProduct.stockCount,
    change: newProduct.stockCount,
    reason: 'Initial catalog creation',
    adjustedBy: session?.fullName || 'Administrator',
  });

  saveDatabase(db);
  return res.status(201).json(newProduct);
});

app.put('/api/admin/products/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const db = loadDatabase();
  const index = db.products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const oldProduct = db.products[index];
  const oldStock = oldProduct.stockCount ?? 0;
  const newStock = updates.stockCount !== undefined ? Math.max(0, Math.round(Number(updates.stockCount))) : oldStock;

  // If stock changed, record log
  if (newStock !== oldStock) {
    const session = (req as any).adminSession;
    db.inventoryLogs.unshift({
      id: `inv-log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      productId: id,
      productName: updates.name || oldProduct.name,
      previousStock: oldStock,
      newStock: newStock,
      change: newStock - oldStock,
      reason: updates.stockChangeReason || 'Product edit update',
      adjustedBy: session?.fullName || 'Administrator',
    });
  }

  const nextMrp =
    updates.mrp !== undefined && Number.isFinite(Number(updates.mrp))
      ? Math.max(1, Math.round(Number(updates.mrp)))
      : Math.max(1, Math.round(Number(oldProduct.mrp ?? oldProduct.price ?? 0)));

  const existingDiscount = getEffectiveDiscountPercentage(
    oldProduct.mrp ?? oldProduct.price,
    oldProduct.price,
    oldProduct.discountPercentage
  );

  const rawUpdatedPrice = updates.price !== undefined ? Number(updates.price) : NaN;
  const hasExplicitPrice = Number.isFinite(rawUpdatedPrice) && rawUpdatedPrice > 0 && rawUpdatedPrice <= nextMrp;
  const nextDiscountPercentage =
    updates.discountPercentage !== undefined && Number.isFinite(Number(updates.discountPercentage))
      ? Math.max(0, Math.min(100, Number(updates.discountPercentage)))
      : hasExplicitPrice
        ? getEffectiveDiscountPercentage(nextMrp, Math.round(rawUpdatedPrice))
        : existingDiscount;

  const nextPrice = hasExplicitPrice
    ? Math.round(rawUpdatedPrice)
    : calculateFinalPrice(nextMrp, nextDiscountPercentage);

  let nextImageUrl = oldProduct.imageUrl;
  if (updates.imageUrl !== undefined) {
    const rawUpdatedImg = typeof updates.imageUrl === 'string' ? updates.imageUrl.trim() : '';
    if (rawUpdatedImg && /^(blob|data|javascript|vbscript|file):/i.test(rawUpdatedImg)) {
      return res.status(400).json({
        error: 'Temporary blob/data URLs cannot be saved. Upload the image first to obtain a permanent URL.',
      });
    }
    if (rawUpdatedImg.length > 2048) {
      return res.status(400).json({
        error: 'Image URL is too long. Please upload the image or use a shorter permanent URL.',
      });
    }
    nextImageUrl = rawUpdatedImg
      ? /^https?:\/\//i.test(rawUpdatedImg)
        ? rawUpdatedImg
        : rawUpdatedImg
            .replace(/\\/g, '/')
            .replace(/^\.\//, '')
            .replace(/^\/?public\//i, '/')
            .replace(/^\/?images\//i, '/Images/')
            .replace(/^\/?uploads\//i, '/uploads/')
            .replace(/^([^/])/, '/$1')
      : '';
    if (nextImageUrl && (nextImageUrl.includes('..') || /[\u0000-\u001F\u007F]/.test(nextImageUrl))) {
      return res.status(400).json({ error: 'Invalid image path.' });
    }
  }

  const updatedProduct = {
    ...oldProduct,
    ...updates,
    id: oldProduct.id,
    imageUrl: nextImageUrl,
    mrp: nextMrp,
    discountPercentage: nextDiscountPercentage,
    price: nextPrice,
    stockCount: newStock,
    inStock: updates.inStock !== undefined ? updates.inStock : newStock > 0,
    updatedAt: new Date().toISOString(),
  };

  db.products[index] = updatedProduct;
  saveDatabase(db);
  return res.json(updatedProduct);
});

app.delete('/api/admin/products/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const db = loadDatabase();
  const product = db.products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  db.products = db.products.filter((p) => p.id !== id);

  const session = (req as any).adminSession;
  db.inventoryLogs.unshift({
    id: `inv-log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    productId: id,
    productName: product.name,
    previousStock: product.stockCount || 0,
    newStock: 0,
    change: -(product.stockCount || 0),
    reason: 'Product deleted from active catalog',
    adjustedBy: session?.fullName || 'Administrator',
  });

  saveDatabase(db);
  return res.json({ success: true, message: `Product ${product.name} removed successfully` });
});

// ----------------------------------------------------
// 4. CATEGORIES CRUD API
// ----------------------------------------------------
app.get('/api/categories', (_req, res) => {
  const db = loadDatabase();
  const categoriesWithCounts = db.categories.map((cat: any) => ({
    ...cat,
    productCount: db.products.filter(
      (p: any) => p.categorySlug === cat.slug || p.category === cat.name
    ).length,
  }));
  return res.json(categoriesWithCounts);
});

app.post('/api/admin/categories', requireAdminAuth, (req, res) => {
  const catData = req.body;
  if (!catData.name) {
    return res.status(400).json({ error: 'Category name is required' });
  }

  const db = loadDatabase();
  const slug = catData.slug || catData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const newCat = {
    ...catData,
    id: catData.id || `cat-${Date.now()}`,
    slug,
    productCount: 0,
  };

  db.categories.push(newCat);
  saveDatabase(db);
  return res.status(201).json(newCat);
});

app.put('/api/admin/categories/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const db = loadDatabase();
  const index = db.categories.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Category not found' });
  }

  db.categories[index] = {
    ...db.categories[index],
    ...updates,
    id: db.categories[index].id,
  };

  saveDatabase(db);
  return res.json(db.categories[index]);
});

app.delete('/api/admin/categories/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const db = loadDatabase();
  db.categories = db.categories.filter((c) => c.id !== id);
  saveDatabase(db);
  return res.json({ success: true, message: 'Category removed' });
});

app.put('/api/admin/categories-reorder', requireAdminAuth, (req, res) => {
  const { categoryIds } = req.body;
  if (!Array.isArray(categoryIds)) {
    return res.status(400).json({ error: 'categoryIds array is required' });
  }

  const db = loadDatabase();
  const orderMap = new Map(categoryIds.map((id, index) => [id, index]));
  db.categories.sort((a, b) => {
    const orderA = orderMap.has(a.id) ? orderMap.get(a.id)! : 999;
    const orderB = orderMap.has(b.id) ? orderMap.get(b.id)! : 999;
    return orderA - orderB;
  });

  saveDatabase(db);
  return res.json(db.categories);
});

// ----------------------------------------------------
// 5. ORDERS MANAGEMENT API
// ----------------------------------------------------
app.get('/api/admin/orders', requireAdminAuth, (_req, res) => {
  const db = loadDatabase();
  return res.json(db.orders);
});

// Storefront customer order creation
app.post('/api/orders', (req, res) => {
  const orderData = req.body;
  const db = loadDatabase();

  const orderNum = `KV-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
  const newOrder = {
    ...orderData,
    id: `order-${Date.now()}`,
    orderNumber: orderNum,
    createdAt: new Date().toISOString(),
    status: 'Confirmed - Preparing Shipment',
    paymentStatus: orderData.paymentMethod === 'cod' ? 'Pending' : 'Paid',
  };

  db.orders.unshift(newOrder);

  // Decrement inventory stock
  if (Array.isArray(newOrder.items)) {
    newOrder.items.forEach((item: any) => {
      const prod = db.products.find((p) => p.id === item.product?.id || p.slug === item.product?.slug);
      if (prod && typeof prod.stockCount === 'number') {
        const prev = prod.stockCount;
        const updated = Math.max(0, prev - (item.quantity || 1));
        prod.stockCount = updated;
        prod.inStock = updated > 0;

        db.inventoryLogs.unshift({
          id: `inv-log-${Date.now()}-${Math.random().toString(36).substring(7)}`,
          timestamp: new Date().toISOString(),
          productId: prod.id,
          productName: prod.name,
          previousStock: prev,
          newStock: updated,
          change: -(item.quantity || 1),
          reason: `Customer Order Checkout (${orderNum})`,
          adjustedBy: 'Storefront System',
        });
      }
    });
  }

  // Synchronize order with Supabase backend table
  syncOrderToSupabase(newOrder).then((res) => {
    if (res.success) {
      newOrder.supabaseSync = { status: 'synced', at: new Date().toISOString() };
    } else {
      newOrder.supabaseSync = { status: 'failed', error: res.error, code: res.code, at: new Date().toISOString() };
    }
  }).catch(() => {});

  saveDatabase(db);
  return res.status(201).json(newOrder);
});

app.put('/api/admin/orders/:id/status', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { status, paymentStatus } = req.body;
  const db = loadDatabase();
  const order = db.orders.find((o) => o.id === id || o.orderNumber === id);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  if (status) order.status = status;
  if (paymentStatus) order.paymentStatus = paymentStatus;
  order.updatedAt = new Date().toISOString();

  saveDatabase(db);
  return res.json(order);
});

app.put('/api/admin/orders/:id/tracking', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { trackingCourier, trackingNumber } = req.body;
  const db = loadDatabase();
  const order = db.orders.find((o) => o.id === id || o.orderNumber === id);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  order.trackingCourier = trackingCourier;
  order.trackingNumber = trackingNumber;
  if (!order.status || order.status === 'Confirmed - Preparing Shipment') {
    order.status = 'Shipped';
  }
  order.updatedAt = new Date().toISOString();

  saveDatabase(db);
  return res.json(order);
});

// ----------------------------------------------------
// 6. INVENTORY MANAGEMENT & LOGS API
// ----------------------------------------------------
app.get('/api/admin/inventory/logs', requireAdminAuth, (_req, res) => {
  const db = loadDatabase();
  return res.json(db.inventoryLogs || []);
});

app.post('/api/admin/inventory/adjust', requireAdminAuth, (req, res) => {
  const { productId, change, newStock, reason } = req.body;
  const db = loadDatabase();
  const product = db.products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const previousStock = Number(product.stockCount) || 0;
  let finalStock = previousStock;

  if (newStock !== undefined) {
    finalStock = Math.max(0, Number(newStock));
  } else if (change !== undefined) {
    finalStock = Math.max(0, previousStock + Number(change));
  }

  product.stockCount = finalStock;
  product.inStock = finalStock > 0;

  const session = (req as any).adminSession;
  const logEntry = {
    id: `inv-log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    productId: product.id,
    productName: product.name,
    previousStock,
    newStock: finalStock,
    change: finalStock - previousStock,
    reason: reason || 'Manual stock adjustment by admin',
    adjustedBy: session?.fullName || 'Administrator',
  };

  db.inventoryLogs.unshift(logEntry);
  saveDatabase(db);

  return res.json({ product, log: logEntry });
});

// ----------------------------------------------------
// 7. CUSTOMER INQUIRIES API
// ----------------------------------------------------
app.get('/api/admin/inquiries', requireAdminAuth, (_req, res) => {
  const db = loadDatabase();
  return res.json(db.inquiries || []);
});

app.post('/api/inquiries', (req, res) => {
  const { fullName, email, phone, subject, message } = req.body;
  if (!fullName || !email || !message) {
    return res.status(400).json({ error: 'Full name, email, and message are required' });
  }

  const db = loadDatabase();
  const newInquiry = {
    id: `inq-${Date.now()}`,
    fullName,
    email,
    phone: phone || '',
    subject: subject || 'General Ayurvedic Consultation',
    message,
    createdAt: new Date().toISOString(),
    status: 'unread',
  };

  db.inquiries.unshift(newInquiry);

  // Synchronize inquiry with Supabase backend table
  syncInquiryToSupabase(newInquiry).catch(() => {});

  saveDatabase(db);
  return res.status(201).json(newInquiry);
});

// ----------------------------------------------------
// SUPABASE BACKEND MANAGEMENT API
// ----------------------------------------------------
app.get('/api/supabase/status', async (_req, res) => {
  try {
    const ordersRes = await supabaseServer.from('orders').select('id').limit(1);
    const hasOrdersTable = !ordersRes.error || ordersRes.error.code !== 'PGRST205';

    const inqRes = await supabaseServer.from('inquiries').select('id').limit(1);
    const hasInquiriesTable = !inqRes.error || inqRes.error.code !== 'PGRST205';

    return res.json({
      connected: true,
      projectId: SUPABASE_PROJECT_ID,
      url: SUPABASE_URL,
      keyConfigured: Boolean(SUPABASE_ANON_KEY),
      hasOrdersTable,
      hasInquiriesTable,
      ordersTableStatus: hasOrdersTable ? 'Active & Ready' : 'Pending SQL Schema Setup',
      ordersTableError: ordersRes.error?.code === 'PGRST205' ? 'Table not found in schema cache' : ordersRes.error?.message,
    });
  } catch (err: any) {
    return res.status(500).json({
      connected: false,
      projectId: SUPABASE_PROJECT_ID,
      url: SUPABASE_URL,
      error: err?.message || 'Failed to connect to Supabase',
    });
  }
});

app.post('/api/admin/supabase/test-order', requireAdminAuth, async (_req, res) => {
  const testOrder = {
    orderNumber: `KV-TEST-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
    customer: {
      fullName: 'Test Ayurvedic Buyer',
      email: 'buyer.test@kantiveda.com',
      phone: '+91 9988776655',
    },
    shippingAddress: {
      fullName: 'Test Ayurvedic Buyer',
      phone: '+91 9988776655',
      addressLine1: 'Ayur Bhavan, Ring Road',
      city: 'Haridwar',
      state: 'Uttarakhand',
      pincode: '249401',
    },
    items: [
      {
        product: { id: 'test-item-1', name: 'Dev Ortho Tablet', price: 420 },
        quantity: 1,
        price: 420,
      },
    ],
    subtotal: 420,
    discount: 0,
    shipping: 0,
    total: 420,
    paymentMethod: 'cod',
    paymentStatus: 'Pending',
    status: 'Confirmed - Preparing Shipment',
  };

  const result = await syncOrderToSupabase(testOrder);
  return res.json({
    attempted: true,
    testOrderNumber: testOrder.orderNumber,
    result,
  });
});

app.put('/api/admin/inquiries/:id/status', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const db = loadDatabase();
  const inq = db.inquiries.find((i) => i.id === id);

  if (!inq) {
    return res.status(404).json({ error: 'Inquiry not found' });
  }

  inq.status = status;
  saveDatabase(db);
  return res.json(inq);
});

app.post('/api/admin/inquiries/:id/reply', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { replyNote } = req.body;
  const db = loadDatabase();
  const inq = db.inquiries.find((i) => i.id === id);

  if (!inq) {
    return res.status(404).json({ error: 'Inquiry not found' });
  }

  inq.replyNote = replyNote;
  inq.status = 'replied';
  inq.repliedAt = new Date().toISOString();
  saveDatabase(db);
  return res.json(inq);
});

// ----------------------------------------------------
// 8. WEBSITE CONTENT MANAGEMENT API
// ----------------------------------------------------
app.get('/api/content', (_req, res) => {
  const db = loadDatabase();
  return res.json(db.siteContent || INITIAL_SITE_CONTENT);
});

app.put('/api/admin/content', requireAdminAuth, (req, res) => {
  const updates = req.body;
  const db = loadDatabase();
  db.siteContent = {
    ...db.siteContent,
    ...updates,
  };
  saveDatabase(db);
  return res.json(db.siteContent);
});

// ----------------------------------------------------
// 9. IMAGE UPLOAD HANDLER (Permanent storage in public/uploads/)
// ----------------------------------------------------
const ALLOWED_UPLOAD_EXTENSIONS: Record<string, string> = {
  jpeg: 'jpg',
  jpg: 'jpg',
  png: 'png',
  webp: 'webp',
  gif: 'gif',
};
const MAX_UPLOAD_DECODED_BYTES = 5 * 1024 * 1024; // 5 MB

app.post('/api/upload', requireAdminAuth, (req, res) => {
  try {
    const { dataUrl, filename } = req.body || {};
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
      return res.status(400).json({ error: 'Invalid image data URI' });
    }

    const matches = dataUrl.match(/^data:image\/([a-zA-Z0-9]+);base64,([A-Za-z0-9+/=\s]+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: 'Unsupported or malformed image data URI' });
    }

    const mimeSubtype = matches[1].toLowerCase();
    const extension = ALLOWED_UPLOAD_EXTENSIONS[mimeSubtype];
    if (!extension) {
      return res.status(400).json({
        error: 'Only JPG, PNG, WebP, and GIF raster images are allowed.',
      });
    }

    const buffer = Buffer.from(matches[2], 'base64');
    if (buffer.length === 0) {
      return res.status(400).json({ error: 'Uploaded image is empty' });
    }
    if (buffer.length > MAX_UPLOAD_DECODED_BYTES) {
      return res.status(413).json({ error: 'Image exceeds the 5 MB maximum upload size.' });
    }

    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }

    const rawBase = String(filename || 'product-image').replace(/\.[^.]+$/, '');
    const cleanFilename =
      rawBase
        .replace(/[^a-zA-Z0-9_-]+/g, '-')
        .replace(/(^-|-$)+/g, '')
        .toLowerCase()
        .slice(0, 64) || 'product-image';
    const finalFilename = `${cleanFilename}-${Date.now()}.${extension}`;
    const resolvedUploadsDir = path.resolve(UPLOADS_DIR);
    const resolvedFilePath = path.resolve(resolvedUploadsDir, finalFilename);

    if (!resolvedFilePath.startsWith(resolvedUploadsDir + path.sep)) {
      return res.status(400).json({ error: 'Invalid upload filename' });
    }

    fs.writeFileSync(resolvedFilePath, buffer);
    const publicUrl = `/uploads/${finalFilename}`;

    return res.json({
      url: publicUrl,
      filename: finalFilename,
      size: buffer.length,
      message: 'Image uploaded permanently',
    });
  } catch (err: any) {
    console.error('Image upload failed:', err);
    return res.status(500).json({ error: 'Failed to save image' });
  }
});

// ----------------------------------------------------
// 9B. GENUINE CUSTOMER REVIEWS & NEWSLETTER SUBSCRIPTIONS
// ----------------------------------------------------
const publicSubmissionRateMap = new Map<string, { count: number; resetAt: number }>();
function checkPublicSubmissionRate(ipKey: string, maxPerWindow = 12): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const entry = publicSubmissionRateMap.get(ipKey);
  if (!entry || entry.resetAt <= now) {
    publicSubmissionRateMap.set(ipKey, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxPerWindow) return false;
  entry.count += 1;
  return true;
}

app.get('/api/reviews', (req, res) => {
  try {
    const db = loadDatabase();
    const productId = typeof req.query.productId === 'string' ? req.query.productId.trim() : '';
    const allReviews = Array.isArray(db.reviews) ? db.reviews : [];
    const filtered = productId
      ? allReviews.filter((r) => r.productId === productId)
      : allReviews;
    return res.json(filtered);
  } catch (err) {
    console.error('Failed to fetch customer reviews:', err);
    return res.status(500).json({ error: 'Unable to load customer reviews right now.' });
  }
});

app.post('/api/reviews', (req, res) => {
  try {
    const ipKey = String(req.ip || req.socket.remoteAddress || 'unknown');
    if (!checkPublicSubmissionRate(`review:${ipKey}`, 10)) {
      return res.status(429).json({
        error: 'Too many review submissions from this device. Please try again later.',
      });
    }

    const {
      productId,
      productName,
      reviewerName,
      reviewerEmail,
      location,
      rating,
      title,
      comment,
    } = req.body || {};

    const cleanName = typeof reviewerName === 'string' ? reviewerName.trim() : '';
    const cleanTitle = typeof title === 'string' ? title.trim() : '';
    const cleanComment = typeof comment === 'string' ? comment.trim() : '';
    const cleanLocation = typeof location === 'string' ? location.trim().slice(0, 80) : '';
    const cleanProductId = typeof productId === 'string' ? productId.trim() : '';
    const numericRating = Math.round(Number(rating));

    if (!cleanProductId) {
      return res.status(400).json({ error: 'Please select a product to review.' });
    }
    if (cleanName.length < 2 || cleanName.length > 80) {
      return res.status(400).json({ error: 'Please enter your name (2–80 characters).' });
    }
    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ error: 'Please choose a star rating between 1 and 5.' });
    }
    if (cleanTitle.length < 3 || cleanTitle.length > 120) {
      return res.status(400).json({ error: 'Please enter a short review headline (3–120 characters).' });
    }
    if (cleanComment.length < 10 || cleanComment.length > 1200) {
      return res.status(400).json({ error: 'Please write your review (10–1200 characters).' });
    }

    const db = loadDatabase();
    const matchedProduct = db.products.find(
      (p: any) => p.id === cleanProductId || p.slug === cleanProductId
    );
    if (!matchedProduct) {
      return res.status(400).json({ error: 'Selected product was not found in the catalog.' });
    }

    // Verified purchase badge is strictly computed from real stored orders — never self-asserted
    const cleanEmail =
      typeof reviewerEmail === 'string' ? reviewerEmail.trim().toLowerCase() : '';
    const hasVerifiedOrder =
      cleanEmail.length > 3 &&
      Array.isArray(db.orders) &&
      db.orders.some(
        (order: any) =>
          String(order?.customer?.email || '').trim().toLowerCase() === cleanEmail &&
          String(order?.status || '').toLowerCase() !== 'cancelled' &&
          Array.isArray(order?.items) &&
          order.items.some((item: any) => item?.product?.id === matchedProduct.id)
      );

    const newReview = {
      id: `kv-rev-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      productId: matchedProduct.id,
      productName: matchedProduct.name || String(productName || '').trim(),
      reviewerName: cleanName,
      ...(cleanLocation ? { location: cleanLocation } : {}),
      rating: numericRating,
      title: cleanTitle,
      comment: cleanComment,
      verifiedPurchase: Boolean(hasVerifiedOrder),
      createdAt: new Date().toISOString(),
    };

    if (!Array.isArray(db.reviews)) db.reviews = [];
    db.reviews.unshift(newReview);
    saveDatabase(db);

    return res.status(201).json({
      review: newReview,
      message: 'Thank you for sharing your review with Kanti Veda.',
    });
  } catch (err) {
    console.error('Review submission failed:', err);
    return res.status(500).json({ error: 'Unable to save your review right now.' });
  }
});

app.delete('/api/admin/reviews/:id', requireAdminAuth, (req, res) => {
  try {
    const db = loadDatabase();
    if (!Array.isArray(db.reviews)) {
      return res.status(404).json({ error: 'Review not found' });
    }
    const before = db.reviews.length;
    db.reviews = db.reviews.filter((r) => r.id !== req.params.id);
    if (db.reviews.length === before) {
      return res.status(404).json({ error: 'Review not found' });
    }
    saveDatabase(db);
    return res.json({ success: true });
  } catch (err) {
    console.error('Failed to delete review:', err);
    return res.status(500).json({ error: 'Failed to remove review' });
  }
});

app.post('/api/newsletter', (req, res) => {
  try {
    const ipKey = String(req.ip || req.socket.remoteAddress || 'unknown');
    if (!checkPublicSubmissionRate(`newsletter:${ipKey}`, 10)) {
      return res.status(429).json({
        error: 'Too many requests. Please wait a few minutes and try again.',
      });
    }

    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (!email || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const db = loadDatabase();
    if (!Array.isArray(db.newsletterSubscribers)) db.newsletterSubscribers = [];

    const exists = db.newsletterSubscribers.some((s) => s.email === email);
    if (exists) {
      return res.json({
        alreadySubscribed: true,
        message: 'You are already subscribed to Kantiveda Wellness Notes.',
      });
    }

    db.newsletterSubscribers.unshift({
      email,
      subscribedAt: new Date().toISOString(),
    });
    saveDatabase(db);

    return res.status(201).json({
      alreadySubscribed: false,
      message: 'Thank you for subscribing to Kantiveda Wellness Notes.',
    });
  } catch (err) {
    console.error('Newsletter subscription failed:', err);
    return res.status(500).json({ error: 'Unable to save subscription right now.' });
  }
});

// ----------------------------------------------------
// 10. API 404 HANDLER & HEALTH MONITOR
// ----------------------------------------------------
app.get('/healthz', (_req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'Kanti Veda Ayurvedic Full-Stack',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Protect all /api/* routes from falling through to HTML SPA pages
app.all('/api/*', (req, res) => {
  res.status(404).json({
    error: 'API endpoint not found',
    path: req.path,
    method: req.method,
  });
});

// ----------------------------------------------------
// 11. FRONTEND SERVING (Vite in Dev, Dist in Prod)
// ----------------------------------------------------
// Process safety handlers
process.on('uncaughtException', (err) => {
  console.error('[Kanti Veda Server Uncaught Exception]', err?.message || err);
});
process.on('unhandledRejection', (reason) => {
  console.error('[Kanti Veda Server Unhandled Rejection]', reason);
});

async function startServer() {
  const distIndexPath = path.resolve(__dirname, 'dist', 'index.html');
  const hasDist = fs.existsSync(distIndexPath);

  // If in development OR if production dist hasn't been compiled yet, use Vite middlewares
  if (process.env.NODE_ENV !== 'production' || !hasDist) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(distIndexPath);
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kanti Veda Full-Stack Server running on port ${PORT}`);
  });

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[Server] Port ${PORT} already active, continuing with active process.`);
    } else {
      console.error('[Server Error]', err);
    }
  });

  process.on('SIGTERM', () => {
    server.close(() => process.exit(0));
  });
  process.on('SIGINT', () => {
    server.close(() => process.exit(0));
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
