const memoryStorage = new Map<string, string>();

/** Read browser storage safely; works in SSR and when browser storage is disabled. */
export function readBrowserStorage(key: string): string | null {
  try {
    if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
  } catch { /* Use the in-memory fallback below. */ }
  return memoryStorage.get(key) ?? null;
}

export function writeBrowserStorage(key: string, value: string): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, value);
      return;
    }
  } catch { /* Use the in-memory fallback below. */ }
  memoryStorage.set(key, value);
}

export function removeBrowserStorage(key: string): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
  } catch { /* The in-memory fallback still clears this session. */ }
  memoryStorage.delete(key);
}
