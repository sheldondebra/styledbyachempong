"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Check, Gift, Loader2, Sparkles } from "lucide-react";
import { GiftCardAmountPicker } from "@/components/gift-cards/GiftCardAmountPicker";
import type { GiftCardPricing } from "@/lib/gift-cards-shared";
import { useCurrency } from "@/context/CurrencyContext";
import { useToast } from "@/context/ToastContext";

const inputClass =
  "mt-2 w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground/30";

const labelClass =
  "text-[11px] font-medium uppercase tracking-[0.12em] text-muted";

type GiftCardPurchaseFormProps = {
  pricing: GiftCardPricing;
};

export function GiftCardPurchaseForm({ pricing }: GiftCardPurchaseFormProps) {
  const router = useRouter();
  const { formatAmount } = useCurrency();
  const defaultAmount =
    pricing.presets[Math.min(1, pricing.presets.length - 1)] ?? pricing.min;

  const [amount, setAmount] = useState<number>(defaultAmount);
  const [customAmount, setCustomAmount] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [purchaserName, setPurchaserName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sendToRecipient, setSendToRecipient] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedAmount = useCustom ? Number(customAmount) || 0 : amount;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (selectedAmount < pricing.min || selectedAmount > pricing.max) {
      setError(
        `Choose an amount between ${formatAmount(pricing.min)} and ${formatAmount(pricing.max)}`
      );
      return;
    }

    setLoading(true);

    try {
      const initRes = await fetch("/api/gift-cards/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          amount: selectedAmount,
          purchaser_name: purchaserName,
          phone,
          recipient_email: sendToRecipient ? recipientEmail : undefined,
          recipient_name: sendToRecipient ? recipientName : undefined,
          personal_message: message || undefined,
        }),
      });

      const initData = await initRes.json();
      if (!initRes.ok) {
        throw new Error(initData.message ?? "Could not start payment");
      }

      const { default: PaystackPop } = await import("@paystack/inline-js");
      const paystack = new PaystackPop();

      await new Promise<void>((resolve, reject) => {
        paystack.resumeTransaction(initData.access_code, {
          onSuccess: async (transaction) => {
            try {
              const completeRes = await fetch("/api/gift-cards/complete", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  reference: transaction.reference,
                  email,
                  amount: selectedAmount,
                  purchaser_name: purchaserName,
                  recipient_email: sendToRecipient ? recipientEmail : undefined,
                  recipient_name: sendToRecipient ? recipientName : undefined,
                  personal_message: message || undefined,
                }),
              });

              const cardData = await completeRes.json();
              if (!completeRes.ok) {
                throw new Error(cardData.message ?? "Gift card creation failed");
              }

              const params = new URLSearchParams({
                code: cardData.code,
                amount: String(cardData.balance),
              });
              router.push(`/gift-cards/success?${params.toString()}`);
              resolve();
            } catch (err) {
              reject(err);
            }
          },
          onCancel: () => reject(new Error("Payment cancelled")),
          onError: (err) =>
            reject(new Error(err.message ?? "Payment failed")),
        });
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      if (msg !== "Payment cancelled") setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div id="buy-gift-card" className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-12">
      <form onSubmit={handleSubmit} className="space-y-6">
        <GiftCardAmountPicker
          pricing={pricing}
          selectedAmount={amount}
          useCustom={useCustom}
          customAmount={customAmount}
          onSelectPreset={(value) => {
            setAmount(value);
            setUseCustom(false);
          }}
          onToggleCustom={setUseCustom}
          onCustomChange={setCustomAmount}
          formatAmount={formatAmount}
        />

        <section className="border border-border bg-background p-6 md:p-8">
          <p className={labelClass}>Your details</p>
          <div className="mt-5 space-y-5">
            <div>
              <label htmlFor="gc-name" className={labelClass}>
                Your name
              </label>
              <input
                id="gc-name"
                required
                value={purchaserName}
                onChange={(e) => setPurchaserName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="gc-email" className={labelClass}>
                Your email
              </label>
              <input
                id="gc-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="gc-phone" className={labelClass}>
                Phone
              </label>
              <input
                id="gc-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="024 XXX XXXX"
                className={inputClass}
              />
            </div>
          </div>
        </section>

        <section className="border border-border bg-background p-6 md:p-8">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={sendToRecipient}
              onChange={(e) => setSendToRecipient(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-foreground"
            />
            <span className="text-[13px] leading-snug">
              This is a gift for someone else (optional recipient details)
            </span>
          </label>
          {sendToRecipient && (
            <div className="mt-5 space-y-5 border-t border-border pt-5">
              <div>
                <label htmlFor="gc-recipient-name" className={labelClass}>
                  Recipient name
                </label>
                <input
                  id="gc-recipient-name"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="gc-recipient-email" className={labelClass}>
                  Recipient email
                </label>
                <input
                  id="gc-recipient-email"
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          )}
          <div className="mt-5">
            <label htmlFor="gc-message" className={labelClass}>
              Personal message (optional)
            </label>
            <textarea
              id="gc-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a note to include with the gift…"
              className={`${inputClass} resize-none`}
            />
          </div>
        </section>

        {error && <p className="text-[13px] text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 bg-foreground py-4 text-[11px] font-medium uppercase tracking-[0.12em] text-background transition-all hover:bg-foreground/90 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing…
            </>
          ) : (
            <>Purchase {formatAmount(selectedAmount)} gift card</>
          )}
        </button>
      </form>

      <aside className="h-fit space-y-5 lg:sticky lg:top-28">
        <div className="border border-border bg-gradient-to-br from-surface to-background p-6">
          <Sparkles className="h-7 w-7 text-muted" strokeWidth={1.25} />
          <h3 className="mt-4 font-serif text-xl font-light">How it works</h3>
          <ol className="mt-4 space-y-3 text-[13px] leading-relaxed text-muted">
            <li>1. Pick a value from {formatAmount(pricing.min)} upward</li>
            <li>2. Pay securely — receive your code instantly</li>
            <li>3. Share SBAC-XXXX-XXXX at checkout</li>
            <li>4. Valid for 12 months · partial use OK</li>
          </ol>
        </div>
        <div className="border border-border bg-foreground p-6 text-background">
          <Gift className="h-6 w-6 text-background/60" strokeWidth={1.25} />
          <p className="mt-3 font-serif text-lg font-light">
            Perfect for bespoke
          </p>
          <p className="mt-2 text-[12px] leading-relaxed text-background/65">
            Gift cards work on ready-to-wear and can offset a custom commission
            with Acheampong.
          </p>
        </div>
      </aside>
    </div>
  );
}

export function GiftCardCodeDisplay({
  code,
  className,
}: {
  code: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const { success, error } = useToast();

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      success("Gift card code copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      error("Could not copy code");
    }
  }

  return (
    <div className={className}>
      <p className="font-mono text-2xl tracking-[0.2em] md:text-3xl">{code}</p>
      <button
        type="button"
        onClick={copy}
        className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.1em] text-muted hover:text-foreground"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copy code
          </>
        )}
      </button>
    </div>
  );
}
