import { ProductCard } from "@/components/shop/ProductCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Product } from "@/lib/products";

type RelatedProductsProps = {
  products: Product[];
  currentName: string;
};

export function RelatedProducts({ products, currentName }: RelatedProductsProps) {
  if (!products.length) return null;

  return (
    <section className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <SectionLabel>You may also like</SectionLabel>
        <h2 className="mt-3 font-serif text-2xl font-light tracking-tight md:text-3xl">
          Complete the look
        </h2>
        <p className="mt-2 max-w-lg text-[14px] text-muted">
          Pieces curated to pair beautifully with {currentName}.
        </p>

        <div className="mt-10 grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} className="h-full" />
          ))}
        </div>
      </div>
    </section>
  );
}
