import { DESIGNER } from "@/lib/bespoke";
import { CONTACT, STUDIO } from "@/lib/contact";
import { BRAND_IMAGES } from "@/lib/constants";
import { absoluteUrl, SEO } from "@/lib/seo";
import { BRAND_LOGO } from "@/lib/brand";
import { BRAND_TAGLINE, SOCIAL } from "@/lib/social";

export const JOURNAL_SEO = {
  title: "Fashion Journal — Style, Grooming & Bespoke Guides",
  description:
    "Read the Styled by Acheampong journal: unisex style guides, bespoke tailoring tips, grooming advice, and Ghana fashion inspiration from our Accra studio. Follow @styledby_acheampong on Instagram and TikTok.",
  keywords: [
    "Ghana fashion blog",
    "Accra style guide",
    "bespoke fashion tips",
    "unisex clothing Ghana",
    "African fashion inspiration",
    "Styled by Acheampong journal",
    "Acheampong Clothings style",
    "custom tailoring Accra",
    "kaftan styling Ghana",
    "men's grooming Ghana",
    "women's fashion Accra",
    "Ghana designer fashion",
    "fashion atelier Accra",
  ],
} as const;

export const JOURNAL_INTRO = {
  lead:
    "Welcome to the Styled by Acheampong journal — your guide to unisex style, bespoke craftsmanship, and everyday elegance from Accra, Ghana.",
  paragraphs: [
    `${DESIGNER.name} and the studio team share practical advice on layering, occasion dressing, fabric care, and made-to-measure fit — the same expertise behind every piece in our shop and bespoke atelier.`,
    `On ${SOCIAL.instagram.handle} and ${SOCIAL.tiktok.handle}, we publish lookbooks, behind-the-scenes studio moments, and styling reels for clients across Ghana and worldwide. ${SOCIAL.tiktok.bio}`,
    `Whether you are commissioning a one-of-one garment, shopping ready-to-wear online, or planning a studio visit in ${STUDIO.addressLine1}, this journal helps you dress with confidence.`,
  ],
} as const;

export const JOURNAL_TOPICS = [
  {
    label: "Ready-to-wear",
    description: "Shop dresses, kaftans, tops, and trousers online with delivery across Ghana.",
    href: "/shop",
  },
  {
    label: "Bespoke atelier",
    description: "Commission custom pieces designed and sewn by hand in our Accra studio.",
    href: "/bespoke",
  },
  {
    label: "Collections",
    description: "Browse curated edits — from sequin tops to lace trousers and fringe kaftans.",
    href: "/collections",
  },
  {
    label: "Size guide",
    description: "Find your fit before you order — measurements, alterations, and care tips.",
    href: "/size-guide",
  },
  {
    label: "Contact studio",
    description: `Email ${CONTACT.email} or message us on WhatsApp for fittings and enquiries.`,
    href: "/contact",
  },
  {
    label: "Sales & offers",
    description: "Seasonal edits and limited releases — sign up for early access.",
    href: "/sales",
  },
] as const;

export const JOURNAL_SOCIAL_PROOF = {
  instagram: {
    handle: SOCIAL.instagram.handle,
    url: SOCIAL.instagram.url,
    summary:
      "Daily editorials, client fittings, and new arrivals — follow for styling inspiration and DM us for custom orders.",
  },
  tiktok: {
    handle: SOCIAL.tiktok.handle,
    displayName: SOCIAL.tiktok.displayName,
    url: SOCIAL.tiktok.url,
    bio: SOCIAL.tiktok.bio,
    followers: SOCIAL.tiktok.followers,
    likes: SOCIAL.tiktok.likes,
    summary:
      "Short-form lookbooks, grooming tips, and studio process videos — watch how each garment comes to life.",
  },
} as const;

