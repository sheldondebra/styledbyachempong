import type { Metadata } from "next";
import { SalesCta } from "@/components/sales/SalesCta";
import { SalesHero } from "@/components/sales/SalesHero";
import { SalesPerks } from "@/components/sales/SalesPerks";
import { SalesProductGrid } from "@/components/sales/SalesProductGrid";
import { SalesVipSignup } from "@/components/sales/SalesVipSignup";
import { getSalesStats } from "@/lib/sales";
import { fetchProducts } from "@/lib/products-server";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Sale & Promotions",
  description:
    "Shop sale and special offers from Styled by Acheampong. Limited-time discounts on ready-to-wear pieces — VIP members get an extra 10% off.",
  path: "/sales",
  keywords: [
    "fashion sale Ghana",
    "designer sale Accra",
    "Acheampong promotions",
    "discounted bespoke fashion",
  ],
});

export default async function SalesPage() {
  const products = await fetchProducts();
  const { saleProducts, count, maxDiscount } = getSalesStats(products);

  return (
    <>
      <SalesHero itemCount={count} maxDiscount={maxDiscount} />
      <SalesPerks />
      <SalesProductGrid products={saleProducts} />
      <SalesVipSignup />
      <SalesCta />
    </>
  );
}
