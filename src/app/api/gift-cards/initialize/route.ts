import { NextResponse } from "next/server";
import { getGiftCardPricing } from "@/lib/gift-cards-shared";
import { getLowestProductPrice } from "@/lib/products";
import { fetchProducts } from "@/lib/products-server";
import {
  createPaymentReference,
  initializeTransaction,
} from "@/lib/paystack";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { toMinorUnits } from "@/lib/money";

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { message: "Gift cards are not available right now." },
        { status: 503 }
      );
    }

    const products = await fetchProducts();
    const { min, max } = getGiftCardPricing(getLowestProductPrice(products));

    const body = await request.json();
    const email = String(body.email ?? "").trim();
    const amountGhs = Number(body.amount);

    if (!email) {
      return NextResponse.json({ message: "Email is required" }, { status: 400 });
    }

    if (!Number.isFinite(amountGhs) || amountGhs < min || amountGhs > max) {
      return NextResponse.json(
        {
          message: `Amount must be between ₵${min} and ₵${max}`,
        },
        { status: 400 }
      );
    }

    const amountMinor = toMinorUnits(amountGhs, 2);
    const reference = createPaymentReference();

    const data = await initializeTransaction({
      email,
      amount: amountMinor,
      currency: "GHS",
      reference,
      firstName: body.purchaser_name?.split(" ")[0],
      lastName: body.purchaser_name?.split(" ").slice(1).join(" "),
      phone: body.phone,
      metadata: {
        type: "gift_card",
        amount_ghs: amountGhs,
        purchaser_name: body.purchaser_name,
        recipient_email: body.recipient_email,
        recipient_name: body.recipient_name,
        personal_message: body.personal_message,
      },
    });

    return NextResponse.json({
      access_code: data.access_code,
      reference: data.reference,
      amount: amountMinor,
      amount_ghs: amountGhs,
      currency: "GHS",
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
