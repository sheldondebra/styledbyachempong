"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  INQUIRY_TYPES,
  type InquiryType,
  inquiryLabel,
} from "@/lib/contact";
import { useToast } from "@/context/ToastContext";

const inputClass =
  "mt-2 w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground/30";

const labelClass =
  "text-[11px] font-medium uppercase tracking-[0.12em] text-muted";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [inquiryType, setInquiryType] = useState<InquiryType>("general");
  const { success: showToast, error: toastError } = useToast();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const type = (formData.get("inquiry_type") as InquiryType) || inquiryType;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: phone || undefined,
          subject: inquiryLabel(type),
          inquiry_type: type,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setSuccess(true);
      showToast("Message sent — we'll reply within one business day");
      form.reset();
      setInquiryType("general");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to send message";
      setError(message);
      toastError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div id="contact-form" className="border border-border bg-background p-6 md:p-8 lg:p-10">
      <p className={labelClass}>Send a message</p>
      <h2 className="mt-2 font-serif text-2xl font-light tracking-tight">
        How can we help?
      </h2>
      <p className="mt-2 text-[13px] text-muted">
        Fill in the form and our studio team will get back to you.
      </p>

      {success ? (
        <div className="mt-8 border border-border bg-surface/40 p-6 text-center">
          <CheckCircle2
            className="mx-auto h-10 w-10 text-foreground"
            strokeWidth={1.25}
          />
          <p className="mt-4 font-serif text-xl font-light">Message sent</p>
          <p className="mt-2 text-[13px] text-muted">
            Thank you — we&apos;ll reply as soon as we can, usually within one
            business day.
          </p>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="mt-6 text-[12px] font-medium uppercase tracking-[0.08em] underline-offset-4 hover:underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="inquiry_type" className={labelClass}>
              What is this about?
            </label>
            <select
              id="inquiry_type"
              name="inquiry_type"
              required
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value as InquiryType)}
              className={inputClass}
            >
              {INQUIRY_TYPES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone <span className="normal-case tracking-normal">(optional)</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="024 XXX XXXX"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder="Tell us about your enquiry, measurements, or timeline…"
              className={`${inputClass} resize-none`}
            />
          </div>

          {error && <p className="text-[13px] text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 bg-foreground py-3.5 text-[11px] font-medium uppercase tracking-[0.1em] text-background transition-colors hover:bg-foreground/90 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending…
              </>
            ) : (
              "Send message"
            )}
          </button>
        </form>
      )}
    </div>
  );
}
