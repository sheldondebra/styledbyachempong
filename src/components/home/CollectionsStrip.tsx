import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

/** Homepage collection categories with authentic Adinkra symbols (Wikimedia Commons). */
const HOME_COLLECTION_CATEGORIES = [
  {
    slug: "tops",
    label: "Tops",
    symbol: "Duafe",
    icon: "/icons/adinkra/duafe.png",
    href: "/collections#tops",
  },
  {
    slug: "pants",
    label: "Pants",
    symbol: "Nkyinkyim",
    icon: "/icons/adinkra/nkyinkyim.svg",
    href: "/collections#pants",
  },
  {
    slug: "shirts",
    label: "Shirts",
    symbol: "Akoma",
    icon: "/icons/adinkra/akoma.png",
    href: "/shop?q=shirt",
  },
  {
    slug: "kaftans",
    label: "Kaftans",
    symbol: "Sankofa",
    icon: "/icons/adinkra/sankofa.svg",
    href: "/collections#kaftans",
  },
  {
    slug: "dresses",
    label: "Dresses",
    symbol: "Aya",
    icon: "/icons/adinkra/aya.png",
    href: "/shop?q=dress",
  },
  {
    slug: "two-piece",
    label: "2 Piece",
    symbol: "Mpatapo",
    icon: "/icons/adinkra/mpatapo.png",
    href: "/shop?q=2%20piece",
  },
  {
    slug: "others",
    label: "Others",
    symbol: "Gye Nyame",
    icon: "/icons/adinkra/gye-nyame.svg",
    href: "/shop",
  },
] as const;

function AdinkraIcon({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const isPng = src.endsWith(".png");

  return (
    <Image
      src={src}
      alt={alt}
      width={64}
      height={64}
      unoptimized={isPng}
      className={cn(
        "h-12 w-12 object-contain transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-14 sm:w-14",
        className
      )}
    />
  );
}

export function CollectionsStrip() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-surface/40 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <Reveal>
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-lg">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/30">
                  <Layers className="h-4 w-4 text-muted" strokeWidth={1.25} />
                </span>
                <SectionLabel>Collections</SectionLabel>
              </div>
              <h2 className="mt-4 font-serif text-2xl font-light tracking-tight md:text-3xl lg:text-[2.125rem]">
                Shop by{" "}
                <span className="relative inline-block">
                  Collection
                  <span
                    className="absolute -bottom-1 left-0 h-px w-full bg-foreground/25"
                    aria-hidden
                  />
                </span>
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                Curated silhouettes from our studio — each symbol reflects the
                heritage behind the piece.
              </p>
            </div>
            <Link
              href="/collections"
              className="group hidden shrink-0 items-center gap-2 border border-border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-all hover:border-foreground hover:bg-foreground hover:text-background sm:inline-flex"
            >
              View all
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 md:gap-x-5 lg:grid-cols-4 xl:grid-cols-7">
          {HOME_COLLECTION_CATEGORIES.map((category, index) => (
            <Reveal key={category.slug} delay={index * 0.05}>
              <Link
                href={category.href}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative">
                  <span
                    className="absolute inset-0 scale-90 rounded-full bg-foreground/0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:bg-foreground/[0.04]"
                    aria-hidden
                  />
                  <div
                    className={cn(
                      "relative flex h-[92px] w-[92px] items-center justify-center rounded-full",
                      "border border-border/80 bg-surface/20",
                      "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      "group-hover:border-foreground group-hover:bg-surface/50 group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]",
                      "sm:h-[100px] sm:w-[100px]"
                    )}
                  >
                    <AdinkraIcon
                      src={category.icon}
                      alt={`${category.symbol} Adinkra symbol for ${category.label}`}
                      className="group-hover:scale-[1.12] group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>

                <p className="mt-5 font-serif text-lg font-light tracking-tight transition-colors duration-300 group-hover:text-foreground md:text-xl">
                  {category.label}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-muted/0 transition-all duration-300 group-hover:text-muted/80">
                  {category.symbol}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Explore
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/collections"
            className="group inline-flex items-center gap-1.5 border border-border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:border-foreground hover:text-foreground"
          >
            View all collections
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
