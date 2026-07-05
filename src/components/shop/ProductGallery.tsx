"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductImage } from "@/components/ui/ProductImage";
import { cn } from "@/lib/utils";

type ProductGalleryProps = {
  images: string[];
  name: string;
  onSale?: boolean;
};

export function ProductGallery({ images, name, onSale }: ProductGalleryProps) {
  const [active, setActive] = useState(0);

  const hasMultiple = images.length > 1;
  const safeActive = Math.min(active, Math.max(images.length - 1, 0));

  function goTo(index: number) {
    setActive((index + images.length) % images.length);
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-[3/4] overflow-hidden bg-surface">
        {images.map((src, index) => (
          <div
            key={src}
            className={cn(
              "absolute inset-0 transition-opacity duration-500 ease-out",
              index === safeActive ? "opacity-100" : "opacity-0"
            )}
            aria-hidden={index !== safeActive}
          >
            <ProductImage
              src={src}
              alt={`${name} — photo ${index + 1}`}
              fill
              priority={index === 0}
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        ))}

        {onSale && (
          <span className="absolute left-4 top-4 z-10 bg-background/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur-sm">
            Sale
          </span>
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => goTo(safeActive - 1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-border bg-background/90 text-foreground backdrop-blur-sm transition-colors hover:bg-background"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => goTo(safeActive + 1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-border bg-background/90 text-foreground backdrop-blur-sm transition-colors hover:bg-background"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <span className="absolute bottom-4 right-4 z-10 bg-background/90 px-2.5 py-1.5 text-[10px] tabular-nums tracking-[0.08em] backdrop-blur-sm">
              {safeActive + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {hasMultiple && (
        <>
          <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {images.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === safeActive}
                className={cn(
                  "relative h-20 w-16 shrink-0 overflow-hidden border bg-surface transition-all",
                  index === safeActive
                    ? "border-foreground ring-1 ring-foreground"
                    : "border-border opacity-70 hover:opacity-100"
                )}
              >
                <ProductImage
                  src={src}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </button>
            ))}
          </div>

          <div className="flex justify-center gap-1.5">
            {images.map((src, index) => (
              <button
                key={`dot-${src}`}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Go to photo ${index + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  index === safeActive
                    ? "w-6 bg-foreground"
                    : "w-1.5 bg-border hover:bg-muted"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
