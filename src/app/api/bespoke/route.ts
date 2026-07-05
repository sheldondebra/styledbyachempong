import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import {
  bespokeServiceLabel,
  type BespokeServiceId,
} from "@/lib/bespoke";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      service,
      garment_type,
      timeline,
      measurements,
      vision,
    } = body;

    if (!name || !email || !phone || !vision) {
      return NextResponse.json(
        { message: "Name, email, phone, and vision are required" },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          message:
            "Bespoke requests are temporarily unavailable. Please contact us via WhatsApp or email.",
        },
        { status: 503 }
      );
    }

    const serviceLabel = bespokeServiceLabel(
      (service as BespokeServiceId) ?? "custom-garment"
    );

    const message = [
      `Service: ${serviceLabel}`,
      `Garment: ${garment_type ?? "—"}`,
      `Timeline: ${timeline ?? "—"}`,
      measurements ? `Measurements: ${measurements}` : null,
      "",
      "Vision:",
      vision,
      "",
      `Phone: ${phone}`,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const supabase = await createClient();
    const { error } = await supabase.from("contact_submissions").insert({
      name,
      email,
      subject: `Bespoke Commission — ${serviceLabel}`,
      message,
    });

    if (error) {
      return NextResponse.json({ message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Submission failed" },
      { status: 500 }
    );
  }
}
