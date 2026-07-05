import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { STUDIO } from "@/lib/contact";

export function ContactHero() {
  return (
    <section className="border-b border-border bg-surface/50 pt-28 md:pt-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl pb-14 md:pb-16 lg:pb-20">
          <SectionLabel>Contact</SectionLabel>
          <h1 className="mt-4 font-serif text-4xl font-light tracking-tight md:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            Let&apos;s connect
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-muted md:text-base">
            Questions about an order, sizing, or a custom piece? Reach our Accra
            studio — we&apos;re here to help with bespoke commissions, fittings,
            and everything in between.
          </p>
          <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.14em] text-muted">
            {STUDIO.name} · {STUDIO.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact-form">Send a message</Button>
            <Button href="#studio-map" variant="outline">
              View on map
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
