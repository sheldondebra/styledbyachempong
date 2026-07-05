import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BESPOKE_GALLERY } from "@/lib/bespoke";

export function BespokeGallery() {
  const [featured, ...rest] = BESPOKE_GALLERY;

  return (
    <section id="portfolio" className="border-b border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-10 max-w-lg">
          <SectionLabel className="!text-background/50">Portfolio</SectionLabel>
          <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
            Recent bespoke work
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-background/65">
            A glimpse of pieces designed, cut, and sewn in the Accra studio —
            each one made for a single client.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <figure className="group relative aspect-[4/5] overflow-hidden bg-background/10 lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
            <Image
              src={featured.src}
              alt={featured.alt}
              fill
              className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <figcaption className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/65">
                Featured
              </p>
              <p className="mt-1 font-serif text-2xl font-light text-white">
                {featured.caption}
              </p>
            </figcaption>
          </figure>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-5">
            {rest.map((item) => (
              <figure
                key={item.src}
                className="group relative aspect-[16/10] overflow-hidden bg-background/10 lg:aspect-[16/11]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 33vw, 42vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <figcaption className="absolute bottom-4 left-4 right-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-white/80">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
