import type { Product } from "@/lib/products";

export type SearchResult = {
  id: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  onSale: boolean;
  category: string;
};

type SearchableProduct = {
  name: string;
  slug: string;
  category: string;
  description?: string;
};

export function matchesProductSearch(
  product: SearchableProduct,
  query: string
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const name = product.name.toLowerCase();
  const slug = product.slug.toLowerCase();
  const category = product.category.toLowerCase();
  const description = product.description?.toLowerCase() ?? "";

  return (
    name.includes(q) ||
    slug.includes(q) ||
    category.includes(q) ||
    description.includes(q)
  );
}

export function searchProducts(
  products: Product[],
  query: string,
  limit = 6
): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q || q.length < 2) return [];

  const scored = products
    .map((product) => {
      const name = product.name.toLowerCase();
      const slug = product.slug.toLowerCase();
      const category = product.category.toLowerCase();
      const description = product.description?.toLowerCase() ?? "";

      let score = 0;
      if (name === q) score += 100;
      else if (name.startsWith(q)) score += 80;
      else if (name.includes(q)) score += 60;
      if (slug.includes(q)) score += 40;
      if (category.includes(q)) score += 30;
      if (description.includes(q)) score += 20;

      return { product, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored.map(({ product }) => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    image: product.image,
    price: product.price,
    onSale: product.onSale,
    category: product.category,
  }));
}
