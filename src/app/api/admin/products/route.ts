import { NextResponse } from "next/server";
import { requireAdmin, createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    await requireAdmin();
    const admin = createAdminClient();
    const { data, error } = await admin
      .from("products")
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
    const admin = createAdminClient();
    const body = await request.json();

    const regularPrice = Number(body.regular_price);
    const salePrice = body.sale_price ? Number(body.sale_price) : null;
    const onSale = Boolean(body.on_sale);

    const { data, error } = await admin
      .from("products")
      .insert({
        name: body.name,
        slug: body.slug,
        category: body.category ?? "Ladies",
        image_url: body.image_url,
        regular_price: regularPrice,
        sale_price: salePrice,
        on_sale: onSale,
        stock_quantity: Number(body.stock_quantity ?? 0),
        status: body.status ?? "draft",
        description: body.description ?? null,
        featured: Boolean(body.featured),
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
