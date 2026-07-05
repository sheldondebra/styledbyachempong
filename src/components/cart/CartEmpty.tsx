import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CartEmpty() {
  return (
    <div className="border border-border bg-surface/30 px-6 py-20 text-center md:py-28">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background">
        <ShoppingBag
          className="h-7 w-7 text-muted"
          strokeWidth={1.25}
          aria-hidden
        />
      </div>
      <p className="mt-6 font-serif text-2xl font-light tracking-tight md:text-3xl">
        Your bag is empty
      </p>
      <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-muted">
        Discover bespoke apparel and ready-to-wear pieces crafted with intention
        in our Accra studio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/shop">Shop collection</Button>
        <Button href="/collections" variant="outline">
          Browse collections
        </Button>
      </div>
      <div className="mx-auto mt-10 flex max-w-sm flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/sales"
          className="inline-flex items-center justify-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
        >
          View sale
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
        <span className="hidden text-border sm:inline" aria-hidden>
          ·
        </span>
        <Link
          href="/gift-cards"
          className="inline-flex items-center justify-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
        >
          Gift cards
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </div>
      <p className="mt-8 text-[12px] text-muted">
        Need help?{" "}
        <Link href="/contact" className="underline-offset-4 hover:underline">
          Contact us
        </Link>
      </p>
    </div>
  );
}
