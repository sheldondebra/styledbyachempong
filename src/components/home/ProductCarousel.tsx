"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FeaturedProductCard } from "@/components/shop/FeaturedProductCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

type ProductCarouselProps = {
  products: Product[];
};

export function ProductCarousel({ products }: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  function updateScrollState() {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [products.length]);

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  }

  return (
    <section className="section-padding mx-auto max-w-7xl px-6 lg:px-10">
      <Reveal>
        <div className="flex items-end justify-between gap-6 border-b border-border pb-8">
          <div>
            <SectionLabel>Featured</SectionLabel>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
              Must-have pieces
            </h2>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Previous products"
              className={cn(
                "flex h-10 w-10 items-center justify-center border transition-colors",
                canScrollLeft
                  ? "border-border hover:border-foreground"
                  : "cursor-not-allowed border-border/50 text-muted/40"
              )}
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Next products"
              className={cn(
                "flex h-10 w-10 items-center justify-center border transition-colors",
                canScrollRight
                  ? "border-border hover:border-foreground"
                  : "cursor-not-allowed border-border/50 text-muted/40"
              )}
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </Reveal>

      <div className="relative mt-10">
        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="flex items-stretch gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="flex w-[72vw] max-w-[300px] shrink-0 snap-start sm:w-[280px] lg:w-[300px]"
            >
              <FeaturedProductCard product={product} className="h-full w-full" />
            </div>
          ))}
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent"
          aria-hidden
        />
      </div>

      <Reveal>
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button href="/shop" variant="outline">
            View All Products
          </Button>
          <Button href="/cart" variant="ghost" className="normal-case tracking-normal">
            View cart →
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
