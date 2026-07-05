import type { Product } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

type SalesProductGridProps = {
  products: Product[];
};

export function SalesProductGrid({ products }: SalesProductGridProps) {
  if (products.length === 0) {
    return (
      <section id="sale-products" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="border border-border bg-surface/40 px-6 py-16 text-center md:px-12">
          <SectionLabel>Sale</SectionLabel>
          <h2 className="mt-4 font-serif text-3xl font-light tracking-tight">
            No sale items right now
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-muted">
            New promotions drop regularly. Join VIP for early access, or explore
            the full collection in the meantime.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#vip-access">Join VIP list</Button>
            <Button href="/shop" variant="outline">
              Shop all
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="sale-products" className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionLabel>On sale now</SectionLabel>
          <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
            Reduced pieces
          </h2>
          <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-muted">
            Handpicked styles at special prices — limited stock on each piece.
          </p>
        </div>
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
          {products.length} item{products.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index < 4}
            className="h-full"
          />
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <Button href="/shop" variant="outline">
          View full collection
        </Button>
      </div>
    </section>
  );
}
