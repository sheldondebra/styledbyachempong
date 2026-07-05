"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Loader2, Tag, X } from "lucide-react";
import { useCurrency } from "@/context/CurrencyContext";
import { useToast } from "@/context/ToastContext";
import { fromMinorUnits } from "@/lib/money";

export type AppliedCoupon = {
  code: string;
  description: string | null;
  discountType: "percent" | "fixed";
  discountValue: number;
  discountMinor: number;
  maxDiscountAmount: number | null;
};

export type AppliedGiftCard = {
  code: string;
  balance: number;
};

type CheckoutDiscountsProps = {
  appliedCoupon: AppliedCoupon | null;
  appliedGiftCard: AppliedGiftCard | null;
  onApplyCoupon: (coupon: AppliedCoupon) => void;
  onRemoveCoupon: () => void;
  onApplyGiftCard: (card: AppliedGiftCard) => void;
  onRemoveGiftCard: () => void;
  couponDiscountMinor: number;
  giftRedemptionMinor: number;
};

const labelClass =
  "text-[11px] font-medium uppercase tracking-[0.12em] text-muted";

const inputClass =
  "min-w-0 flex-1 border border-border bg-background px-3 py-2.5 font-mono text-[13px] uppercase outline-none transition-colors focus:border-foreground/30 disabled:cursor-not-allowed disabled:opacity-60";

const applyClass =
  "inline-flex min-w-[5.5rem] shrink-0 items-center justify-center gap-1.5 border border-foreground bg-foreground px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.08em] text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-50";

