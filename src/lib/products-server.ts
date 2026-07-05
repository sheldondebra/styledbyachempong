import type { DbProduct } from "@/lib/db/types";
import {
  FALLBACK_PRODUCTS,
  getProductBySlug,
  mapProduct,
  type Product,
} from "@/lib/products";

export async function fetchProducts(options?: {
  includeDrafts?: boolean;
}): Promise<Product[]> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return FALLBACK_PRODUCTS;
  }

  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();

    let query = supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (!options?.includeDrafts) {
      query = query.eq("status", "published");
    }

    const { data, error } = await query;
    if (error || !data?.length) return FALLBACK_PRODUCTS;

    return data.map((row) => mapProduct(row as DbProduct));
  } catch {
    return FALLBACK_PRODUCTS;
  }
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const products = await fetchProducts();
  return getProductBySlug(products, slug) ?? null;
}

export async function fetchProductById(id: string): Promise<Product | null> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return FALLBACK_PRODUCTS.find((p) => p.id === id) ?? null;
  }

  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) return null;
    return mapProduct(data as DbProduct);
  } catch {
    return FALLBACK_PRODUCTS.find((p) => p.id === id) ?? null;
  }
}
