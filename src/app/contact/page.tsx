import type { Metadata } from "next";
import { ContactCta } from "@/components/contact/ContactCta";
import { ContactFaq } from "@/components/contact/ContactFaq";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactMap } from "@/components/contact/ContactMap";
import { ContactQuickActions } from "@/components/contact/ContactQuickActions";
import { ContactStudioInfo } from "@/components/contact/ContactStudioInfo";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_FAQ, STUDIO } from "@/lib/contact";
import { buildFaqJsonLd, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact Us",
  description: `Contact ${STUDIO.name} in Accra, Ghana — bespoke enquiries, studio visits, sizing help, and order support. We reply within one business day.`,
  path: "/contact",
  keywords: [
    "contact Styled by Acheampong",
    "fashion studio Accra",
    "bespoke enquiry Ghana",
    "Acheampong Clothings contact",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd([...CONTACT_FAQ])} />
      <ContactHero />
      <ContactQuickActions />

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-12 xl:grid-cols-[1fr_380px]">
          <div className="space-y-8">
            <ContactForm />
            <ContactFaq />
          </div>
          <ContactStudioInfo />
        </div>
      </section>

      <ContactMap />
      <ContactCta />
    </>
  );
}
