"use client";

import { CreditCard, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { cn } from "@/lib/utils";

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: "Free delivery",
    description: "On orders of 3+ items",
  },
  {
    icon: RotateCcw,
    title: "14-day returns",
    description: "Unworn pieces, original condition",
  },
  {
    icon: CreditCard,
    title: "Secure checkout",
    description: "Paystack — card & mobile money",
  },
  {
    icon: ShieldCheck,
    title: "Quality guarantee",
    description: "Bespoke craftsmanship, Accra studio",
  },
] as const;

export function ProductTrustStrip({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "border-y border-border bg-surface/40",
        className
      )}
    >
      <ul
        className={cn(
          "flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain",
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "lg:grid lg:grid-cols-4 lg:overflow-visible"
        )}
      >
        {TRUST_ITEMS.map(({ icon: Icon, title, description }, index) => (
          <li
            key={title}
            className={cn(
              "flex min-w-[72vw] shrink-0 snap-start gap-4 px-6 py-5 sm:min-w-[44vw]",
              "lg:min-w-0 lg:px-8 lg:py-6",
              index < TRUST_ITEMS.length - 1 && "border-r border-border"
            )}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-background">
              <Icon className="h-4 w-4 text-foreground" strokeWidth={1.25} />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-medium uppercase tracking-[0.06em]">
                {title}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-muted">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
