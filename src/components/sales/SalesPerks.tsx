import { SALES_PERKS } from "@/lib/sales";

export function SalesPerks() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto grid max-w-7xl divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {SALES_PERKS.map((perk) => (
          <div key={perk.title} className="px-6 py-8 md:px-8 md:py-10">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              {perk.title}
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">
              {perk.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
