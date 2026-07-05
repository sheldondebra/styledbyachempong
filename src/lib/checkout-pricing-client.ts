/** Client-safe coupon helpers — no server imports. */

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

export function previewCheckoutPricing(
  cartTotalMinor: number,
  appliedCoupon: { discountMinor: number } | null,
  appliedGiftCard: { balance: number } | null
) {
  const couponDiscountMinor = appliedCoupon?.discountMinor ?? 0;
  const afterCouponMinor = Math.max(0, cartTotalMinor - couponDiscountMinor);

  let giftRedemptionMinor = 0;
  if (appliedGiftCard) {
    const balanceMinor = Math.round(appliedGiftCard.balance * 100);
    giftRedemptionMinor = Math.min(balanceMinor, afterCouponMinor);
  }

  const payAmountMinor = Math.max(0, afterCouponMinor - giftRedemptionMinor);

  return {
    couponDiscountMinor,
    giftRedemptionMinor,
    payAmountMinor,
    afterCouponMinor,
  };
}

export function recomputeAppliedCouponDiscount(
  coupon: {
    discountType: "percent" | "fixed";
    discountValue: number;
    maxDiscountAmount?: number | null;
  },
  cartTotalMinor: number
) {
  return computeCouponDiscountMinor(
    {
      discount_type: coupon.discountType,
      discount_value: coupon.discountValue,
      max_discount_amount: coupon.maxDiscountAmount ?? null,
    },
    cartTotalMinor
  );
}
