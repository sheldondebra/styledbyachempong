import type { Metadata } from "next";
import { BRAND_IMAGES } from "@/lib/constants";
import { BRAND_LOGO } from "@/lib/brand";
import { CONTACT, STUDIO } from "@/lib/contact";
import { SOCIAL } from "@/lib/social";

export const SEO = {
  siteName: "Styled by Acheampong",
  legalName: "Acheampong Clothings",
  defaultTitle:
    "Styled by Acheampong | Bespoke Fashion & Custom Apparel in Ghana",
  defaultDescription:
    "Shop bespoke and custom-made unisex fashion from Styled by Acheampong in Accra, Ghana. Ready-to-wear pieces, made-to-order commissions, gift cards, and exclusive sales — crafted with intention.",
  defaultOgImage: BRAND_IMAGES.hero,
  locale: "en_GH",
  country: "Ghana",
  city: "Accra",
  twitterHandle: "@styledby_acheampong",
  keywords: [
    "Styled by Acheampong",
    "Acheampong Clothings",
    "bespoke fashion Ghana",
    "custom made clothing Accra",
    "unisex fashion Ghana",
    "African fashion designer",
    "ready to wear Ghana",
    "made to order apparel",
    "luxury fashion Accra",
    "Ghana clothing brand",
    "bespoke atelier Accra",
    "custom tailoring Ghana",
  ],
} as const;

/** Routes that must not appear in search results */
export const NOINDEX_PATH_PREFIXES = [
  "/admin",
  "/account",
  "/api",
  "/auth",
  "/cart",
  "/checkout",
  "/order-confirmation",
  "/gift-cards/success",
] as const;

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base = (fromEnv || SOCIAL.website.url).replace(/\/$/, "");
  return base;
}

export function absoluteUrl(path = "") {
  if (!path) return getSiteUrl();
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function resolveSeoImage(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return absoluteUrl(path);
}

type CreateMetadataInput = {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  noIndex?: boolean;
  /** Use for homepage — bypasses the %s | Site title template */
  absoluteTitle?: boolean;
  openGraphType?: "website" | "article";
};

export function createMetadata(input: CreateMetadataInput): Metadata {
  const description = input.description ?? SEO.defaultDescription;
  const canonical = input.path ? absoluteUrl(input.path) : getSiteUrl();
  const image = resolveSeoImage(input.image ?? SEO.defaultOgImage);
  const imageAlt = input.imageAlt ?? SEO.siteName;
  const keywords = input.keywords ?? [...SEO.keywords];
  const ogTitle = input.absoluteTitle
    ? input.title
    : `${input.title} | ${SEO.siteName}`;

  const robots = input.noIndex
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
        },
      };

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description,
    keywords,
    alternates: { canonical },
    robots,
    openGraph: {
      type: input.openGraphType ?? "website",
      locale: SEO.locale,
      url: canonical,
      siteName: SEO.siteName,
      title: ogTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: SEO.twitterHandle,
      creator: SEO.twitterHandle,
      title: ogTitle,
      description,
      images: [image],
    },
  };
}

export function isNoIndexPath(path: string) {
  return NOINDEX_PATH_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`)
  );
}

/** Global @graph for layout — Organization, store, website */
export function buildSiteGraphJsonLd() {
  const siteUrl = getSiteUrl();
  const logoUrl = resolveSeoImage(BRAND_LOGO.symbol);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: SEO.siteName,
        legalName: SEO.legalName,
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
        },
        description: SEO.defaultDescription,
        email: CONTACT.email,
        sameAs: [SOCIAL.instagram.url, SOCIAL.tiktok.url],
      },
      {
        "@type": "ClothingStore",
        "@id": `${siteUrl}/#store`,
        name: STUDIO.name,
        description: STUDIO.tagline,
        url: siteUrl,
        image: resolveSeoImage(SEO.defaultOgImage),
        email: CONTACT.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: SEO.city,
          addressRegion: "Greater Accra",
          addressCountry: "GH",
        },
        parentOrganization: { "@id": `${siteUrl}/#organization` },
        priceRange: "₵₵",
        currenciesAccepted: "GHS",
        paymentAccepted: "Credit Card, Mobile Money, Bank Transfer",
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: SEO.siteName,
        description: SEO.defaultDescription,
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-GH",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/shop?category={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function buildProductJsonLd(product: {
  name: string;
  slug: string;
  description: string;
  image: string;
  price: number;
  regularPrice: number;
  onSale: boolean;
  rating: number;
  reviewCount: number;
  category: string;
}) {
  const url = absoluteUrl(`/shop/${product.slug}`);
  const image = resolveSeoImage(product.image);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [image],
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: SEO.siteName,
    },
    category: product.category,
    url,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "GHS",
      price: product.price.toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${getSiteUrl()}/#organization` },
      ...(product.onSale && {
        priceValidUntil: new Date(
          Date.now() + 90 * 24 * 60 * 60 * 1000
        )
          .toISOString()
          .split("T")[0],
      }),
    },
    ...(product.reviewCount > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating.toFixed(1),
        reviewCount: product.reviewCount,
        bestRating: "5",
        worstRating: "1",
      },
    }),
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildCollectionPageJsonLd(input: {
  name: string;
  description: string;
  path: string;
  productUrls: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    isPartOf: { "@id": `${getSiteUrl()}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: input.productUrls.map((url, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(url),
      })),
    },
  };
}

export function buildFaqJsonLd(
  items: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** Static public routes for sitemap */
export const SITEMAP_STATIC_ROUTES: {
  path: string;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
}[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/shop", changeFrequency: "daily", priority: 0.95 },
  { path: "/collections", changeFrequency: "weekly", priority: 0.9 },
  { path: "/sales", changeFrequency: "daily", priority: 0.85 },
  { path: "/bespoke", changeFrequency: "monthly", priority: 0.85 },
  { path: "/gift-cards", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.75 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.75 },
  { path: "/journal", changeFrequency: "weekly", priority: 0.8 },
  { path: "/size-guide", changeFrequency: "yearly", priority: 0.5 },
  { path: "/shipping-returns", changeFrequency: "yearly", priority: 0.5 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];
