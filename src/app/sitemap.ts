import type { MetadataRoute } from "next";
import { fetchJournalPosts } from "@/lib/journal";
import { fetchProducts } from "@/lib/products-server";
import {
  SITEMAP_STATIC_ROUTES,
  absoluteUrl,
  getSiteUrl,
} from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = SITEMAP_STATIC_ROUTES.map(
    (route) => ({
      url: route.path ? `${siteUrl}${route.path}` : siteUrl,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })
  );

  let productEntries: MetadataRoute.Sitemap = [];
  try {
    const products = await fetchProducts();
    productEntries = products.map((product) => ({
      url: absoluteUrl(`/shop/${product.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: product.featured ? 0.85 : 0.8,
    }));
  } catch {
    // Sitemap still serves static routes if product fetch fails
  }

  let journalEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = await fetchJournalPosts();
    journalEntries = posts.map((post) => ({
      url: absoluteUrl(`/journal/${post.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.72,
    }));
  } catch {
    /* journal optional */
  }

  return [...staticEntries, ...productEntries, ...journalEntries];
}
