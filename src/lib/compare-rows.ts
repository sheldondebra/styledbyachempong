import type { Product } from "@/lib/products";
import { getDiscountPercent } from "@/lib/sales";
import { getProductBadges } from "@/lib/product-badges";
import { getProductShopCategory } from "@/lib/products";

export type CompareCell = {
  text: string;
  emphasis?: boolean;
  muted?: boolean;
};

export type CompareRowDef = {
  id: string;
  label: string;
  getCells: (products: Product[]) => CompareCell[];
};

function stockLabel(product: Product): CompareCell {
  if (product.stockQuantity <= 0) {
    return { text: "Sold out", muted: true };
  }
  if (product.stockQuantity <= 3) {
    return { text: `Low stock (${product.stockQuantity} left)`, emphasis: true };
  }
  return { text: "In stock", emphasis: true };
}

function ratingLabel(product: Product): CompareCell {
  if (product.rating <= 0) {
    return { text: "No reviews yet", muted: true };
  }
  return {
    text: `${product.rating.toFixed(1)} ★ · ${product.reviewCount} review${product.reviewCount === 1 ? "" : "s"}`,
    emphasis: true,
  };
}

function badgesLabel(product: Product): CompareCell {
  const badges = getProductBadges(product);
  if (!badges.length) return { text: "—", muted: true };
  return { text: badges.map((b) => b.label).join(", "), emphasis: true };
}

function savingsLabel(product: Product): CompareCell {
  if (!product.onSale) return { text: "—", muted: true };
  const saved = Math.max(0, (product.regularPrice ?? product.price) - product.price);
  const pct = getDiscountPercent(product.regularPrice ?? product.price, product.price);
  if (saved <= 0) return { text: "On sale", emphasis: true };
  return {
    text: pct > 0 ? `Save ${pct}% (₵${saved.toLocaleString("en-GH")})` : `Save ₵${saved.toLocaleString("en-GH")}`,
    emphasis: true,
  };
}

export const COMPARE_ROWS: CompareRowDef[] = [
  {
    id: "price",
    label: "Price",
    getCells: (products) =>
      products.map((p) => ({
        text: p.onSale
          ? `₵${p.price.toLocaleString("en-GH")} (was ₵${(p.regularPrice ?? p.price).toLocaleString("en-GH")})`
          : `₵${p.price.toLocaleString("en-GH")}`,
        emphasis: true,
      })),
  },
  {
    id: "savings",
    label: "Savings",
    getCells: (products) => products.map(savingsLabel),
  },
  {
    id: "category",
    label: "Category",
    getCells: (products) =>
      products.map((p) => ({
        text: p.category,
        emphasis: true,
      })),
  },
  {
    id: "collection",
    label: "Shop collection",
    getCells: (products) =>
      products.map((p) => {
        const cat = getProductShopCategory(p);
        return {
          text: cat === "women" ? "Women" : cat === "men" ? "Men" : "All",
        };
      }),
  },
  {
    id: "availability",
    label: "Availability",
    getCells: (products) => products.map(stockLabel),
  },
  {
    id: "rating",
    label: "Rating",
    getCells: (products) => products.map(ratingLabel),
  },
  {
    id: "labels",
    label: "Labels",
    getCells: (products) => products.map(badgesLabel),
  },
  {
    id: "featured",
    label: "Featured piece",
    getCells: (products) =>
      products.map((p) => ({
        text: p.featured ? "Yes" : "No",
        emphasis: p.featured,
        muted: !p.featured,
      })),
  },
  {
    id: "delivery",
    label: "Delivery",
    getCells: (products) =>
      products.map(() => ({
        text: "Free on 3+ items worldwide",
      })),
  },
  {
    id: "bespoke",
    label: "Bespoke option",
    getCells: (products) =>
      products.map(() => ({
        text: "Custom sizing available on request",
      })),
  },
  {
    id: "description",
    label: "About this piece",
    getCells: (products) =>
      products.map((p) => {
        const desc =
          p.description?.trim() ||
          "Bespoke and custom-made from our Accra studio.";
        const excerpt =
          desc.length > 140 ? `${desc.slice(0, 137).trim()}…` : desc;
        return { text: excerpt };
      }),
  },
];

export function getCompareRowCells(row: CompareRowDef, products: Product[]) {
  return row.getCells(products);
}

export function cellsDiffer(cells: CompareCell[]) {
  const texts = cells.map((c) => c.text);
  return new Set(texts).size > 1;
}
