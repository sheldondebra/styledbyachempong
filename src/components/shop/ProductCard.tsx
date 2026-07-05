"use client";

import Link from "next/link";
import { ProductImage } from "@/components/ui/ProductImage";
import { ProductPriceBlock } from "@/components/ui/ProductPrice";
import { ProductCardActions } from "@/components/shop/ProductCardActions";
import { ProductCardBadges } from "@/components/shop/ProductCardBadges";
import { ProductListActions } from "@/components/shop/ProductListActions";
import { getProductBadges } from "@/lib/product-badges";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export type ProductCardProps = {
  product: Product;
  className?: string;
  priority?: boolean;
};

export function ProductCard({
  product,
  className,
  priority = false,
}: ProductCardProps) {
  const badges = getProductBadges(product);
  const soldOut = product.stockQuantity <= 0;

  return (
    <article className={cn("flex h-full flex-col", className)}>
      <Link
        href={`/shop/${product.slug}`}
        className="group/image relative block aspect-[3/4] shrink-0 overflow-hidden bg-surface"
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className={cn(
            "object-cover transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/image:scale-[1.04]",
            soldOut && "opacity-70"
          )}
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 300px"
        />

        <ProductCardBadges badges={badges} />
        <ProductListActions productId={product.id} productName={product.name} />
      </Link>

      <div className="relative z-10 -mt-6 flex min-h-[148px] flex-1 flex-col border border-border bg-background px-4 pb-4 pt-3.5">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/shop/${product.slug}`}
            className="min-w-0 flex-1 transition-opacity hover:opacity-70"
          >
            <h3 className="line-clamp-2 font-serif text-[15px] font-medium leading-snug tracking-tight">
              {product.name}
            </h3>
            {product.category ? (
              <p className="mt-1 text-[11px] uppercase tracking-[0.1em] text-muted">
                {product.category}
              </p>
            ) : null}
          </Link>

          <div className="shrink-0 text-right">
            <ProductPriceBlock
              price={product.price}
              regularPrice={product.regularPrice}
              onSale={product.onSale}
            />
          </div>
        </div>

        <ProductCardActions
          productId={product.id}
          disabled={soldOut}
          className="mt-auto pt-4"
        />
      </div>
    </article>
  );
}
