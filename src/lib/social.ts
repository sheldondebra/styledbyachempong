export const SOCIAL = {
  instagram: {
    url: "https://www.instagram.com/styledby_acheampong/",
    handle: "@styledby_acheampong",
    label: "Instagram",
  },
  tiktok: {
    url: "https://www.tiktok.com/@acheampongclothings",
    handle: "@acheampongclothings",
    displayName: "STYLEDBY.ACHEAMPONG",
    label: "TikTok",
    bio: "Making the best of apparel in unique unisex style. Bespoke & custom made.",
    followers: 365,
    likes: 4336,
  },
  website: {
    url: "https://styledbyacheampong.com",
    label: "styledbyacheampong.com",
  },
} as const;

export const BRAND_TAGLINE =
  "Unique unisex style — bespoke and custom-made apparel crafted with intention.";

/** Latest posts from @styledby_acheampong — synced from Instagram */
export const INSTAGRAM_POSTS = [
  { id: 1, shortcode: "DZxvWd2tj0u", image: "/images/instagram/post-1.jpg" },
  { id: 2, shortcode: "DVv8IzLCESm", image: "/images/instagram/post-2.jpg" },
  { id: 3, shortcode: "DVtpSbyiLqo", image: "/images/instagram/post-3.jpg" },
  { id: 4, shortcode: "DVL1rGiiGr1", image: "/images/instagram/post-4.jpg" },
  { id: 5, shortcode: "DTVCRcBiPFX", image: "/images/instagram/post-5.jpg" },
  { id: 6, shortcode: "DTIu2nGiK7R", image: "/images/instagram/post-6.jpg" },
  { id: 7, shortcode: "DSYfXubCFyi", image: "/images/instagram/post-7.jpg" },
  { id: 8, shortcode: "DSH-jtZiDja", image: "/images/instagram/post-8.jpg" },
  { id: 9, shortcode: "DQhO4qoCP8V", image: "/images/instagram/post-9.jpg" },
  { id: 10, shortcode: "DOa5-9hiOt3", image: "/images/instagram/post-10.jpg" },
  { id: 11, shortcode: "DOV_jGaiPSK", image: "/images/instagram/post-11.jpg" },
  { id: 12, shortcode: "DOQKzPLiABq", image: "/images/instagram/post-12.jpg" },
] as const;

/** Curated brand editorials for the homepage hero slideshow */
export const HERO_SLIDES = [
  {
    image: "/images/brand/hero-burgundy.png",
    alt: "Burgundy one-shoulder dress — Styled by Acheampong",
    objectPosition: "68% 22%",
  },
  {
    image: "/images/brand/editorial-lavender.png",
    alt: "Lavender ruffle dress — Styled by Acheampong",
    objectPosition: "58% 38%",
  },
  {
    image: "/images/brand/editorial-men.png",
    alt: "White embroidered kaftan — Acheampong Clothings",
    objectPosition: "62% center",
  },
  {
    image: "/images/brand/editorial-orange.png",
    alt: "Orange embellished dress — Styled by Acheampong",
    objectPosition: "56% 32%",
  },
  {
    image: "/images/brand/kaftans-blue.png",
    alt: "Blue fringe kaftan dress — Styled by Acheampong",
    objectPosition: "60% 42%",
  },
  {
    image: "/images/brand/tops-sequin.png",
    alt: "Sequin embellished top — Styled by Acheampong",
    objectPosition: "58% 40%",
  },
  {
    image: "/images/about/acheampong-editorial.png",
    alt: "Editorial menswear — Acheampong Clothings",
    objectPosition: "64% 28%",
  },
] as const;

export function instagramPostUrl(shortcode: string) {
  return `https://www.instagram.com/p/${shortcode}/`;
}
