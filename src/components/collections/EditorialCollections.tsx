import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EDITORIAL_COLLECTIONS } from "@/lib/collections";
import { cn } from "@/lib/utils";

export function EditorialCollections() {
  const [featured, ...rest] = EDITORIAL_COLLECTIONS;

  return (
    <section className="bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-10 max-w-lg">
          <SectionLabel>Seasonal edits</SectionLabel>
          <h2 className="mt-3 font-serif text-2xl font-light tracking-tight md:text-3xl">
            Editorial collections
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Limited runs and lookbook-led drops — explore the stories behind each
            line.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <EditorialCard collection={featured} className="lg:col-span-7 lg:row-span-2" large />

          {rest.map((collection) => (
            <EditorialCard
              key={collection.slug}
              collection={collection}
              className="lg:col-span-5"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function EditorialCard({
  collection,
  className,
  large = false,
}: {
  collection: (typeof EDITORIAL_COLLECTIONS)[number];
  className?: string;
  large?: boolean;
}) {
  return (
    <Link
      href={collection.href}
      className={cn(
        "group relative block overflow-hidden bg-surface",
        large ? "aspect-[4/5] lg:aspect-auto lg:min-h-[520px]" : "aspect-[16/10] lg:aspect-[16/11]",
        className
      )}
    >
      <Image
        src={collection.image}
        alt={collection.name}
        fill
        className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        sizes={large ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/5 transition-opacity duration-500 group-hover:from-black/90" />

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/70">
          {collection.season}
        </p>
        <h3
          className={cn(
            "mt-2 font-serif font-light text-white",
            large ? "text-3xl md:text-4xl" : "text-2xl md:text-[1.75rem]"
          )}
        >
          {collection.name}
        </h3>
        <p
          className={cn(
            "mt-2 max-w-md text-[13px] leading-relaxed text-white/75",
            !large && "line-clamp-2"
          )}
        >
          {collection.description}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-white/80 transition-colors group-hover:text-white">
          Explore collection
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
