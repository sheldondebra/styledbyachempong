import Link from "next/link";
import { Check, MapPin, MessageCircle } from "lucide-react";
import { BespokeRequestForm } from "@/components/bespoke/BespokeRequestForm";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  getGoogleMapsDirectionsUrl,
  getWhatsAppUrl,
  STUDIO,
} from "@/lib/contact";
import { BESPOKE_PROMISES, DESIGNER } from "@/lib/bespoke";

export function BespokeCommission() {
  const whatsAppUrl = getWhatsAppUrl(
    `Hi ${DESIGNER.studio}, I'd like to start a bespoke commission with ${DESIGNER.name}.`
  );
  const directionsUrl = getGoogleMapsDirectionsUrl();

  return (
    <section className="bg-surface/30">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-10 max-w-xl">
          <SectionLabel>Commission</SectionLabel>
          <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
            Begin your bespoke piece
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            Share your brief below or reach out directly. Acheampong personally
            reviews every commission request.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-12 xl:grid-cols-[1fr_380px]">
          <BespokeRequestForm />

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="border border-border bg-background p-6 md:p-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                What to expect
              </p>
              <ul className="mt-5 space-y-3">
                {BESPOKE_PROMISES.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-[13px] leading-snug text-muted"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-foreground"
                      strokeWidth={1.5}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-border bg-background p-6 md:p-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                Prefer to talk first?
              </p>
              <div className="mt-5 space-y-3">
                {whatsAppUrl && (
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 border border-border px-4 py-3 text-[13px] transition-colors hover:border-foreground/25 hover:bg-surface/50"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#25D366]"
                      strokeWidth={1.5}
                    />
                    WhatsApp the designer
                  </a>
                )}
                <Link
                  href="/contact"
                  className="flex items-center gap-3 border border-border px-4 py-3 text-[13px] text-muted transition-colors hover:border-foreground/25 hover:bg-surface/50 hover:text-foreground"
                >
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  Book a studio visit
                </Link>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border border-border px-4 py-3 text-[13px] text-muted transition-colors hover:border-foreground/25 hover:bg-surface/50 hover:text-foreground"
                >
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  {STUDIO.addressLine1}, {STUDIO.addressLine2}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
