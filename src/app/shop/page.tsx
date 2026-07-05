import type { Metadata } from "next";
import { ShopView } from "@/components/shop/ShopView";
import { JsonLd } from "@/components/seo/JsonLd";
import { fetchProducts } from "@/lib/products-server";
import { parseShopSearchParams } from "@/lib/shop-params";
import { buildCollectionPageJsonLd, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Shop All Products",
  description:
    "Browse bespoke and ready-to-wear fashion from Styled by Acheampong. Filter by category, shop sale pieces, and order custom-made apparel from our Accra studio.",
  path: "/shop",
  keywords: [
    "shop fashion Ghana",
    "buy clothes online Accra",
    "bespoke apparel",
    "women fashion Ghana",
    "men fashion Ghana",
  ],
});

type ShopPageProps = {
  searchParams: Promise<{ category?: string; q?: string }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category, q } = await searchParams;
  const initialSearch = q?.trim() ?? "";
  const products = await fetchProducts();
  const { initialCategory, initialSaleOnly } = parseShopSearchParams(category);

  const shopJsonLd = buildCollectionPageJsonLd({
    name: "Shop — Styled by Acheampong",
    description:
      "Full catalog of bespoke and ready-to-wear pieces from Acheampong Clothings.",
    path: "/shop",
    productUrls: products.map((p) => `/shop/${p.slug}`),
  });

  return (
    <>
      <JsonLd data={shopJsonLd} />
      <ShopView
        products={products}
        initialCategory={initialCategory}
        initialSaleOnly={initialSaleOnly}
        initialSearch={initialSearch}
      />
    </>
  );
}
