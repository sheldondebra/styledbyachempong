import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { COLLECTION_CATEGORIES } from "@/lib/collections";

export function CategoryCollectionGrid() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel>Shop by category</SectionLabel>
            <h2 className="mt-3 font-serif text-2xl font-light tracking-tight md:text-3xl">
              Find your silhouette
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
          >
            Browse all products
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4 lg:gap-6">
          {COLLECTION_CATEGORIES.map((category, index) => (
              <Link
                key={category.slug}
                id={`collection-${category.slug}`}
                href={category.href}
                className="group relative block scroll-mt-28 overflow-hidden bg-surface"
              >
                <div className="relative aspect-[3/4]">
                  <Image
                    src={category.image}
                    alt={category.label}
                    fill
                    className="object-cover transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition-colors duration-500 group-hover:from-black/85" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <div className="mb-3 flex h-9 w-9 items-center justify-center border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-foreground">
                        <CategoryIcon type={category.slug} className="h-4 w-4" />
                      </div>
                      <p className="font-serif text-xl font-light text-white md:text-2xl">
                        {category.label}
                      </p>
                    </div>
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/30 text-white opacity-0 transition-all group-hover:opacity-100 group-hover:border-white group-hover:bg-white group-hover:text-foreground"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                  <span
                    className="mt-4 block h-px w-0 bg-white/80 transition-all duration-500 ease-out group-hover:w-full"
                    aria-hidden
                  />
                </div>

                <span className="absolute left-4 top-4 text-[10px] font-medium tabular-nums tracking-[0.14em] text-white/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
