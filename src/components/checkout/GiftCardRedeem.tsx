"use client";

import { useState } from "react";
import { Gift, Loader2, X } from "lucide-react";
import { useCurrency } from "@/context/CurrencyContext";
import Link from "next/link";

export type AppliedGiftCard = {
  code: string;
  balance: number;
};

type GiftCardRedeemProps = {
  applied: AppliedGiftCard | null;
  onApply: (card: AppliedGiftCard) => void;
  onRemove: () => void;
  cartTotalMinor: number;
};

export function GiftCardRedeem({
  applied,
  onApply,
  onRemove,
  cartTotalMinor,
}: GiftCardRedeemProps) {
  const { formatAmount } = useCurrency();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleApply(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/gift-cards/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      if (!data.valid) throw new Error(data.message ?? "Invalid gift card");

      onApply({ code: data.code, balance: data.balance });
      setCode("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not apply code");
    } finally {
      setLoading(false);
    }
  }

  const cartTotalGhs = cartTotalMinor / 100;
  const redeemGhs = applied
    ? Math.min(applied.balance, cartTotalGhs)
    : 0;

  if (applied) {
    return (
      <div className="border border-border bg-surface/30 px-4 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex gap-3">
            <Gift className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} />
            <div>
              <p className="text-[12px] font-medium">Gift card applied</p>
              <p className="mt-0.5 font-mono text-[13px]">{applied.code}</p>
              <p className="mt-1 text-[12px] text-muted">
                −{formatAmount(redeemGhs)} · Balance ₵
                {Math.max(0, applied.balance - redeemGhs).toFixed(2)} remaining
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label="Remove gift card"
            className="text-muted hover:text-foreground"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-border bg-surface/20 px-4 py-4">
      <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
        Gift card
      </p>
      <form onSubmit={handleApply} className="mt-3 flex gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="SBAC-XXXX-XXXX"
          className="min-w-0 flex-1 border border-border bg-background px-3 py-2.5 font-mono text-[13px] uppercase outline-none focus:border-foreground/30"
        />
        <button
          type="submit"
          disabled={loading || !code.trim()}
          className="shrink-0 bg-foreground px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.08em] text-background disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Apply"}
        </button>
      </form>
      {error && <p className="mt-2 text-[12px] text-red-600">{error}</p>}
      <p className="mt-2 text-[11px] text-muted">
        <Link href="/gift-cards" className="underline-offset-4 hover:underline">
          Buy a gift card
        </Link>
      </p>
    </div>
  );
}

export function computeGiftRedemptionGhs(
  applied: AppliedGiftCard | null,
  cartTotalMinor: number
) {
  if (!applied) return 0;
  const cartTotalGhs = cartTotalMinor / 100;
  return Math.min(applied.balance, cartTotalGhs);
}
