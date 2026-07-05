import Link from "next/link";
import { WishlistView } from "@/components/shop/WishlistView";
import { fetchProducts } from "@/lib/products-server";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Favorites",
  description: "Your saved Styled by Acheampong pieces.",
  path: "/favorites",
  noIndex: true,
});

export default async function FavoritesPage() {
  const products = await fetchProducts();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-28 lg:px-10 lg:pt-32">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
        Favorites
      </p>
      <h1 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
        Saved pieces
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
        Items you&apos;ve hearted from the shop. Tap remove to update your list
        anytime.
      </p>
      <WishlistView products={products} />
      <div className="mt-10">
        <Link
          href="/shop"
          className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
        >
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}
