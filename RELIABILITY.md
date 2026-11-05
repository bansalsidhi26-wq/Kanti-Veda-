# Kanti Veda - Application Reliability & Architecture Guide

This document outlines the architectural safeguards, error-handling mechanisms, and storage resilience layers built into the Kanti Veda full-stack Ayurvedic web platform.

---

## 1. Permanent Build & Server Stability

### Server Architecture (`server.ts`)
- **Port Binding:** Runs on port `3000` with `0.0.0.0` host binding.
- **Dual-Mode Serving:**
  - **Development Mode:** Integrates Vite development server as an Express middleware (`vite.middlewares`) with `hmr: false` and `appType: 'spa'` to provide fast, reactive development without WebSocket conflicts or port collisions.
  - **Production Mode:** Serves pre-compiled production assets from `dist/` with an automatic fallback to Vite middlewares if the `dist/` directory has not yet been built.
- **API 404 Isolation:** All `/api/*` endpoints are strictly resolved before the frontend router. Unmatched API calls return JSON `{ error: 'API endpoint not found' }` with status `404`, preventing frontend JSON parsers from crashing when receiving HTML.
- **Process Safety Handlers:** Includes top-level `uncaughtException`, `unhandledRejection`, `SIGTERM`, and `SIGINT` safety listeners to prevent the Node.js process from exiting abruptly on transient asynchronous rejections.
- **Healthcheck Endpoint:** Dedicated `/healthz` endpoint returning uptime, service name, and timestamp with `HTTP 200`.

---

## 2. Refresh & Direct Route Resolution

### Route Normalization (`src/context/NavigationContext.tsx` & `src/App.tsx`)
- **URL Sanitization:** `normalizePath` cleans trailing slashes, query parameters, and hash fragments before route matching.
- **Browser Refresh Reliability:** Direct browser reloads on any deep URL (e.g., `/shop`, `/categories/bati`, `/products/najlantak-rasayan`, `/admin`, `/cart`) resolve to their dedicated component rather than falling into 404 or blank states.
- **Popstate Synchronization:** Listens to browser back/forward buttons and synchronizes application state with the browser history stack.

---

## 3. Multi-Tier Error Boundaries

### React Error Boundary (`src/components/common/ErrorBoundary.tsx`)
- **Full-Page Boundary (`src/main.tsx`):**
  - Catches unhandled JavaScript exceptions in the root React component tree.
  - Replaces blank white crash screens with a branded, serene Ayurvedic recovery card.
  - Provides a **Try Again** button (re-renders without reloading the page) and a **Back to Home** button.
  - Logs technical stack traces to the developer console for immediate debugging.
- **Section-Level Boundaries (`src/App.tsx`):**
  - Isolates inner page routes (`<ErrorBoundary level="section">`).
  - If a specific product page or blog article encounters an error, the header, search, navigation, cart drawer, and footer remain completely interactive, allowing visitors to navigate to other pages without disruption.

---

## 4. Storage & State Protection

### Safe Storage Utility (`src/utils/safeStorage.ts`)
- **Protected Operations:** Wraps all `localStorage` and `sessionStorage` access in `try/catch` blocks.
- **Corrupt Data Defense:** Validates parsed JSON structure using optional runtime type guards before injecting data into state.
- **Browser Privacy Compliance:** Prevents crashes in environments where storage is blocked (e.g., restricted iframes, private browsing, quota exceeded).
- **Cart & Wishlist Guards:**
  - Validates that cart and wishlist records are arrays.
  - Ensures each cart item contains a valid product reference, positive quantity, and numeric price.
  - Defends subtotal and total calculations against `NaN` or `undefined`.

---

## 5. Catalog Synchronization & Fallback

### Resilient Catalog (`src/context/CatalogContext.tsx` & `src/services/adminStore.ts`)
- **Instant Hydration:** Initialized synchronously from verified static data (`src/data/catalog.ts`), eliminating layout shifts or empty storefront states.
- **Background API Sync:** Asynchronously queries `/api/products` and `/api/categories` to load CMS updates, falling back gracefully to local records if the network or server is temporarily unreachable.
- **Clean Event Cleanup:** Window event listeners (`kanti_veda_products_updated`) are unmounted cleanly to avoid memory leaks.
