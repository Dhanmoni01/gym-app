const PREFIX = 'gymflow_';

/** Safely stores a value in localStorage with the app prefix. */
export function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
  } catch {
    console.warn(`[Storage] Failed to set item: ${key}`);
  }
}

/** Safely retrieves a typed value from localStorage. */
export function getItem<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(`${PREFIX}${key}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

/** Removes an item from localStorage. */
export function removeItem(key: string): void {
  localStorage.removeItem(`${PREFIX}${key}`);
}

/** Clears all GymFlow items from localStorage. */
export function clearAll(): void {
  Object.keys(localStorage)
    .filter((key) => key.startsWith(PREFIX))
    .forEach((key) => localStorage.removeItem(key));
}

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  THEME: 'theme',
  SIDEBAR_COLLAPSED: 'sidebar_collapsed',
} as const;
