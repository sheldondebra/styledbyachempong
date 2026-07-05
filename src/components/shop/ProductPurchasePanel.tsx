"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, Minus, Plus, ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { ProductListActions } from "@/components/shop/ProductListActions";
import { ProductPriceBlock } from "@/components/ui/ProductPrice";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

const SIZES = ["XS", "S", "M", "L", "XL"] as const;

type ProductPurchasePanelProps = {
  product: Product;
};

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);
  const { cart, addItem } = useCart();
  const { success, error } = useToast();
  const [size, setSize] = useState<(typeof SIZES)[number]>("M");
  const [quantity, setQuantity] = useState(1);
  const [cartLoading, setCartLoading] = useState(false);
  const [buyLoading, setBuyLoading] = useState(false);
  const [cartAdded, setCartAdded] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  const cartQuantity = useMemo(
    () =>
      cart?.items
        .filter(
          (item) => item.productId === product.id || item.id === product.id
        )
        .reduce((sum, item) => sum + item.quantity, 0) ?? 0,
    [cart?.items, product.id]
  );

  const outOfStock = product.stockQuantity <= 0;
  const lowStock =
    !outOfStock && product.stockQuantity > 0 && product.stockQuantity <= 5;

  useEffect(() => {
    const node = panelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { threshold: 0, rootMargin: "-80px 0px 0px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  async function handleAddToCart() {
    if (outOfStock) return;
    setCartLoading(true);
    try {
      await addItem(product.id, quantity);
      setCartAdded(true);
      success(
        quantity > 1
          ? `Added ${quantity} items to cart`
          : `Added ${product.name} to cart`
      );
      setTimeout(() => setCartAdded(false), 2000);
    } catch {
      error("Could not add to cart. Please try again.");
    } finally {
      setCartLoading(false);
    }
  }

  async function handleBuyNow() {
    setBuyLoading(true);
    try {
      await addItem(product.id, quantity);
      router.push("/checkout");
    } catch {
      error("Could not proceed to checkout. Please try again.");
      setBuyLoading(false);
    }
  }

  const actionDisabled = cartLoading || buyLoading || outOfStock;

  const inCartLabel = cartQuantity > 0 && (
    <p className="mb-3 flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 border border-border bg-surface/50 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-foreground">
        <ShoppingBag className="h-3 w-3" strokeWidth={1.5} aria-hidden />
        Already in cart
        <span className="text-muted">·</span>
        <span className="tabular-nums">Qty {cartQuantity}</span>
      </span>
    </p>
  );

  const purchaseButtons = (
    <div>
      {inCartLabel}
      <div className="flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={actionDisabled}
        aria-busy={cartLoading}
        className="inline-flex h-12 flex-1 items-center justify-center gap-2 bg-foreground px-6 text-[12px] font-medium uppercase tracking-[0.1em] text-background transition-opacity hover:opacity-85 disabled:opacity-60"
      >
        {cartLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Adding…
          </>
        ) : cartAdded ? (
          <>
            <Check className="h-4 w-4" strokeWidth={2} aria-hidden />
            Added
          </>
        ) : (
          <>
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            {cartQuantity > 0 ? "Add more to cart" : "Add to cart"}
          </>
        )}
      </button>
      <button
        type="button"
        onClick={handleBuyNow}
        disabled={actionDisabled}
        aria-busy={buyLoading}
        className="inline-flex h-12 flex-1 items-center justify-center gap-2 border border-foreground px-6 text-[12px] font-medium uppercase tracking-[0.1em] text-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-60"
      >
        {buyLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Processing…
          </>
        ) : (
          <>
            <ShoppingCart className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            Buy now
          </>
        )}
      </button>
      </div>
    </div>
  );

  return (
    <>
      <div ref={panelRef} className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          {product.category}
        </p>

        <div className="mt-3 flex items-start justify-between gap-4">
          <h1 className="font-serif text-3xl font-light tracking-tight md:text-[2.75rem] md:leading-[1.08]">
            {product.name}
          </h1>
          <ProductListActions
            productId={product.id}
            productName={product.name}
            variant="inline"
          />
        </div>

        {product.rating > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <span
                  key={index}
                  className={cn(
                    "text-sm",
                    index < Math.round(product.rating)
                      ? "text-foreground"
                      : "text-border"
                  )}
                  aria-hidden
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-muted">
              {product.rating.toFixed(1)} · {product.reviewCount} review
              {product.reviewCount === 1 ? "" : "s"}
            </span>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ProductPriceBlock
            price={product.price}
            regularPrice={product.regularPrice}
            onSale={product.onSale}
            size="lg"
          />
        </div>

        <p className="mt-2 text-[13px] text-muted">
          {outOfStock ? (
            <span className="text-red-600">Out of stock</span>
          ) : lowStock ? (
            <span>Only {product.stockQuantity} left — order soon</span>
          ) : (
            <span className="text-foreground/80">In stock · ships in 2–4 days</span>
          )}
        </p>

        <p className="mt-6 text-[15px] leading-relaxed text-muted">
          {product.description ??
            "Crafted with precision and passion — a signature piece from Acheampong Clothings."}
        </p>

        <div className="mt-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            Size
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SIZES.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                aria-pressed={size === option}
                className={cn(
                  "min-w-[3rem] border px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors",
                  size === option
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-foreground hover:border-foreground"
                )}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="mt-2 text-[12px] text-muted">
            Selected: {size}. Bespoke sizing available on request.
          </p>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            Quantity
          </p>
          <div className="mt-3 inline-flex items-center border border-border">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1 || outOfStock}
              aria-label="Decrease quantity"
              className="px-3.5 py-2.5 text-muted transition-colors hover:text-foreground disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[2.5rem] text-center text-sm tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() =>
                setQuantity((q) =>
                  Math.min(product.stockQuantity || 99, q + 1)
                )
              }
              disabled={outOfStock || quantity >= (product.stockQuantity || 99)}
              aria-label="Increase quantity"
              className="px-3.5 py-2.5 text-muted transition-colors hover:text-foreground disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8">{purchaseButtons}</div>
      </div>

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-4 backdrop-blur-md transition-transform duration-300 lg:hidden",
          showSticky
            ? "translate-y-0"
            : "pointer-events-none translate-y-full"
        )}
        aria-hidden={!showSticky}
      >
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-base font-light">{product.name}</p>
            <ProductPriceBlock
              price={product.price}
              regularPrice={product.regularPrice}
              onSale={product.onSale}
              size="sm"
            />
            {cartQuantity > 0 && (
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.1em] text-muted">
                In cart · Qty {cartQuantity}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={actionDisabled}
            className="shrink-0 bg-foreground px-5 py-3 text-[11px] font-medium uppercase tracking-[0.08em] text-background"
          >
            {cartAdded ? "Added" : cartQuantity > 0 ? "Add more" : "Add to cart"}
          </button>
        </div>
      </div>
    </>
  );
}
