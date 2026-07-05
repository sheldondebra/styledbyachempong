import wpCatalog from "@/data/wp-catalog.json";

const WP_HOST = "styledbyacheampong.com";

/** Known WordPress URLs → local assets (WP hotlink/DNS often fails in dev) */
const REMOTE_IMAGE_MAP: Record<string, string> = {
  "https://styledbyachempong.com/wp-content/uploads/2024/10/243A7465.jpg":
    "/images/products/ach001.jpg",
  "https://www.styledbyachempong.com/wp-content/uploads/2024/10/243A7465.jpg":
    "/images/products/ach001.jpg",
  "https://styledbyachempong.com/wp-content/uploads/2024/02/PHOTO-2024-01-23-10-40-56.jpg":
    "/images/products/floralkiki.jpg",
  "https://www.styledbyachempong.com/wp-content/uploads/2024/02/PHOTO-2024-01-23-10-40-56.jpg":
    "/images/products/floralkiki.jpg",
  "https://styledbyachempong.com/wp-content/uploads/2024/02/PHOTO-2024-01-23-10-40-54.jpg":
    "/images/products/jiji.jpg",
  "https://www.styledbyachempong.com/wp-content/uploads/2024/02/PHOTO-2024-01-23-10-40-54.jpg":
    "/images/products/jiji.jpg",
  "https://styledbyachempong.com/wp-content/uploads/2024/02/PHOTO-2024-01-23-10-40-56-3.jpg":
    "/images/products/mini-chantilly-expose.jpg",
  "https://www.styledbyachempong.com/wp-content/uploads/2024/02/PHOTO-2024-01-23-10-40-56-3.jpg":
    "/images/products/mini-chantilly-expose.jpg",
  "https://styledbyachempong.com/wp-content/uploads/2024/10/FMA-11-scaled.jpg":
    "/images/products/scilla.jpg",
  "https://www.styledbyachempong.com/wp-content/uploads/2024/10/FMA-11-scaled.jpg":
    "/images/products/scilla.jpg",
  "https://styledbyachempong.com/wp-content/uploads/2024/10/FMA-5-scaled.jpg":
    "/images/products/she.jpg",
  "https://www.styledbyachempong.com/wp-content/uploads/2024/10/FMA-5-scaled.jpg":
    "/images/products/she.jpg",
  "https://styledbyachempong.com/wp-content/uploads/2024/10/243A7366.jpg":
    "/images/products/ye.jpg",
  "https://www.styledbyachempong.com/wp-content/uploads/2024/10/243A7366.jpg":
    "/images/products/ye.jpg",
  "https://styledbyacheampong.com/wp-content/uploads/2024/10/243A7385.jpg":
    "/images/products/ye-7385.jpg",
  "https://www.styledbyachempong.com/wp-content/uploads/2024/10/243A7385.jpg":
    "/images/products/ye-7385.jpg",
  "https://styledbyacheampong.com/wp-content/uploads/2024/10/243A7375.jpg":
    "/images/products/ye-7375.jpg",
  "https://www.styledbyachempong.com/wp-content/uploads/2024/10/243A7375.jpg":
    "/images/products/ye-7375.jpg",
  "https://styledbyacheampong.com/wp-content/uploads/2024/10/243A7394.jpg":
    "/images/products/ye-7394.jpg",
  "https://www.styledbyacheampong.com/wp-content/uploads/2024/10/243A7394.jpg":
    "/images/products/ye-7394.jpg",
};

const SLUG_IMAGE_MAP: Record<string, string> = {
  ach001: "/images/products/ach001.jpg",
  floralkiki: "/images/products/floralkiki.jpg",
  jiji: "/images/products/jiji.jpg",
  "mini-chantilly-expose": "/images/products/mini-chantilly-expose.jpg",
  scilla: "/images/products/scilla.jpg",
  she: "/images/products/she.jpg",
  ye: "/images/products/ye.jpg",
};

/** Multi-angle gallery per product (virtual 360-style views) */
const PRODUCT_GALLERIES: Record<string, string[]> = {
  floralkiki: [
    "/images/products/floralkiki.jpg",
    "/images/instagram/post-4.jpg",
    "/images/instagram/post-6.jpg",
    "/images/instagram/post-8.jpg",
  ],
  ach001: [
    "/images/products/ach001.jpg",
    "/images/instagram/post-9.jpg",
    "/images/instagram/post-12.jpg",
  ],
  jiji: [
    "/images/products/jiji.jpg",
    "/images/instagram/post-2.jpg",
    "/images/instagram/post-5.jpg",
  ],
  "mini-chantilly-expose": [
    "/images/products/mini-chantilly-expose.jpg",
    "/images/instagram/post-10.jpg",
    "/images/instagram/post-1.jpg",
  ],
  scilla: [
    "/images/products/scilla.jpg",
    "/images/instagram/post-7.jpg",
    "/images/instagram/post-11.jpg",
  ],
  she: ["/images/products/she.jpg", "/images/instagram/post-5.jpg"],
  ye: [
    "/images/products/ye.jpg",
    "/images/products/ye-7385.jpg",
    "/images/products/ye-7375.jpg",
    "/images/products/ye-7394.jpg",
  ],
};

export const PRODUCT_IMAGE_PLACEHOLDER = "/images/brand/hero-burgundy.png";

type WpCatalogImageEntry = { slug: string; imageUrls: string[] };

function getCatalogGallery(slug: string): string[] | undefined {
  const entry = (wpCatalog as WpCatalogImageEntry[]).find((e) => e.slug === slug);
  if (!entry?.imageUrls?.length) return undefined;
  return entry.imageUrls.map((url) => resolveProductImageUrl(url, slug));
}

export function isWordPressProductUrl(url: string) {
  try {
    const { hostname } = new URL(url);
    return hostname === WP_HOST || hostname === `www.${WP_HOST}`;
  } catch {
    return false;
  }
}

/**
 * Prefer local catalog images when WordPress URLs are unreachable or blocked.
 */
export function resolveProductImageUrl(imageUrl: string, slug?: string) {
  if (!imageUrl) {
    return slug ? (SLUG_IMAGE_MAP[slug] ?? PRODUCT_IMAGE_PLACEHOLDER) : PRODUCT_IMAGE_PLACEHOLDER;
  }

  if (imageUrl.startsWith("/")) return imageUrl;

  const mapped = REMOTE_IMAGE_MAP[imageUrl];
  if (mapped) return mapped;

  if (slug && SLUG_IMAGE_MAP[slug]) return SLUG_IMAGE_MAP[slug];

  if (isWordPressProductUrl(imageUrl) && slug) {
    return SLUG_IMAGE_MAP[slug] ?? PRODUCT_IMAGE_PLACEHOLDER;
  }

  return imageUrl;
}

export function getProductGalleryImages(imageUrl: string, slug?: string) {
  const primary = resolveProductImageUrl(imageUrl, slug);
  const catalogGallery = slug ? getCatalogGallery(slug) : undefined;

  if (catalogGallery?.length) {
    const unique = catalogGallery.filter(
      (src, index, arr) => arr.indexOf(src) === index
    );
    if (!unique.includes(primary)) return [primary, ...unique];
    return unique;
  }

  const gallery = slug ? PRODUCT_GALLERIES[slug] : undefined;

  if (gallery?.length) {
    const unique = gallery.filter(
      (src, index, arr) => arr.indexOf(src) === index
    );
    if (!unique.includes(primary)) return [primary, ...unique];
    return unique;
  }

  return [primary];
}
