import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const STEPS = [
  { label: "Cart", href: null, current: true },
  { label: "Checkout", href: "/checkout", current: false },
  { label: "Confirmation", href: null, current: false },
] as const;

export function CartHero() {
  return (
    <section className="border-b border-border bg-surface/50 pt-28 md:pt-36">
      <div className="mx-auto max-w-7xl px-6 pb-10 lg:px-10 lg:pb-12">
        <SectionLabel>Shopping bag</SectionLabel>
        <h1 className="mt-4 font-serif text-4xl font-light tracking-tight md:text-5xl">
          Your cart
        </h1>
        <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted md:text-[15px]">
          Review your selections before checkout. Bespoke pieces ship from our
          Accra studio within 2–4 business days.
        </p>

        <nav aria-label="Checkout progress" className="mt-8">
          <ol className="flex flex-wrap items-center gap-2 sm:gap-3">
            {STEPS.map((step, index) => (
              <li key={step.label} className="flex items-center gap-2 sm:gap-3">
                {index > 0 && (
                  <span
                    className="hidden h-px w-6 bg-border sm:block"
                    aria-hidden
                  />
                )}
                {step.href ? (
                  <Link
                    href={step.href}
                    className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:text-foreground"
                  >
                    {step.label}
                  </Link>
                ) : (
                  <span
                    aria-current={step.current ? "step" : undefined}
                    className={cn(
                      "text-[11px] font-medium uppercase tracking-[0.12em]",
                      step.current ? "text-foreground" : "text-muted/60"
                    )}
                  >
                    {step.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
