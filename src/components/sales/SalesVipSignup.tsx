"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Loader2, Phone } from "lucide-react";
import { BRAND_IMAGES } from "@/lib/constants";
import { SectionLabel } from "@/components/ui/SectionLabel";

function normalizePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function isValidPhone(value: string) {
  const digits = normalizePhone(value);
  return digits.length >= 9 && digits.length <= 15;
}

export function SalesVipSignup() {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!isValidPhone(phone)) {
      setError("Enter a valid phone number (9–15 digits).");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/sales-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizePhone(phone) }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="vip-access"
      className="border-y border-border bg-surface/40"
    >
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <div className="relative min-h-[280px] lg:min-h-[440px]">
          <Image
            src={BRAND_IMAGES.hero}
            alt="Styled by Acheampong sale promotion"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-foreground/20 lg:from-foreground/50 lg:to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/70">
              VIP list
            </p>
            <p className="mt-1 font-serif text-2xl font-light text-white md:text-3xl">
              First to know. First to save.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-12 lg:px-14 lg:py-16">
          <SectionLabel>Exclusive access</SectionLabel>
          <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
            Join the VIP sale list
          </h2>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
            Leave your number for early access to flash sales, new drops, and an
            extra <span className="font-medium text-foreground">10% off</span>{" "}
            your first order.
          </p>

          {submitted ? (
            <div className="mt-8 border border-border bg-background p-6">
              <Check
                className="h-8 w-8 text-foreground"
                strokeWidth={1.25}
              />
              <p className="mt-4 font-serif text-xl font-light">
                You&apos;re on the list
              </p>
              <p className="mt-2 text-[13px] text-muted">
                We&apos;ll text you when the next promotion goes live.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label
                  htmlFor="vip-phone"
                  className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted"
                >
                  Phone number
                </label>
                <div className="relative mt-2">
                  <Phone
                    className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    strokeWidth={1.5}
                  />
                  <input
                    id="vip-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="024 XXX XXXX"
                    required
                    autoComplete="tel"
                    className="w-full border border-border bg-background py-3.5 pl-11 pr-4 text-sm outline-none transition-colors focus:border-foreground/30"
                  />
                </div>
              </div>

              {error && <p className="text-[13px] text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 bg-foreground py-3.5 text-[11px] font-medium uppercase tracking-[0.12em] text-background transition-colors hover:bg-foreground/90 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Joining…
                  </>
                ) : (
                  "Join VIP list"
                )}
              </button>

              <p className="text-[11px] leading-relaxed text-muted">
                By joining, you agree to receive promotional messages. Unsubscribe
                anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
