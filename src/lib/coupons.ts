import { createAdminClient } from "@/lib/supabase/admin";
import { fromMinorUnits, toMinorUnits } from "@/lib/money";
import {
  computeCouponDiscountMinor,
  normalizeCouponCode,
  type ValidateCouponResult,
} from "@/lib/coupons-shared";
import { validateFallbackCoupon } from "@/lib/coupons-fallback";

export { computeCouponDiscountMinor, normalizeCouponCode } from "@/lib/coupons-shared";
export type { ValidateCouponResult } from "@/lib/coupons-shared";

export type CouponRecord = {
  id: string;
  code: string;
  description: string | null;
  discount_type: "percent" | "fixed";
  discount_value: number;
  min_order_amount: number;
  max_discount_amount: number | null;
  usage_limit: number | null;
  usage_count: number;
  status: string;
  starts_at: string | null;
  expires_at: string | null;
};

export async function validateCoupon(
  rawCode: string,
  cartTotalMinor: number
): Promise<ValidateCouponResult> {
  const code = normalizeCouponCode(rawCode);
  if (!code) {
    return { valid: false, message: "Enter a coupon code" };
  }

  try {
    const admin = createAdminClient();
    const { data, error } = await admin
      .from("coupon_codes")
      .select("*")
      .eq("code", code)
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return validateFallbackCoupon(code, cartTotalMinor);
    }

    const coupon = data as CouponRecord;

    if (coupon.status !== "active") {
      return { valid: false, message: "This coupon is no longer active" };
    }

    if (coupon.starts_at && new Date(coupon.starts_at) > new Date()) {
      return { valid: false, message: "This coupon is not active yet" };
    }

    if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) {
      return { valid: false, message: "This coupon has expired" };
    }

    if (
      coupon.usage_limit != null &&
      coupon.usage_count >= coupon.usage_limit
    ) {
      return { valid: false, message: "This coupon has reached its usage limit" };
    }

    const minMinor = toMinorUnits(Number(coupon.min_order_amount), 2);
    if (cartTotalMinor < minMinor) {
      const minGhs = fromMinorUnits(minMinor, 2);
      return {
        valid: false,
        message: `Minimum order of ₵${minGhs.toFixed(0)} required for this coupon`,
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
      discountValue: Number(coupon.discount_value),
      discountMinor,
      maxDiscountAmount:
        coupon.max_discount_amount != null
          ? Number(coupon.max_discount_amount)
          : null,
    };
  } catch {
    return validateFallbackCoupon(code, cartTotalMinor);
  }
}

export async function redeemCoupon(
  couponId: string,
  discountGhs: number,
  orderId: string,
  customerEmail?: string
) {
  const admin = createAdminClient();

  const { data: coupon, error: fetchError } = await admin
    .from("coupon_codes")
    .select("id, usage_count, usage_limit, status")
    .eq("id", couponId)
    .single();

  if (fetchError || !coupon) throw new Error("Coupon not found");
  if (coupon.status !== "active") throw new Error("Coupon is not active");
  if (
    coupon.usage_limit != null &&
    coupon.usage_count >= coupon.usage_limit
  ) {
    throw new Error("Coupon usage limit reached");
  }

  const { error: redemptionError } = await admin
    .from("coupon_redemptions")
    .insert({
      coupon_id: couponId,
      order_id: orderId,
      customer_email: customerEmail ?? null,
      discount_amount: discountGhs,
    });

  if (redemptionError) throw new Error(redemptionError.message);

  const { error: updateError } = await admin
    .from("coupon_codes")
    .update({ usage_count: coupon.usage_count + 1 })
    .eq("id", couponId);

  if (updateError) throw new Error(updateError.message);
}

export function couponDiscountGhs(minorUnits: number) {
  return fromMinorUnits(minorUnits, 2);
}
