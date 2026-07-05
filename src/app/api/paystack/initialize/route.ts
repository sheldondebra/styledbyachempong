import { NextResponse } from "next/server";
import { readStoredCart } from "@/lib/cart-session";
import { resolveCart } from "@/lib/cart-server";
import { resolveCheckoutPricing } from "@/lib/checkout-pricing";
import {
  createPaymentReference,
  initializeTransaction,
} from "@/lib/paystack";

export async function POST(request: Request) {
  try {
    const stored = await readStoredCart();
    const cart = await resolveCart(stored);

    if (!cart.items.length) {
      return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
    }

    const body = await request.json();
    const { email, first_name, last_name, phone, gift_card_code, coupon_code } =
      body;

    if (!email || typeof email !== "string") {
      return NextResponse.json({ message: "Email is required" }, { status: 400 });
    }

    const cartTotalMinor = Number(cart.totals.total_price);
    const pricing = await resolveCheckoutPricing(cartTotalMinor, {
      couponCode: coupon_code,
      giftCardCode: gift_card_code,
    });

    if (pricing.payAmountMinor <= 0) {
      return NextResponse.json({
        free_order: true,
        coupon_code: pricing.couponCode,
        coupon_discount_minor: pricing.couponDiscountMinor,
        gift_card_code: pricing.giftCardCode,
        gift_card_amount_minor: pricing.giftRedemptionMinor,
        currency: cart.totals.currency_code || "GHS",
      });
    }

    const reference = createPaymentReference();
    const data = await initializeTransaction({
      email,
      amount: pricing.payAmountMinor,
      currency: cart.totals.currency_code || "GHS",
      reference,
      firstName: first_name,
      lastName: last_name,
      phone,
      metadata: {
        custom_fields: [
          {
            display_name: "Order items",
            variable_name: "item_count",
            value: String(cart.items_count),
          },
        ],
        coupon_code: pricing.couponCode,
        coupon_discount_minor: pricing.couponDiscountMinor,
        gift_card_code: pricing.giftCardCode,
        gift_card_amount_minor: pricing.giftRedemptionMinor,
        cart_total_minor: cartTotalMinor,
      },
    });

    return NextResponse.json({
      access_code: data.access_code,
      reference: data.reference,
      amount: pricing.payAmountMinor,
      cart_total: cartTotalMinor,
      coupon_discount_minor: pricing.couponDiscountMinor,
      coupon_code: pricing.couponCode,
      gift_card_amount_minor: pricing.giftRedemptionMinor,
      gift_card_code: pricing.giftCardCode,
      currency: cart.totals.currency_code || "GHS",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Payment initialization failed",
      },
      { status: 500 }
    );
  }
}
