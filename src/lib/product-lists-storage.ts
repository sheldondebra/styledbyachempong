const WISHLIST_KEY = "sba-wishlist";
const COMPARE_KEY = "sba-compare";
export const MAX_COMPARE_ITEMS = 4;

function readIds(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

function writeIds(key: string, ids: string[]) {
  window.localStorage.setItem(key, JSON.stringify(ids));
}

export function readWishlistIds() {
  return readIds(WISHLIST_KEY);
}

export function writeWishlistIds(ids: string[]) {
  writeIds(WISHLIST_KEY, ids);
}

export function readCompareIds() {
  return readIds(COMPARE_KEY).slice(0, MAX_COMPARE_ITEMS);
}

export function writeCompareIds(ids: string[]) {
  writeIds(COMPARE_KEY, ids.slice(0, MAX_COMPARE_ITEMS));
}
