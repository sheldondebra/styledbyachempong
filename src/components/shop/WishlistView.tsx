"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { useWishlist } from "@/context/WishlistContext";
import type { Product } from "@/lib/products";

type WishlistViewProps = {
  products: Product[];
};

export function WishlistView({ products }: WishlistViewProps) {
  const { ids, toggleFavorite } = useWishlist();

  const favorites = useMemo(
    () =>
      ids
        .map((id) => products.find((product) => product.id === id))
        .filter((product): product is Product => Boolean(product)),
    [ids, products]
  );

  if (!favorites.length) {
    return (
      <div className="mt-12 border border-border bg-surface/30 px-6 py-16 text-center">
        <p className="font-serif text-2xl font-light">No favorites yet</p>
        <p className="mt-3 text-[14px] text-muted">
          Tap the heart on any product card to save it here.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex bg-foreground px-6 py-3 text-[12px] font-medium uppercase tracking-[0.1em] text-background"
        >
          Browse shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-12 grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {favorites.map((product) => (
        <div key={product.id} className="relative">
          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            className="absolute right-3 top-3 z-20 border border-border bg-background px-2 py-1 text-[10px] font-medium uppercase tracking-[0.1em] transition-colors hover:border-foreground"
          >
            Remove
          </button>
          <ProductCard product={product} className="h-full" />
        </div>
      ))}
    </div>
  );
}
