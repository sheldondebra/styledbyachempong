import type { Product } from "@/lib/products";
import { getDiscountPercent } from "@/lib/sales";

export type ProductBadgeVariant =
  | "sale"
  | "new"
  | "featured"
  | "low-stock"
  | "sold-out";

export type ProductBadge = {
  label: string;
  variant: ProductBadgeVariant;
};

const NEW_DAYS = 45;

function isNewProduct(createdAt?: string) {
  if (!createdAt) return false;
  const created = new Date(createdAt).getTime();
  if (Number.isNaN(created)) return false;
  return Date.now() - created <= NEW_DAYS * 24 * 60 * 60 * 1000;
}

export function getProductBadges(product: Product): ProductBadge[] {
  const badges: ProductBadge[] = [];

  if (product.stockQuantity <= 0) {
    badges.push({ label: "Sold out", variant: "sold-out" });
    return badges;
  }

  if (product.onSale) {
    const discount = getDiscountPercent(
      product.regularPrice ?? product.price,
      product.price
    );
    badges.push({
      label: discount > 0 ? `Sale −${discount}%` : "Sale",
      variant: "sale",
    });
  }

  if (isNewProduct(product.createdAt)) {
    badges.push({ label: "New", variant: "new" });
  } else if (product.featured) {
    badges.push({ label: "Featured", variant: "featured" });
  }

  if (product.stockQuantity > 0 && product.stockQuantity <= 3) {
    badges.push({ label: "Almost gone", variant: "low-stock" });
  }

  return badges.slice(0, 2);
}
