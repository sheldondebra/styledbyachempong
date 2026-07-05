import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { GiftCardCodeDisplay } from "@/components/gift-cards/GiftCardPurchaseForm";
import { formatGiftCardCode } from "@/lib/gift-cards-shared";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Gift Card Ready",
  path: "/gift-cards/success",
  noIndex: true,
});

type PageProps = {
  searchParams: Promise<{ code?: string; amount?: string }>;
};

export default async function GiftCardSuccessPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const rawCode = params.code ?? "";
  const code = rawCode ? formatGiftCardCode(rawCode) : "";
  const amount = params.amount ? Number(params.amount) : null;

  if (!code) {
    return (
      <section className="mx-auto max-w-lg px-6 py-32 text-center">
        <h1 className="font-serif text-2xl font-light">Gift card not found</h1>
        <p className="mt-3 text-[14px] text-muted">
          Complete a purchase to receive your code.
        </p>
        <div className="mt-8">
          <Button href="/gift-cards">Buy a gift card</Button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-xl px-6 py-32 text-center lg:py-40">
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
        Gift card purchased
      </p>
      <h1 className="mt-4 font-serif text-3xl font-light tracking-tight md:text-4xl">
        Your gift card is ready
      </h1>
      {amount != null && Number.isFinite(amount) && (
        <p className="mt-3 text-[15px] text-muted">
          Balance: ₵{amount.toLocaleString("en-GH", { minimumFractionDigits: 2 })}
        </p>
      )}

      <div className="mt-10 border border-border bg-surface/40 px-6 py-8 md:px-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
          Gift card code
        </p>
        <GiftCardCodeDisplay code={code} className="mt-4" />
      </div>

      <p className="mt-8 text-[13px] leading-relaxed text-muted">
        Save this code and share it with the recipient. They can enter it at
        checkout to apply the balance. Valid for 12 months.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button href="/shop">Start shopping</Button>
        <Button href="/gift-cards" variant="outline">
          Buy another
        </Button>
      </div>

      <p className="mt-8 text-[12px] text-muted">
        <Link href="/checkout" className="underline-offset-4 hover:underline">
          Redeem at checkout
        </Link>
      </p>
    </section>
  );
}
