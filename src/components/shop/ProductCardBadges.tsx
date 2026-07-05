import type { ProductBadge, ProductBadgeVariant } from "@/lib/product-badges";
import { cn } from "@/lib/utils";

const badgeStyles: Record<ProductBadgeVariant, string> = {
  sale: "bg-foreground text-background",
  new: "border border-border bg-background/95 text-foreground backdrop-blur-sm",
  featured:
    "border border-border bg-background/95 text-foreground backdrop-blur-sm",
  "low-stock":
    "border border-foreground/40 bg-background/95 text-foreground backdrop-blur-sm",
  "sold-out": "bg-muted text-background",
};

type ProductCardBadgesProps = {
  badges: ProductBadge[];
  className?: string;
};

export function ProductCardBadges({ badges, className }: ProductCardBadgesProps) {
  if (!badges.length) return null;

  return (
    <div className={cn("absolute left-3 top-3 z-10 flex flex-wrap gap-1.5", className)}>
      {badges.map((badge) => (
        <span
          key={`${badge.variant}-${badge.label}`}
          className={cn(
            "px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em]",
            badgeStyles[badge.variant]
          )}
        >
          {badge.label}
        </span>
      ))}
    </div>
  );
}
