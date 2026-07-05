"use client";

import { useCurrency } from "@/context/CurrencyContext";
import { cn } from "@/lib/utils";

type ProductPriceProps = {
  amount: number;
  className?: string;
};

export function ProductPrice({ amount, className }: ProductPriceProps) {
  const { formatAmount } = useCurrency();
  return <span className={cn("tabular-nums", className)}>{formatAmount(amount)}</span>;
}

type ProductPriceBlockProps = {
  price: number;
  regularPrice?: number;
  onSale?: boolean;
  size?: "sm" | "lg";
};

export function ProductPriceBlock({
  price,
  regularPrice,
  onSale = false,
  size = "sm",
}: ProductPriceBlockProps) {
  const { formatAmount } = useCurrency();

  if (size === "lg") {
    return (
      <div className="flex items-center gap-3">
        {onSale && regularPrice != null ? (
          <>
            <span className="text-lg text-muted line-through tabular-nums">
              {formatAmount(regularPrice)}
            </span>
            <span className="text-2xl font-medium tabular-nums">
              {formatAmount(price)}
            </span>
          </>
        ) : (
          <span className="text-2xl font-medium tabular-nums">
            {formatAmount(price)}
          </span>
        )}
      </div>
    );
  }

  if (onSale && regularPrice != null) {
    return (
      <div className="flex flex-col items-end gap-0.5">
        <span className="text-[13px] tabular-nums">{formatAmount(price)}</span>
        <span className="text-[11px] text-muted line-through tabular-nums">
          {formatAmount(regularPrice)}
        </span>
      </div>
    );
  }

  return <span className="text-[13px] tabular-nums">{formatAmount(price)}</span>;
}
