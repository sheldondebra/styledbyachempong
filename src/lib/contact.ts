export const CONTACT = {
  email: "hello@styledbyachempong.com",
  whatsapp: {
    defaultMessage:
      "Hi Styled by Acheampong, I'd like to enquire about your collections.",
  },
} as const;

export const STUDIO = {
  name: "Styled by Acheampong Studio",
  tagline: "Bespoke & custom-made · By appointment",
  addressLine1: "Accra",
  addressLine2: "Greater Accra Region, Ghana",
  /** Used for Google Maps search / directions */
  mapsQuery: "Styled by Acheampong Accra Ghana",
  hours: [
    { days: "Mon – Fri", time: "10:00 – 18:00" },
    { days: "Saturday", time: "11:00 – 16:00" },
    { days: "Sunday", time: "By appointment" },
  ],
  responseTime: "We typically reply within 24 hours on business days.",
} as const;

export const INQUIRY_TYPES = [
  { value: "general", label: "General enquiry" },
  { value: "order", label: "Order & delivery" },
  { value: "bespoke", label: "Custom / bespoke piece" },
  { value: "sizing", label: "Sizing & fit" },
  { value: "press", label: "Press & collaborations" },
  { value: "other", label: "Something else" },
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number]["value"];

export const CONTACT_FAQ = [
  {
    question: "Do you offer custom or bespoke pieces?",
    answer:
      "Yes. Every garment can be tailored to your measurements. Share your vision via the form or WhatsApp and we'll guide you through fabric, fit, and timeline.",
  },
  {
    question: "How long does shipping take within Ghana?",
    answer:
      "Orders ship within 2–4 business days across Ghana. You'll receive tracking once your piece leaves the studio.",
  },
  {
    question: "Can I visit the studio in person?",
    answer:
      "Studio visits are welcome by appointment. Message us on WhatsApp or use the form to book a fitting or consultation.",
  },
  {
    question: "What is your returns policy?",
    answer:
      "We offer 14-day hassle-free returns on ready-to-wear pieces. Custom and bespoke orders are made to your specifications and are final sale.",
  },
] as const;

export function getWhatsAppNumber() {
  const fromEnv = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
  if (fromEnv) return fromEnv.replace(/\D/g, "");
  return "";
}

export function getWhatsAppUrl(message: string = CONTACT.whatsapp.defaultMessage) {
  const number = getWhatsAppNumber();
  if (!number) return null;

  const params = new URLSearchParams({ text: message });
  return `https://wa.me/${number}?${params.toString()}`;
}

export function formatWhatsAppDisplay(number: string) {
  if (number.startsWith("233") && number.length >= 12) {
    return `+233 ${number.slice(3, 5)} ${number.slice(5, 8)} ${number.slice(8)}`;
  }
  return `+${number}`;
}

export function getStudioPhoneDisplay() {
  const number = getWhatsAppNumber();
  if (!number) return null;
  return formatWhatsAppDisplay(number);
}

export function getTelUrl() {
  const number = getWhatsAppNumber();
  if (!number) return null;
  return `tel:+${number}`;
}

export function getGoogleMapsEmbedUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL?.trim();
  if (fromEnv) return fromEnv;

  const query = encodeURIComponent(STUDIO.mapsQuery);
  return `https://maps.google.com/maps?q=${query}&hl=en&z=14&output=embed`;
}

export function getGoogleMapsDirectionsUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_GOOGLE_MAPS_DIRECTIONS_URL?.trim();
  if (fromEnv) return fromEnv;

  const destination = encodeURIComponent(STUDIO.mapsQuery);
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}

export function getGoogleMapsPlaceUrl() {
  const query = encodeURIComponent(STUDIO.mapsQuery);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function inquiryLabel(value: InquiryType) {
  return INQUIRY_TYPES.find((item) => item.value === value)?.label ?? "General enquiry";
}
