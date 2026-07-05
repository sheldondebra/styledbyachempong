import { NextResponse } from "next/server";
import {
  createGiftCard,
  getGiftCardByReference,
} from "@/lib/gift-cards";
import { verifyTransaction } from "@/lib/paystack";
import { fromMinorUnits } from "@/lib/money";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { message: "Gift cards are not available right now." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const reference = String(body.reference ?? "");
    const purchaserEmail = String(body.email ?? "").trim();
    const amountGhs = Number(body.amount);

    if (!reference) {
      return NextResponse.json(
        { message: "Payment reference is required" },
        { status: 400 }
      );
    }

    if (!purchaserEmail) {
      return NextResponse.json({ message: "Email is required" }, { status: 400 });
    }

    const existing = await getGiftCardByReference(reference);
    if (existing) {
      return NextResponse.json({
        code: existing.code,
        balance: existing.balance,
        currency: existing.currency,
        already_created: true,
      });
    }

    const payment = await verifyTransaction(reference);
    if (payment.status !== "success") {
      return NextResponse.json(
        { message: "Payment was not successful" },
        { status: 402 }
      );
    }

    const paidGhs = fromMinorUnits(payment.amount, 2);
    const expectedGhs = Number.isFinite(amountGhs) ? amountGhs : paidGhs;

    if (Math.abs(paidGhs - expectedGhs) > 0.01) {
      return NextResponse.json(
        { message: "Payment amount does not match gift card value" },
        { status: 400 }
      );
    }

    const card = await createGiftCard({
      amountGhs: paidGhs,
      purchaserEmail,
      purchaserName: body.purchaser_name,
      recipientEmail: body.recipient_email,
      recipientName: body.recipient_name,
      personalMessage: body.personal_message,
      paymentReference: reference,
    });

    return NextResponse.json({
      code: card.code,
      balance: card.balance,
      currency: card.currency,
      recipient_email: card.recipient_email,
      recipient_name: card.recipient_name,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Gift card creation failed",
      },
      { status: 500 }
    );
  }
}
