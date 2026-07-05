import type { Metadata } from "next";
import { BespokeCommission } from "@/components/bespoke/BespokeCommission";
import { BespokeCta } from "@/components/bespoke/BespokeCta";
import { BespokeEditorial } from "@/components/bespoke/BespokeEditorial";
import { BespokeGallery } from "@/components/bespoke/BespokeGallery";
import { BespokeHero } from "@/components/bespoke/BespokeHero";
import { BespokeHighlights } from "@/components/bespoke/BespokeHighlights";
import { BespokeProcess } from "@/components/bespoke/BespokeProcess";
import { BespokeServices } from "@/components/bespoke/BespokeServices";
import { DESIGNER } from "@/lib/bespoke";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Bespoke Atelier",
  description: `${DESIGNER.name} — ${DESIGNER.title}. Commission custom garments designed and sewn by hand at ${DESIGNER.studio}, Accra, Ghana.`,
  path: "/bespoke",
  keywords: [
    "bespoke tailor Accra",
    "custom made clothing Ghana",
    "fashion designer Acheampong",
    "made to measure Ghana",
  ],
});

export default function BespokePage() {
  return (
    <>
      <BespokeHero />
      <BespokeHighlights />
      <BespokeEditorial />
      <BespokeServices />
      <BespokeProcess />
      <BespokeGallery />
      <BespokeCommission />
      <BespokeCta />
    </>
  );
}
