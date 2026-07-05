"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CheckoutEmpty() {
  return (
    <div className="border border-border bg-surface/30 px-6 py-20 text-center md:py-24">
      <ShoppingBag
        className="mx-auto h-10 w-10 text-border"
        strokeWidth={1.25}
        aria-hidden
      />
      <p className="mt-5 font-serif text-2xl font-light tracking-tight md:text-3xl">
        Your bag is empty
      </p>
      <p className="mx-auto mt-3 max-w-sm text-[14px] text-muted">
        Add pieces to your cart before checkout. Discover bespoke apparel
        crafted in our Accra studio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/shop">Shop collection</Button>
        <Button href="/cart" variant="outline">
          View cart
        </Button>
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
