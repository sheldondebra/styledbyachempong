"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { CURRENCIES } from "@/lib/currency";
import { useCurrency } from "@/context/CurrencyContext";
import { cn } from "@/lib/utils";

type CurrencySwitcherProps = {
  className?: string;
};

export function CurrencySwitcher({ className }: CurrencySwitcherProps) {
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Currency: ${currency}. Change currency`}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex h-12 items-center gap-2 rounded-full border border-border bg-background px-4 text-[11px] font-medium uppercase tracking-[0.14em] shadow-[0_10px_40px_rgba(0,0,0,0.12)] backdrop-blur-md transition-colors hover:border-foreground/25",
          open && "border-foreground/25"
        )}
      >
        <span>{currency}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-muted transition-transform",
            open && "rotate-180"
          )}
          strokeWidth={1.75}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Select currency"
          className="absolute bottom-full right-0 mb-2 min-w-[132px] overflow-hidden rounded-2xl border border-border bg-background p-1 shadow-[0_16px_48px_rgba(0,0,0,0.12)] backdrop-blur-md"
        >
          {CURRENCIES.map((item) => {
            const active = item.code === currency;

            return (
              <li key={item.code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setCurrency(item.code);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[12px] transition-colors",
                    active
                      ? "bg-foreground text-background"
                      : "text-foreground hover:bg-surface"
                  )}
                >
                  <span className="font-medium uppercase tracking-[0.12em]">
                    {item.code}
                  </span>
                  <span
                    className={cn(
                      "text-[11px] tabular-nums",
                      active ? "text-background/70" : "text-muted"
                    )}
                  >
                    {item.symbol}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
