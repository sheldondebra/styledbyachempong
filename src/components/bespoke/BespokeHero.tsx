import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BRAND_IMAGES } from "@/lib/constants";
import { BESPOKE_MARQUEE, DESIGNER } from "@/lib/bespoke";

export function BespokeHero() {
  const marqueeItems = [...BESPOKE_MARQUEE, ...BESPOKE_MARQUEE];

  return (
    <section className="relative overflow-hidden border-b border-border bg-foreground text-background">
      <div className="absolute inset-0">
        <Image
          src={BRAND_IMAGES.editorialLavender}
          alt={`${DESIGNER.studio} bespoke atelier`}
          fill
          priority
          className="object-cover object-center opacity-50"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/85 to-foreground/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-transparent to-foreground/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 md:pt-40 md:pb-28 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel className="!text-background/55">
            Bespoke Atelier
          </SectionLabel>
          <h1 className="mt-5 font-serif text-[2.75rem] font-light leading-[1.05] tracking-tight md:text-6xl lg:text-[4.25rem]">
            Designed &amp; sewn
            <br />
            <span className="text-background/75">by {DESIGNER.name}</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-background/72 md:text-base">
            {DESIGNER.tagline} Commission a garment that exists nowhere else
            — crafted entirely in our Accra studio.
          </p>
          <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-background/50">
            {DESIGNER.title}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              href="#request-design"
              className="bg-background text-foreground hover:bg-background/90"
            >
              Start a commission
            </Button>
            <Button
              href="#portfolio"
              variant="outline"
              className="border-background/35 text-background hover:border-background hover:bg-background hover:text-foreground"
            >
              View portfolio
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
