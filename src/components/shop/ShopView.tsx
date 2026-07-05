"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LayoutGrid, SlidersHorizontal, X } from "lucide-react";
import { useCurrency } from "@/context/CurrencyContext";
import type { Product } from "@/lib/products";
import { FeaturedProductCard } from "@/components/shop/FeaturedProductCard";
import {
  ShopFilters,
  SORT_OPTIONS,
  applyShopFilters,
  countActiveFilters,
  sortProducts,
  type ShopFilterState,
  type SortOption,
} from "@/components/shop/ShopFilters";
import { cn } from "@/lib/utils";

type ShopViewProps = {
  products: Product[];
  initialCategory?: string;
  initialSaleOnly?: boolean;
  initialSearch?: string;
};

export function ShopView({
  products,
  initialCategory = "all",
  initialSaleOnly = false,
  initialSearch = "",
}: ShopViewProps) {
  const { currency, formatRange } = useCurrency();
  const priceBounds = useMemo(
    () => ({
      min: Math.min(...products.map((p) => p.price)),
      max: Math.max(...products.map((p) => p.price)),
    }),
    [products]
  );

  const [filters, setFilters] = useState<ShopFilterState>({
    search: initialSearch,
    category: initialCategory,
    priceMin: priceBounds.min,
    priceMax: priceBounds.max,
    saleOnly: initialSaleOnly,
    ratedOnly: false,
  });
  const [sort, setSort] = useState<SortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const list = applyShopFilters(products, filters);
    return sortProducts(list, sort);
  }, [products, filters, sort]);

  const activeCount = countActiveFilters(filters, priceBounds);

  function updateFilters(patch: Partial<ShopFilterState>) {
    setFilters((prev) => ({ ...prev, ...patch }));
  }

  function clearFilters() {
    setFilters({
      search: "",
      category: "all",
      priceMin: priceBounds.min,
      priceMax: priceBounds.max,
      saleOnly: false,
      ratedOnly: false,
    });
  }

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-6 pt-28 pb-12 lg:px-10 lg:pt-32 lg:pb-14">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
            Shop
          </p>
          <h1 className="mt-3 font-serif text-4xl font-light tracking-tight md:text-5xl lg:text-[3.25rem]">
            All Products
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/55">
            Bespoke and custom-made pieces — curated for the modern wardrobe.
            Prices shown in {currency}. Checkout is charged in GHS (₵).
          </p>
          <div className="mt-8 flex flex-wrap gap-6 text-[13px] text-white/50">
            <span>
              <span className="font-medium text-white">{products.length}</span>{" "}
              pieces
            </span>
            <span>
              <span className="font-medium text-white">
                {products.filter((p) => p.onSale).length}
              </span>{" "}
              on sale
            </span>
            <span>
              <span className="font-medium text-white">
                {formatRange(priceBounds.min, priceBounds.max)}
              </span>{" "}
              price range
            </span>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <div className="sticky top-16 z-40 border-b border-border bg-background/95 backdrop-blur-md lg:top-[72px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5 lg:px-10">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-border px-4 py-2 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors hover:border-foreground lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} />
            Filters
            {activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center bg-foreground px-1.5 text-[10px] text-background">
                {activeCount}
              </span>
            )}
          </button>

          <p className="text-[13px] text-muted">
            <span className="font-medium text-foreground">{filtered.length}</span>{" "}
            result{filtered.length !== 1 ? "s" : ""}
            {activeCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-3 text-[12px] uppercase tracking-[0.06em] text-foreground underline-offset-2 hover:underline"
              >
                Clear
              </button>
            )}
          </p>

          <div className="flex items-center gap-3">
            <LayoutGrid
              className="hidden h-4 w-4 text-muted sm:block"
              strokeWidth={1.5}
              aria-hidden
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              aria-label="Sort products"
              className="border border-border bg-background px-3 py-2 text-[12px] uppercase tracking-[0.06em] text-foreground outline-none transition-colors focus:border-foreground"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex gap-12 py-12 lg:py-16">
          {/* Desktop sidebar */}
          <ShopFilters
            filters={filters}
            priceBounds={priceBounds}
            activeCount={activeCount}
            onChange={updateFilters}
            onClear={clearFilters}
            className="hidden w-[260px] shrink-0 lg:block xl:w-[280px]"
          />

          {/* Grid */}
          <div className="min-w-0 flex-1">
            {filtered.length > 0 ? (
              <div className="grid items-stretch gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((product, index) => (
                  <FeaturedProductCard
                    key={product.id}
                    product={product}
                    priority={index < 6}
                    className="h-full"
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <p className="font-serif text-2xl font-light tracking-tight">
                  {filters.search ? "No pieces match your search" : "No pieces found"}
                </p>
                <p className="mt-3 max-w-sm text-[14px] text-muted">
                  {filters.search
                    ? "We can create something bespoke for you — tailored in our Accra studio."
                    : "Adjust your filters or browse the full collection."}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  {filters.search && (
                    <>
                      <Link
                        href="/bespoke"
                        className="bg-foreground px-7 py-3 text-[12px] font-medium uppercase tracking-[0.1em] text-background transition-opacity hover:opacity-90"
                      >
                        Explore bespoke
                      </Link>
                      <Link
                        href="/contact"
                        className="border border-border px-7 py-3 text-[12px] font-medium uppercase tracking-[0.1em] transition-colors hover:border-foreground"
                      >
                        Request a design
                      </Link>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={clearFilters}
                    className={cn(
                      "px-7 py-3 text-[12px] font-medium uppercase tracking-[0.1em] transition-opacity hover:opacity-90",
                      filters.search
                        ? "text-muted underline-offset-2 hover:underline"
                        : "bg-foreground text-background"
                    )}
                  >
                    Reset filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          mobileFiltersOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <button
          type="button"
          aria-label="Close filters"
          onClick={() => setMobileFiltersOpen(false)}
          className={cn(
            "absolute inset-0 bg-foreground/40 transition-opacity",
            mobileFiltersOpen ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute inset-y-0 left-0 flex w-full max-w-sm flex-col bg-background shadow-xl transition-transform duration-300",
            mobileFiltersOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <p className="text-[13px] font-medium uppercase tracking-[0.1em]">
              Filters
            </p>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Close"
              className="flex h-9 w-9 items-center justify-center border border-border"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 pb-6">
            <ShopFilters
              filters={filters}
              priceBounds={priceBounds}
              activeCount={activeCount}
              onChange={updateFilters}
              onClear={clearFilters}
            />
          </div>
          <div className="border-t border-border p-4">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full bg-foreground py-3 text-[12px] font-medium uppercase tracking-[0.1em] text-background"
            >
              Show {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
