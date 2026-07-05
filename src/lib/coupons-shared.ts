/** Client-safe coupon helpers — no server imports. */

export type ValidateCouponResult =
  | {
      valid: true;
      id: string;
      code: string;
      description: string | null;
      discountType: "percent" | "fixed";
      discountValue: number;
      discountMinor: number;
      maxDiscountAmount: number | null;
    }
  | { valid: false; message: string };

export function normalizeCouponCode(raw: string) {
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}

export function computeCouponDiscountMinor(
  coupon: {
    discount_type: "percent" | "fixed";
    discount_value: number;
    max_discount_amount: number | null;
  },
  cartTotalMinor: number
) {
  if (cartTotalMinor <= 0) return 0;

  if (coupon.discount_type === "percent") {
    let discountMinor = Math.round(
      (cartTotalMinor * Number(coupon.discount_value)) / 100
    );
    if (coupon.max_discount_amount != null) {
      const capMinor = Math.round(Number(coupon.max_discount_amount) * 100);
      discountMinor = Math.min(discountMinor, capMinor);
    }
    return Math.min(discountMinor, cartTotalMinor);
  }

  const fixedMinor = Math.round(Number(coupon.discount_value) * 100);
  return Math.min(fixedMinor, cartTotalMinor);
}
