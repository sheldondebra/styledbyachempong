import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  CONTACT,
  getGoogleMapsDirectionsUrl,
  getStudioPhoneDisplay,
  getTelUrl,
  getWhatsAppUrl,
  STUDIO,
} from "@/lib/contact";
import { SOCIAL } from "@/lib/social";
import { JOURNAL_FAQ } from "@/lib/journal-seo";

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border-b border-border py-5">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[15px] font-medium leading-snug marker:content-none [&::-webkit-details-marker]:hidden">
        {question}
        <span className="mt-0.5 text-muted transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
        {answer}
      </p>
    </details>
  );
}

export function JournalContactSection() {
  const whatsAppUrl = getWhatsAppUrl();
  const telUrl = getTelUrl();
  const phoneDisplay = getStudioPhoneDisplay();
  const directionsUrl = getGoogleMapsDirectionsUrl();

  return (
    <>
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                Contact the studio
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
                Questions about style, fit, or bespoke?
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
                Reach {STUDIO.name} in {STUDIO.addressLine1} — we help with
                sizing, custom commissions, press enquiries, and order support.{" "}
                {STUDIO.responseTime}
              </p>

              <ul className="mt-8 space-y-4 text-[14px]">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} />
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {CONTACT.email}
                  </a>
                </li>
                {telUrl && phoneDisplay ? (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} />
                    <a href={telUrl} className="transition-colors hover:text-foreground">
                      {phoneDisplay}
                    </a>
                  </li>
                ) : null}
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} />
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    {STUDIO.addressLine1}, {STUDIO.addressLine2}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} />
                  <span className="text-muted">
                    {STUDIO.hours.map((h) => `${h.days}: ${h.time}`).join(" · ")}
                  </span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                {whatsAppUrl ? (
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] px-6 py-3 text-[12px] font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#20BD5A]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                    WhatsApp
                  </a>
                ) : null}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-border px-6 py-3 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  Contact form
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
                <a
                  href={SOCIAL.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-6 py-3 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors hover:border-foreground"
                >
                  {SOCIAL.instagram.handle}
                </a>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                FAQ
              </p>
              <h3 className="mt-3 font-serif text-2xl font-light">
                Common questions
              </h3>
              <div className="mt-6 border-t border-border">
                {JOURNAL_FAQ.map((item) => (
                  <FaqItem
                    key={item.question}
                    question={item.question}
                    answer={item.answer}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
