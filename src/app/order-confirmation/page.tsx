import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Order Confirmation",
  path: "/order-confirmation",
  noIndex: true,
});

type Props = {
  searchParams: Promise<{
    order?: string;
    key?: string;
    paid?: string;
    ref?: string;
  }>;
};

export default async function OrderConfirmationPage({ searchParams }: Props) {
  const { order, key, paid, ref } = await searchParams;
  const isPaidOnline = paid === "1";

  return (
    <>
      <PageHeader eyebrow="Confirmed" title="Thank you for your order" />
      <section className="mx-auto max-w-2xl px-6 py-16 text-center lg:px-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-border">
          <span className="text-2xl">✓</span>
        </div>
        <p className="mt-8 font-serif text-2xl font-light">
          Order #{order ?? "—"} confirmed
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          {isPaidOnline ? (
            <>
              Your payment was received successfully. We&apos;ll prepare your order
              and send a confirmation email with tracking details shortly.
            </>
          ) : (
            <>
              We&apos;ve received your order and will be in touch shortly.
              You&apos;ll receive a confirmation email with your order details.
            </>
          )}
        </p>
        {ref && isPaidOnline && (
          <p className="mt-4 text-[12px] text-muted">
            Payment reference: {ref}
          </p>
        )}
        {key && (
          <p className="mt-2 text-[12px] text-muted">
            Order reference: {key}
          </p>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/shop">Continue Shopping</Button>
          <Link
            href="/admin/orders"
            className="inline-flex items-center justify-center border border-foreground/15 px-7 py-3 text-[13px] font-medium uppercase tracking-[0.08em] transition-all hover:border-foreground"
          >
            Manage in dashboard
          </Link>
        </div>
      </section>
    </>
  );
}
