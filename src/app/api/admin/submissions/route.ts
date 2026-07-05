import { NextResponse } from "next/server";
import { requireAdmin, createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    await requireAdmin();
    const admin = createAdminClient();

    const [contacts, newsletter, sales] = await Promise.all([
      admin
        .from("contact_submissions")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100),
      admin
        .from("newsletter_subscribers")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100),
      admin
        .from("sales_signups")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100),
    ]);

    return NextResponse.json({
      contacts: contacts.data ?? [],
      newsletter: newsletter.data ?? [],
      sales: sales.data ?? [],
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status = message === "Unauthorized" || message === "Forbidden" ? 401 : 500;
    return NextResponse.json({ message }, { status });
  }
}
