import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { CONTACT } from "@/lib/contact";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms of Service",
  description:
    "Terms and conditions for shopping with Styled by Acheampong and Acheampong Clothings in Ghana.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of service"
        description="Last updated July 2026."
      />
      <section className="mx-auto max-w-3xl px-6 py-12 lg:px-10 lg:py-16">
        <div className="space-y-6 text-[15px] leading-relaxed text-muted">
          <p>
            By using styledbyachempong.com and placing an order with Acheampong
            Clothings, you agree to these terms.
          </p>
          <p>
            All prices are listed in Ghana Cedis (GHS) unless otherwise stated.
            We reserve the right to correct pricing errors. An order is
            confirmed once payment is successfully processed via Paystack or an
            approved gift card.
          </p>
          <p>
            Bespoke and custom-made garments are produced to your agreed
            specifications and are non-refundable unless faulty. Ready-to-wear
            returns are subject to our{" "}
            <Link href="/shipping-returns" className="text-foreground underline-offset-4 hover:underline">
              shipping & returns
            </Link>{" "}
            policy.
          </p>
          <p>
            Product images are representative. Slight variations in colour and
            finish may occur due to fabric batches and handcrafting.
          </p>
          <p>
            We are not liable for delays caused by circumstances outside our
            reasonable control. Our liability is limited to the value of your
            order.
          </p>
          <p>
            For questions about these terms, contact{" "}
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-foreground underline-offset-4 hover:underline"
            >
              {CONTACT.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
