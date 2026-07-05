import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  AtSign,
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

function ActionCard({
  href,
  external,
  icon,
  label,
  detail,
}: {
  href: string;
  external?: boolean;
  icon: ReactNode;
  label: string;
  detail: string;
}) {
  const className =
    "group flex flex-col justify-between border border-border bg-background p-5 transition-colors hover:border-foreground/20 hover:bg-surface/50 sm:p-6";

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center border border-border bg-surface/60">
          {icon}
        </div>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
          strokeWidth={1.5}
        />
      </div>
      <div className="mt-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
          {label}
        </p>
        <p className="mt-1.5 text-[14px] leading-snug">{detail}</p>
      </div>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export function ContactQuickActions() {
  const whatsAppUrl = getWhatsAppUrl();
  const telUrl = getTelUrl();
  const phoneDisplay = getStudioPhoneDisplay();
  const directionsUrl = getGoogleMapsDirectionsUrl();

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-14">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {whatsAppUrl ? (
            <ActionCard
              href={whatsAppUrl}
              external
              icon={
                <MessageCircle
                  className="h-[18px] w-[18px] text-[#25D366]"
                  strokeWidth={1.5}
                />
              }
              label="WhatsApp"
              detail="Fastest way to reach us — chat live"
            />
          ) : (
            <ActionCard
              href="#contact-form"
              icon={
                <MessageCircle
                  className="h-[18px] w-[18px] text-muted"
                  strokeWidth={1.5}
                />
              }
              label="Message"
              detail="Send us a note via the form below"
            />
          )}

          <ActionCard
            href={`mailto:${CONTACT.email}`}
            external
            icon={<Mail className="h-[18px] w-[18px] text-muted" strokeWidth={1.5} />}
            label="Email"
            detail={CONTACT.email}
          />

          {telUrl && phoneDisplay ? (
            <ActionCard
              href={telUrl}
              external
              icon={<Phone className="h-[18px] w-[18px] text-muted" strokeWidth={1.5} />}
              label="Call"
              detail={phoneDisplay}
            />
          ) : (
            <ActionCard
              href={`mailto:${CONTACT.email}`}
              external
              icon={<Clock className="h-[18px] w-[18px] text-muted" strokeWidth={1.5} />}
              label="Response time"
              detail={STUDIO.responseTime}
            />
          )}

          <ActionCard
            href={directionsUrl}
            external
            icon={<MapPin className="h-[18px] w-[18px] text-muted" strokeWidth={1.5} />}
            label="Directions"
            detail={`${STUDIO.addressLine1}, ${STUDIO.addressLine2}`}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border border-border bg-surface/30 px-5 py-4 text-[13px] text-muted">
          <span className="flex items-center gap-2">
            <AtSign className="h-4 w-4" strokeWidth={1.5} />
            <a
              href={SOCIAL.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              DM us on Instagram for custom orders
            </a>
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" aria-hidden />
          <span>{STUDIO.responseTime}</span>
        </div>
      </div>
    </section>
  );
}
