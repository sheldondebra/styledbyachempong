import { Button } from "@/components/ui/Button";

export function CollectionsCta() {
  return (
    <section className="border-t border-border bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-16 text-center lg:px-10 lg:py-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-background/60">
          Bespoke &amp; custom-made
        </p>
        <h2 className="mt-4 max-w-lg font-serif text-3xl font-light tracking-tight md:text-4xl">
          Can&apos;t find your piece?
        </h2>
        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-background/75">
          Every garment can be tailored to your measurements. Reach out for
          bespoke commissions and studio appointments.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            href="/contact"
            className="bg-background text-foreground hover:bg-background/90"
          >
            Contact studio
          </Button>
          <Button
            href="/shop"
            variant="outline"
            className="border-background/30 text-background hover:border-background hover:bg-background hover:text-foreground"
          >
            Shop all
          </Button>
        </div>
      </div>
    </section>
  );
}
