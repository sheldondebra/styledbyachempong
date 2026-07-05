export const GIFT_CARD_MAX_FALLBACK = 10000;

export type GiftCardPricing = {
  lowestProductPrice: number;
  min: number;
  max: number;
  presets: number[];
};

export function formatGiftCardCode(raw: string) {
  const normalized = raw.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  if (normalized.startsWith("SBAC") && normalized.length >= 12) {
    return `SBAC-${normalized.slice(4, 8)}-${normalized.slice(8, 12)}`;
  }
  if (normalized.length === 8) {
    return `SBAC-${normalized.slice(0, 4)}-${normalized.slice(4, 8)}`;
  }
  return raw.toUpperCase();
}

function roundToFifty(n: number) {
  return Math.round(n / 50) * 50;
}

/** Build gift card tiers from the lowest-priced product in the catalog. */
export function getGiftCardPricing(lowestProductPrice: number): GiftCardPricing {
  const min = Math.max(50, Math.round(lowestProductPrice));
  const roundFromMin = (multiplier: number) =>
    Math.max(min, roundToFifty(min * multiplier));

  const presets = [
    ...new Set([
      min,
      roundFromMin(1.25),
      roundFromMin(1.5),
      roundFromMin(2),
      roundFromMin(3),
    ]),
  ].sort((a, b) => a - b);

  return {
    lowestProductPrice: min,
    min,
    max: Math.max(GIFT_CARD_MAX_FALLBACK, roundFromMin(10)),
    presets,
  };
}

/** @deprecated Use getGiftCardPricing() — kept for imports that expect static tiers */
export const GIFT_CARD_AMOUNTS = [800, 1000, 1200, 1600, 2400] as const;
export const GIFT_CARD_MIN = 800;
export const GIFT_CARD_MAX = GIFT_CARD_MAX_FALLBACK;
