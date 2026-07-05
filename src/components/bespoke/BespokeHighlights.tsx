import { BESPOKE_HIGHLIGHTS } from "@/lib/bespoke";

export function BespokeHighlights() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto grid max-w-7xl divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {BESPOKE_HIGHLIGHTS.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center px-6 py-8 text-center sm:py-10"
          >
            <span className="font-serif text-3xl font-light tracking-tight md:text-4xl">
              {item.value}
            </span>
            <span className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