export const JOURNAL_FAQ = [
  {
    question: "Where is Styled by Acheampong based?",
    answer: `Our studio is in ${STUDIO.addressLine1}, ${STUDIO.addressLine2}. We welcome appointments for fittings, bespoke consultations, and collection previews. Visit our contact page for directions or message us on WhatsApp.`,
  },
  {
    question: "How do I order a custom or bespoke piece?",
    answer:
      "Start with our bespoke page or contact form. Share your occasion, inspiration, and measurements — Acheampong designs and sews every commission personally in the Accra atelier.",
  },
  {
    question: "Do you ship fashion orders outside Ghana?",
    answer:
      "Yes. We deliver ready-to-wear and made-to-order pieces worldwide. Shipping timelines and rates are confirmed at checkout or when you enquire via email or WhatsApp.",
  },
  {
    question: "Can I get styling advice before I buy?",
    answer: `Absolutely. DM us on Instagram at ${SOCIAL.instagram.handle}, watch styling tips on TikTok, or email ${CONTACT.email}. Our journal articles cover fit, layering, and occasion dressing in detail.`,
  },
  {
    question: "What makes Acheampong Clothings different?",
    answer:
      "Every design is crafted with intention — unisex silhouettes, hand-finished details, and a designer-led process from sketch to final stitch. Heritage textiles meet contemporary tailoring for a signature Ghanaian luxury aesthetic.",
  },
  {
    question: "How often is the journal updated?",
    answer:
      "We publish style guides, grooming notes, and studio stories regularly — alongside daily updates on Instagram and TikTok. Subscribe to our newsletter on the contact page for new articles and sales.",
  },
] as const;

export type JournalArticleContent = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  publishedAt: string;
  readMinutes: number;
  metaDescription: string;
  keywords: string[];
  sections: { heading?: string; paragraphs: string[] }[];
};

