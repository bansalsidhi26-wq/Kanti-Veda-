import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { safeStorage } from '../utils/safeStorage';
import { TRANSLATIONS, PRODUCT_HINDI_NAMES } from '../data/translations';

export type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  isHindi: boolean;
  t: (key: string, fallback?: string) => string;
  getProductName: (product: { id?: string; slug?: string; name: string }) => string;
  getProductDesc: (product: { id?: string; slug?: string; shortDesc?: string; fullDesc?: string; shortDescription?: string; description?: string }) => string;
  getCategoryName: (category: string | { slug?: string; name: string }) => string;
  getCategoryTagline: (category: { slug?: string; tagline?: string }) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'kanti_veda_language_v1';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = safeStorage.getString(STORAGE_KEY, 'en', 'local');
    return saved === 'hi' ? 'hi' : 'en';
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    safeStorage.setString(STORAGE_KEY, lang, 'local');
    document.documentElement.lang = lang;
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  }, [language, setLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const isHindi = language === 'hi';

  const t = useCallback(
    (key: string, fallback?: string): string => {
      const entry = TRANSLATIONS[key];
      if (entry) {
        return language === 'hi' ? entry.hi : entry.en;
      }
      return fallback || key;
    },
    [language]
  );

  const getProductName = useCallback(
    (product: { id?: string; slug?: string; name: string }): string => {
      if (!isHindi) return product.name;
      const key = (product.slug || product.id || '').toLowerCase();
      if (PRODUCT_HINDI_NAMES[key]) {
        return PRODUCT_HINDI_NAMES[key].nameHi;
      }
      return product.name;
    },
    [isHindi]
  );

  const getProductDesc = useCallback(
    (product: { id?: string; slug?: string; shortDesc?: string; fullDesc?: string; shortDescription?: string; description?: string }): string => {
      const englishDesc = product.shortDesc || product.shortDescription || product.description || product.fullDesc || '';
      if (!isHindi) return englishDesc;
      const key = (product.slug || product.id || '').toLowerCase();
      if (PRODUCT_HINDI_NAMES[key]) {
        return PRODUCT_HINDI_NAMES[key].shortDescHi;
      }
      return englishDesc;
    },
    [isHindi]
  );

  const getCategoryName = useCallback(
    (category: string | { slug?: string; name: string }): string => {
      const name = typeof category === 'string' ? category : category.name;
      const slug = typeof category === 'string'
        ? category.toLowerCase().replace(/\s+/g, '-')
        : (category.slug || category.name || '').toLowerCase();
      if (!isHindi) return name;
      const translationKey = `cat.${slug}.name`;
      if (TRANSLATIONS[translationKey]) {
        return TRANSLATIONS[translationKey].hi;
      }
      return name;
    },
    [isHindi]
  );

  const getCategoryTagline = useCallback(
    (category: { slug?: string; tagline?: string }): string => {
      if (!isHindi) return category.tagline || '';
      const slug = (category.slug || '').toLowerCase();
      const translationKey = `cat.${slug}.tag`;
      if (TRANSLATIONS[translationKey]) {
        return TRANSLATIONS[translationKey].hi;
      }
      return category.tagline || '';
    },
    [isHindi]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        isHindi,
        t,
        getProductName,
        getProductDesc,
        getCategoryName,
        getCategoryTagline,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
