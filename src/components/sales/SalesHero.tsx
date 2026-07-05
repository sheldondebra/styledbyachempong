import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SALES_MARQUEE } from "@/lib/sales";

type SalesHeroProps = {
  itemCount: number;
  maxDiscount: number;
};

export function SalesHero({ itemCount, maxDiscount }: SalesHeroProps) {
  const marqueeItems = [...SALES_MARQUEE, ...SALES_MARQUEE];
  const headline =
    maxDiscount > 0 ? `Up to ${maxDiscount}% off` : "Seasonal offers";

  return (
    <section className="relative overflow-hidden border-b border-border bg-foreground text-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.08),transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-16 md:pt-40 md:pb-20 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel className="!text-background/55">Promotions</SectionLabel>
          <h1 className="mt-5 font-serif text-[2.75rem] font-light leading-[1.05] tracking-tight md:text-6xl lg:text-[4rem]">
            {headline}
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-background/72 md:text-base">
            Selected pieces from Acheampong Clothings at reduced prices — same
            bespoke quality, limited-time value. Join VIP for an extra 10% off
            your first order.
          </p>
          {itemCount > 0 && (
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-background/50">
              {itemCount} piece{itemCount === 1 ? "" : "s"} on sale now
            </p>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              href="#sale-products"
              className="bg-background text-foreground hover:bg-background/90"
            >
              Shop the sale
            </Button>
            <Button
              href="#vip-access"
              variant="outline"
              className="border-background/35 text-background hover:border-background hover:bg-background hover:text-foreground"
            >
              Get VIP access
            </Button>
          </div>
        </div>
      </div>

      <div className="relative border-t border-background/10 bg-foreground/90 py-3.5 backdrop-blur-sm">
        <div className="flex animate-marquee whitespace-nowrap">
          {marqueeItems.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="mx-6 inline-flex items-center gap-6 text-[11px] font-medium uppercase tracking-[0.22em] text-background/45"
            >
              {word}
              <span className="h-1 w-1 rounded-full bg-background/30" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
