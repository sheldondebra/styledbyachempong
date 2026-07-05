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
  MAX_COMPARE_ITEMS,
  readCompareIds,
  writeCompareIds,
} from "@/lib/product-lists-storage";

type CompareContextValue = {
  ids: string[];
  isCompared: (productId: string) => boolean;
  toggleCompare: (productId: string) => boolean;
  removeCompare: (productId: string) => void;
  clearCompare: () => void;
  count: number;
  maxItems: number;
};

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(readCompareIds());
  }, []);

  const persist = useCallback((next: string[]) => {
    setIds(next);
    writeCompareIds(next);
  }, []);

  const isCompared = useCallback(
    (productId: string) => ids.includes(productId),
    [ids]
  );

  const toggleCompare = useCallback(
    (productId: string) => {
      if (ids.includes(productId)) {
        persist(ids.filter((id) => id !== productId));
        return true;
      }
      if (ids.length >= MAX_COMPARE_ITEMS) {
        return false;
      }
      persist([...ids, productId]);
      return true;
    },
    [ids, persist]
  );

  const removeCompare = useCallback(
    (productId: string) => {
      persist(ids.filter((id) => id !== productId));
    },
    [ids, persist]
  );

  const clearCompare = useCallback(() => {
    persist([]);
  }, [persist]);

  const value = useMemo(
    () => ({
      ids,
      isCompared,
      toggleCompare,
      removeCompare,
      clearCompare,
      count: ids.length,
      maxItems: MAX_COMPARE_ITEMS,
    }),
    [ids, isCompared, toggleCompare, removeCompare, clearCompare]
  );

  return (
    <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}
