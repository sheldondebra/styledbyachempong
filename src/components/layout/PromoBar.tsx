"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/context/ToastContext";

type PromoPayload = {
  active: true;
  code: string;
  caption: string;
  endsAt: string | null;
};

const DISMISS_PREFIX = "sba-promo-dismissed";

function dismissKey(code: string) {
  return `${DISMISS_PREFIX}:${code.toUpperCase()}`;
}

export function PromoBar({
  onVisibilityChange,
}: {
  onVisibilityChange?: (visible: boolean) => void;
}) {
  const [promo, setPromo] = useState<PromoPayload | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [entered, setEntered] = useState(false);
  const { success, error } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/promo/active", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as PromoPayload | { active: false };
        if (cancelled || !data.active) return;

        const key = dismissKey(data.code);
        if (window.localStorage.getItem(key) === "1") {
          setDismissed(true);
          return;
        }

        setPromo(data);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => setEntered(true));
        });
      } catch {
        /* ignore — banner is optional */
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const visible = Boolean(promo) && !dismissed;

  useEffect(() => {
    onVisibilityChange?.(visible);
  }, [onVisibilityChange, visible]);

  const copyCode = useCallback(async () => {
    if (!promo) return;
    try {
      await navigator.clipboard.writeText(promo.code);
      setCopied(true);
      success(`Code ${promo.code} copied`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      error("Could not copy code");
    }
  }, [promo, success, error]);

  const dismiss = useCallback(() => {
    if (!promo) return;
    window.localStorage.setItem(dismissKey(promo.code), "1");
    setDismissed(true);
  }, [promo]);

  if (!visible || !promo) return null;

  return (
    <div
      role="region"
      aria-label="Promotional offer"
      className={cn(
        "relative overflow-hidden border-b border-red-900/40 bg-gradient-to-r from-red-800 via-red-700 to-red-800 text-white transition-all duration-500 ease-out",
        entered ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      )}
    >
      <div
        aria-hidden
        className="animate-promo-shimmer pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,transparent_30%,rgba(255,255,255,0.14)_50%,transparent_70%)] bg-[length:200%_100%]"
      />
      <div
        aria-hidden
        className="animate-promo-glow pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />

      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-2 px-10 py-2.5 sm:gap-3 lg:px-12">
        <span className="inline-block shrink-0 rounded-full bg-white/15 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
          Sale
        </span>

        <p className="min-w-0 flex-1 text-center text-[11px] leading-snug text-white/95 sm:text-xs md:text-sm">
          {promo.caption}
        </p>

        <button
          type="button"
          onClick={() => void copyCode()}
          className={cn(
            "animate-promo-pop group inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold tracking-[0.15em] transition-colors sm:text-xs",
            copied
              ? "border-white/50 bg-white text-red-700"
              : "border-white/30 bg-white/95 text-red-800 hover:bg-white hover:shadow-md"
          )}
          aria-label={copied ? "Coupon code copied" : `Copy coupon code ${promo.code}`}
        >
          {promo.code}
          {copied ? (
            <Check className="h-3 w-3" strokeWidth={2.5} />
          ) : (
            <Copy className="h-3 w-3 opacity-60 transition-opacity group-hover:opacity-100" strokeWidth={2} />
          )}
        </button>

        <button
          type="button"
          onClick={dismiss}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white sm:right-4"
          aria-label="Dismiss promotion"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
