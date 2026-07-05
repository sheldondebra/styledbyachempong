import { NextResponse } from "next/server";
import { resolveActivePromo } from "@/lib/promo";

export const dynamic = "force-dynamic";

export async function GET() {
  const promo = await resolveActivePromo();

  if (!promo) {
    return NextResponse.json({ active: false as const });
  }

  return NextResponse.json({
    active: true as const,
    code: promo.code,
    caption: promo.caption,
    endsAt: promo.endsAt,
  });
}
