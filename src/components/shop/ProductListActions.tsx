"use client";

import { GitCompare, Heart } from "lucide-react";
import { useCompare } from "@/context/CompareContext";
import { useToast } from "@/context/ToastContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";

type ProductListActionsProps = {
  productId: string;
  productName: string;
  className?: string;
  variant?: "overlay" | "inline";
};

function actionButtonClass(active: boolean, variant: "overlay" | "inline") {
  const size =
    variant === "inline"
      ? "h-10 w-10 border-border bg-background"
      : "h-9 w-9 border-border/80 bg-background/95 backdrop-blur-sm";

  return cn(
    "flex items-center justify-center border transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50",
    size,
    active
      ? "border-foreground bg-foreground text-background hover:bg-foreground/90 hover:text-background"
      : variant === "inline"
        ? "text-foreground hover:border-foreground hover:bg-surface/50"
        : "text-foreground hover:border-foreground hover:bg-background"
  );
}

export function ProductListActions({
  productId,
  productName,
  className,
  variant = "overlay",
}: ProductListActionsProps) {
  const { isFavorite, toggleFavorite } = useWishlist();
  const { isCompared, toggleCompare, maxItems } = useCompare();
  const { success, error, info } = useToast();
  const favorited = isFavorite(productId);
  const compared = isCompared(productId);

  function handleFavorite() {
    if (favorited) {
      toggleFavorite(productId);
      info(`Removed ${productName} from favorites`);
      return;
    }
    toggleFavorite(productId);
    success(`Added ${productName} to favorites`);
  }

  function handleCompare() {
    if (compared) {
      toggleCompare(productId);
      info(`Removed ${productName} from compare`);
      return;
    }
    const ok = toggleCompare(productId);
    if (!ok) {
      error(`You can compare up to ${maxItems} products at a time`);
      return;
    }
    success(`Added ${productName} to compare`);
  }

  return (
    <div
      className={cn(
        variant === "inline"
          ? "flex shrink-0 items-center gap-2"
          : "absolute right-3 top-3 z-10 flex flex-col gap-2",
        className
      )}
    >
      <button
        type="button"
        onClick={handleFavorite}
        aria-label={
          favorited
            ? `Remove ${productName} from favorites`
            : `Add ${productName} to favorites`
        }
        aria-pressed={favorited}
        className={actionButtonClass(favorited, variant)}
      >
        <Heart
          className={cn("h-4 w-4", favorited && "fill-current")}
          strokeWidth={1.5}
        />
      </button>
      <button
        type="button"
        onClick={handleCompare}
        aria-label={
          compared
            ? `Remove ${productName} from compare`
            : `Add ${productName} to compare`
        }
        aria-pressed={compared}
        className={actionButtonClass(compared, variant)}
      >
        <GitCompare className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </div>
  );
}

/** @deprecated Use ProductListActions */
export const ProductCardToolbar = ProductListActions;
