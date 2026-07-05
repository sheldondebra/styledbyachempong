import type { DbProduct } from "@/lib/db/types";
import wpCatalog from "@/data/wp-catalog.json";
import { formatPriceInCurrency } from "@/lib/currency";
import { getProductGalleryImages, resolveProductImageUrl } from "@/lib/product-images";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  image: string;
  price: number;
  regularPrice: number;
  salePrice: number;
  onSale: boolean;
  rating: number;
  reviewCount: number;
  stockQuantity: number;
  status: "draft" | "published" | "archived";
  description?: string;
  featured: boolean;
  createdAt?: string;
};

type WpCatalogEntry = {
  wpId: number;
  name: string;
  slug: string;
  category: string;
  imageUrls: string[];
  regularPrice: number;
  salePrice: number;
  onSale: boolean;
  rating: number;
  reviewCount: number;
  stockQuantity: number;
  status: "draft" | "published" | "archived";
  featured: boolean;
  description?: string;
};

function mapWpCatalogEntry(entry: WpCatalogEntry): Product {
  const primaryUrl = entry.imageUrls[0] ?? "";
  const price = entry.onSale ? entry.salePrice : entry.regularPrice;

  return {
    id: `wp-${entry.wpId}`,
    name: entry.name,
    slug: entry.slug,
    category: entry.category,
    image: resolveProductImageUrl(primaryUrl, entry.slug),
    price,
    regularPrice: entry.regularPrice,
    salePrice: entry.salePrice,
    onSale: entry.onSale,
    rating: entry.rating,
    reviewCount: entry.reviewCount,
    stockQuantity: entry.stockQuantity,
    status: entry.status,
    description: entry.description,
    featured: entry.featured,
  };
}

/** Catalog synced from styledbyacheampong.com/shop (see npm run sync:shop) */
export const FALLBACK_PRODUCTS: Product[] = (
  wpCatalog as WpCatalogEntry[]
).map(mapWpCatalogEntry);

export function mapProduct(row: DbProduct): Product {
  const regularPrice = Number(row.regular_price);
  const salePrice = Number(row.sale_price ?? row.regular_price);
  const price = row.on_sale ? salePrice : regularPrice;

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    category: row.category,
    image: resolveProductImageUrl(row.image_url, row.slug),
    price,
    regularPrice,
    salePrice,
    onSale: row.on_sale,
    rating: Number(row.rating),
    reviewCount: row.review_count,
    stockQuantity: row.stock_quantity,
    status: row.status,
    description: row.description ?? undefined,
    featured: row.featured,
    createdAt: row.created_at,
  };
}

export function getProductBySlug(products: Product[], slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(products: Product[], count = 4) {
  const featured = products.filter((p) => p.featured);
  return (featured.length ? featured : products).slice(0, count);
}

export function getSaleProducts(products: Product[]) {
  return products.filter((p) => p.onSale);
}

export function getLowestProductPrice(products: Product[]) {
  if (!products.length) return 800;
  return Math.min(...products.map((p) => p.price));
}

export function getRelatedProducts(
  products: Product[],
  current: Product,
  limit = 4
) {
  const sameCategory = products.filter(
    (p) => p.id !== current.id && p.category === current.category
  );
  const pool = sameCategory.length ? sameCategory : products.filter((p) => p.id !== current.id);
  return pool.slice(0, limit);
}

export function getProductShopCategory(product: Product): string {
  const category = product.category.toLowerCase();
  if (category.includes("ladies") || category.includes("women")) return "women";
  if (category.includes("men")) return "men";
  return "all";
}

export function getProductDescription(product: Product) {
  if (product.description?.trim()) return product.description.trim();
  return `${product.name} is a signature piece from Acheampong Clothings — bespoke, custom-made apparel crafted with precision in our Accra studio. Designed for unique unisex style with attention to fit, fabric, and finish.`;
}

export function getProductGallery(product: Product) {
  return getProductGalleryImages(product.image, product.slug);
}

export function formatPrice(amount: number) {
  return formatPriceInCurrency(amount, "GHS");
}

export { fromMinorUnits, toMinorUnits } from "@/lib/money";
