import { NextResponse } from "next/server";
import { readStoredCart } from "@/lib/cart-session";
import { resolveCart } from "@/lib/cart-server";
import { validateCoupon, couponDiscountGhs } from "@/lib/coupons";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const stored = await readStoredCart();
    const cart = await resolveCart(stored);

    if (!cart.items.length) {
      return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
    }

    const body = await request.json();
    const code = String(body.code ?? "").trim();

    if (!code) {
      return NextResponse.json(
        { message: "Enter a coupon code" },
        { status: 400 }
      );
    }

    const cartTotalMinor = Number(cart.totals.total_price);
    const result = await validateCoupon(code, cartTotalMinor);

    if (!result.valid) {
      return NextResponse.json({ valid: false, message: result.message });
    }

    return NextResponse.json({
      valid: true,
      code: result.code,
      description: result.description,
      discountType: result.discountType,
      discountValue: result.discountValue,
      discountMinor: result.discountMinor,
      discountGhs: couponDiscountGhs(result.discountMinor),
      maxDiscountAmount: result.maxDiscountAmount,
      source: isSupabaseConfigured() ? "database" : "fallback",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Could not validate coupon",
      },
      { status: 500 }
    );
  }
}
