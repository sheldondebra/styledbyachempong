import { BRAND_IMAGES, COLLECTION_CATEGORIES } from "@/lib/constants";

export const GENDER_COLLECTIONS = [
  {
    label: "Women",
    title: "Elegance redefined",
    description:
      "Statement pieces and refined silhouettes — bespoke tailoring for every occasion.",
    href: "/shop?category=women",
    image: BRAND_IMAGES.editorialLavender,
  },
  {
    label: "Men",
    title: "Crafted with finesse",
    description:
      "Modern proportions and tailored essentials from our Accra studio.",
    href: "/shop?category=men",
    image: BRAND_IMAGES.editorialMen,
  },
] as const;

export const EDITORIAL_COLLECTIONS = [
  {
    slug: "evening-edit",
    name: "Evening Edit",
    season: "AW25",
    description: "Refined silhouettes for occasions that linger long after midnight.",
    href: "/shop",
    image: BRAND_IMAGES.hero,
    layout: "featured" as const,
  },
  {
    slug: "signature",
    name: "Signature Line",
    season: "Resort 26",
    description: "House codes — bold colour, clean lines, unisex ease.",
    href: "/shop",
    image: BRAND_IMAGES.editorialOrange,
    layout: "standard" as const,
  },
  {
    slug: "new-season",
    name: "New Season",
    season: "SS26",
    description: "Fresh drops from the studio — limited bespoke runs.",
    href: "/sales",
    image: BRAND_IMAGES.editorialLavender,
    layout: "standard" as const,
  },
] as const;

export { COLLECTION_CATEGORIES };
