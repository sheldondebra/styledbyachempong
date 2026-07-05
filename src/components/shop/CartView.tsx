"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Gift,
  Loader2,
  Minus,
  Package,
  Plus,
  Trash2,
} from "lucide-react";
import { CartEmpty } from "@/components/cart/CartEmpty";
import { CartLoading } from "@/components/cart/CartLoading";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import type { CartItem, CartTotals } from "@/lib/cart-types";
import { parseCartPrice } from "@/lib/money";
import { cn } from "@/lib/utils";

const FREE_DELIVERY_MIN = 3;

function CartLineItem({ item }: { item: CartItem }) {
  const { updateItem, removeItem } = useCart();
  const { formatAmount } = useCurrency();
  const [busy, setBusy] = useState(false);

  const lineTotal = parseCartPrice(item.totals.line_total, 2);
  const unitPrice =
    item.quantity > 0 ? lineTotal / item.quantity : lineTotal;
  const imageSrc = item.images[0]?.thumbnail ?? item.images[0]?.src ?? "";

  const regularPrice = parseCartPrice(item.prices.regular_price, 2);
  const salePrice = parseCartPrice(item.prices.sale_price, 2);
  const onSale =
    salePrice > 0 && regularPrice > 0 && salePrice < regularPrice;

  async function changeQuantity(next: number) {
    if (busy) return;
    setBusy(true);
    try {
      if (next <= 0) {
        await removeItem(item.key);
      } else {
        await updateItem(item.key, next);
      }
    } catch {
      alert("Could not update cart. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    if (busy) return;
    setBusy(true);
    try {
      await removeItem(item.key);
    } catch {
      alert("Could not remove item. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article
      className={cn(
        "border border-border bg-background transition-opacity",
        busy && "opacity-60"
      )}
    >
      <div className="flex gap-5 p-5 md:gap-6 md:p-6">
        <Link
          href={`/shop/${item.slug}`}
          className="relative h-32 w-24 shrink-0 overflow-hidden bg-surface md:h-36 md:w-28"
        >
          {imageSrc ? (
            <ProductImage
              src={imageSrc}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 768px) 96px, 112px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[10px] text-muted">
              —
            </div>
          )}
        </Link>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              {onSale && (
                <span className="mb-2 inline-block bg-foreground px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-background">
                  Sale
                </span>
              )}
              <Link
                href={`/shop/${item.slug}`}
                className="block font-serif text-lg font-light leading-snug transition-opacity hover:opacity-70 md:text-xl"
              >
                {item.name}
              </Link>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <p className="text-[14px] font-medium tabular-nums">
                  {formatAmount(lineTotal)}
                </p>
                {item.quantity > 1 && (
                  <p className="text-[12px] tabular-nums text-muted">
                    {formatAmount(unitPrice)} each
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={handleRemove}
              disabled={busy}
              aria-label={`Remove ${item.name} from cart`}
              className="shrink-0 p-1.5 text-muted transition-colors hover:text-foreground disabled:opacity-40"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <Trash2 className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center border border-border">
              <button
                type="button"
                onClick={() => changeQuantity(item.quantity - 1)}
                disabled={busy}
                aria-label={`Decrease quantity of ${item.name}`}
                className="flex h-9 w-9 items-center justify-center text-muted transition-colors hover:bg-surface hover:text-foreground disabled:opacity-40"
              >
                <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
              <span className="min-w-[2.25rem] border-x border-border py-2 text-center text-[13px] tabular-nums">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => changeQuantity(item.quantity + 1)}
                disabled={busy}
                aria-label={`Increase quantity of ${item.name}`}
                className="flex h-9 w-9 items-center justify-center text-muted transition-colors hover:bg-surface hover:text-foreground disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
            <Link
              href={`/shop/${item.slug}`}
              className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted transition-colors hover:text-foreground"
            >
              View product
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function CartSummary({
  itemCount,
  totals,
  formatCartTotal,
  isBaseCurrency,
}: {
  itemCount: number;
  totals: CartTotals;
  formatCartTotal: (totals: CartTotals) => string;
  isBaseCurrency: boolean;
}) {
  const itemsUntilFreeDelivery = Math.max(0, FREE_DELIVERY_MIN - itemCount);
  const hasFreeDelivery = itemCount >= FREE_DELIVERY_MIN;

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="border border-border bg-background">
        <div className="border-b border-border px-5 py-4 md:px-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
            Order summary
          </p>
          <p className="mt-1 text-[13px] text-muted">
            {itemCount} item{itemCount === 1 ? "" : "s"}
          </p>
        </div>

        <div className="space-y-3 px-5 py-5 md:px-6">
          <div className="flex justify-between text-[13px] text-muted">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatCartTotal(totals)}</span>
          </div>
          <div className="flex justify-between text-[13px] text-muted">
            <span>Shipping</span>
            <span>{hasFreeDelivery ? "Free" : "At checkout"}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-4 text-[15px] font-medium">
            <span>Estimated total</span>
            <span className="tabular-nums">{formatCartTotal(totals)}</span>
          </div>
        </div>

        {!hasFreeDelivery && itemsUntilFreeDelivery > 0 && (
          <div className="border-t border-border bg-surface/40 px-5 py-4 md:px-6">
            <div className="flex items-start gap-3">
              <Package
                className="mt-0.5 h-4 w-4 shrink-0 text-muted"
                strokeWidth={1.5}
              />
              <p className="text-[12px] leading-relaxed text-muted">
                Add{" "}
                <span className="font-medium text-foreground">
                  {itemsUntilFreeDelivery} more item
                  {itemsUntilFreeDelivery === 1 ? "" : "s"}
                </span>{" "}
                for free delivery.
              </p>
            </div>
          </div>
        )}

        {hasFreeDelivery && (
          <div className="border-t border-border bg-surface/40 px-5 py-4 md:px-6">
            <div className="flex items-start gap-3">
              <Package
                className="mt-0.5 h-4 w-4 shrink-0 text-muted"
                strokeWidth={1.5}
              />
              <p className="text-[12px] leading-relaxed text-muted">
                You qualify for{" "}
                <span className="font-medium text-foreground">
                  free delivery
                </span>{" "}
                on this order.
              </p>
            </div>
          </div>
        )}

        <div className="space-y-3 border-t border-border p-5 md:p-6">
          <Button
            href="/checkout"
            className="group w-full justify-center gap-2"
          >
            Proceed to checkout
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Button>
          <Button href="/shop" variant="outline" className="w-full justify-center">
            Continue shopping
          </Button>
        </div>

        {!isBaseCurrency && (
          <p className="border-t border-border px-5 py-3 text-[11px] leading-relaxed text-muted md:px-6">
            Charged in GHS (₵) at checkout. Displayed total is converted for
            reference only.
          </p>
        )}

        <div className="border-t border-border px-5 py-4 md:px-6">
          <Link
            href="/gift-cards"
            className="flex items-center gap-3 text-[12px] text-muted transition-colors hover:text-foreground"
          >
            <Gift className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span>
              Have a gift card?{" "}
              <span className="font-medium text-foreground">
                Redeem at checkout
              </span>
            </span>
          </Link>
        </div>
      </div>
    </aside>
  );
}

export function CartView() {
  const { cart, loading } = useCart();
  const { formatCartTotal, isBaseCurrency } = useCurrency();

  if (loading) {
    return <CartLoading />;
  }

  if (!cart?.items.length) {
    return <CartEmpty />;
  }

  const itemCount = cart.items_count;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
      <div>
        <div className="mb-5 flex items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 className="font-serif text-xl font-light md:text-2xl">
              Your selections
            </h2>
            <p className="mt-1 text-[13px] text-muted">
              {itemCount} piece{itemCount === 1 ? "" : "s"} in your bag
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden text-[11px] font-medium uppercase tracking-[0.1em] text-muted transition-colors hover:text-foreground sm:inline-flex"
          >
            Add more
          </Link>
        </div>

        <div className="space-y-4">
          {cart.items.map((item) => (
            <CartLineItem key={item.key} item={item} />
          ))}
        </div>
      </div>

      <CartSummary
        itemCount={itemCount}
        totals={cart.totals}
        formatCartTotal={formatCartTotal}
        isBaseCurrency={isBaseCurrency}
      />
    </div>
  );
}
