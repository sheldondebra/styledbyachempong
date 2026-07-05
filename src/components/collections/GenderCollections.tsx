import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GENDER_COLLECTIONS } from "@/lib/collections";

export function GenderCollections() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>For every wardrobe</SectionLabel>
            <h2 className="mt-3 font-serif text-2xl font-light tracking-tight md:text-3xl">
              Women &amp; Men
            </h2>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
          {GENDER_COLLECTIONS.map((collection, index) => (
            <Link key={collection.label} href={collection.href} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Image
                  src={collection.image}
                  alt={collection.label}
                  fill
                  className="object-cover transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="relative z-10 -mt-8 mx-4 border border-border bg-background px-5 py-5 transition-colors duration-300 group-hover:border-foreground/25 md:mx-6 md:px-6 md:py-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                      0{index + 1} · {collection.label}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight md:text-[1.75rem]">
                      {collection.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
                      {collection.description}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-border transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>
                <span
                  className="mt-5 block h-px w-0 bg-foreground transition-all duration-500 ease-out group-hover:w-full"
                  aria-hidden
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
