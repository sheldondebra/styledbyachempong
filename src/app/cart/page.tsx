import type { Metadata } from "next";
import { CartHero } from "@/components/cart/CartHero";
import { CheckoutTrust } from "@/components/checkout/CheckoutTrust";
import { CartView } from "@/components/shop/CartView";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Shopping Cart",
  description: "Review your Styled by Acheampong bag before checkout.",
  path: "/cart",
  noIndex: true,
});

export default function CartPage() {
  return (
    <>
      <CartHero />
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <CartView />
        <div className="mt-14 lg:mt-16">
          <CheckoutTrust />
        </div>
      </section>
    </>
  );
}
