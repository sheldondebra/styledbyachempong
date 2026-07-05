"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  readWishlistIds,
  writeWishlistIds,
} from "@/lib/product-lists-storage";

type WishlistContextValue = {
  ids: string[];
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => void;
  count: number;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(readWishlistIds());
  }, []);

  const persist = useCallback((next: string[]) => {
    setIds(next);
    writeWishlistIds(next);
  }, []);

  const isFavorite = useCallback(
    (productId: string) => ids.includes(productId),
    [ids]
  );

  const toggleFavorite = useCallback(
    (productId: string) => {
      persist(
        ids.includes(productId)
          ? ids.filter((id) => id !== productId)
          : [...ids, productId]
      );
    },
    [ids, persist]
  );

  const value = useMemo(
    () => ({
      ids,
      isFavorite,
      toggleFavorite,
      count: ids.length,
    }),
    [ids, isFavorite, toggleFavorite]
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
