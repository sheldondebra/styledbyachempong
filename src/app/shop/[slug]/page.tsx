import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ProductAccordions } from "@/components/shop/ProductAccordions";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { ProductPurchasePanel } from "@/components/shop/ProductPurchasePanel";
import { ProductTrustStrip } from "@/components/shop/ProductTrustStrip";
import { RelatedProducts } from "@/components/shop/RelatedProducts";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { fetchProducts } from "@/lib/products-server";
import {
  getProductBySlug,
  getProductDescription,
  getProductGallery,
  getProductShopCategory,
  getRelatedProducts,
} from "@/lib/products";
import {
  SEO,
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
  createMetadata,
} from "@/lib/seo";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const products = await fetchProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const products = await fetchProducts();
  const product = getProductBySlug(products, slug);
  if (!product) {
    return createMetadata({
      title: "Product Not Found",
      path: `/shop/${slug}`,
      noIndex: true,
    });
  }

  const description = getProductDescription(product);
  const priceLabel = product.onSale
    ? `Now ₵${product.price.toLocaleString("en-GH")} — was ₵${product.regularPrice.toLocaleString("en-GH")}`
    : `₵${product.price.toLocaleString("en-GH")}`;

  return createMetadata({
    title: `${product.name} — ${priceLabel}`,
    description,
    path: `/shop/${product.slug}`,
    image: product.image,
    imageAlt: `${product.name} — ${SEO.siteName}`,
    keywords: [
      product.name,
      product.category,
      "bespoke fashion Ghana",
      "Styled by Acheampong",
      "buy online Ghana",
    ],
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const products = await fetchProducts();
  const product = getProductBySlug(products, slug);

  if (!product) {
    return (
      <>
        <PageHeader title="Product not found" />
        <div className="mx-auto max-w-7xl px-6 py-16 text-center lg:px-10">
          <Button href="/shop">Back to Shop</Button>
        </div>
      </>
    );
  }

  const related = getRelatedProducts(products, product);
  const shopCategory = getProductShopCategory(product);
  const description = getProductDescription(product);

  const productJsonLd = buildProductJsonLd({
    name: product.name,
    slug: product.slug,
    description,
    image: product.image,
    price: product.price,
    regularPrice: product.regularPrice,
    onSale: product.onSale,
    rating: product.rating,
    reviewCount: product.reviewCount,
    category: product.category,
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    {
      name: product.category,
      path: `/shop?category=${shopCategory}`,
    },
    { name: product.name, path: `/shop/${product.slug}` },
  ]);

  return (
    <>
      <JsonLd data={[productJsonLd, breadcrumbJsonLd]} />
      <section className="border-b border-border pt-24 md:pt-28">
        <div className="mx-auto max-w-7xl px-6 py-5 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[12px] text-muted">
            <Link href="/shop" className="transition-colors hover:text-foreground">
              Shop
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 opacity-50" aria-hidden />
            <Link
              href={`/shop?category=${shopCategory}`}
              className="transition-colors hover:text-foreground"
            >
              {product.category}
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 opacity-50" aria-hidden />
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-10 lg:px-10 lg:pb-16 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 xl:gap-20">
          <ProductGallery
            images={getProductGallery(product)}
            name={product.name}
            onSale={product.onSale}
          />
          <ProductPurchasePanel product={product} />
        </div>

        <ProductTrustStrip className="mt-12 lg:mt-16" />
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10 lg:pb-24">
        <ProductAccordions description={description} productName={product.name} />
      </section>

      <RelatedProducts products={related} currentName={product.name} />
    </>
  );
}
