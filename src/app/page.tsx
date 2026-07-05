import type { Metadata } from "next";
import { CollectionsStrip } from "@/components/home/CollectionsStrip";
import { CategorySplit } from "@/components/home/CategorySplit";
import { CurvedBanner } from "@/components/home/CurvedBanner";
import { EditorialIntro } from "@/components/home/EditorialIntro";
import { Hero } from "@/components/home/Hero";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { BespokeDesignerStrip } from "@/components/home/BespokeDesignerStrip";
import { SocialMarquee } from "@/components/home/SocialMarquee";
import { SocialSection } from "@/components/home/SocialSection";
import { StyleQuiz } from "@/components/home/StyleQuiz";
import { ValueProps } from "@/components/home/ValueProps";
import { JsonLd } from "@/components/seo/JsonLd";
import { fetchProducts } from "@/lib/products-server";
import { getFeaturedProducts } from "@/lib/products";
import { SEO, buildCollectionPageJsonLd, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: SEO.defaultTitle,
  description: SEO.defaultDescription,
  path: "/",
  absoluteTitle: true,
  keywords: [
    ...SEO.keywords,
    "buy fashion online Ghana",
    "designer clothing Accra",
    "Acheampong fashion",
  ],
});

export default async function Home() {
  const products = await fetchProducts();
  const featured = getFeaturedProducts(products, 4);

  const homeJsonLd = buildCollectionPageJsonLd({
    name: SEO.defaultTitle,
    description: SEO.defaultDescription,
    path: "/",
    productUrls: featured.map((p) => `/shop/${p.slug}`),
  });

  return (
    <>
      <JsonLd data={homeJsonLd} />
      <Hero />
      <SocialMarquee />
      <CollectionsStrip />
      <CategorySplit />
      <ProductCarousel products={featured} />
      <BespokeDesignerStrip />
      <EditorialIntro />
      <CurvedBanner />
      <StyleQuiz />
      <ValueProps />
      <SocialSection />
    </>
  );
}
