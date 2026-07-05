import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { inquiryLabel, type InquiryType } from "@/lib/contact";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message, phone, inquiry_type } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          message:
            "Contact form is temporarily unavailable. Please email hello@styledbyachempong.com directly.",
        },
        { status: 503 }
      );
    }

    const resolvedSubject =
      subject ??
      (inquiry_type
        ? inquiryLabel(inquiry_type as InquiryType)
        : "General enquiry");

    const fullMessage = phone
      ? `Phone: ${phone}\n\n${message}`
      : message;

    const supabase = await createClient();
    const { error } = await supabase.from("contact_submissions").insert({
      name,
      email,
      subject: resolvedSubject,
      message: fullMessage,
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
