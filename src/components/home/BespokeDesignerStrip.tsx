import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Scissors } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BRAND_IMAGES } from "@/lib/constants";
import { BESPOKE_HIGHLIGHTS, DESIGNER } from "@/lib/bespoke";

export function BespokeDesignerStrip() {
  return (
    <section className="border-y border-border bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2 lg:items-stretch">
        <div className="relative min-h-[320px] sm:min-h-[380px] lg:min-h-[520px]">
          <Image
            src={BRAND_IMAGES.editorialMen}
            alt={`${DESIGNER.name} — fashion designer at work`}
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-foreground/50" />
          <blockquote className="absolute bottom-0 left-0 max-w-sm p-8 lg:p-10">
            <p className="font-serif text-lg font-light leading-snug text-white/90 md:text-xl">
              &ldquo;{DESIGNER.quote}&rdquo;
            </p>
            <footer className="mt-3 text-[11px] uppercase tracking-[0.16em] text-white/50">
              — {DESIGNER.name}, {DESIGNER.title}
            </footer>
          </blockquote>
        </div>

        <div className="flex flex-col justify-center px-6 py-14 lg:px-12 lg:py-16 xl:px-16">
          <Reveal>
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-background/60">
              <Scissors className="h-3.5 w-3.5" strokeWidth={1.5} />
              Bespoke Atelier
            </div>
            <SectionLabel className="!text-background/50 mt-4">
              Meet the designer
            </SectionLabel>
            <h2 className="mt-3 font-serif text-3xl font-light leading-[1.12] tracking-tight md:text-4xl lg:text-[2.75rem]">
              {DESIGNER.name} designs it.
              <br />
              {DESIGNER.name} sews it.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-background/75">
              {DESIGNER.tagline} Commission a one-of-one garment or book a
              consultation at our Accra studio.
            </p>

            <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-4 border-y border-white/10 py-6 sm:grid-cols-4">
              {BESPOKE_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <dt className="font-serif text-lg font-light tracking-tight text-background md:text-xl">
                    {item.value}
                  </dt>
                  <dd className="mt-1 text-[10px] uppercase tracking-[0.14em] text-background/50">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/bespoke"
              className="group inline-flex w-full items-center justify-center gap-3 bg-white px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] text-neutral-950 transition-colors hover:bg-white/90 sm:w-auto"
            >
              Explore bespoke
              <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-neutral-950/15 transition-colors group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </Link>
            <Link
              href="/bespoke#request-design"
              className="inline-flex w-full items-center justify-center border border-white/35 px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] text-background transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
            >
              Request a design
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
