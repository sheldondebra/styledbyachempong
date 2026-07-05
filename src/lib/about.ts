import { DESIGNER } from "@/lib/bespoke";

export const ABOUT_IMAGES = {
  studio: "/images/about/acheampong-studio.png",
  editorial: "/images/about/acheampong-editorial.png",
  philosophy: "/images/about/acheampong-philosophy.png",
} as const;

export const ABOUT_STATS = [
  { value: "Est. 2015", label: "Founded" },
  { value: "5", label: "Designers" },
  { value: "Worldwide", label: "Delivery" },
] as const;

export const ABOUT_STORY = {
  eyebrow: "Our story",
  headline: "A visionary force in fashion",
  intro:
    "Introducing a visionary force in the world of fashion, Acheampong. His creative journey is marked by an unyielding passion for sartorial storytelling and an innate sense of style.",
  lead:
    "Crafting garments that transcend mere clothing, Acheampong brings a unique blend of tradition and contemporary flair to his designs. With meticulous attention to detail and a commitment to craftsmanship, each piece becomes a wearable work of art.",
  craft:
    "Having honed his skills under the guidance of renowned mentors, Acheampong seamlessly weaves vibrant colours, patterns, and traditions into his creations, resulting in a signature style that captivates the fashion landscape.",
  runway:
    "Beyond the atelier, Acheampong is a trendsetter with a keen eye for emerging styles. His designs have graced prestigious runways, earning accolades for their innovation and cultural resonance. Acheampong is not just a fashion designer; he is a storyteller, using garments as a medium to narrate tales of heritage and contemporary allure.",
  closing:
    "In a world where fashion is a language, Acheampong speaks fluently, creating a dialogue between tradition and modernity. His creations are more than just clothes; they are expressions of identity, capturing the essence of the wearer and the cultural tapestry from which they emerge. With each collection, Acheampong continues to redefine boundaries, leaving an indelible mark on the ever-evolving canvas of fashion.",
  quote: DESIGNER.quote,
} as const;

export const CEO = {
  name: DESIGNER.name,
  title: DESIGNER.title,
  studio: DESIGNER.studio,
  role: "Founder & Creative Director",
} as const;
