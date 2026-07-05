import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { CONTACT } from "@/lib/contact";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "How Styled by Acheampong and Acheampong Clothings collect, use, and protect your personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy policy"
        description="Last updated July 2026."
      />
      <section className="mx-auto max-w-3xl px-6 py-12 lg:px-10 lg:py-16">
        <div className="space-y-6 text-[15px] leading-relaxed text-muted">
          <p>
            Acheampong Clothings (&ldquo;Styled by Acheampong&rdquo;) respects
            your privacy. This policy explains what we collect when you shop,
            subscribe, or contact us, and how we use it.
          </p>
          <p>
            We collect information you provide directly — name, email, phone,
            shipping address, and order details — to process purchases, deliver
            orders, and respond to enquiries. Payment data is handled securely
            by Paystack; we do not store card numbers.
          </p>
          <p>
            We may use your email to send order updates and, if you subscribe,
            marketing about new collections. You can unsubscribe at any time.
          </p>
          <p>
            We do not sell your personal information. Data is stored securely
            and retained only as long as needed for orders, legal obligations,
            and customer support.
          </p>
          <p>
            Questions? Contact{" "}
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-foreground underline-offset-4 hover:underline"
            >
              {CONTACT.email}
            </a>
            . See also our{" "}
            <Link href="/terms" className="text-foreground underline-offset-4 hover:underline">
              terms of service
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
