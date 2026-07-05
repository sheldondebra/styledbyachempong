import { SectionLabel } from "@/components/ui/SectionLabel";
import { BESPOKE_PROCESS } from "@/lib/bespoke";

export function BespokeProcess() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <SectionLabel>The journey</SectionLabel>
        <h2 className="mt-3 max-w-lg font-serif text-3xl font-light tracking-tight md:text-4xl">
          From first conversation to final stitch
        </h2>

        <div className="relative mt-14">
          <div
            className="absolute left-4 top-0 hidden h-full w-px bg-border lg:left-[calc(50%-0.5px)] lg:block"
            aria-hidden
          />

          <ol className="space-y-12 lg:space-y-0">
            {BESPOKE_PROCESS.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <li
                  key={item.step}
                  className="relative lg:grid lg:grid-cols-2 lg:gap-16 lg:pb-16 last:lg:pb-0"
                >
                  <div
                    className={`lg:py-2 ${isEven ? "lg:col-start-1 lg:pr-12 lg:text-right" : "lg:col-start-2 lg:pl-12"}`}
                  >
                    <span className="inline-block font-serif text-5xl font-light text-border">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-light">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`hidden lg:block ${isEven ? "lg:col-start-2" : "lg:col-start-1 lg:row-start-1"}`}
                    aria-hidden
                  />

                  <span
                    className="absolute left-4 top-2 hidden h-2 w-2 -translate-x-1/2 rounded-full bg-foreground lg:left-1/2 lg:block"
                    aria-hidden
                  />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
