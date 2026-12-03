import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../data/types';
import { safeStorage } from '../utils/safeStorage';
import { useCatalog } from './CatalogContext';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItemsCount: number;
  originalSubtotal: number;
  productSavings: number;
  totalSavings: number;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  appliedCoupon: string | null;
  couponError: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'kanti_veda_cart_v1';
const COUPON_KEY = 'kanti_veda_coupon_v1';

// Validate and clean raw cart items
function sanitizeCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is CartItem => {
    return (
      Boolean(item) &&
      typeof item === 'object' &&
      Boolean((item as any).product) &&
      typeof (item as any).product.id === 'string' &&
      typeof (item as any).product.price === 'number' &&
      !isNaN((item as any).product.price) &&
      typeof (item as any).quantity === 'number' &&
      (item as any).quantity > 0
    );
  });
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { products } = useCatalog();

  const [items, setItems] = useState<CartItem[]>(() => {
    return safeStorage.getJSON<CartItem[]>(STORAGE_KEY, [], 'local', (val) => Array.isArray(val)).filter((item) => {
      return item && item.product && typeof item.product.price === 'number';
    });
  });

  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(() => {
    const val = safeStorage.getString(COUPON_KEY, '', 'local');
    return val ? val : null;
  });

  const [couponError, setCouponError] = useState<string | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  // Sync cart items with live catalog prices, names, and remove deleted products
  useEffect(() => {
    if (!products || products.length === 0) return;
    const productMap = new Map(products.map((p) => [p.id, p]));
    setItems((prev) => {
      let changed = false;
      const next: CartItem[] = [];
      for (const item of prev) {
        const live = productMap.get(item.product.id);
        if (!live) {
          changed = true;
          continue;
        }
        if (
          live.price !== item.product.price ||
          live.mrp !== item.product.mrp ||
          live.name !== item.product.name ||
          live.packSize !== item.product.packSize ||
          live.imageUrl !== item.product.imageUrl
        ) {
          changed = true;
          next.push({ ...item, product: live });
        } else {
          next.push(item);
        }
      }
      return changed ? next : prev;
    });
  }, [products]);

  useEffect(() => {
    safeStorage.setJSON(STORAGE_KEY, sanitizeCartItems(items), 'local');
  }, [items]);

  useEffect(() => {
    if (appliedCoupon) {
      safeStorage.setString(COUPON_KEY, appliedCoupon, 'local');
    } else {
      safeStorage.remove(COUPON_KEY, 'local');
    }
  }, [appliedCoupon]);

  const addToCart = (product: Product, quantity = 1, openDrawer = true) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    if (openDrawer) {
      setIsCartDrawerOpen(true);
    }
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const originalSubtotal = Math.round(
    items.reduce((sum, item) => {
      const itemPrice = Math.round(item.product.price);
      const itemMrp = Math.round(item.product.mrp || itemPrice);
      return sum + Math.max(itemMrp, itemPrice) * item.quantity;
    }, 0)
  );

  // Use exact discounted selling price directly (never apply 15% discount a second time)
  const subtotal = Math.round(
    items.reduce(
      (sum, item) => sum + Math.round(item.product.price) * item.quantity,
      0
    )
  );

  const productSavings = Math.max(0, originalSubtotal - subtotal);

  let discount = 0;
  if (appliedCoupon === 'AYURVED10' && subtotal > 0) {
    discount = Math.round(subtotal * 0.1); // 10% genuine welcome coupon
  }

  const totalSavings = productSavings + discount;

  // Shipping rule: subtotal >= 999 is Free Shipping; < 999 is standard ₹60
  const isFreeShipping = (subtotal - discount) >= 999;
  const shippingFee = items.length > 0 ? (isFreeShipping ? 0 : 60) : 0;
  const total = Math.max(0, Math.round(subtotal - discount + shippingFee));

  const applyCoupon = (code: string): boolean => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === 'AYURVED10') {
      setAppliedCoupon('AYURVED10');
      setCouponError(null);
      return true;
    }
    setCouponError('Invalid coupon code. Try AYURVED10 for 10% off.');
    return false;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponError(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItemsCount,
        originalSubtotal,
        productSavings,
        totalSavings,
        subtotal,
        discount,
        shippingFee,
        total,
        appliedCoupon,
        couponError,
        applyCoupon,
        removeCoupon,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
