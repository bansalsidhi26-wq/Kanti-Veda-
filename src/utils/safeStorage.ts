/**
 * Kanti Veda - Safe Storage Utility
 * Prevents corrupted or missing localStorage/sessionStorage data from crashing the application.
 * Handles storage quota exceptions, private-browsing restrictions, and malformed JSON gracefully.
 */

export const safeStorage = {
  /**
   * Safely retrieves and parses a JSON value from storage.
   * If parsing fails or the validator returns false, returns the fallback value.
   */
  getJSON<T>(
    key: string,
    fallback: T,
    storage: 'local' | 'session' = 'local',
    validator?: (data: unknown) => boolean
  ): T {
    try {
      if (typeof window === 'undefined') return fallback;
      const store = storage === 'local' ? window.localStorage : window.sessionStorage;
      if (!store) return fallback;

      const raw = store.getItem(key);
      if (!raw) return fallback;

      const parsed = JSON.parse(raw);
      if (validator && !validator(parsed)) {
        console.warn(`[SafeStorage] Validation failed for key "${key}". Resetting to fallback.`);
        return fallback;
      }
      return parsed as T;
    } catch (err) {
      console.warn(`[SafeStorage] Error reading key "${key}":`, err);
      return fallback;
    }
  },

  /**
   * Safely stores a JSON-serializable value into storage.
   * Returns true on success, false if quota is exceeded or storage is disabled.
   */
  setJSON(
    key: string,
    value: unknown,
    storage: 'local' | 'session' = 'local'
  ): boolean {
    try {
      if (typeof window === 'undefined') return false;
      const store = storage === 'local' ? window.localStorage : window.sessionStorage;
      if (!store) return false;

      const serialized = JSON.stringify(value);
      store.setItem(key, serialized);
      return true;
    } catch (err) {
      console.warn(`[SafeStorage] Error writing key "${key}":`, err);
      return false;
    }
  },

  /**
   * Safely retrieves a raw string from storage.
   */
  getString(
    key: string,
    fallback = '',
    storage: 'local' | 'session' = 'local'
  ): string {
    try {
      if (typeof window === 'undefined') return fallback;
      const store = storage === 'local' ? window.localStorage : window.sessionStorage;
      if (!store) return fallback;
      return store.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  },

  /**
   * Safely writes a raw string to storage.
   */
  setString(
    key: string,
    value: string,
    storage: 'local' | 'session' = 'local'
  ): boolean {
    try {
      if (typeof window === 'undefined') return false;
      const store = storage === 'local' ? window.localStorage : window.sessionStorage;
      if (!store) return false;
      store.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Safely removes an item from storage.
   */
  remove(key: string, storage: 'local' | 'session' = 'local'): void {
    try {
      if (typeof window === 'undefined') return;
      const store = storage === 'local' ? window.localStorage : window.sessionStorage;
      if (!store) return;
      store.removeItem(key);
    } catch {
      // Ignored
    }
  },
};
