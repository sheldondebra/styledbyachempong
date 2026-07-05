import { validateGiftCard } from "@/lib/gift-cards";
import { normalizeCouponCode } from "@/lib/coupons-shared";
import { validateCoupon } from "@/lib/coupons";
import { toMinorUnits } from "@/lib/money";

export type CheckoutPricing = {
  cartTotalMinor: number;
  couponDiscountMinor: number;
  couponId: string | null;
  couponCode: string | null;
  afterCouponMinor: number;
  giftRedemptionMinor: number;
  giftCardId: string | null;
  giftCardCode: string | null;
  payAmountMinor: number;
};

export async function resolveCheckoutPricing(
  cartTotalMinor: number,
  options?: {
    couponCode?: string | null;
    giftCardCode?: string | null;
  }
): Promise<CheckoutPricing> {
  let couponDiscountMinor = 0;
  let couponId: string | null = null;
  let couponCode: string | null = null;

  const rawCoupon = options?.couponCode?.trim();
  if (rawCoupon) {
    const validation = await validateCoupon(rawCoupon, cartTotalMinor);
    if (!validation.valid) {
      throw new Error(validation.message);
    }

    couponDiscountMinor = validation.discountMinor;
    couponId = validation.id;
    couponCode = normalizeCouponCode(validation.code);
  }

  const afterCouponMinor = Math.max(0, cartTotalMinor - couponDiscountMinor);

  let giftRedemptionMinor = 0;
  let giftCardId: string | null = null;
  let giftCardCode: string | null = null;

  const rawGift = options?.giftCardCode?.trim();
  if (rawGift) {
    const validation = await validateGiftCard(rawGift);
    if (!validation.valid) {
      throw new Error(validation.message);
    }

    const balanceMinor = toMinorUnits(validation.balance, 2);
    giftRedemptionMinor = Math.min(balanceMinor, afterCouponMinor);
    giftCardId = validation.id;
    giftCardCode = validation.code;
  }

  const payAmountMinor = Math.max(0, afterCouponMinor - giftRedemptionMinor);

  return {
    cartTotalMinor,
    couponDiscountMinor,
    couponId,
    couponCode,
    afterCouponMinor,
    giftRedemptionMinor,
    giftCardId,
    giftCardCode,
    payAmountMinor,
  };
}
