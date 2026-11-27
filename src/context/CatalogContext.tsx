import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Product, Category, SiteContent } from '../data/types';
import { 
  getStoredProducts, 
  getStoredCategories, 
  fetchProductsFromApi, 
  fetchCategoriesFromApi,
  fetchSiteContent
} from '../services/adminStore';

interface CatalogContextType {
  products: Product[];
  categories: Category[];
  siteContent: SiteContent | null;
  refreshCatalog: () => Promise<void>;
  getProductBySlug: (slug: string) => Product | undefined;
  getProductsByCategory: (catSlug: string) => Product[];
}

const CatalogContext = createContext<CatalogContextType | undefined>(undefined);

export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(getStoredProducts());
  const [rawCategories, setRawCategories] = useState<Category[]>(getStoredCategories());
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);

  const refreshCatalog = async () => {
    try {
      const [fetchedProducts, fetchedCats, fetchedContent] = await Promise.all([
        fetchProductsFromApi(),
        fetchCategoriesFromApi(),
        fetchSiteContent(),
      ]);
      setProducts(fetchedProducts);
      setRawCategories(fetchedCats);
      setSiteContent(fetchedContent);
    } catch {
      setProducts(getStoredProducts());
      setRawCategories(getStoredCategories());
    }
  };

  useEffect(() => {
    refreshCatalog();

    const handleProductsUpdated = () => {
      setProducts(getStoredProducts());
    };

    const handleCategoriesUpdated = () => {
      setRawCategories(getStoredCategories());
    };

    const handleContentUpdated = () => {
      fetchSiteContent().then(setSiteContent);
    };

    window.addEventListener('kanti_veda_products_updated', handleProductsUpdated);
    window.addEventListener('kanti_veda_categories_updated', handleCategoriesUpdated);
    window.addEventListener('kanti_veda_content_updated', handleContentUpdated);

    return () => {
      window.removeEventListener('kanti_veda_products_updated', handleProductsUpdated);
      window.removeEventListener('kanti_veda_categories_updated', handleCategoriesUpdated);
      window.removeEventListener('kanti_veda_content_updated', handleContentUpdated);
    };
  }, []);

  const categories = useMemo(() => {
    return rawCategories.map((cat) => ({
      ...cat,
      productCount: products.filter(
        (p) => p.categorySlug === cat.slug || p.category === cat.name
      ).length,
    }));
  }, [rawCategories, products]);

  const getProductBySlug = (slug: string): Product | undefined => {
    return products.find((p) => p.slug === slug || p.id === slug);
  };

  const getProductsByCategory = (catSlug: string): Product[] => {
    return products.filter((p) => p.categorySlug === catSlug);
  };

  return (
    <CatalogContext.Provider
      value={{
        products,
        categories,
        siteContent,
        refreshCatalog,
        getProductBySlug,
        getProductsByCategory,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
};

export const useCatalog = () => {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error('useCatalog must be used within a CatalogProvider');
  }
  return context;
};
