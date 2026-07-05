import { NextResponse } from "next/server";
import { verifyTransaction } from "@/lib/paystack";
import { clearStoredCart, readStoredCart } from "@/lib/cart-session";
import { type Address } from "@/lib/cart";
import { resolveCart } from "@/lib/cart-server";
import { resolveCheckoutPricing } from "@/lib/checkout-pricing";
import { couponDiscountGhs, redeemCoupon } from "@/lib/coupons";
import { isFallbackCouponId } from "@/lib/coupons-fallback";
import { createOrder } from "@/lib/orders";
import { awardOrderPoints } from "@/lib/rewards";
import {
  giftRedemptionGhs,
  redeemGiftCard,
} from "@/lib/gift-cards";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const stored = await readStoredCart();
    const cart = await resolveCart(stored);

    if (!cart.items.length) {
      return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
    }

    const body = await request.json();
    const reference = body.reference as string | undefined;
    const billing_address = body.billing_address as Address | undefined;
    const shipping_address = body.shipping_address as Address | undefined;
    const customer_note = (body.customer_note as string | undefined) ?? "";
    const gift_card_code = body.gift_card_code as string | undefined;
    const coupon_code = body.coupon_code as string | undefined;

    if (!billing_address || !shipping_address) {
      return NextResponse.json(
        { message: "Billing and shipping addresses are required" },
        { status: 400 }
      );
    }

    const cartTotalMinor = Number(cart.totals.total_price);
    const expectedCurrency = cart.totals.currency_code || "GHS";

    const pricing = await resolveCheckoutPricing(cartTotalMinor, {
      couponCode: coupon_code,
      giftCardCode: gift_card_code,
    });

    let paymentMethod = "paystack";
    let paymentReference: string | undefined = reference;
    let paymentChannel = "";

    if (pricing.payAmountMinor > 0) {
      if (!reference) {
        return NextResponse.json(
          { message: "Payment reference is required" },
          { status: 400 }
        );
      }

      const payment = await verifyTransaction(reference);
      if (payment.status !== "success") {
        return NextResponse.json(
          { message: "Payment was not successful" },
          { status: 402 }
        );
      }

      if (payment.amount !== pricing.payAmountMinor) {
        return NextResponse.json(
          { message: "Payment amount does not match order total" },
          { status: 400 }
        );
      }

      if (payment.currency.toUpperCase() !== expectedCurrency.toUpperCase()) {
        return NextResponse.json(
          { message: "Payment currency does not match cart" },
          { status: 400 }
        );
      }

      paymentChannel = payment.channel;
    } else if (
      pricing.giftRedemptionMinor <= 0 &&
      pricing.couponDiscountMinor <= 0
    ) {
      return NextResponse.json(
        { message: "Payment reference is required" },
        { status: 400 }
      );
    } else {
      paymentMethod =
        pricing.giftRedemptionMinor > 0 ? "gift_card" : "coupon";
      paymentReference =
        pricing.giftCardCode ?? pricing.couponCode ?? undefined;
    }

    const noteParts = [customer_note.trim()];

    if (pricing.couponDiscountMinor > 0 && pricing.couponCode) {
      noteParts.push(
        `Coupon ${pricing.couponCode}: −₵${couponDiscountGhs(pricing.couponDiscountMinor).toFixed(2)}`
      );
    }

    if (pricing.giftRedemptionMinor > 0 && pricing.giftCardCode) {
      noteParts.push(
        `Gift card ${pricing.giftCardCode}: ₵${giftRedemptionGhs(pricing.giftRedemptionMinor).toFixed(2)} applied`
      );
    }

    if (paymentReference && paymentMethod === "paystack") {
      noteParts.push(
        `Paystack reference: ${paymentReference}`,
        paymentChannel ? `Paid via ${paymentChannel}` : ""
      );
    }

    const checkoutNote = noteParts.filter(Boolean).join("\n");

    let userId: string | null = null;
    if (isSupabaseConfigured()) {
      try {
        const supabase = await createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        userId = user?.id ?? null;
      } catch {
        // Checkout works without auth
      }
    }

    const order = await createOrder({
      cart,
      billing_address,
      shipping_address,
      payment_method: paymentMethod,
      payment_reference: paymentReference,
      payment_status: "paid",
      customer_note: checkoutNote,
      user_id: userId,
    });

    if (
      pricing.couponDiscountMinor > 0 &&
      pricing.couponId &&
      !isFallbackCouponId(pricing.couponId)
    ) {
      await redeemCoupon(
        pricing.couponId,
        couponDiscountGhs(pricing.couponDiscountMinor),
        order.id,
        billing_address.email
      );
    }

    if (pricing.giftRedemptionMinor > 0 && pricing.giftCardId) {
      await redeemGiftCard(
        pricing.giftCardId,
        giftRedemptionGhs(pricing.giftRedemptionMinor),
        order.id
      );
    }

    if (userId) {
      try {
        await awardOrderPoints(userId, order.id, Number(order.total));
      } catch {
        // Order succeeds even if points fail
      }
    }

    await clearStoredCart();

    return NextResponse.json({
      order_id: order.id,
      order_number: order.order_number,
      order_key: order.order_key,
      payment_reference: paymentReference,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Order completion failed",
      },
      { status: 500 }
    );
  }
}
