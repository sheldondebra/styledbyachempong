import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BRAND_IMAGES } from "@/lib/constants";

export function CurvedBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[480px] lg:min-h-[560px]">
        <Image
          src={BRAND_IMAGES.tops}
          alt="Sequin embellished dress — Styled by Acheampong"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative mx-auto flex min-h-[480px] max-w-7xl items-center px-6 lg:min-h-[560px] lg:px-10">
          <Reveal>
            <div className="max-w-lg">
              <SectionLabel className="text-white/60">New Arrivals</SectionLabel>
              <h2 className="mt-4 font-serif text-3xl font-light leading-snug text-white md:text-5xl">
                Discover the latest collection
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">
                Fresh pieces crafted with precision and purpose for the season
                ahead.
              </p>
              <div className="mt-8">
                <Button href="/shop" className="bg-white text-foreground hover:bg-white/90">
                  Shop Latest
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
