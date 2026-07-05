import { Reveal } from "@/components/ui/Reveal";

const PRESS = ["Vogue", "GQ", "Elle", "Harper's Bazaar"];

export function PressQuote() {
  return (
    <section className="border-y border-border bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <Reveal>
          <blockquote className="font-serif text-2xl font-light leading-[1.4] tracking-tight md:text-3xl">
            &ldquo;Acheampong Clothings is redefining modern fashion with pieces
            that feel both timeless and unmistakably contemporary.&rdquo;
          </blockquote>
          <cite className="mt-6 block text-[12px] font-medium uppercase tracking-[0.12em] text-muted not-italic">
            — Vogue
          </cite>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {PRESS.map((name) => (
              <span
                key={name}
                className="text-[13px] font-medium uppercase tracking-[0.15em] text-muted/50"
              >
                {name}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
