export interface Ingredient {
  name: string;
  botanicalName: string;
  role: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  sanskritName?: string;
  category: string;
  categorySlug: string;
  subtitle: string;
  price: number;
  mrp: number;
  discountPercentage?: number;
  inStock: boolean;
  stockCount: number;
  packSize: string;
  form: 'Tablet' | 'Oil' | 'Decoction / Kwath' | 'Churna' | 'Capsule' | 'Herbal Paste' | 'Granules' | 'Bhasma' | 'Loh' | 'Parpati' | string;
  imageUrl?: string;
  shortDesc: string;
  fullDesc: string;
  keyBenefits: string[];
  ingredients: Ingredient[];
  dosageGuideline: string;
  storage: string;
  precautions: string[];
  faqs: ProductFaq[];
  featured?: boolean;
  bestseller?: boolean;
  accentColor: string;
  illustrationType: 'tablet-bottle' | 'oil-bottle' | 'decoction-flask' | 'churna-jar' | 'capsule-bottle' | 'herbal-paste';
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  icon: string;
  imageUrl?: string;
  productCount?: number;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  coverImage?: string;
  excerpt: string;
  author: string;
  authorRole: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  relatedProducts: string[]; // product slugs
}

export interface CustomerReview {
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
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerAddress {
  id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
  };
  shippingAddress: CustomerAddress;
  items: {
    product: Product;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: 'whatsapp' | 'cod' | 'upi' | 'card';
  paymentStatus?: 'Paid' | 'Pending' | 'Refunded' | 'WhatsApp Order - Pending Confirmation';
  status: 'Pending' | 'Confirmed' | 'Confirmed - Preparing Shipment' | 'Shipped' | 'Dispatched' | 'Delivered' | 'Cancelled' | string;
  trackingCourier?: string;
  trackingNumber?: string;
  notes?: string;
}

export interface InventoryLog {
  id: string;
  timestamp: string;
  productId: string;
  productName: string;
  previousStock: number;
  newStock: number;
  change: number;
  reason: string;
  adjustedBy: string;
}

export interface SiteContent {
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
  faqs: { id: string; question: string; answer: string; category: string }[];
}

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: 'Super Administrator' | 'Catalog Manager' | 'Orders Specialist';
  permissions: string[];
}

export interface UserAccount {
  isLoggedIn: boolean;
  fullName: string;
  email: string;
  phone: string;
  addresses: CustomerAddress[];
}

