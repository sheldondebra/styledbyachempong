"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Loader2, Mail, Phone, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { createClient } from "@/lib/supabase/client";
import { isValidPhone, normalizePhone } from "@/lib/phone";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

type AuthMethod = "email" | "phone";
type Step = "identify" | "verify";

const inputClass =
  "mt-2 w-full border border-border bg-background px-4 py-3.5 text-[15px] outline-none transition-colors placeholder:text-muted/70 focus:border-foreground/40 focus:ring-2 focus:ring-foreground/5";

const labelClass =
  "text-[11px] font-medium uppercase tracking-[0.14em] text-muted";

export function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refresh } = useAuth();
  const { success, error: toastError } = useToast();

  const [method, setMethod] = useState<AuthMethod>("phone");
  const [step, setStep] = useState<Step>("identify");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (searchParams.get("error") === "auth") {
      setError("Sign-in link expired or invalid. Please request a new code.");
    }
  }, [searchParams]);

  async function sendCode(e?: React.FormEvent) {
    e?.preventDefault();
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      if (method === "email") {
        const trimmed = email.trim().toLowerCase();
        if (!trimmed) throw new Error("Enter your email address");

        const { error: otpError } = await supabase.auth.signInWithOtp({
          email: trimmed,
          options: {
            shouldCreateUser: true,
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/account`,
          },
        });

        if (otpError) throw otpError;
        success(`Code sent to ${trimmed}`);
      } else {
        if (!isValidPhone(phone)) {
          throw new Error("Enter a valid Ghana number (e.g. 024 XXX XXXX)");
        }

        const normalized = normalizePhone(phone);
        const { error: otpError } = await supabase.auth.signInWithOtp({
          phone: normalized,
          options: { shouldCreateUser: true },
        });

        if (otpError) throw otpError;
        success(`Code sent to ${normalized}`);
      }

      setStep("verify");
      setCode("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not send code";
      setError(message);
      toastError(message);
    } finally {
      setLoading(false);
    }
  }

  async function verifyCode(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();
      const token = code.trim();

      if (token.length < 6) {
        throw new Error("Enter the 6-digit verification code");
      }

      if (method === "email") {
        const { error: verifyError } = await supabase.auth.verifyOtp({
          email: email.trim().toLowerCase(),
          token,
          type: "email",
        });
        if (verifyError) throw verifyError;
      } else {
        const { error: verifyError } = await supabase.auth.verifyOtp({
          phone: normalizePhone(phone),
          token,
          type: "sms",
        });
        if (verifyError) throw verifyError;
      }

      await refresh();
      success("Welcome back!");
      router.push("/account");
      router.refresh();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Invalid or expired code";
      setError(message);
      toastError(message);
    } finally {
      setLoading(false);
    }
  }

  function switchMethod(next: AuthMethod) {
    if (next === method) return;
    setMethod(next);
    setStep("identify");
    setError("");
    setCode("");
  }

  const contactHint =
    method === "email" ? email.trim().toLowerCase() : normalizePhone(phone);

  return (
    <div>
      <div className="lg:hidden">
        <Link
          href="/"
          className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:text-foreground"
        >
          ← Back to shop
        </Link>
      </div>

      <div className="mt-6 lg:mt-0">
        <BrandLogo variant="light" className="h-7 sm:h-8" />
        <p className={`${labelClass} mt-6`}>Account</p>
        <h2 className="mt-2 font-serif text-3xl font-light tracking-tight">
          {step === "identify" ? "Sign in" : "Enter your code"}
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-muted">
          {step === "identify"
            ? "We'll send a one-time code — no password needed."
            : `We sent a 6-digit code to ${contactHint || "you"}.`}
        </p>
      </div>

      <div className="mt-8 border border-border bg-background p-6 sm:p-8">
        {step === "identify" ? (
          <>
            <div className="grid grid-cols-2 gap-2 rounded-full border border-border bg-surface/40 p-1">
              <button
                type="button"
                onClick={() => switchMethod("phone")}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-[11px] font-medium uppercase tracking-[0.1em] transition-all",
                  method === "phone"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-muted hover:text-foreground"
                )}
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
                Phone
              </button>
              <button
                type="button"
                onClick={() => switchMethod("email")}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-[11px] font-medium uppercase tracking-[0.1em] transition-all",
                  method === "email"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-muted hover:text-foreground"
                )}
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
                Email
              </button>
            </div>

            <form onSubmit={sendCode} className="mt-6 space-y-5">
              {method === "email" ? (
                <div>
                  <label htmlFor="auth-email" className={labelClass}>
                    Email address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              ) : (
                <div>
                  <label htmlFor="auth-phone" className={labelClass}>
                    Phone number
                  </label>
                  <input
                    id="auth-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="024 XXX XXXX"
                    className={inputClass}
                  />
                  <p className="mt-2 text-[12px] text-muted">
                    Ghana numbers only · SMS verification
                  </p>
                </div>
              )}

              {error && (
                <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 bg-foreground py-3.5 text-[12px] font-medium uppercase tracking-[0.1em] text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending code…
                  </>
                ) : (
                  "Continue"
                )}
              </button>
            </form>

            <p className="mt-5 flex items-start gap-2 text-[12px] leading-relaxed text-muted">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
              New customer? We&apos;ll create your account automatically when you
              verify your {method === "email" ? "email" : "number"}.
            </p>
          </>
        ) : (
          <form onSubmit={verifyCode} className="space-y-5">
            <div>
              <label htmlFor="auth-code" className={labelClass}>
                Verification code
              </label>
              <input
                id="auth-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                maxLength={6}
                autoFocus
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                placeholder="· · · · · ·"
                className={cn(inputClass, "text-center text-2xl tracking-[0.45em]")}
              />
            </div>

            {error && (
              <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || code.length < 6}
              className="flex w-full items-center justify-center gap-2 bg-foreground py-3.5 text-[12px] font-medium uppercase tracking-[0.1em] text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying…
                </>
              ) : (
                "Sign in"
              )}
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setStep("identify");
                  setCode("");
                  setError("");
                }}
                className="inline-flex items-center gap-1.5 text-[12px] text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                Change {method === "email" ? "email" : "number"}
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => void sendCode()}
                className="text-[12px] font-medium text-foreground underline-offset-4 hover:underline disabled:opacity-50"
              >
                Resend code
              </button>
            </div>
          </form>
        )}
      </div>

      <p className="mt-6 text-center text-[12px] text-muted">
        Need help?{" "}
        <Link href="/contact" className="text-foreground underline-offset-4 hover:underline">
          Contact the studio
        </Link>
      </p>
    </div>
  );
}