export function CheckoutDiscounts({
  appliedCoupon,
  appliedGiftCard,
  onApplyCoupon,
  onRemoveCoupon,
  onApplyGiftCard,
  onRemoveGiftCard,
  couponDiscountMinor,
  giftRedemptionMinor,
}: CheckoutDiscountsProps) {
  const { formatAmount } = useCurrency();
  const { success, error: toastError, info } = useToast();
  const [couponInput, setCouponInput] = useState("");
  const [giftInput, setGiftInput] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [giftLoading, setGiftLoading] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [giftError, setGiftError] = useState("");

  async function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault();
    if (!couponInput.trim() || couponLoading) return;

    setCouponLoading(true);
    setCouponError("");

    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponInput }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? "Could not apply code");
      if (!data.valid) throw new Error(data.message ?? "Invalid coupon");

      onApplyCoupon({
        code: data.code,
        description: data.description,
        discountType: data.discountType,
        discountValue: data.discountValue,
        discountMinor: data.discountMinor,
        maxDiscountAmount: data.maxDiscountAmount,
      });
      setCouponInput("");
      const saved = fromMinorUnits(data.discountMinor, 2);
      success(`Applied ${data.code} — you save ${formatAmount(saved)}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not apply code";
      setCouponError(message);
      toastError(message);
    } finally {
      setCouponLoading(false);
    }
  }

  async function handleApplyGift(e: React.FormEvent) {
    e.preventDefault();
    if (!giftInput.trim() || giftLoading) return;

    setGiftLoading(true);
    setGiftError("");

    try {
      const res = await fetch("/api/gift-cards/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: giftInput }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? "Could not apply code");
      if (!data.valid) throw new Error(data.message ?? "Invalid gift card");

      onApplyGiftCard({ code: data.code, balance: data.balance });
      setGiftInput("");
      success(`Gift card ${data.code} applied`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not apply code";
      setGiftError(message);
      toastError(message);
    } finally {
      setGiftLoading(false);
    }
  }

  function handleRemoveCoupon() {
    onRemoveCoupon();
    info("Promo code removed");
  }

  const couponDiscountGhs = fromMinorUnits(couponDiscountMinor, 2);
  const giftRedemptionGhs = fromMinorUnits(giftRedemptionMinor, 2);

  return (
    <div className="space-y-5 border-t border-border bg-surface/20 px-5 py-5 md:px-6">
      <div>
        <p className={labelClass}>Promo code</p>
        {appliedCoupon ? (
          <AppliedCouponCard
            code={appliedCoupon.code}
            description={appliedCoupon.description}
            discountLabel={formatAmount(couponDiscountGhs)}
            onRemove={handleRemoveCoupon}
          />
        ) : (
          <form onSubmit={handleApplyCoupon} className="relative mt-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => {
                  setCouponInput(e.target.value.toUpperCase());
                  setCouponError("");
                }}
                placeholder="e.g. WELCOME10"
                disabled={couponLoading}
                className={inputClass}
              />
              <button
                type="submit"
                disabled={couponLoading || !couponInput.trim()}
                className={applyClass}
                aria-busy={couponLoading}
              >
                {couponLoading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Applying…
                  </>
                ) : (
                  "Apply"
                )}
              </button>
            </div>
            {couponLoading ? (
              <p className="mt-2 flex items-center gap-1.5 text-[12px] text-muted">
                <Loader2 className="h-3 w-3 animate-spin" strokeWidth={1.75} />
                Checking your code…
              </p>
            ) : null}
          </form>
        )}
        {couponError && (
          <p className="mt-2 text-[12px] text-red-600">{couponError}</p>
        )}
      </div>

      <div className="border-t border-border pt-5">
        <p className={labelClass}>Gift card</p>
        {appliedGiftCard ? (
          <AppliedCode
            code={appliedGiftCard.code}
            note={`−${formatAmount(giftRedemptionGhs)} · ${formatAmount(Math.max(0, appliedGiftCard.balance - giftRedemptionGhs))} remaining`}
            onRemove={onRemoveGiftCard}
            removeLabel="Remove gift card"
          />
        ) : (
          <form onSubmit={handleApplyGift} className="mt-2 flex gap-2">
            <input
              type="text"
              value={giftInput}
              onChange={(e) => {
                setGiftInput(e.target.value.toUpperCase());
                setGiftError("");
              }}
              placeholder="SBAC-XXXX-XXXX"
              disabled={giftLoading}
              className={inputClass}
            />
            <button
              type="submit"
              disabled={giftLoading || !giftInput.trim()}
              className={applyClass}
              aria-busy={giftLoading}
            >
              {giftLoading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Applying…
                </>
              ) : (
                "Apply"
              )}
            </button>
          </form>
        )}
        {giftError && (
          <p className="mt-2 text-[12px] text-red-600">{giftError}</p>
        )}
        {!appliedGiftCard && (
          <p className="mt-2.5 text-[11px] text-muted">
            <Link href="/gift-cards" className="underline-offset-4 hover:underline">
              Purchase a gift card
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

function AppliedCouponCard({
  code,
  description,
  discountLabel,
  onRemove,
}: {
  code: string;
  description: string | null;
  discountLabel: string;
  onRemove: () => void;
}) {
  return (
    <div className="mt-2 border border-emerald-200 bg-emerald-50/80 px-3 py-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white">
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <p className="truncate font-mono text-[13px] font-semibold text-emerald-950">
              {code}
            </p>
            <span className="rounded-full bg-emerald-600/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-emerald-800">
              Applied
            </span>
          </div>
          {description ? (
            <p className="mt-1.5 text-[12px] text-emerald-900/80">{description}</p>
          ) : null}
          <p className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-emerald-800">
            <Tag className="h-3.5 w-3.5" strokeWidth={1.75} />
            You save {discountLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove promo code"
          className="shrink-0 rounded p-1 text-emerald-700/70 transition-colors hover:bg-emerald-100 hover:text-emerald-950"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

function AppliedCode({
  code,
  note,
  onRemove,
  removeLabel,
}: {
  code: string;
  note: string;
  onRemove: () => void;
  removeLabel: string;
}) {
  return (
    <div className="mt-2 flex items-center justify-between gap-3 border border-border bg-background px-3 py-2.5">
      <div className="min-w-0">
        <p className="truncate font-mono text-[13px]">{code}</p>
        <p className="mt-0.5 text-[11px] text-muted">{note}</p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label={removeLabel}
        className="shrink-0 p-1 text-muted transition-colors hover:text-foreground"
      >
        <X className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </div>
  );
}
