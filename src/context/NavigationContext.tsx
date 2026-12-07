import React, { createContext, useContext, useState, useEffect } from 'react';

interface NavigationContextType {
  currentPath: string;
  currentSearch: string;
  navVersion: number;
  navigate: (path: string, options?: { replace?: boolean }) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const normalizePath = (p: string) => {
    if (!p) return '/';
    try {
      const pathOnly = p.split('?')[0].split('#')[0];
      const trimmed = pathOnly.replace(/\/+$/, '');
      return trimmed === '' ? '/' : trimmed;
    } catch {
      return p || '/';
    }
  };

  const [currentPath, setCurrentPath] = useState<string>(() => {
    return typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/';
  });
  const [currentSearch, setCurrentSearch] = useState<string>(() => {
    return typeof window !== 'undefined' ? window.location.search : '';
  });
  const [navVersion, setNavVersion] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      setCurrentSearch(window.location.search);
      setNavVersion((v) => v + 1);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string, options?: { replace?: boolean }) => {
    const target = normalizePath(path);
    const hashIndex = path.indexOf('#');
    const hashId = hashIndex !== -1 ? path.slice(hashIndex + 1) : '';
    const queryIndex = path.indexOf('?');
    const queryPart =
      queryIndex !== -1
        ? path.slice(queryIndex, hashIndex !== -1 && hashIndex > queryIndex ? hashIndex : undefined)
        : '';
    const historyUrl = `${target}${queryPart}${hashId ? `#${hashId}` : ''}`;

    try {
      if (options?.replace) {
        window.history.replaceState({}, '', historyUrl);
      } else {
        window.history.pushState({}, '', historyUrl);
      }
    } catch (e) {
      console.warn('Navigation history update failed:', e);
    }

    setCurrentPath(target);
    setCurrentSearch(queryPart);
    setNavVersion((v) => v + 1);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    try {
      if (hashId) {
        window.requestAnimationFrame(() => {
          const anchorEl = document.getElementById(hashId);
          if (anchorEl) {
            anchorEl.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: scrollBehavior });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: scrollBehavior });
      }
    } catch {}
  };

  return (
    <NavigationContext.Provider
      value={{
        currentPath,
        currentSearch,
        navVersion,
        navigate,
        searchQuery,
        setSearchQuery,
        isSearchModalOpen,
        setIsSearchModalOpen,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};
