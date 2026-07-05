import type { Metadata } from "next";
import { CategoryCollectionGrid } from "@/components/collections/CategoryCollectionGrid";
import { CollectionsCta } from "@/components/collections/CollectionsCta";
import { CollectionsHero } from "@/components/collections/CollectionsHero";
import { EditorialCollections } from "@/components/collections/EditorialCollections";
import { GenderCollections } from "@/components/collections/GenderCollections";
import { JsonLd } from "@/components/seo/JsonLd";
import { COLLECTION_CATEGORIES } from "@/lib/collections";
import { fetchProducts } from "@/lib/products-server";
import { buildCollectionPageJsonLd, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Collections",
  description:
    "Explore curated fashion collections from Styled by Acheampong — tops, pants, kaftans, trousers, and editorial edits for women and men.",
  path: "/collections",
  keywords: [
    "fashion collections Ghana",
    "kaftans Accra",
    "women collections",
    "men collections",
    "Acheampong lookbook",
  ],
});

export default async function CollectionsPage() {
  const products = await fetchProducts();

  const jsonLd = buildCollectionPageJsonLd({
    name: "Collections — Styled by Acheampong",
    description:
      "Curated categories and editorial collections from Acheampong Clothings.",
    path: "/collections",
    productUrls: products.map((p) => `/shop/${p.slug}`),
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <CollectionsHero
        productCount={products.length}
        categoryCount={COLLECTION_CATEGORIES.length}
      />
      <CategoryCollectionGrid />
      <EditorialCollections />
      <GenderCollections />
      <CollectionsCta />
    </>
  );
}
