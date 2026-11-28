# Kanti Veda Firestore Security Specification (Phase 0 — Payload-First TDD)

## 1. Data Invariants
1. **Default Deny**: Every unmatched path is strictly denied for both read and write (`match /{document=**} { allow read, write: if false; }`).
2. **Public Catalog, Admin-Only Mutations**: `products`, `categories`, and `siteContent` are publicly readable for storefront browsing, while all `create`, `update`, and `delete` operations require a verified administrator (`isAdmin()`).
3. **Zero Self-Assigned Roles**: No user can write to `admins/{uid}` unless already a verified administrator, and `users/{userId}` strictly forbids `role` or `isAdmin` shadow keys via `hasOnly(...)`.
4. **PII Isolation**: `users/{userId}`, `orders/{orderId}`, and `inquiries/{inquiryId}` contain PII (email, phone, address). `get` and `list` are strictly restricted to the owning UID (`resource.data.userId == request.auth.uid`) or a verified admin (`isBootstrappedAdmin()` for list queries to guarantee O(1) read costs, `isAdmin()` for document gets).
5. **Temporal & Identity Integrity**: All `createdAt` timestamps on create and `updatedAt` timestamps on update must strictly equal `request.time`. Owner fields (`userId`, `uid`) must strictly match `request.auth.uid` on create and remain immutable on update.
6. **Terminal State Locking**: Once an `Order` reaches `delivered` or `cancelled`, non-admin updates are strictly blocked; customers may only transition a `pending` order to `cancelled` using `affectedKeys().hasOnly(['status', 'updatedAt'])`.
7. **ID & Payload Size Hardening**: Every single-document path variable validates against `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars), every string enforces explicit `.size()` bounds matching `firebase-blueprint.json`, and every array enforces bounded `.size() <= MAX` plus first-element type checking.

## 2. The "Dirty Dozen" Adversarial Attack Payloads
1. **Shadow Field Injection on User Profile (`users/{uid}`)**: Authenticated user attempts to create profile with extra `"role": "admin"` or `"isAdmin": true`. -> **MUST DENY**.
2. **Unverified Email Admin Spoofing**: Attacker authenticates with `email: "bansalsidhi26@gmail.com"` but `email_verified: false` and attempts to write to `products/kv-prod-001`. -> **MUST DENY**.
3. **Non-Admin Product Price Tampering**: Verified regular customer attempts to update `products/kv-prod-001` to `price: 1`. -> **MUST DENY**.
4. **Cross-User PII Read (`users/{otherUid}`)**: Verified User A attempts `get` on `users/userB`. -> **MUST DENY**.
5. **Cross-User Order Spoofing on Create**: Verified User A attempts to create `orders/ord-1` with `userId: "userB"`. -> **MUST DENY**.
6. **Blanket Order List Scraping**: Verified non-admin User A runs unfiltered `list` on `/orders` without `where('userId', '==', uid)`. -> **MUST DENY**.
7. **Order Status Shortcutting / Hijacking**: Verified User A attempts to update their own order from `status: "pending"` to `status: "delivered"` or change `total: 0`. -> **MUST DENY**.
8. **Terminal State Mutation**: Verified User A attempts to mutate an order whose `status` is already `"delivered"` or `"cancelled"`. -> **MUST DENY**.
9. **Client Timestamp Forgery**: Verified User A attempts to create an order with a backdated client timestamp (`createdAt != request.time`). -> **MUST DENY**.
10. **Path ID Poisoning (Denial of Wallet)**: Attacker sends a 1,500-character junk string or path-traversal ID (`../admin`) as `{orderId}` on create. -> **MUST DENY**.
11. **Value Poisoning on Allowed Update Field**: Verified User A updates allowed key `status` on their order with a boolean (`true`) or 2KB string instead of `"cancelled"`. -> **MUST DENY**.
12. **Self-Promotion to Admins Collection**: Verified non-admin User A attempts to create `admins/{ownUid}` to grant themselves admin privileges. -> **MUST DENY**.
