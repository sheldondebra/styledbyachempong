"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  GitCompare,
  Loader2,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCompare } from "@/context/CompareContext";
import { useToast } from "@/context/ToastContext";
import { ProductListActions } from "@/components/shop/ProductListActions";
import { Button } from "@/components/ui/Button";
import {
  COMPARE_ROWS,
  cellsDiffer,
  getCompareRowCells,
  type CompareCell,
} from "@/lib/compare-rows";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

type CompareViewProps = {
  products: Product[];
};

function CompareAddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { success, error } = useToast();
  const [loading, setLoading] = useState(false);
  const soldOut = product.stockQuantity <= 0;

  async function handleAdd() {
    if (soldOut) return;
    setLoading(true);
    try {
      await addItem(product.id, 1);
      success(`Added ${product.name} to cart`);
    } catch {
      error("Could not add to cart");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={loading || soldOut}
      className="inline-flex h-10 w-full items-center justify-center gap-2 bg-foreground px-4 text-[11px] font-medium uppercase tracking-[0.1em] text-background transition-opacity hover:opacity-90 disabled:opacity-50"
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <>
          <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
          {soldOut ? "Sold out" : "Add to cart"}
        </>
      )}
    </button>
  );
}

function CompareCellValue({ cell }: { cell: CompareCell }) {
  return (
    <span
      className={cn(
        "text-[13px] leading-relaxed",
        cell.emphasis && "font-medium text-foreground",
        cell.muted && "text-muted",
        !cell.emphasis && !cell.muted && "text-foreground/90"
      )}
    >
      {cell.text}
    </span>
  );
}

export function CompareView({ products }: CompareViewProps) {
  const { ids, removeCompare, clearCompare, maxItems } = useCompare();

  const compared = useMemo(
    () =>
      ids
        .map((id) => products.find((product) => product.id === id))
        .filter((product): product is Product => Boolean(product)),
    [ids, products]
  );

  const emptySlots = maxItems - compared.length;
  const columnTemplate = `minmax(140px, 180px) repeat(${compared.length}, minmax(200px, 1fr))`;

  if (!compared.length) {
    return (
      <div className="mt-12 border border-border bg-surface/20 px-6 py-20 text-center md:px-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background">
          <GitCompare className="h-6 w-6 text-muted" strokeWidth={1.25} />
        </div>
        <p className="mt-6 font-serif text-2xl font-light tracking-tight md:text-3xl">
          Nothing to compare yet
        </p>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-muted">
          Add up to {maxItems} pieces using the compare icon on product cards or
          product pages, then see price, fit notes, and details side by side.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/shop">Browse shop</Button>
          <Button href="/sales" variant="outline">
            View sale
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-[13px] text-muted">
            Comparing{" "}
            <span className="font-medium text-foreground">{compared.length}</span>{" "}
            of {maxItems} pieces
          </p>
          {emptySlots > 0 && (
            <p className="mt-1 text-[12px] text-muted">
              {emptySlots} slot{emptySlots === 1 ? "" : "s"} remaining — add
              more from the shop
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button href="/shop" variant="outline" size="sm">
            Add more
          </Button>
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex h-9 items-center gap-1.5 border border-border px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:border-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            Clear all
          </button>
        </div>
      </div>

      <div className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:thin]">
        <div className="min-w-[720px]">
          <div
            className="grid border-b border-border"
            style={{ gridTemplateColumns: columnTemplate }}
          >
            <div className="bg-surface/30 p-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Products
              </p>
            </div>
            {compared.map((product) => (
              <div
                key={product.id}
                className="border-l border-border bg-background p-4"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-surface">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="220px"
                  />
                  <ProductListActions
                    productId={product.id}
                    productName={product.name}
                    variant="overlay"
                    className="!absolute !right-2 !top-2 !flex-row gap-1.5"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      href={`/shop/${product.slug}`}
                      className="font-serif text-lg font-light leading-snug tracking-tight transition-opacity hover:opacity-70"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.1em] text-muted">
                      {product.category}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCompare(product.id)}
                    aria-label={`Remove ${product.name} from compare`}
                    className="shrink-0 p-1 text-muted transition-colors hover:text-foreground"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
                <div className="mt-4 space-y-2">
                  <CompareAddToCart product={product} />
                  <Link
                    href={`/shop/${product.slug}`}
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 border border-border text-[11px] font-medium uppercase tracking-[0.08em] transition-colors hover:border-foreground"
                  >
                    View details
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {COMPARE_ROWS.map((row) => {
            const cells = getCompareRowCells(row, compared);
            const differs = cellsDiffer(cells);

            return (
              <div
                key={row.id}
                className="grid border-b border-border"
                style={{ gridTemplateColumns: columnTemplate }}
              >
                <div className="flex items-start bg-surface/30 p-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                      {row.label}
                    </p>
                    {differs && (
                      <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-foreground/50">
                        Differs
                      </p>
                    )}
                  </div>
                </div>
                {cells.map((cell, index) => (
                  <div
                    key={`${row.id}-${compared[index]?.id ?? index}`}
                    className={cn(
                      "border-l border-border p-4",
                      differs && "bg-surface/15"
                    )}
                  >
                    <CompareCellValue cell={cell} />
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {emptySlots > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: emptySlots }).map((_, index) => (
            <Link
              key={index}
              href="/shop"
              className="flex min-h-[120px] flex-col items-center justify-center border border-dashed border-border bg-surface/10 px-6 py-8 text-center transition-colors hover:border-foreground hover:bg-surface/25"
            >
              <Plus className="h-5 w-5 text-muted" strokeWidth={1.5} />
              <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.1em] text-muted">
                Add product {compared.length + index + 1}
              </p>
            </Link>
          ))}
        </div>
      )}

      <div className="border border-border bg-foreground px-6 py-8 text-background md:flex md:items-center md:justify-between md:gap-8 md:px-10">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
            Can&apos;t decide?
          </p>
          <p className="mt-2 font-serif text-xl font-light md:text-2xl">
            Commission a bespoke piece tailored to you
          </p>
          <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-white/70">
            Acheampong designs and sews one-of-one garments in our Accra studio
            — perfect when you want something truly yours.
          </p>
        </div>
        <Button
          href="/bespoke"
          className="mt-6 shrink-0 bg-background text-foreground hover:bg-background/90 md:mt-0"
        >
          Explore bespoke
        </Button>
      </div>
    </div>
  );
}
