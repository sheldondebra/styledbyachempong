import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { getWhatsAppUrl } from "@/lib/contact";
import { DESIGNER } from "@/lib/bespoke";
import { BRAND_IMAGES } from "@/lib/constants";

export function BespokeCta() {
  const whatsAppUrl = getWhatsAppUrl(
    `Hi ${DESIGNER.studio}, I'd like to discuss a bespoke design with ${DESIGNER.name}.`
  );

  return (
    <section className="relative overflow-hidden border-t border-border">
      <div className="absolute inset-0">
        <Image
          src={BRAND_IMAGES.hero}
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden
        />
        <div className="absolute inset-0 bg-foreground/88" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-20 text-center text-background lg:px-10 lg:py-24">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-background/55">
          Your piece awaits
        </p>
        <h2 className="mt-5 max-w-2xl font-serif text-4xl font-light tracking-tight md:text-5xl">
          Let {DESIGNER.name} bring your vision to life
        </h2>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-background/72">
          One designer. One studio. One garment made entirely for you — from the
          first sketch to the final stitch.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {whatsAppUrl ? (
            <Button
              href={whatsAppUrl}
              className="bg-[#25D366] text-white hover:bg-[#20BD5A]"
            >
              WhatsApp the designer
            </Button>
          ) : (
            <Button
              href="#request-design"
              className="bg-background text-foreground hover:bg-background/90"
            >
              Start a commission
            </Button>
          )}
          <Button
            href="/shop"
            variant="outline"
            className="border-background/35 text-background hover:border-background hover:bg-background hover:text-foreground"
          >
            Shop ready-to-wear
          </Button>
        </div>
      </div>
    </section>
  );
}
