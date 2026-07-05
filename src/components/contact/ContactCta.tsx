import { Button } from "@/components/ui/Button";
import { getWhatsAppUrl } from "@/lib/contact";

export function ContactCta() {
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <section className="border-t border-border bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-16 text-center lg:px-10 lg:py-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-background/60">
          Prefer to chat?
        </p>
        <h2 className="mt-4 max-w-lg font-serif text-3xl font-light tracking-tight md:text-4xl">
          Book a studio appointment
        </h2>
        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-background/75">
          For fittings, bespoke commissions, or a same-day reply — message us
          directly on WhatsApp or explore the collection online.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {whatsAppUrl ? (
            <Button
              href={whatsAppUrl}
              className="bg-[#25D366] text-white hover:bg-[#20BD5A]"
            >
              Chat on WhatsApp
            </Button>
          ) : (
            <Button
              href="#contact-form"
              className="bg-background text-foreground hover:bg-background/90"
            >
              Send a message
            </Button>
          )}
          <Button
            href="/shop"
            variant="outline"
            className="border-background/30 text-background hover:border-background hover:bg-background hover:text-foreground"
          >
            Shop collection
          </Button>
        </div>
      </div>
    </section>
  );
}
