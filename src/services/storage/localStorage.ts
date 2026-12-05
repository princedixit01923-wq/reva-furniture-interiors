/**
 * Centralized Local Storage utility with cross-tab / cross-component sync event dispatching.
 */

export const STORAGE_KEYS = {
  PRODUCTS: 'reva_products_v3',
  PROJECTS: 'reva_projects_v3',
  ENQUIRIES: 'reva_enquiries_v2',
  SETTINGS: 'reva_settings_v2',
  AUTH: 'reva_admin_auth_v1',
} as const;

export const REVA_DATA_CHANGED_EVENT = 'reva_local_data_changed';

export function getFromLocalStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw) as T;
  } catch (e) {
    console.error(`Error reading ${key} from localStorage:`, e);
    return defaultValue;
  }
}

export function saveToLocalStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    // Dispatch custom event for same-tab reactive listeners
    window.dispatchEvent(
      new CustomEvent(REVA_DATA_CHANGED_EVENT, {
        detail: { key, timestamp: Date.now() },
      })
    );
  } catch (e) {
    console.error(`Error writing ${key} to localStorage:`, e);
  }
}

export function removeFromLocalStorage(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(key);
    window.dispatchEvent(
      new CustomEvent(REVA_DATA_CHANGED_EVENT, {
        detail: { key, timestamp: Date.now() },
      })
    );
  } catch (e) {
    console.error(`Error removing ${key} from localStorage:`, e);
  }
}
