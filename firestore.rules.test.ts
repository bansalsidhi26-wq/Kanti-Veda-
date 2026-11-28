/**
 * Phase 0 Security Specification Test Suite for Kanti Veda Firestore Rules
 *
 * Verifies the "Dirty Dozen" adversarial payloads against firestore.rules.
 * Run with Firebase Emulator Suite & @firebase/rules-unit-testing when emulators are active.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
  mitigatingGate: string;
}

export const DIRTY_DOZEN_PAYLOADS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Shadow Field Injection (role/isAdmin) on User Profile',
    collectionPath: 'users/customer-1',
    operation: 'create',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    payload: {
      uid: 'customer-1',
      fullName: 'Attacker',
      email: 'customer@example.com',
      role: 'admin',
      isAdmin: true,
    },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'isValidUserProfile() enforces keys().hasOnly([...]) excluding role/isAdmin',
  },
  {
    id: 2,
    name: 'Unverified Email Admin Spoofing on Products',
    collectionPath: 'products/kv-prod-001',
    operation: 'update',
    auth: { uid: 'spoof-uid', email: 'bansalsidhi26@gmail.com', email_verified: false },
    payload: { price: 1, mrp: 1, discountPercentage: 0 },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'isBootstrappedAdmin() mandates request.auth.token.email_verified == true',
  },
  {
    id: 3,
    name: 'Non-Admin Product Price Tampering',
    collectionPath: 'products/kv-prod-001',
    operation: 'update',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    payload: { price: 1 },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'products write rules require isAdmin()',
  },
  {
    id: 4,
    name: 'Cross-User PII Read on User Profile',
    collectionPath: 'users/victim-2',
    operation: 'get',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'users get rule restricts strictly to isOwner(userId) || isAdmin()',
  },
  {
    id: 5,
    name: 'Cross-User Order Ownership Spoofing on Create',
    collectionPath: 'orders/ord-spoof-1',
    operation: 'create',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    payload: {
      id: 'ord-spoof-1',
      userId: 'victim-2',
      customerName: 'Spoof',
      customerPhone: '9876543210',
      deliveryAddress: '123 Fake St',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      items: [{ productId: 'kv-prod-001', name: 'Madhumeh Veda', quantity: 1, price: 424 }],
      subtotal: 424,
      discount: 0,
      shippingFee: 60,
      total: 484,
      status: 'pending',
      channel: 'whatsapp',
    },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'isValidOrder() mandates incoming().userId == request.auth.uid',
  },
  {
    id: 6,
    name: 'Blanket Unfiltered List Scraping on Orders',
    collectionPath: 'orders',
    operation: 'list',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'orders allow list enforces resource.data.userId == request.auth.uid || isBootstrappedAdmin()',
  },
  {
    id: 7,
    name: 'Order Status Shortcutting & Total Tampering',
    collectionPath: 'orders/ord-1',
    operation: 'update',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    payload: { status: 'delivered', total: 0 },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'Action-based customer update restricts affectedKeys().hasOnly(["status","updatedAt"]) and status == "cancelled"',
  },
  {
    id: 8,
    name: 'Terminal State Mutation on Delivered/Cancelled Order',
    collectionPath: 'orders/ord-delivered',
    operation: 'update',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    payload: { status: 'cancelled' },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'Terminal state gate requires existing().status == "pending" for non-admin cancellation',
  },
  {
    id: 9,
    name: 'Client Timestamp Forgery on Order Create',
    collectionPath: 'orders/ord-backdated',
    operation: 'create',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    payload: { createdAt: '2020-01-01T00:00:00Z', updatedAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'Temporal integrity requires incoming().createdAt == request.time && incoming().updatedAt == request.time',
  },
  {
    id: 10,
    name: 'Path ID Poisoning (Oversized / Invalid Characters)',
    collectionPath: `orders/${'a'.repeat(250)}`,
    operation: 'create',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    payload: { id: 'a'.repeat(250) },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'isValidId(orderId) enforces <= 128 chars and ^[a-zA-Z0-9_\\-]+$',
  },
  {
    id: 11,
    name: 'Value Poisoning on Allowed Status Key',
    collectionPath: 'orders/ord-1',
    operation: 'update',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    payload: { status: true },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'isValidOrder(incoming()) wraps entire update block and enforces status is string enum',
  },
  {
    id: 12,
    name: 'Self-Promotion Write to Admins Collection',
    collectionPath: 'admins/customer-1',
    operation: 'create',
    auth: { uid: 'customer-1', email: 'customer@example.com', email_verified: true },
    payload: { uid: 'customer-1', email: 'customer@example.com', role: 'super_admin' },
    expected: 'PERMISSION_DENIED',
    mitigatingGate: 'admins collection strictly requires isAdmin() for all operations',
  },
];
