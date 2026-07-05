import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gift } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BRAND_IMAGES } from "@/lib/constants";
import { formatPriceInCurrency } from "@/lib/currency";
import type { GiftCardPricing } from "@/lib/gift-cards-shared";

type GiftCardHeroProps = {
  pricing: GiftCardPricing;
};

export function GiftCardHero({ pricing }: GiftCardHeroProps) {
  const fmt = (amount: number) => formatPriceInCurrency(amount, "GHS");
  return (
    <section className="relative overflow-hidden border-b border-border bg-foreground text-background">
      <div className="absolute inset-0">
        <Image
          src={BRAND_IMAGES.editorialLavender}
          alt=""
          fill
          priority
          className="object-cover opacity-35"
          sizes="100vw"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/92 to-foreground/55" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-16 md:pt-40 md:pb-20 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-background/15 bg-background/5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-background/60">
              <Gift className="h-3.5 w-3.5" strokeWidth={1.5} />
              Digital gift cards
            </div>
            <SectionLabel className="!text-background/50 mt-5">
              Gift cards
            </SectionLabel>
            <h1 className="mt-3 font-serif text-[2.75rem] font-light leading-[1.05] tracking-tight md:text-6xl">
              Give bespoke style
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-background/72">
              A thoughtful gift for someone special — or yourself. Cards start
              at {fmt(pricing.min)} and redeem on any piece at checkout.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                href="#buy-gift-card"
                className="bg-background text-foreground hover:bg-background/90"
              >
                Buy a gift card
              </Button>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-background/70 transition-colors hover:text-background"
              >
                Shop from {fmt(pricing.lowestProductPrice)}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative aspect-[1.586/1] overflow-hidden rounded-2xl bg-gradient-to-br from-white/15 to-white/5 shadow-[0_32px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/20">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_50%)]" />
              <div className="relative flex h-full flex-col justify-between p-7 md:p-8">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/50">
                    Styled by Acheampong
                  </p>
                  <p className="mt-2 font-serif text-2xl font-light text-white">
                    Gift Card
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                    From
                  </p>
                  <p className="font-serif text-5xl font-light tabular-nums text-white">
                    {fmt(pricing.min)}
                  </p>
                </div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-white/35">
                  Redeem at checkout · 12 months
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
