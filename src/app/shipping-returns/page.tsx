import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Shipping & Returns",
  description:
    "Delivery times, free shipping on 3+ items, and 14-day returns policy for Styled by Acheampong orders in Ghana.",
  path: "/shipping-returns",
});

export default function ShippingReturnsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Customer care"
        title="Shipping & returns"
        description="Everything you need to know before and after your order."
      />
      <section className="mx-auto max-w-3xl px-6 py-12 lg:px-10 lg:py-16">
        <div className="space-y-10 text-[15px] leading-relaxed text-muted">
          <div>
            <h2 className="font-serif text-xl font-light text-foreground">
              Delivery
            </h2>
            <p className="mt-3">
              Orders ship within 2–4 business days from our Accra studio. You
              will receive tracking once your piece leaves the studio.
            </p>
            <p className="mt-3">
              Free delivery on orders of three or more items within Ghana.
              International shipping is available —{" "}
              <Link href="/contact" className="text-foreground underline-offset-4 hover:underline">
                contact us
              </Link>{" "}
              for a quote.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-light text-foreground">
              Returns
            </h2>
            <p className="mt-3">
              Ready-to-wear pieces may be returned within 14 days if unworn and
              in original condition. Custom and bespoke orders are made to your
              specifications and are final sale.
            </p>
            <p className="mt-3">
              To start a return, email us at{" "}
              <a
                href="mailto:hello@styledbyachempong.com"
                className="text-foreground underline-offset-4 hover:underline"
              >
                hello@styledbyachempong.com
              </a>{" "}
              with your order number.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
