"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Loader2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import type { CartItem } from "@/lib/cart-types";
import { parseCartPrice } from "@/lib/money";
import { cn } from "@/lib/utils";

type HeaderCartButtonProps = {
  transparent?: boolean;
};

function MiniCartItem({
  item,
  onNavigate,
}: {
  item: CartItem;
  onNavigate: () => void;
}) {
  const { updateItem, removeItem } = useCart();
  const { formatAmount } = useCurrency();
  const [busy, setBusy] = useState(false);

  const lineTotal = parseCartPrice(item.totals.line_total, 2);
  const imageSrc = item.images[0]?.thumbnail ?? item.images[0]?.src ?? "";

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
    <div
      className={cn(
        "flex gap-3 border-b border-border py-4 last:border-b-0",
        busy && "opacity-60"
      )}
    >
      <Link
        href={`/shop/${item.slug}`}
        onClick={onNavigate}
        className="relative h-[4.5rem] w-16 shrink-0 overflow-hidden bg-surface"
      >
        {imageSrc ? (
          <ProductImage
            src={imageSrc}
            alt={item.name}
            fill
            className="object-cover"
            sizes="64px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[10px] text-muted">
            —
          </div>
        )}
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/shop/${item.slug}`}
            onClick={onNavigate}
            className="min-w-0 transition-opacity hover:opacity-70"
          >
            <p className="truncate text-[13px] font-medium leading-snug">
              {item.name}
            </p>
          </Link>
          <button
            type="button"
            onClick={handleRemove}
            disabled={busy}
            aria-label={`Remove ${item.name} from cart`}
            className="shrink-0 p-1 text-muted transition-colors hover:text-foreground disabled:opacity-40"
          >
            {busy ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
            ) : (
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
            )}
          </button>
        </div>

        <p className="mt-1 text-[12px] tabular-nums text-muted">
          {formatAmount(lineTotal)}
        </p>

        <div className="mt-2.5 inline-flex items-center border border-border">
          <button
            type="button"
            onClick={() => changeQuantity(item.quantity - 1)}
            disabled={busy}
            aria-label={`Decrease quantity of ${item.name}`}
            className="flex h-8 w-8 items-center justify-center text-muted transition-colors hover:text-foreground disabled:opacity-40"
          >
            <Minus className="h-3 w-3" strokeWidth={1.75} />
          </button>
          <span className="min-w-[1.75rem] text-center text-[12px] tabular-nums">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => changeQuantity(item.quantity + 1)}
            disabled={busy}
            aria-label={`Increase quantity of ${item.name}`}
            className="flex h-8 w-8 items-center justify-center text-muted transition-colors hover:text-foreground disabled:opacity-40"
          >
            <Plus className="h-3 w-3" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function HeaderCartButton({ transparent = false }: HeaderCartButtonProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { cart, loading, itemCount } = useCart();
  const { formatCartTotal } = useCurrency();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    function onPointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Shopping bag"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "relative transition-colors",
          transparent
            ? "text-white/65 hover:text-white"
            : "text-muted hover:text-foreground"
        )}
      >
        <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.5} />
        {itemCount > 0 && (
          <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-medium text-background">
            {itemCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Shopping cart"
          className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(calc(100vw-3rem),400px)] overflow-hidden rounded-2xl border border-border bg-background shadow-[0_16px_48px_rgba(0,0,0,0.12)] animate-fade-up"
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h2 className="font-serif text-lg font-light tracking-tight">
                Your bag
              </h2>
              {itemCount > 0 && (
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-muted">
                  {itemCount} item{itemCount === 1 ? "" : "s"}
                </p>
              )}
            </div>
            {itemCount > 0 && (
              <Link
                href="/cart"
                onClick={close}
                className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
              >
                View all
              </Link>
            )}
          </div>

          <div className="max-h-[min(52vh,360px)] overflow-y-auto px-5">
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-10 text-[13px] text-muted">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Loading cart…
              </div>
            ) : !cart?.items.length ? (
              <div className="py-10 text-center">
                <ShoppingBag
                  className="mx-auto h-8 w-8 text-border"
                  strokeWidth={1.25}
                  aria-hidden
                />
                <p className="mt-4 font-serif text-lg font-light">
                  Your bag is empty
                </p>
                <p className="mt-1.5 text-[13px] text-muted">
                  Discover pieces crafted with intention.
                </p>
                <div className="mt-5">
                  <Button href="/shop" size="sm">
                    Shop collection
                  </Button>
                </div>
              </div>
            ) : (
              cart.items.map((item) => (
                <MiniCartItem key={item.key} item={item} onNavigate={close} />
              ))
            )}
          </div>

          {cart?.items.length ? (
            <div className="border-t border-border bg-surface/40 px-5 py-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                  Subtotal
                </span>
                <span className="text-[15px] font-medium tabular-nums">
                  {formatCartTotal(cart.totals)}
                </span>
              </div>
              <div className="mt-4 grid gap-2">
                <Button
                  href="/checkout"
                  className="w-full justify-center"
                  size="sm"
                >
                  Checkout
                </Button>
                <Button
                  href="/cart"
                  variant="outline"
                  className="w-full justify-center"
                  size="sm"
                >
                  View cart
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
