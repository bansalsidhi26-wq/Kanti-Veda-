import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { Product } from '../data/types';
import { safeStorage } from '../utils/safeStorage';
import { useCatalog } from './CatalogContext';

interface RecentlyViewedContextType {
  recentlyViewedIds: string[];
  recentlyViewedProducts: Product[];
  recordProductView: (productId: string) => void;
  clearRecentlyViewed: () => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined);

const RECENTLY_VIEWED_STORAGE_KEY = 'kanti_veda_recently_viewed_v1';
const MAX_RECENT_ITEMS = 8;

export const RecentlyViewedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { products } = useCatalog();

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    const loaded = safeStorage.getJSON<string[]>(
      RECENTLY_VIEWED_STORAGE_KEY,
      [],
      'local',
      (val) => Array.isArray(val)
    );
    return Array.isArray(loaded)
      ? loaded.filter((id) => typeof id === 'string').slice(0, MAX_RECENT_ITEMS)
      : [];
  });

  useEffect(() => {
    safeStorage.setJSON(RECENTLY_VIEWED_STORAGE_KEY, recentlyViewedIds, 'local');
  }, [recentlyViewedIds]);

  const recordProductView = useCallback((productId: string) => {
    if (!productId) return;
    setRecentlyViewedIds((prev) => {
      if (prev[0] === productId) return prev;
      return [productId, ...prev.filter((id) => id !== productId)].slice(0, MAX_RECENT_ITEMS);
    });
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewedIds([]);
  }, []);

  const recentlyViewedProducts = useMemo(() => {
    const map = new Map(products.map((p) => [p.id, p]));
    return recentlyViewedIds
      .map((id) => map.get(id))
      .filter((p): p is Product => Boolean(p));
  }, [products, recentlyViewedIds]);

  return (
    <RecentlyViewedContext.Provider
      value={{
        recentlyViewedIds,
        recentlyViewedProducts,
        recordProductView,
        clearRecentlyViewed,
      }}
    >
      {children}
    </RecentlyViewedContext.Provider>
  );
};

export const useRecentlyViewed = () => {
  const ctx = useContext(RecentlyViewedContext);
  if (!ctx) {
    throw new Error('useRecentlyViewed must be used within a RecentlyViewedProvider');
  }
  return ctx;
};
