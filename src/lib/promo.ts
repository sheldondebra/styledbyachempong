import { createAdminClient } from "@/lib/supabase/admin";
import type { CouponRecord } from "@/lib/coupons";
import { normalizeCouponCode } from "@/lib/coupons-shared";

export type ActivePromo = {
  code: string;
  caption: string;
  endsAt: string | null;
};

/** Shown when no env is set — matches seeded coupon in migrations */
export const DEFAULT_SITE_PROMO: ActivePromo = {
  code: "WELCOME10",
  caption: "10% off your first order — use code at checkout",
  endsAt: null,
};

function isPromoExplicitlyDisabled() {
  const flag =
    process.env.SITE_PROMO_ENABLED?.trim().toLowerCase() ??
    process.env.NEXT_PUBLIC_SITE_PROMO_ENABLED?.trim().toLowerCase();
  return flag === "false" || flag === "0" || flag === "off";
}

function isCouponCurrentlyActive(coupon: CouponRecord) {
  if (coupon.status !== "active") return false;
  if (coupon.starts_at && new Date(coupon.starts_at) > new Date()) return false;
  if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) return false;
  if (coupon.usage_limit != null && coupon.usage_count >= coupon.usage_limit) {
    return false;
  }
  return true;
}

function formatPromoCaption(coupon: CouponRecord) {
  const override = process.env.SITE_PROMO_CAPTION?.trim();
  if (override) return override;

  if (coupon.description?.trim()) return coupon.description.trim();

  if (coupon.discount_type === "percent") {
    return `${coupon.discount_value}% off — use your code at checkout`;
  }

  return `Save ₵${Number(coupon.discount_value).toFixed(0)} — use your code at checkout`;
}

function promoFromCoupon(coupon: CouponRecord): ActivePromo {
  return {
    code: coupon.code,
    caption: formatPromoCaption(coupon),
    endsAt: coupon.expires_at,
  };
}

function configuredPromoCode() {
  return (
    process.env.SITE_PROMO_CODE?.trim() ||
    process.env.NEXT_PUBLIC_SITE_PROMO_CODE?.trim() ||
    DEFAULT_SITE_PROMO.code
  );
}

function staticFallbackPromo(code: string): ActivePromo {
  const normalized = normalizeCouponCode(code) || DEFAULT_SITE_PROMO.code;
  const caption =
    process.env.SITE_PROMO_CAPTION?.trim() ||
    process.env.NEXT_PUBLIC_SITE_PROMO_CAPTION?.trim() ||
    (normalized === DEFAULT_SITE_PROMO.code
      ? DEFAULT_SITE_PROMO.caption
      : `Use code ${normalized} at checkout`);

  return { code: normalized, caption, endsAt: null };
}

async function fetchCouponFromDb(code: string): Promise<ActivePromo | null> {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("coupon_codes")
    .select("*")
    .eq("code", code)
    .maybeSingle();

  if (error || !data) return null;

  const coupon = data as CouponRecord;
  if (!isCouponCurrentlyActive(coupon)) return null;

  return promoFromCoupon(coupon);
}

async function fetchFirstActiveCoupon(): Promise<ActivePromo | null> {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("coupon_codes")
    .select("*")
    .eq("status", "active")
    .order("created_at", { ascending: true })
    .limit(5);

  if (error || !data?.length) return null;

  for (const row of data) {
    const coupon = row as CouponRecord;
    if (isCouponCurrentlyActive(coupon)) {
      return promoFromCoupon(coupon);
    }
  }

  return null;
}

export async function resolveActivePromo(): Promise<ActivePromo | null> {
  if (isPromoExplicitlyDisabled()) return null;

  const configuredCode = configuredPromoCode();

  try {
    const fromDb = await fetchCouponFromDb(configuredCode);
    if (fromDb) return fromDb;

    const anyActive = await fetchFirstActiveCoupon();
    if (anyActive) return anyActive;
  } catch {
    /* Supabase unavailable — use static fallback below */
  }

  return staticFallbackPromo(configuredCode);
}
