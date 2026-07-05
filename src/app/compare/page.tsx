import Link from "next/link";
import { GitCompare } from "lucide-react";
import { CompareView } from "@/components/shop/CompareView";
import { fetchProducts } from "@/lib/products-server";
import { MAX_COMPARE_ITEMS } from "@/lib/product-lists-storage";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Compare Products",
  description: "Compare Styled by Acheampong pieces side by side — price, availability, ratings, and details.",
  path: "/compare",
  noIndex: true,
});

export default async function ComparePage() {
  const products = await fetchProducts();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-28 lg:px-10 lg:pt-32">
      <div className="max-w-2xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          Compare
        </p>
        <h1 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl lg:text-5xl">
          Detailed comparison
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          Review up to {MAX_COMPARE_ITEMS} pieces side by side — price, savings,
          availability, ratings, labels, and descriptions in one view.
        </p>
      </div>

      <div className="mt-8 flex items-center gap-3 border border-border bg-surface/20 px-4 py-3 text-[12px] text-muted">
        <GitCompare className="h-4 w-4 shrink-0" strokeWidth={1.5} />
        <span>
          Rows marked <span className="font-medium text-foreground">Differs</span>{" "}
          highlight where products are not the same — useful for choosing your
          piece.
        </span>
      </div>

      <CompareView products={products} />

      <div className="mt-12 flex flex-wrap gap-4">
        <Link
          href="/shop"
          className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
        >
          ← Back to shop
        </Link>
        <Link
          href="/favorites"
          className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
        >
          View favorites
        </Link>
      </div>
    </div>
  );
}
