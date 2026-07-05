"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  BESPOKE_GARMENT_TYPES,
  BESPOKE_SERVICES,
  BESPOKE_TIMELINES,
  type BespokeServiceId,
  bespokeServiceLabel,
} from "@/lib/bespoke";

const inputClass =
  "mt-2 w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground/30";

const labelClass =
  "text-[11px] font-medium uppercase tracking-[0.12em] text-muted";

export function BespokeRequestForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [service, setService] = useState<BespokeServiceId>("custom-garment");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/bespoke", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") ?? "").trim(),
          email: String(formData.get("email") ?? "").trim(),
          phone: String(formData.get("phone") ?? "").trim(),
          service: formData.get("service") ?? service,
          garment_type: formData.get("garment_type"),
          timeline: formData.get("timeline"),
          measurements: String(formData.get("measurements") ?? "").trim(),
          vision: String(formData.get("vision") ?? "").trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setSuccess(true);
      form.reset();
      setService("custom-garment");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit request");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div id="request-design" className="border border-border bg-background p-6 md:p-8 lg:p-10">
      {success ? (
        <div className="py-8 text-center">
          <CheckCircle2
            className="mx-auto h-12 w-12 text-foreground"
            strokeWidth={1.15}
          />
          <p className="mt-5 font-serif text-2xl font-light">Request received</p>
          <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-muted">
            Acheampong will review your brief and reach out to schedule a
            consultation or fitting at the studio.
          </p>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="mt-8 text-[11px] font-medium uppercase tracking-[0.1em] underline-offset-4 hover:underline"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="service" className={labelClass}>
              Service
            </label>
            <select
              id="service"
              name="service"
              required
              value={service}
              onChange={(e) => setService(e.target.value as BespokeServiceId)}
              className={inputClass}
            >
              {BESPOKE_SERVICES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="bespoke-name" className={labelClass}>
                Full name
              </label>
              <input
                id="bespoke-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="bespoke-phone" className={labelClass}>
                Phone
              </label>
              <input
                id="bespoke-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="024 XXX XXXX"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="bespoke-email" className={labelClass}>
              Email
            </label>
            <input
              id="bespoke-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="garment_type" className={labelClass}>
                Garment type
              </label>
              <select
                id="garment_type"
                name="garment_type"
                required
                className={inputClass}
              >
                {BESPOKE_GARMENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="timeline" className={labelClass}>
                Timeline
              </label>
              <select
                id="timeline"
                name="timeline"
                required
                className={inputClass}
              >
                {BESPOKE_TIMELINES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="measurements" className={labelClass}>
              Measurements{" "}
              <span className="normal-case tracking-normal">(optional)</span>
            </label>
            <textarea
              id="measurements"
              name="measurements"
              rows={2}
              placeholder="Bust, waist, hip, height — or note if you need a fitting"
              className={`${inputClass} resize-none`}
            />
          </div>

          <div>
            <label htmlFor="vision" className={labelClass}>
              Your vision
            </label>
            <textarea
              id="vision"
              name="vision"
              rows={5}
              required
              placeholder="Occasion, colours, fabric preferences, inspiration links…"
              className={`${inputClass} resize-none`}
            />
          </div>

          {error && <p className="text-[13px] text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 bg-foreground py-4 text-[11px] font-medium uppercase tracking-[0.12em] text-background transition-colors hover:bg-foreground/90 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting…
              </>
            ) : (
              `Submit ${bespokeServiceLabel(service).toLowerCase()} request`
            )}
          </button>
        </form>
      )}
    </div>
  );
}
