import type { CartTotals } from "@/lib/cart-types";

export function toMinorUnits(amount: number, minorUnit = 2) {
  return Math.round(amount * 10 ** minorUnit);
}

export function fromMinorUnits(amount: number, minorUnit = 2) {
  return amount / 10 ** minorUnit;
}

export function parseCartPrice(amount: string, minorUnit = 2): number {
  return fromMinorUnits(Number(amount), minorUnit);
}

export function formatCartTotal(totals: CartTotals) {
  const amount = parseCartPrice(totals.total_price, totals.currency_minor_unit);
  return `${totals.currency_symbol}${amount.toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
