import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BRAND_IMAGES } from "@/lib/constants";

type CollectionsHeroProps = {
  productCount: number;
  categoryCount: number;
};

export function CollectionsHero({
  productCount,
  categoryCount,
}: CollectionsHeroProps) {
  return (
    <section className="border-b border-border bg-surface/50 pt-28 md:pt-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16 xl:gap-20">
          <div className="max-w-xl pb-14 lg:pb-20">
            <SectionLabel>Curated</SectionLabel>
            <h1 className="mt-4 font-serif text-4xl font-light tracking-tight md:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Collections
            </h1>
            <p className="mt-5 text-[15px] leading-relaxed text-muted md:text-base">
              Seasonal edits and signature lines from Acheampong Clothings —
              each piece custom-made with intention in our Accra studio.
            </p>
            <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.14em] text-muted">
              {categoryCount} categories · {productCount} pieces
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/shop">Shop all</Button>
              <Button href="/sales" variant="outline">
                View sale
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden bg-surface lg:aspect-[5/6]">
            <Image
              src={BRAND_IMAGES.hero}
              alt="Styled by Acheampong collection editorial"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 border border-white/25 bg-background/10 p-4 backdrop-blur-md md:bottom-8 md:left-8 md:p-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/75">
                Featured
              </p>
              <p className="mt-1 font-serif text-xl font-light text-white md:text-2xl">
                Evening Edit · AW25
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
