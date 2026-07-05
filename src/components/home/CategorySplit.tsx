import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BRAND_IMAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const categories = [
  {
    label: "Women",
    title: "Elegance redefined",
    description: "Statement pieces and refined silhouettes for every occasion.",
    href: "/shop?category=women",
    image: BRAND_IMAGES.hero,
    objectPosition: "68% 22%",
  },
  {
    label: "Men",
    title: "Crafted with finesse",
    description: "Tailored essentials with bold, modern proportions.",
    href: "/shop?category=men",
    image: BRAND_IMAGES.editorialMen,
    objectPosition: "62% center",
  },
] as const;

export function CategorySplit() {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 pt-14 lg:px-10 lg:pt-16">
        <Reveal>
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Shop by category</SectionLabel>
              <h2 className="mt-3 font-serif text-2xl font-light tracking-tight md:text-3xl lg:text-4xl">
                Curated for every style
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.1em] text-muted transition-colors hover:text-foreground"
            >
              Explore all
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-7xl border-t border-border lg:grid-cols-2">
        {categories.map((cat, index) => (
          <Reveal key={cat.label} delay={index * 0.08}>
            <Link
              href={cat.href}
              className={cn(
                "group relative block min-h-[420px] overflow-hidden sm:min-h-[480px] lg:min-h-[560px]",
                index === 0 && "border-b border-border lg:border-b-0 lg:border-r"
              )}
            >
              <Image
                src={cat.image}
                alt={`${cat.label} — Styled by Acheampong`}
                fill
                className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                style={{ objectPosition: cat.objectPosition }}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 transition-colors duration-500 group-hover:from-black/90" />

              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10 lg:p-12">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
                  {cat.label}
                </p>
                <h3 className="mt-3 max-w-sm font-serif text-3xl font-light leading-tight tracking-tight text-white md:text-4xl">
                  {cat.title}
                </h3>
                <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/70">
                  {cat.description}
                </p>

                <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-all duration-300 group-hover:gap-3">
                  Shop {cat.label.toLowerCase()}
                  <span className="flex h-8 w-8 items-center justify-center border border-white/30 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-foreground">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
