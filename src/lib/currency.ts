export type CurrencyCode = "GHS" | "USD" | "GBP" | "EUR" | "NGN";

export type Currency = {
  code: CurrencyCode;
  label: string;
  symbol: string;
  locale: string;
  /** Multiply GHS amount by this rate to get display amount */
  rateFromGhs: number;
};

/** Base store currency is GHS. Rates are approximate for display. */
export const CURRENCIES: Currency[] = [
  {
    code: "GHS",
    label: "Ghana Cedi",
    symbol: "₵",
    locale: "en-GH",
    rateFromGhs: 1,
  },
  {
    code: "USD",
    label: "US Dollar",
    symbol: "$",
    locale: "en-US",
    rateFromGhs: 0.063,
  },
  {
    code: "GBP",
    label: "British Pound",
    symbol: "£",
    locale: "en-GB",
    rateFromGhs: 0.049,
  },
  {
    code: "EUR",
    label: "Euro",
    symbol: "€",
    locale: "de-DE",
    rateFromGhs: 0.058,
  },
  {
    code: "NGN",
    label: "Nigerian Naira",
    symbol: "₦",
    locale: "en-NG",
    rateFromGhs: 96,
  },
];

export const DEFAULT_CURRENCY: CurrencyCode = "GHS";
export const CURRENCY_STORAGE_KEY = "acheampong-currency";

export function isCurrencyCode(value: string): value is CurrencyCode {
  return CURRENCIES.some((currency) => currency.code === value);
}

export function getCurrency(code: CurrencyCode): Currency {
  return CURRENCIES.find((currency) => currency.code === code) ?? CURRENCIES[0];
}

export function convertFromGhs(amountGhs: number, code: CurrencyCode): number {
  const currency = getCurrency(code);
  return amountGhs * currency.rateFromGhs;
}

export function formatPriceInCurrency(
  amountGhs: number,
  code: CurrencyCode = DEFAULT_CURRENCY
): string {
  const currency = getCurrency(code);
  const converted = convertFromGhs(amountGhs, code);

  return `${currency.symbol}${converted.toLocaleString(currency.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPriceRangeInCurrency(
  minGhs: number,
  maxGhs: number,
  code: CurrencyCode = DEFAULT_CURRENCY
): string {
  const currency = getCurrency(code);
  const min = convertFromGhs(minGhs, code);
  const max = convertFromGhs(maxGhs, code);

  const format = (value: number) =>
    value.toLocaleString(currency.locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

  return `${currency.symbol}${format(min)}–${currency.symbol}${format(max)}`;
}
