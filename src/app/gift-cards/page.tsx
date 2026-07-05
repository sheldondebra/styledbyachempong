import type { Metadata } from "next";
import { GiftCardHero } from "@/components/gift-cards/GiftCardHero";
import { GiftCardPurchaseForm } from "@/components/gift-cards/GiftCardPurchaseForm";
import { getGiftCardPricing } from "@/lib/gift-cards-shared";
import { getLowestProductPrice } from "@/lib/products";
import { fetchProducts } from "@/lib/products-server";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Gift Cards",
  description:
    "Buy a Styled by Acheampong gift card — digital codes redeemable at checkout for bespoke fashion, ready-to-wear, and custom commissions in Ghana.",
  path: "/gift-cards",
  keywords: [
    "fashion gift card Ghana",
    "Styled by Acheampong gift card",
    "buy gift voucher Accra",
  ],
});

export default async function GiftCardsPage() {
  const products = await fetchProducts();
  const pricing = getGiftCardPricing(getLowestProductPrice(products));

  return (
    <>
      <GiftCardHero pricing={pricing} />
      <section className="relative mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <div
          className="pointer-events-none absolute inset-x-6 top-0 h-48 bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.04),transparent_70%)] lg:inset-x-10"
          aria-hidden
        />
        <GiftCardPurchaseForm pricing={pricing} />
      </section>
    </>
  );
}
