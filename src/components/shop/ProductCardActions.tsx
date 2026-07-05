"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

type ProductCardActionsProps = {
  productId: string;
  className?: string;
  disabled?: boolean;
};

const actionBase =
  "inline-flex h-11 items-center justify-center bg-foreground text-background transition-all duration-300 ease-out disabled:opacity-60";

export function ProductCardActions({
  productId,
  className,
  disabled = false,
}: ProductCardActionsProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const { success, error } = useToast();
  const [cartLoading, setCartLoading] = useState(false);
  const [cartAdded, setCartAdded] = useState(false);
  const [buyLoading, setBuyLoading] = useState(false);

  async function handleAddToCart() {
    if (disabled) return;
    setCartLoading(true);
    try {
      await addItem(productId, 1);
      setCartAdded(true);
      success("Added to cart");
      setTimeout(() => setCartAdded(false), 2000);
    } catch {
      error("Could not add to cart. Please try again.");
    } finally {
      setCartLoading(false);
    }
  }

  async function handleBuyNow() {
    if (disabled) return;
    setBuyLoading(true);
    try {
      await addItem(productId, 1);
      router.push("/checkout");
    } catch {
      error("Could not proceed to checkout. Please try again.");
      setBuyLoading(false);
    }
  }

  return (
    <div className={cn("group/actions mt-4 flex gap-1.5", className)}>
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={disabled || cartLoading || cartAdded || buyLoading}
        aria-busy={cartLoading}
        aria-label={
          cartLoading
            ? "Adding to cart"
            : cartAdded
              ? "Added to cart"
              : "Add to cart"
        }
        className={cn(
          actionBase,
          "min-w-0 flex-1 gap-2 px-4 text-[11px] font-medium uppercase tracking-[0.1em] hover:opacity-85"
        )}
      >
        {cartLoading ? (
          <>
            <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden />
            <span>Adding…</span>
          </>
        ) : cartAdded ? (
          <>
            <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden />
            <span>Added</span>
          </>
        ) : (
          <>
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
            <span>Add to cart</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleBuyNow}
        disabled={disabled || cartLoading || buyLoading}
        aria-busy={buyLoading}
        aria-label={buyLoading ? "Going to checkout" : "Buy now"}
        className={cn(
          actionBase,
          "group/buy w-11 shrink-0 gap-0 overflow-hidden px-0",
          "hover:w-[7.25rem] hover:gap-2 hover:px-3",
          "group-hover/actions:w-[7.25rem] group-hover/actions:gap-2 group-hover/actions:px-3",
          "focus-visible:w-[7.25rem] focus-visible:gap-2 focus-visible:px-3"
        )}
      >
        {buyLoading ? (
          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden />
        ) : (
          <ShoppingCart className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
        )}
        <span
          className={cn(
            "max-w-0 overflow-hidden whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.1em] opacity-0",
            "transition-all duration-300 ease-out",
            "group-hover/buy:max-w-[4.5rem] group-hover/buy:opacity-100",
            "group-hover/actions:max-w-[4.5rem] group-hover/actions:opacity-100",
            "focus-visible:max-w-[4.5rem] focus-visible:opacity-100"
          )}
        >
          {buyLoading ? "…" : "Buy now"}
        </span>
      </button>
    </div>
  );
}
