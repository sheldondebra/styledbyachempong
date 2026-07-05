import {
  computeCouponDiscountMinor,
  normalizeCouponCode,
} from "@/lib/coupons-shared";
import type { ValidateCouponResult } from "@/lib/coupons-shared";

type FallbackCoupon = {
  id: string;
  code: string;
  description: string;
  discount_type: "percent" | "fixed";
  discount_value: number;
  min_order_amount: number;
  max_discount_amount: number | null;
};

/** Matches seeded coupons in supabase/migrations — used when DB is unavailable */
export const FALLBACK_COUPONS: FallbackCoupon[] = [
  {
    id: "fallback-welcome10",
    code: "WELCOME10",
    description: "10% off your first order",
    discount_type: "percent",
    discount_value: 10,
    min_order_amount: 0,
    max_discount_amount: 500,
  },
  {
    id: "fallback-vip10",
    code: "VIP10",
    description: "VIP members — extra 10% off",
    discount_type: "percent",
    discount_value: 10,
    min_order_amount: 0,
    max_discount_amount: 1000,
  },
  {
    id: "fallback-save100",
    code: "SAVE100",
    description: "₵100 off orders over ₵500",
    discount_type: "fixed",
    discount_value: 100,
    min_order_amount: 500,
    max_discount_amount: null,
  },
];

export function isFallbackCouponId(id: string) {
  return id.startsWith("fallback-");
}

export function validateFallbackCoupon(
  rawCode: string,
  cartTotalMinor: number
): ValidateCouponResult {
  const code = normalizeCouponCode(rawCode);
  if (!code) {
    return { valid: false, message: "Enter a coupon code" };
  }

  const coupon = FALLBACK_COUPONS.find((c) => c.code === code);
  if (!coupon) {
    return { valid: false, message: "Coupon code not found" };
  }

  const minMinor = Math.round(coupon.min_order_amount * 100);
  if (cartTotalMinor < minMinor) {
    return {
      valid: false,
      message: `Minimum order of ₵${coupon.min_order_amount.toFixed(0)} required for this coupon`,
    };
  }

  const discountMinor = computeCouponDiscountMinor(coupon, cartTotalMinor);
  if (discountMinor <= 0) {
    return { valid: false, message: "This coupon does not apply to your order" };
  }

  return {
    valid: true,
    id: coupon.id,
    code: coupon.code,
    description: coupon.description,
    discountType: coupon.discount_type,
    discountValue: coupon.discount_value,
    discountMinor,
    maxDiscountAmount: coupon.max_discount_amount,
  };
}
