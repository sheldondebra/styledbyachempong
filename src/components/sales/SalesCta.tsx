import { Button } from "@/components/ui/Button";

export function SalesCta() {
  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-16 text-center lg:px-10 lg:py-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-background/55">
          Can&apos;t find your size?
        </p>
        <h2 className="mt-4 max-w-lg font-serif text-3xl font-light tracking-tight md:text-4xl">
          Every piece can be made bespoke
        </h2>
        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-background/72">
          Sale or not — Acheampong designs and sews custom garments to your
          measurements at the Accra studio.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            href="/bespoke"
            className="bg-background text-foreground hover:bg-background/90"
          >
            Explore bespoke
          </Button>
          <Button
            href="/contact"
            variant="outline"
            className="border-background/35 text-background hover:border-background hover:bg-background hover:text-foreground"
          >
            Contact studio
          </Button>
        </div>
      </div>
    </section>
  );
}
