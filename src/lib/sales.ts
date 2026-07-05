import type { Product } from "@/lib/products";

export const SALES_PERKS = [
  {
    title: "VIP early access",
    description: "Join the list for first dibs on new drops and flash sales.",
  },
  {
    title: "Extra 10% off",
    description: "Subscribers receive an additional 10% off their first order.",
  },
  {
    title: "Limited quantities",
    description: "Sale pieces are made in small runs — when they're gone, they're gone.",
  },
] as const;

export const SALES_MARQUEE = [
  "Sale",
  "Limited",
  "Exclusive",
  "Reduced",
  "Last chance",
] as const;

export function getDiscountPercent(regularPrice: number, salePrice: number) {
  if (regularPrice <= 0 || salePrice >= regularPrice) return 0;
  return Math.round((1 - salePrice / regularPrice) * 100);
}

export function getSalesStats(products: Product[]) {
  const saleProducts = products.filter((p) => p.onSale);
  const discounts = saleProducts.map((p) =>
    getDiscountPercent(p.regularPrice ?? p.price, p.price)
  );

  return {
    saleProducts,
    count: saleProducts.length,
    maxDiscount: discounts.length ? Math.max(...discounts) : 0,
  };
}
