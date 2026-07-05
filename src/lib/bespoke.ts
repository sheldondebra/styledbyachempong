export const DESIGNER = {
  name: "Acheampong",
  title: "Fashion Designer & Master Tailor",
  studio: "Styled by Acheampong",
  tagline: "From sketch to stitch — every piece designed and sewn by hand in our Accra studio.",
  bio: "Acheampong is a Ghanaian fashion designer who designs, cuts, and sews bespoke apparel for clients who want something truly their own. Whether you bring a mood board or start from a blank page, each garment is crafted with intention — unisex silhouettes, occasion wear, and everyday pieces tailored to your measurements.",
  quote:
    "I don't just design clothes — I sew them myself. Every seam, every fitting, every final stitch passes through my hands.",
} as const;

export const BESPOKE_MARQUEE = [
  "Sketch",
  "Pattern",
  "Cut",
  "Sew",
  "Fit",
  "Finish",
] as const;

export const BESPOKE_HIGHLIGHTS = [
  { value: "100%", label: "Hand-sewn in studio" },
  { value: "1:1", label: "Designer-led process" },
  { value: "Accra", label: "Made in Ghana" },
  { value: "Unisex", label: "All silhouettes" },
] as const;

export const BESPOKE_GALLERY = [
  {
    src: "/images/instagram/post-3.jpg",
    alt: "Bespoke floral piece — Styled by Acheampong",
    caption: "Custom occasion wear",
  },
  {
    src: "/images/instagram/post-9.jpg",
    alt: "Editorial bespoke look",
    caption: "One-of-one commission",
  },
  {
    src: "/images/instagram/post-5.jpg",
    alt: "Hand-finished garment detail",
    caption: "Studio craftsmanship",
  },
  {
    src: "/images/brand/trousers-lace.png",
    alt: "Lace ensemble — Acheampong Clothings",
    caption: "Made to measure",
  },
] as const;

export const BESPOKE_PROMISES = [
  "Personal fittings at our Accra studio",
  "Fabric sourcing and design guidance included",
  "Direct communication with the designer",
  "Unisex and occasion wear expertise",
] as const;

export const BESPOKE_SERVICES = [
  {
    id: "custom-garment",
    label: "Custom garment",
    description:
      "A one-of-one piece designed from scratch — fabric selection, sketch, fittings, and final sew.",
  },
  {
    id: "occasion-wear",
    label: "Occasion & event wear",
    description:
      "Weddings, galas, red carpet, and milestone moments — statement pieces made to measure.",
  },
  {
    id: "alterations",
    label: "Alterations & restyling",
    description:
      "Resize, reshape, or refresh an existing garment. Breathe new life into a favourite piece.",
  },
  {
    id: "consultation",
    label: "Design consultation",
    description:
      "A studio session to explore ideas, fabrics, and fit before committing to a commission.",
  },
] as const;

export type BespokeServiceId = (typeof BESPOKE_SERVICES)[number]["id"];

export const BESPOKE_PROCESS = [
  {
    step: "01",
    title: "Consult",
    description:
      "Share your vision — occasion, inspiration, measurements, and timeline. In-studio or via WhatsApp.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Acheampong sketches the silhouette, selects fabrics, and confirms details before cutting begins.",
  },
  {
    step: "03",
    title: "Sew & fit",
    description:
      "Hand-cut and sewn in the Accra studio with fitting sessions to refine every line and seam.",
  },
  {
    step: "04",
    title: "Deliver",
    description:
      "Your finished piece — pressed, finished, and ready to wear. Care notes included.",
  },
] as const;

export const BESPOKE_GARMENT_TYPES = [
  "Dress / Gown",
  "Kaftan / Tunic",
  "Top / Blouse",
  "Trousers / Pants",
  "Two-piece set",
  "Jacket / Outerwear",
  "Other — describe below",
] as const;

export const BESPOKE_TIMELINES = [
  "Flexible — no rush",
  "2–3 weeks",
  "4–6 weeks",
  "8+ weeks (complex piece)",
  "Specific date (note below)",
] as const;

export function bespokeServiceLabel(id: BespokeServiceId) {
  return BESPOKE_SERVICES.find((s) => s.id === id)?.label ?? "Custom garment";
}
