import { Clock, MapPin } from "lucide-react";
import { SocialHandles, SocialLinks } from "@/components/ui/SocialLinks";
import { CONTACT, STUDIO } from "@/lib/contact";

export function ContactStudioInfo() {
  return (
    <aside className="space-y-6">
      <div className="border border-border bg-background p-6 md:p-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
          Studio
        </p>
        <h2 className="mt-2 font-serif text-xl font-light">{STUDIO.name}</h2>
        <p className="mt-3 flex items-start gap-2.5 text-[14px] leading-relaxed text-muted">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>
            {STUDIO.addressLine1}
            <br />
            {STUDIO.addressLine2}
          </span>
        </p>
        <p className="mt-4 text-[13px] text-muted">{STUDIO.tagline}</p>
      </div>

      <div className="border border-border bg-background p-6 md:p-8">
        <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
          <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
          Studio hours
        </p>
        <ul className="mt-4 space-y-3">
          {STUDIO.hours.map((slot) => (
            <li
              key={slot.days}
              className="flex items-center justify-between gap-4 text-[13px]"
            >
              <span className="text-muted">{slot.days}</span>
              <span className="font-medium tabular-nums">{slot.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-border bg-background p-6 md:p-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
          Email
        </p>
        <a
          href={`mailto:${CONTACT.email}`}
          className="mt-3 block text-[14px] transition-colors hover:text-muted"
        >
          {CONTACT.email}
        </a>

        <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
          Follow
        </p>
        <div className="mt-4">
          <SocialLinks />
        </div>
        <SocialHandles className="mt-4" />
      </div>
    </aside>
  );
}
