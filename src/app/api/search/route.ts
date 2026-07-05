import { NextResponse } from "next/server";
import { searchProducts } from "@/lib/search";
import { fetchProducts } from "@/lib/products-server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q")?.trim() ?? "";

    if (q.length < 2) {
      return NextResponse.json({ results: [], query: q });
    }

    const products = await fetchProducts();
    const results = searchProducts(products, q);

    return NextResponse.json({ results, query: q });
  } catch {
    return NextResponse.json(
      { message: "Search unavailable", results: [], query: "" },
      { status: 500 }
    );
  }
}
