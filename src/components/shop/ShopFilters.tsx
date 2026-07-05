"use client";

import { Search, Star, X } from "lucide-react";
import { COLLECTION_CATEGORIES } from "@/lib/constants";
import { matchesProductSearch } from "@/lib/search";
import { useCurrency } from "@/context/CurrencyContext";
import { cn } from "@/lib/utils";

export type SortOption = "featured" | "price-asc" | "price-desc" | "name";

export type ShopFilterState = {
  search: string;
  category: string;
  priceMin: number;
  priceMax: number;
  saleOnly: boolean;
  ratedOnly: boolean;
};

type ShopFiltersProps = {
  filters: ShopFilterState;
  priceBounds: { min: number; max: number };
  activeCount: number;
  onChange: (patch: Partial<ShopFilterState>) => void;
  onClear: () => void;
  className?: string;
};

const CATEGORY_OPTIONS = [
  { slug: "all", label: "All" },
  { slug: "women", label: "Women" },
  { slug: "men", label: "Men" },
];

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border py-5 last:border-b-0">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
        {title}
      </p>
      {children}
    </div>
  );
}

function PriceSlider({
  min,
  max,
  valueMin,
  valueMax,
  onChange,
}: {
  min: number;
  max: number;
  valueMin: number;
  valueMax: number;
  onChange: (min: number, max: number) => void;
}) {
  const { formatAmount } = useCurrency();
  const step = 50;

  const range = max - min || 1;
  const leftPct = ((valueMin - min) / range) * 100;
  const rightPct = 100 - ((valueMax - min) / range) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-[13px] tabular-nums">
        <span>{formatAmount(valueMin)}</span>
        <span className="text-muted">—</span>
        <span>{formatAmount(valueMax)}</span>
      </div>

      <div className="relative h-6">
        <div className="absolute top-1/2 h-px w-full -translate-y-1/2 bg-border" />
        <div
          className="absolute top-1/2 h-px -translate-y-1/2 bg-foreground"
          style={{
            left: `${leftPct}%`,
            right: `${rightPct}%`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={valueMin}
          onChange={(e) => {
            const next = Math.min(Number(e.target.value), valueMax - step);
            onChange(next, valueMax);
          }}
          aria-label="Minimum price"
          className="pointer-events-none absolute inset-0 z-20 h-6 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-foreground [&::-webkit-slider-thumb]:bg-background"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={valueMax}
          onChange={(e) => {
            const next = Math.max(Number(e.target.value), valueMin + step);
            onChange(valueMin, next);
          }}
          aria-label="Maximum price"
          className="pointer-events-none absolute inset-0 z-30 h-6 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-foreground [&::-webkit-slider-thumb]:bg-background"
        />
      </div>
    </div>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-3">
      <span>
        <span className="block text-[13px]">{label}</span>
        {description && (
          <span className="mt-0.5 block text-[12px] text-muted">{description}</span>
        )}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative mt-0.5 h-5 w-9 shrink-0 transition-colors",
          checked ? "bg-foreground" : "bg-border"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-4 w-4 bg-background transition-transform",
            checked ? "translate-x-4" : "translate-x-0.5"
          )}
        />
      </button>
    </label>
  );
}

export function ShopFilters({
  filters,
  priceBounds,
  activeCount,
  onChange,
  onClear,
  className,
}: ShopFiltersProps) {
  return (
    <aside className={cn("flex flex-col", className)}>
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <p className="text-[13px] font-medium">Filters</p>
          {activeCount > 0 && (
            <p className="mt-0.5 text-[12px] text-muted">
              {activeCount} active
            </p>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 text-[12px] text-muted transition-colors hover:text-foreground"
          >
            <X className="h-3 w-3" strokeWidth={1.5} />
            Clear all
          </button>
        )}
      </div>

      <FilterSection title="Search">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            strokeWidth={1.5}
          />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Search pieces..."
            className="w-full border border-border bg-background py-2.5 pl-10 pr-3 text-[14px] outline-none transition-colors placeholder:text-muted focus:border-foreground"
          />
        </div>
      </FilterSection>

      <FilterSection title="Price">
        <PriceSlider
          min={priceBounds.min}
          max={priceBounds.max}
          valueMin={filters.priceMin}
          valueMax={filters.priceMax}
          onChange={(priceMin, priceMax) => onChange({ priceMin, priceMax })}
        />
      </FilterSection>

      <FilterSection title="Category">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_OPTIONS.map((opt) => (
            <button
              key={opt.slug}
              type="button"
              onClick={() => onChange({ category: opt.slug })}
              className={cn(
                "px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] transition-all",
                filters.category === opt.slug
                  ? "bg-foreground text-background"
                  : "border border-border text-muted hover:border-foreground hover:text-foreground"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Collection">
        <div className="flex flex-wrap gap-2">
          {COLLECTION_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() =>
                onChange({
                  category:
                    filters.category === cat.slug ? "all" : cat.slug,
                })
              }
              className={cn(
                "px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] transition-all",
                filters.category === cat.slug
                  ? "bg-foreground text-background"
                  : "border border-border text-muted hover:border-foreground hover:text-foreground"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Options">
        <div className="space-y-4">
          <Toggle
            label="On sale only"
            description="Show discounted pieces"
            checked={filters.saleOnly}
            onChange={(saleOnly) => onChange({ saleOnly })}
          />
          <Toggle
            label="Top rated"
            description="4★ and above"
            checked={filters.ratedOnly}
            onChange={(ratedOnly) => onChange({ ratedOnly })}
          />
        </div>
      </FilterSection>

      <div className="mt-2 flex items-center gap-1.5 text-[12px] text-muted">
        <Star className="h-3 w-3" strokeWidth={1.5} />
        <span>Rated items appear first when sorting by Featured</span>
      </div>
    </aside>
  );
}

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name A–Z" },
];

export function matchesCategory(product: { category: string }, filter: string) {
  if (filter === "all") return true;
  if (filter === "women")
    return (
      product.category.toLowerCase().includes("ladies") ||
      product.category.toLowerCase().includes("women")
    );
  if (filter === "men") return product.category.toLowerCase().includes("men");
  return true;
}

export function applyShopFilters<
  T extends {
    name: string;
    slug: string;
    price: number;
    onSale: boolean;
    rating: number;
    category: string;
    description?: string;
  },
>(products: T[], filters: ShopFilterState): T[] {
  return products.filter((p) => {
    if (filters.search && !matchesProductSearch(p, filters.search)) {
      return false;
    }
    if (p.price < filters.priceMin || p.price > filters.priceMax) return false;
    if (filters.saleOnly && !p.onSale) return false;
    if (filters.ratedOnly && p.rating < 4) return false;
    if (!matchesCategory(p, filters.category)) return false;
    return true;
  });
}

export function sortProducts<
  T extends { price: number; name: string; rating: number },
>(products: T[], sort: SortOption): T[] {
  const copy = [...products];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return copy.sort((a, b) => b.rating - a.rating);
  }
}

export function countActiveFilters(
  filters: ShopFilterState,
  priceBounds: { min: number; max: number }
) {
  let count = 0;
  if (filters.search) count++;
  if (filters.category !== "all") count++;
  if (filters.saleOnly) count++;
  if (filters.ratedOnly) count++;
  if (filters.priceMin > priceBounds.min || filters.priceMax < priceBounds.max)
    count++;
  return count;
}
