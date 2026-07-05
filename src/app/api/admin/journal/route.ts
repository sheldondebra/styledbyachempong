import { NextResponse } from "next/server";
import { requireAdmin, createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    await requireAdmin();
    const admin = createAdminClient();
    const { data, error } = await admin
      .from("journal_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return NextResponse.json(data ?? []);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status = message === "Unauthorized" || message === "Forbidden" ? 401 : 500;
    return NextResponse.json({ message }, { status });
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    const admin = createAdminClient();

    const { data, error } = await admin
      .from("journal_posts")
      .insert({
        title: body.title,
        slug: body.slug,
        category: body.category,
        excerpt: body.excerpt ?? null,
        content: body.content ?? null,
        image_url: body.image_url ?? null,
        published: Boolean(body.published),
        published_at: body.published ? new Date().toISOString() : null,
      })
      .select("*")
      .single();

    if (error) throw new Error(error.message);
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status = message === "Unauthorized" || message === "Forbidden" ? 401 : 500;
    return NextResponse.json({ message }, { status });
  }
}
