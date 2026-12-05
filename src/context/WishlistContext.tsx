import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Product } from '../data/types';
import { safeStorage } from '../utils/safeStorage';
import { useCatalog } from './CatalogContext';
import { useAccount } from './AccountContext';

interface WishlistContextType {
  wishlistIds: string[];
  wishlistProducts: Product[];
  wishlistCount: number;
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const GUEST_WISHLIST_KEY = 'kanti_veda_wishlist_v1';

function getUserWishlistKey(email?: string): string | null {
  const clean = (email || '').trim().toLowerCase();
  if (!clean) return null;
  return `kanti_veda_wishlist_user_${clean}`;
}

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { products } = useCatalog();
  const { user } = useAccount();

  const userKey = user.isLoggedIn ? getUserWishlistKey(user.email) : null;

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const loaded = safeStorage.getJSON<string[]>(
      GUEST_WISHLIST_KEY,
      [],
      'local',
      (val) => Array.isArray(val)
    );
    if (loaded && loaded.length > 0) {
      return loaded.filter((id) => typeof id === 'string');
    }
    return [];
  });

  // When a user logs in, merge any guest-saved items with their account-scoped wishlist
  useEffect(() => {
    if (!userKey) return;
    const savedForUser = safeStorage.getJSON<string[]>(
      userKey,
      [],
      'local',
      (val) => Array.isArray(val)
    );
    const guestItems = safeStorage.getJSON<string[]>(
      GUEST_WISHLIST_KEY,
      [],
      'local',
      (val) => Array.isArray(val)
    );
    const merged = Array.from(
      new Set([
        ...(Array.isArray(savedForUser) ? savedForUser.filter((id) => typeof id === 'string') : []),
        ...(Array.isArray(guestItems) ? guestItems.filter((id) => typeof id === 'string') : []),
      ])
    );
    setWishlistIds(merged);
    safeStorage.setJSON(userKey, merged, 'local');
  }, [userKey]);

  useEffect(() => {
    const clean = Array.isArray(wishlistIds) ? wishlistIds : [];
    safeStorage.setJSON(GUEST_WISHLIST_KEY, clean, 'local');
    if (userKey) {
      safeStorage.setJSON(userKey, clean, 'local');
    }
  }, [wishlistIds, userKey]);

  const toggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      return [...prev, product.id];
    });
  };

  const removeFromWishlist = (productId: string) => {
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
  };

  const isInWishlist = (productId: string) => {
    return wishlistIds.includes(productId);
  };

  const clearWishlist = () => {
    setWishlistIds([]);
  };

  const wishlistProducts = useMemo(
    () => products.filter((p) => wishlistIds.includes(p.id)),
    [products, wishlistIds]
  );

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistProducts,
        wishlistCount: wishlistProducts.length,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
