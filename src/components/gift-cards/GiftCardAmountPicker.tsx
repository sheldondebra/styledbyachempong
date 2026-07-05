import type { GiftCardPricing } from "@/lib/gift-cards-shared";
import { cn } from "@/lib/utils";

type GiftCardPreviewProps = {
  amountLabel: string;
  className?: string;
};

export function GiftCardPreview({ amountLabel, className }: GiftCardPreviewProps) {
  return (
    <div
      className={cn(
        "relative aspect-[1.586/1] w-full max-w-[340px] overflow-hidden rounded-xl",
        "bg-gradient-to-br from-[#1a1a1a] via-[#2d2d2d] to-[#111111]",
        "shadow-[0_24px_64px_rgba(0,0,0,0.28)]",
        "ring-1 ring-white/10",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_45%)]" />
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute -bottom-10 -left-6 h-36 w-36 rounded-full bg-white/[0.04] blur-2xl" />

      <div className="relative flex h-full flex-col justify-between p-6 md:p-7">
        <div>
          <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-white/45">
            Styled by Acheampong
          </p>
          <p className="mt-1 font-serif text-lg font-light text-white/90">
            Gift Card
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
            Value
          </p>
          <p className="mt-1 font-serif text-4xl font-light tabular-nums tracking-tight text-white md:text-[2.75rem]">
            {amountLabel}
          </p>
        </div>

        <div className="flex items-end justify-between gap-4">
          <p className="font-mono text-[11px] tracking-[0.18em] text-white/35">
            SBAC-••••-••••
          </p>
          <p className="text-[9px] uppercase tracking-[0.16em] text-white/30">
            12 mo
          </p>
        </div>
      </div>
    </div>
  );
}

type GiftCardAmountPickerProps = {
  pricing: GiftCardPricing;
  selectedAmount: number;
  useCustom: boolean;
  customAmount: string;
  onSelectPreset: (value: number) => void;
  onToggleCustom: (value: boolean) => void;
  onCustomChange: (value: string) => void;
  formatAmount: (amount: number) => string;
};

export function GiftCardAmountPicker({
  pricing,
  selectedAmount,
  useCustom,
  customAmount,
  onSelectPreset,
  onToggleCustom,
  onCustomChange,
  formatAmount,
}: GiftCardAmountPickerProps) {
  const displayAmount = useCustom
    ? Number(customAmount) || pricing.min
    : selectedAmount;

  return (
    <section className="overflow-hidden border border-border bg-foreground text-background">
      <div className="grid lg:grid-cols-[1fr_auto]">
        <div className="p-6 md:p-8 lg:p-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-background/50">
            Amount
          </p>
          <h2 className="mt-2 font-serif text-2xl font-light md:text-3xl">
            Choose a value
          </h2>
          <p className="mt-3 max-w-md text-[13px] leading-relaxed text-background/65">
            From {formatAmount(pricing.min)} — based on our lowest-priced piece.
            Presets scale up for larger gifts and bespoke commissions.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {pricing.presets.map((value) => {
              const active = !useCustom && selectedAmount === value;
              const isBase = value === pricing.min;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => onSelectPreset(value)}
                  className={cn(
                    "relative border px-4 py-4 text-left transition-all duration-300",
                    active
                      ? "border-background bg-background text-foreground shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
                      : "border-background/20 bg-background/5 hover:border-background/40 hover:bg-background/10"
                  )}
                >
                  {isBase && (
                    <span className="mb-2 block text-[9px] font-medium uppercase tracking-[0.14em] text-background/45">
                      From
                    </span>
                  )}
                  <span className="block text-[15px] font-medium tabular-nums md:text-base">
                    {formatAmount(value)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 border border-background/15 bg-background/5 p-4">
            <label className="flex cursor-pointer items-center gap-3 text-[13px]">
              <input
                type="checkbox"
                checked={useCustom}
                onChange={(e) => onToggleCustom(e.target.checked)}
                className="h-4 w-4 accent-background"
              />
              Enter a custom amount
            </label>
            {useCustom && (
              <input
                type="number"
                min={pricing.min}
                max={pricing.max}
                value={customAmount}
                onChange={(e) => onCustomChange(e.target.value)}
                placeholder={`${formatAmount(pricing.min)} – ${formatAmount(pricing.max)}`}
                className="mt-3 w-full border border-background/20 bg-background/10 px-4 py-3 text-sm text-background outline-none placeholder:text-background/35 focus:border-background/50"
              />
            )}
          </div>
        </div>

        <div className="flex items-center justify-center border-t border-background/10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_70%)] p-8 lg:border-l lg:border-t-0 lg:p-10">
          <GiftCardPreview amountLabel={formatAmount(displayAmount)} />
        </div>
      </div>
    </section>
  );
}
