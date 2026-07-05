import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BESPOKE_SERVICES } from "@/lib/bespoke";
import { cn } from "@/lib/utils";

export function BespokeServices() {
  return (
    <section className="bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-lg">
            <SectionLabel>Services</SectionLabel>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
              What we create together
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              From a blank sketch to the final press — every step happens
              in-house under Acheampong&apos;s direction.
            </p>
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            04 offerings
          </p>
        </div>

        <ul className="mt-12 divide-y divide-border border-y border-border">
          {BESPOKE_SERVICES.map((service, index) => (
            <li
              key={service.id}
              className="group grid gap-4 py-8 transition-colors hover:bg-background/60 md:grid-cols-[4rem_1fr_auto] md:items-center md:gap-8 md:px-6 md:py-10"
            >
              <span className="font-serif text-4xl font-light text-border transition-colors group-hover:text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-serif text-xl font-light md:text-2xl">
                  {service.label}
                </h3>
                <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
              <a
                href="#request-design"
                className={cn(
                  "inline-flex items-center gap-1.5 self-start text-[11px] font-medium uppercase tracking-[0.1em] text-muted",
                  "transition-colors group-hover:text-foreground md:self-center"
                )}
              >
                Enquire
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
