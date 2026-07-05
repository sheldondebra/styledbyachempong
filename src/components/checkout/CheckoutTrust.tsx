import { Lock, Package, RotateCcw, ShieldCheck } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    description: "Encrypted payments via Paystack",
  },
  {
    icon: Lock,
    title: "Safe & private",
    description: "Your details are never shared",
  },
  {
    icon: Package,
    title: "Free delivery",
    description: "On orders of 3+ items",
  },
  {
    icon: RotateCcw,
    title: "Easy returns",
    description: "14-day hassle-free returns",
  },
] as const;

export function CheckoutTrust() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {TRUST_ITEMS.map((item) => (
        <div
          key={item.title}
          className="flex gap-3 border border-border bg-surface/30 px-4 py-3.5"
        >
          <item.icon
            className="mt-0.5 h-4 w-4 shrink-0 text-muted"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-[12px] font-medium">{item.title}</p>
            <p className="mt-0.5 text-[11px] text-muted">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