/** Full SEO article bodies — used when DB content is empty */
export const JOURNAL_ARTICLES: JournalArticleContent[] = [
  {
    slug: "the-art-of-layering",
    title: "The Art of Layering",
    category: "Style",
    excerpt: "Master the craft of building depth without losing silhouette.",
    image: BRAND_IMAGES.trousers,
    publishedAt: "2026-03-15",
    readMinutes: 5,
    metaDescription:
      "Learn how to layer unisex fashion pieces without bulk — styling tips from Styled by Acheampong, Accra's bespoke atelier.",
    keywords: ["layering fashion", "unisex style Ghana", "Accra fashion tips"],
    sections: [
      {
        paragraphs: [
          "Layering is one of the most effective ways to add dimension to an outfit — but in Ghana's warm climate, the goal is depth without weight. At Styled by Acheampong, we build collections around pieces that stack elegantly: lightweight kaftans over fitted bases, structured outer layers over fluid dresses, and textured tops that anchor simpler bottoms.",
          "Start with a clean foundation — a well-fitted base in breathable cotton or linen. Add a mid-layer with visual interest: embroidery, sequin detail, or a contrasting hem length. Finish with one statement piece rather than three competing layers.",
        ],
      },
      {
        heading: "Proportion is everything",
        paragraphs: [
          "Long-over-short and fitted-over-relaxed pairings keep the eye moving vertically. Our lace trousers and sequin tops are designed to work as standalone heroes or as part of a layered look for evening events in Accra and beyond.",
          "When in doubt, limit your palette to two or three tones and let texture do the work. Follow our Instagram for daily layering inspiration from client fittings and editorial shoots.",
        ],
      },
    ],
  },
  {
    slug: "evening-elegance",
    title: "Evening Elegance",
    category: "Inspiration",
    excerpt: "Refined pieces for moments that matter.",
    image: BRAND_IMAGES.editorialLavender,
    publishedAt: "2026-02-20",
    readMinutes: 4,
    metaDescription:
      "Evening wear styling for galas, weddings, and red-carpet moments — bespoke and ready-to-wear from Styled by Acheampong, Ghana.",
    keywords: ["evening wear Ghana", "occasion fashion Accra", "formal dress Ghana"],
    sections: [
      {
        paragraphs: [
          "Evening dressing is about confidence as much as cloth. Our lavender ruffle dress, burgundy one-shoulder silhouettes, and embellished orange pieces are cut to photograph beautifully and move comfortably through a full night.",
          "For bespoke commissions, Acheampong works one-on-one to match fabric, fit, and finish to your event — from Accra galas to destination weddings.",
        ],
      },
      {
        heading: "Choosing the right piece",
        paragraphs: [
          "Consider venue, lighting, and movement. Darker jewel tones read luxurious under evening light; lighter pastels suit outdoor sunset events. Book a studio consultation via our contact page or WhatsApp for personalised recommendations.",
          "Browse our shop for ready-to-wear evening edits, or explore bespoke for a one-of-one gown or kaftan tailored to your measurements.",
        ],
      },
    ],
  },
  {
    slug: "heritage-meets-modern",
    title: "Heritage Meets Modern",
    category: "Inspiration",
    excerpt: "Where tradition informs tomorrow's trends.",
    image: BRAND_IMAGES.editorialOrange,
    publishedAt: "2026-01-10",
    readMinutes: 6,
    metaDescription:
      "How Ghanaian heritage textiles and Adinkra-inspired design meet contemporary fashion at Acheampong Clothings, Accra.",
    keywords: [
      "Ghanaian fashion heritage",
      "African contemporary fashion",
      "Accra designer clothing",
    ],
    sections: [
      {
        paragraphs: [
          "Ghana's visual culture — bold colour, symbolic pattern, and master craftsmanship — is the foundation of every Styled by Acheampong collection. We do not treat tradition as costume; we translate it into modern unisex silhouettes that feel current on runways and in everyday Accra life.",
          "From hand-finished embroidery to carefully sourced prints, each garment tells a story of place and identity. This is the philosophy behind our collections strip and bespoke commissions alike.",
        ],
      },
      {
        heading: "Wear your story",
        paragraphs: [
          "Whether you choose ready-to-wear from our shop or commission a bespoke piece, you are investing in designer-led work made in Ghana. Visit our collections page to explore category edits, or read more about our process on the bespoke atelier page.",
          "Follow @styledby_acheampong on Instagram for behind-the-scenes glimpses of how heritage motifs become tomorrow's wardrobe staples.",
        ],
      },
    ],
  },
  {
    slug: "unisex-style-guide-ghana",
    title: "Unisex Style Guide: Ghana Edition",
    category: "Style",
    excerpt: "How to build a versatile unisex wardrobe in Accra's climate.",
    image: BRAND_IMAGES.editorialMen,
    publishedAt: "2026-04-01",
    readMinutes: 7,
    metaDescription:
      "A practical unisex fashion guide for Ghana — kaftans, tailored trousers, and studio styling tips from Styled by Acheampong.",
    keywords: ["unisex fashion Ghana", "gender neutral clothing Accra", "kaftan style guide"],
    sections: [
      {
        paragraphs: [
          `${BRAND_TAGLINE} Unisex dressing is not about hiding your personality — it is about choosing pieces with strong lines, quality fabric, and fit that works across body types.`,
          "In Accra, breathable kaftans, wide-leg trousers, and structured tops transition from studio to social events without a full outfit change. Our white embroidered kaftan and blue fringe dress are client favourites for exactly this reason.",
        ],
      },
      {
        heading: "Build your core rotation",
        paragraphs: [
          "Invest in one statement top, one versatile bottom, and one occasion piece. Add bespoke tailoring when you need a perfect fit for a milestone event. Shop by collection or book a consultation — we reply within one business day.",
          `Questions? Email ${CONTACT.email} or DM ${SOCIAL.instagram.handle} for personalised styling.`,
        ],
      },
    ],
  },
  {
    slug: "bespoke-fitting-accra",
    title: "What to Expect at a Bespoke Fitting in Accra",
    category: "Bespoke",
    excerpt: "Your first studio visit — from measurements to final stitch.",
    image: "/images/about/acheampong-studio.png",
    publishedAt: "2026-04-12",
    readMinutes: 5,
    metaDescription:
      "Planning a bespoke fitting at Styled by Acheampong in Accra? Here is what happens at your first consultation and fitting sessions.",
    keywords: [
      "bespoke fitting Accra",
      "custom tailor Ghana",
      "made to measure Accra",
    ],
    sections: [
      {
        paragraphs: [
          `A bespoke commission at ${STUDIO.name} begins with a conversation — not a tape measure. ${DESIGNER.name} listens to your occasion, preferences, and timeline before sketching a silhouette and recommending fabrics.`,
          "Studio hours are Monday to Friday 10:00–18:00 and Saturday 11:00–16:00; Sunday visits are by appointment. Message us on WhatsApp for the fastest booking.",
        ],
      },
      {
        heading: "The fitting process",
        paragraphs: [
          "Expect at least two fittings for complex garments: an initial muslin or pinned session, then a final adjustment before delivery. Alterations and restyling services are also available for existing pieces.",
          "Ready to start? Visit our bespoke page to submit a design request, or contact us directly. Custom orders are made to your specifications — our team guides you from first sketch to final press.",
        ],
      },
    ],
  },
  {
    slug: "kaftan-styling-tips",
    title: "Kaftans & Ankara: Styling Tips from the Studio",
    category: "Grooming",
    excerpt: "Effortless polish with Ghana's most versatile silhouettes.",
    image: BRAND_IMAGES.kaftans,
    publishedAt: "2026-05-02",
    readMinutes: 5,
    metaDescription:
      "Kaftan and Ankara styling tips from Styled by Acheampong — grooming, accessories, and fit advice from our Accra studio.",
    keywords: ["kaftan styling", "Ankara fashion Ghana", "men's kaftan Accra"],
    sections: [
      {
        paragraphs: [
          "The kaftan is a cornerstone of Ghanaian dressing — elegant, breathable, and endlessly adaptable. Our blue fringe kaftan and embroidered men's pieces show how detail elevates a classic shape.",
          "Pair with minimal sandals or loafers for daytime events; add a belt or structured bag for evening. Grooming should feel clean and intentional — neat lines complement the fluidity of the garment.",
        ],
      },
      {
        heading: "Watch and learn",
        paragraphs: [
          `On TikTok (${SOCIAL.tiktok.handle}), we share quick styling reels and grooming notes that mirror what clients learn in studio. ${JOURNAL_SOCIAL_PROOF.tiktok.summary}`,
          "Shop our kaftans collection online or enquire about a custom length, sleeve, or fabric — every commission is hand-sewn in Accra.",
        ],
      },
    ],
  },
];

