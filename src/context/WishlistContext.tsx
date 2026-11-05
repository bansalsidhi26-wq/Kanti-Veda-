import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../data/types';
import { PRODUCTS } from '../data/catalog';
import { safeStorage } from '../utils/safeStorage';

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

const WISHLIST_STORAGE_KEY = 'kanti_veda_wishlist_v1';

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const loaded = safeStorage.getJSON<string[]>(
      WISHLIST_STORAGE_KEY,
      [],
      'local',
      (val) => Array.isArray(val)
    );
    if (loaded && loaded.length > 0) {
      return loaded.filter((id) => typeof id === 'string');
    }
    // Initial friendly sample: first 2 featured products
    const sample = PRODUCTS.filter((p) => p.featured).slice(0, 2).map((p) => p.id);
    return sample.length > 0 ? sample : [];
  });

  useEffect(() => {
    safeStorage.setJSON(WISHLIST_STORAGE_KEY, Array.isArray(wishlistIds) ? wishlistIds : [], 'local');
  }, [wishlistIds]);

  const toggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      } else {
        return [...prev, product.id];
      }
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

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistProducts,
        wishlistCount: wishlistIds.length,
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
