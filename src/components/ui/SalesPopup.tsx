"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Check, Copy, Phone, X } from "lucide-react";
import { BRAND_IMAGES } from "@/lib/constants";
import { useToast } from "@/context/ToastContext";

const STORAGE_KEY = "acheampong-sales-popup";
const DISMISS_DAYS = 7;
const SHOW_DELAY_MS = 3500;

type PopupState = {
  dismissedAt?: number;
  subscribed?: boolean;
  phone?: string;
};

type ActivePromo = {
  code: string;
  caption: string;
};

const HIDDEN_PATH_PREFIXES = [
  "/admin",
  "/checkout",
  "/cart",
  "/auth",
  "/account",
];

function readState(): PopupState {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PopupState) : {};
  } catch {
    return {};
  }
}

function writeState(state: PopupState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function shouldShowPopup() {
  const state = readState();
  if (state.subscribed) return false;
  if (!state.dismissedAt) return true;
  const elapsed = Date.now() - state.dismissedAt;
  return elapsed > DISMISS_DAYS * 24 * 60 * 60 * 1000;
}

function normalizePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function isValidPhone(value: string) {
  const digits = normalizePhone(value);
  return digits.length >= 9 && digits.length <= 15;
}

function isHiddenPath(pathname: string) {
  return HIDDEN_PATH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function SalesPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [promo, setPromo] = useState<ActivePromo | null>(null);
  const [copied, setCopied] = useState(false);
  const { success, error: toastError, info } = useToast();

  useEffect(() => {
    if (isHiddenPath(pathname)) return;

    let cancelled = false;
    let timer: number | undefined;

    async function loadPromo() {
      try {
        const res = await fetch("/api/promo/active", { cache: "no-store" });
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as {
          active: boolean;
          code?: string;
          caption?: string;
        };
        if (data.active && data.code && data.caption) {
          setPromo({ code: data.code, caption: data.caption });
        }
      } catch {
        /* popup still works without promo */
      }
    }

    void loadPromo();

    if (!shouldShowPopup()) return;

    timer = window.setTimeout(() => {
      if (!cancelled) setOpen(true);
    }, SHOW_DELAY_MS);

    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function close() {
    setOpen(false);
    writeState({ ...readState(), dismissedAt: Date.now() });
  }

  function closeAfterSubscribe() {
    setOpen(false);
  }

  async function copyPromoCode() {
    if (!promo) return;
    try {
      await navigator.clipboard.writeText(promo.code);
      setCopied(true);
      success(`Code ${promo.code} copied`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toastError("Could not copy code");
    }
  }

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
    } catch {
      /* still mark joined locally */
    } finally {
      writeState({
        subscribed: true,
        phone: normalizePhone(phone),
        dismissedAt: Date.now(),
      });
      setSubmitted(true);
      setLoading(false);
      info("You're on the VIP list — we'll text you when sales go live");
    }
  }

  if (!open || isHiddenPath(pathname)) return null;

  const promoLabel = promo?.code ?? "10% off";
  const promoDetail = promo?.caption ?? "Enter your number for exclusive offers and sale alerts.";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-3 sm:items-center sm:p-6"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close sales popup"
        onClick={submitted ? closeAfterSubscribe : close}
        className="absolute inset-0 bg-foreground/50 backdrop-blur-md"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sales-popup-title"
        className="relative w-full max-w-[440px] overflow-hidden rounded-3xl bg-background shadow-[0_24px_80px_rgba(0,0,0,0.25)] animate-fade-up"
      >
        {submitted ? (
          <div className="px-8 py-10 text-center">
            <button
              type="button"
              onClick={closeAfterSubscribe}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-md transition-colors hover:bg-surface"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>

            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-foreground text-background">
              <Check className="h-7 w-7" strokeWidth={2} />
            </span>

            <h2
              id="sales-popup-title"
              className="mt-6 font-serif text-3xl font-light tracking-tight"
            >
              Thank you!
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              You&apos;re on our VIP list. We&apos;ll text you at{" "}
              <span className="font-medium text-foreground">{phone}</span> when
              the next sale goes live.
            </p>

            {promo ? (
              <p className="mt-4 text-[13px] text-muted">
                Use code{" "}
                <span className="font-mono font-semibold text-foreground">
                  {promo.code}
                </span>{" "}
                at checkout today.
              </p>
            ) : null}

            <button
              type="button"
              onClick={closeAfterSubscribe}
              className="mt-8 w-full rounded-full bg-foreground py-3.5 text-[12px] font-medium uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90"
            >
              Continue shopping
            </button>

            <Link
              href="/shop"
              onClick={closeAfterSubscribe}
              className="mt-4 inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
            >
              Shop collection
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        ) : (
          <>
            <div className="relative mx-3 mt-3 aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                src={BRAND_IMAGES.hero}
                alt=""
                fill
                className="object-cover object-center"
                sizes="440px"
                aria-hidden
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white text-foreground shadow-lg transition-colors hover:bg-white/90 sm:right-3.5 sm:top-3.5"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>

              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block rounded-full bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground">
                  Limited offer
                </span>
                <p className="mt-2 font-serif text-3xl font-light leading-none tracking-tight text-white">
                  {promoLabel}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
              <h2
                id="sales-popup-title"
                className="font-serif text-xl font-light tracking-tight"
              >
                VIP sale alerts
              </h2>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                {promoDetail}
              </p>

              {promo ? (
                <button
                  type="button"
                  onClick={() => void copyPromoCode()}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 font-mono text-sm font-bold tracking-widest text-foreground transition-colors hover:bg-amber-400/20"
                >
                  {promo.code}
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-600" strokeWidth={2.5} />
                  ) : (
                    <Copy className="h-4 w-4 opacity-60" strokeWidth={2} />
                  )}
                </button>
              ) : null}

              <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                <div className="relative">
                  <Phone
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    strokeWidth={1.5}
                  />
                  <input
                    id="sales-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+233 XX XXX XXXX"
                    className="w-full rounded-2xl border border-border bg-surface py-3.5 pl-11 pr-4 text-[15px] outline-none transition-all placeholder:text-muted focus:border-foreground focus:bg-background focus:ring-2 focus:ring-foreground/10"
                  />
                </div>
                {error && (
                  <p className="px-1 text-[13px] text-red-600">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-3.5 text-[12px] font-medium uppercase tracking-[0.12em] text-background transition-all hover:opacity-90 disabled:opacity-60"
                >
                  {loading ? "Joining…" : "Get sale access"}
                  {!loading && (
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  )}
                </button>
              </form>

              <button
                type="button"
                onClick={close}
                className="mt-3 w-full rounded-full py-2.5 text-[12px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-foreground"
              >
                Maybe later
              </button>

              <p className="mt-4 text-center">
                <Link
                  href="/shop"
                  onClick={close}
                  className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
                >
                  Shop now
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
