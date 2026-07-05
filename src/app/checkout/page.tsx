import type { Metadata } from "next";
import { CheckoutHero } from "@/components/checkout/CheckoutHero";
import { CheckoutTrust } from "@/components/checkout/CheckoutTrust";
import { CheckoutForm } from "@/components/shop/CheckoutForm";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Checkout",
  description:
    "Complete your order securely with Paystack — card, mobile money, or bank transfer.",
  path: "/checkout",
  noIndex: true,
});

export default function CheckoutPage() {
  return (
    <>
      <CheckoutHero />
      <section className="relative mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <div
          className="pointer-events-none absolute inset-x-6 top-0 h-48 bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.04),transparent_70%)] lg:inset-x-10"
          aria-hidden
        />
        <CheckoutForm />
        <div className="mt-14 lg:mt-16">
          <CheckoutTrust />
        </div>
      </section>
    </>
  );
}
