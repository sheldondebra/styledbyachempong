import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BRAND_IMAGES } from "@/lib/constants";
import { DESIGNER } from "@/lib/bespoke";

export function BespokeEditorial() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SectionLabel>Meet the designer</SectionLabel>
            <blockquote className="mt-5 font-serif text-2xl font-light leading-snug tracking-tight md:text-3xl lg:text-[2rem]">
              &ldquo;{DESIGNER.quote}&rdquo;
            </blockquote>
            <p className="mt-6 text-[14px] leading-relaxed text-muted">
              {DESIGNER.bio}
            </p>
            <p className="mt-6 text-[13px] font-medium">
              — {DESIGNER.name}, {DESIGNER.title}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-12 lg:gap-5">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface sm:col-span-2 lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={BRAND_IMAGES.editorialMen}
                alt={`${DESIGNER.name} at the studio`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-surface lg:col-span-5 lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={BRAND_IMAGES.trousers}
                alt="Bespoke hand-finished detail"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 28vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/70">
                  Accra studio
                </p>
                <p className="mt-1 font-serif text-xl font-light text-white">
                  Sketch · Cut · Sew
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
