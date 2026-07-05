"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

type AddToCartButtonProps = {
  productId: string;
  className?: string;
  label?: string;
  redirectTo?: string;
};

export function AddToCartButton({
  productId,
  className = "",
  label = "Add to Cart",
  redirectTo,
}: AddToCartButtonProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const { success, error } = useToast();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      await addItem(productId, 1);
      if (redirectTo) {
        router.push(redirectTo);
        return;
      }
      setAdded(true);
      success("Added to cart");
      setTimeout(() => setAdded(false), 2000);
    } catch {
      error("Could not add to cart. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading || added}
      aria-busy={loading}
      aria-label={
        loading ? "Adding to cart" : added ? "Added to cart" : label
      }
      className={cn(
        "inline-flex items-center justify-center gap-2 bg-foreground px-7 py-3 text-[13px] font-medium uppercase tracking-[0.08em] text-background transition-opacity hover:opacity-85 disabled:opacity-60",
        className
      )}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          <span>Adding…</span>
        </>
      ) : added ? (
        <>
          <Check className="h-4 w-4" strokeWidth={2} aria-hidden />
          <span>Added</span>
        </>
      ) : (
        <>
          <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
