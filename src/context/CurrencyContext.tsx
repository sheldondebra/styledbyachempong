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
  CURRENCY_STORAGE_KEY,
  DEFAULT_CURRENCY,
  formatPriceInCurrency,
  formatPriceRangeInCurrency,
  getCurrency,
  isCurrencyCode,
  type CurrencyCode,
} from "@/lib/currency";
import {
  formatCartTotal as formatCartTotalGhs,
  parseCartPrice,
} from "@/lib/money";
import type { CartTotals } from "@/lib/cart-types";

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatAmount: (amountGhs: number) => string;
  formatRange: (minGhs: number, maxGhs: number) => string;
  formatCartTotal: (totals: CartTotals) => string;
  currencyLabel: string;
  isBaseCurrency: boolean;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

function readStoredCurrency(): CurrencyCode {
  if (typeof window === "undefined") return DEFAULT_CURRENCY;
  const stored = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
  return stored && isCurrencyCode(stored) ? stored : DEFAULT_CURRENCY;
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(DEFAULT_CURRENCY);

  useEffect(() => {
    const stored = readStoredCurrency();
    if (stored !== DEFAULT_CURRENCY) {
      setCurrencyState(stored);
    }
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
    window.localStorage.setItem(CURRENCY_STORAGE_KEY, code);
  }, []);

  const value = useMemo<CurrencyContextValue>(() => {
    const formatAmount = (amountGhs: number) =>
      formatPriceInCurrency(amountGhs, currency);

    const formatRange = (minGhs: number, maxGhs: number) =>
      formatPriceRangeInCurrency(minGhs, maxGhs, currency);

    const formatCartTotal = (totals: CartTotals) => {
      if (currency === DEFAULT_CURRENCY) {
        return formatCartTotalGhs(totals);
      }

      const amountGhs = parseCartPrice(
        totals.total_price,
        totals.currency_minor_unit
      );
      return formatAmount(amountGhs);
    };

    return {
      currency,
      setCurrency,
      formatAmount,
      formatRange,
      formatCartTotal,
      currencyLabel: getCurrency(currency).label,
      isBaseCurrency: currency === DEFAULT_CURRENCY,
    };
  }, [currency, setCurrency]);

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within CurrencyProvider");
  }
  return ctx;
}