export function getJournalArticleBySlug(slug: string) {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug) ?? null;
}

export function getAllJournalArticleSlugs() {
  return JOURNAL_ARTICLES.map((a) => a.slug);
}

export function buildJournalBlogJsonLd(posts: { title: string; slug: string; excerpt: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${absoluteUrl("/journal")}#blog`,
    name: `${SEO.siteName} Journal`,
    description: JOURNAL_SEO.description,
    url: absoluteUrl("/journal"),
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    inLanguage: "en-GH",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: absoluteUrl(`/journal/${post.slug}`),
      author: {
        "@type": "Person",
        name: DESIGNER.name,
        jobTitle: DESIGNER.title,
      },
      publisher: { "@id": `${absoluteUrl("/")}#organization` },
    })),
  };
}

export function buildJournalArticleJsonLd(article: JournalArticleContent) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription,
    image: absoluteUrl(article.image),
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      "@type": "Person",
      name: DESIGNER.name,
      jobTitle: DESIGNER.title,
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@type": "Organization",
      name: SEO.siteName,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(BRAND_LOGO.symbol),
      },
    },
    mainEntityOfPage: absoluteUrl(`/journal/${article.slug}`),
    keywords: article.keywords.join(", "),
    articleSection: article.category,
    inLanguage: "en-GH",
  };
}
