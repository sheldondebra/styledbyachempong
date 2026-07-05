const SHOP_CATEGORY_SLUGS = [
  "all",
  "women",
  "men",
  "sale",
  "tops",
  "pants",
  "kaftans",
  "trousers",
] as const;

export function parseShopSearchParams(category?: string | null) {
  const slug = category ?? null;
  const initialCategory =
    slug && SHOP_CATEGORY_SLUGS.includes(slug as (typeof SHOP_CATEGORY_SLUGS)[number])
      ? slug === "sale"
        ? "all"
        : slug
      : "all";
  const initialSaleOnly = slug === "sale";

  return { initialCategory, initialSaleOnly };
}
