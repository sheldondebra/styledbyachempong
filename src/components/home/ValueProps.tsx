import { CreditCard, Headphones, RotateCcw, Truck } from "lucide-react";
import { VALUE_PROPS } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const icons = [Truck, CreditCard, RotateCcw, Headphones];

export function ValueProps() {
  return (
    <section className="border-y border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-14">
        <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((prop, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={prop.title} delay={index * 0.06}>
                <div
                  className={cn(
                    "flex h-full flex-col items-center bg-foreground px-6 py-8 text-center sm:py-10"
                  )}
                >
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-background/90">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.25} />
                  </span>
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-background">
                    {prop.title}
                  </h3>
                  <p className="mt-2.5 max-w-[220px] text-[13px] leading-relaxed text-background/55">
                    {prop.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
