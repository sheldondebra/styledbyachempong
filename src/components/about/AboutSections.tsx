import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ABOUT_IMAGES, ABOUT_STATS, ABOUT_STORY, CEO } from "@/lib/about";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-foreground text-background">
      <div className="absolute inset-0">
        <Image
          src={ABOUT_IMAGES.studio}
          alt={`${CEO.name} — ${CEO.role}, ${CEO.studio}`}
          fill
          priority
          className="object-cover object-[center_20%] opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/90 to-foreground/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-transparent to-foreground/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-16 md:pt-40 md:pb-20 lg:px-10">
        <div className="grid items-end gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="max-w-3xl">
            <SectionLabel className="!text-background/55">
              {ABOUT_STORY.eyebrow}
            </SectionLabel>
            <h1 className="mt-5 font-serif text-[2.75rem] font-light leading-[1.05] tracking-tight md:text-6xl">
              {ABOUT_STORY.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-background/72 md:text-base">
              {ABOUT_STORY.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium uppercase tracking-[0.14em] text-background/50">
              <span>{CEO.name}</span>
              <span className="hidden h-3 w-px bg-background/20 sm:block" />
              <span>{CEO.role}</span>
            </div>
          </div>

          <div className="hidden w-full max-w-[220px] border border-background/15 bg-background/5 p-5 lg:block">
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-background/45">
              At a glance
            </p>
            <ul className="mt-4 space-y-3">
              {ABOUT_STATS.map((stat) => (
                <li key={stat.label}>
                  <p className="font-serif text-xl font-light text-background">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-background/50">{stat.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutStats() {
  return (
    <section className="border-b border-border bg-surface/30 lg:hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-border px-6 py-8 lg:px-10">
        {ABOUT_STATS.map((stat) => (
          <div key={stat.label} className="px-3 text-center first:pl-0 last:pr-0">
            <p className="font-serif text-lg font-light md:text-xl">{stat.value}</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutStatsBar() {
  return (
    <section className="hidden border-b border-border lg:block">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-3 divide-x divide-border border-x border-border">
          {ABOUT_STATS.map((stat) => (
            <div key={stat.label} className="px-8 py-7 text-center">
              <p className="font-serif text-2xl font-light tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutCeoSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          <Image
            src={ABOUT_IMAGES.studio}
            alt={`${CEO.name} in the ${CEO.studio} atelier`}
            fill
            className="object-cover object-[center_15%]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            Meet the founder
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
            {CEO.name}
          </h2>
          <p className="mt-2 text-[13px] text-muted">{CEO.title}</p>

          <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-muted">
            <p>{ABOUT_STORY.lead}</p>
            <p>{ABOUT_STORY.craft}</p>
          </div>

          <blockquote className="mt-10 border-l-2 border-foreground pl-5">
            <p className="font-serif text-xl font-light leading-snug text-foreground md:text-2xl">
              &ldquo;{ABOUT_STORY.quote}&rdquo;
            </p>
            <footer className="mt-3 text-[12px] text-muted">— {CEO.name}</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export function AboutStorySection() {
  return (
    <section className="border-t border-border bg-surface/20">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-20">
          <div className="lg:pt-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              The designer
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-[2.5rem] md:leading-tight">
              Tradition woven into modern style
            </h2>
            <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-muted">
              <p>{ABOUT_STORY.runway}</p>
              <p>{ABOUT_STORY.closing}</p>
            </div>
            <Link
              href="/bespoke"
              className="mt-10 inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors hover:text-foreground"
            >
              Commission a bespoke piece
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="relative aspect-[3/4] overflow-hidden bg-surface lg:aspect-auto lg:min-h-[520px]">
            <Image
              src={ABOUT_IMAGES.editorial}
              alt={`${CEO.name} — editorial portrait`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutCta() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="border border-border bg-foreground px-6 py-12 text-background md:px-10 md:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-background/50">
              Work with Acheampong
            </p>
            <h2 className="mt-3 font-serif text-2xl font-light md:text-3xl">
              Ready-to-wear, bespoke, or something entirely your own
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-background/65">
              Explore the collection, book a studio consultation, or start a
              custom commission with {CEO.name} in Accra.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-background px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.1em] text-foreground transition-opacity hover:opacity-90"
            >
              Shop collection
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-background/30 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.1em] text-background transition-colors hover:border-background"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
