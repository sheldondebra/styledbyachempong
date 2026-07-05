export const BRAND_IMAGES = {
  hero: "/images/brand/hero-burgundy.png",
  tops: "/images/brand/tops-sequin.png",
  pants: "/images/brand/pants-black-dress.png",
  kaftans: "/images/brand/kaftans-blue.png",
  trousers: "/images/brand/trousers-lace.png",
  editorialLavender: "/images/brand/editorial-lavender.png",
  editorialOrange: "/images/brand/editorial-orange.png",
  editorialMen: "/images/brand/editorial-men.png",
} as const;

export const COLLECTION_CATEGORIES = [
  {
    slug: "tops",
    label: "Tops",
    href: "/collections#tops",
    image: BRAND_IMAGES.tops,
  },
  {
    slug: "pants",
    label: "Pants",
    href: "/collections#pants",
    image: BRAND_IMAGES.pants,
  },
  {
    slug: "kaftans",
    label: "Kaftans",
    href: "/collections#kaftans",
    image: BRAND_IMAGES.kaftans,
  },
  {
    slug: "trousers",
    label: "Trousers",
    href: "/collections#trousers",
    image: BRAND_IMAGES.trousers,
  },
] as const;

export const HEADER_NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/bespoke", label: "Bespoke" },
  { href: "/journal", label: "Journal" },
  { href: "/sales", label: "Sales" },
  { href: "/about", label: "About" },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/shop", label: "Shop" },
  { href: "/bespoke", label: "Bespoke" },
  { href: "/journal", label: "Journal" },
  { href: "/sales", label: "Sales" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_SHOP = [
  { href: "/shop", label: "All Products" },
  { href: "/shop?category=women", label: "Women" },
  { href: "/shop?category=men", label: "Men" },
  { href: "/collections", label: "Collections" },
  { href: "/sales", label: "Sale" },
] as const;

export const FOOTER_HELP = [
  { href: "/cart", label: "Cart" },
  { href: "/gift-cards", label: "Gift Cards" },
  { href: "/bespoke", label: "Bespoke Atelier" },
  { href: "/contact", label: "Contact Us" },
  { href: "/about", label: "About Us" },
  { href: "/size-guide", label: "Size Guide" },
  { href: "/shipping-returns", label: "Shipping & Returns" },
] as const;

export const VALUE_PROPS = [
  {
    title: "Free Delivery",
    description: "On orders of 3+ items worldwide",
  },
  {
    title: "Secure Payment",
    description: "100% secure checkout",
  },
  {
    title: "Easy Returns",
    description: "14-day hassle-free returns",
  },
  {
    title: "24/7 Support",
    description: "We're here whenever you need us",
  },
] as const;

export const JOURNAL_POSTS = [
  {
    id: 1,
    title: "The Art of Layering",
    slug: "the-art-of-layering",
    category: "Style",
    image: BRAND_IMAGES.trousers,
    excerpt: "Master the craft of building depth without losing silhouette.",
  },
  {
    id: 2,
    title: "Evening Elegance",
    slug: "evening-elegance",
    category: "Inspiration",
    image: BRAND_IMAGES.editorialLavender,
    excerpt: "Refined pieces for moments that matter.",
  },
  {
    id: 3,
    title: "Heritage Meets Modern",
    slug: "heritage-meets-modern",
    category: "Inspiration",
    image: BRAND_IMAGES.editorialOrange,
    excerpt: "Where tradition informs tomorrow's trends.",
  },
  {
    id: 4,
    title: "Unisex Style Guide: Ghana Edition",
    slug: "unisex-style-guide-ghana",
    category: "Style",
    image: BRAND_IMAGES.editorialMen,
    excerpt: "How to build a versatile unisex wardrobe in Accra's climate.",
  },
  {
    id: 5,
    title: "What to Expect at a Bespoke Fitting in Accra",
    slug: "bespoke-fitting-accra",
    category: "Bespoke",
    image: "/images/about/acheampong-studio.png",
    excerpt: "Your first studio visit — from measurements to final stitch.",
  },
  {
    id: 6,
    title: "Kaftans & Ankara: Styling Tips from the Studio",
    slug: "kaftan-styling-tips",
    category: "Grooming",
    image: BRAND_IMAGES.kaftans,
    excerpt: "Effortless polish with Ghana's most versatile silhouettes.",
  },
] as const;
