import { ExternalLink, MapPin, Navigation } from "lucide-react";
import {
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  getGoogleMapsPlaceUrl,
  STUDIO,
} from "@/lib/contact";

export function ContactMap() {
  const embedUrl = getGoogleMapsEmbedUrl();
  const directionsUrl = getGoogleMapsDirectionsUrl();
  const placeUrl = getGoogleMapsPlaceUrl();

  return (
    <section id="studio-map" className="border-t border-border bg-surface/30">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Visit the studio
            </p>
            <h2 className="mt-2 font-serif text-2xl font-light tracking-tight md:text-3xl">
              Find us in Accra
            </h2>
            <p className="mt-2 flex items-start gap-2 text-[14px] text-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>
                {STUDIO.addressLine1}
                <br />
                {STUDIO.addressLine2}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors hover:border-foreground hover:text-foreground"
            >
              <Navigation className="h-3.5 w-3.5" strokeWidth={1.5} />
              Get directions
            </a>
            <a
              href={placeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:border-foreground hover:text-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="relative mt-8 aspect-[16/10] overflow-hidden border border-border bg-surface sm:aspect-[21/9]">
          <iframe
            title={`${STUDIO.name} location on Google Maps`}
            src={embedUrl}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <p className="mt-4 text-[12px] text-muted">
          Studio visits by appointment. {STUDIO.tagline}
        </p>
      </div>
    </section>
  );
}
