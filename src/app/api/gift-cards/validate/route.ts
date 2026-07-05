import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { validateGiftCard } from "@/lib/gift-cards";
import { formatGiftCardCode } from "@/lib/gift-cards-shared";

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { message: "Gift cards are not available right now." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const code = formatGiftCardCode(String(body.code ?? ""));

    if (!code || code.length < 10) {
      return NextResponse.json(
        { message: "Enter a valid gift card code" },
        { status: 400 }
      );
    }

    const result = await validateGiftCard(code);

    if (!result.valid) {
      return NextResponse.json({ valid: false, message: result.message });
    }

    return NextResponse.json({
      valid: true,
      code: result.code,
      balance: result.balance,
      currency: result.currency,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Could not validate gift card",
      },
      { status: 500 }
    );
  }
}
