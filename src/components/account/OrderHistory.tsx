import Link from "next/link";
import { ArrowUpRight, Package } from "lucide-react";
import { formatPriceInCurrency, type CurrencyCode } from "@/lib/currency";
import type { CustomerOrder } from "@/lib/account-server";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-800 border-emerald-200",
  processing: "bg-blue-50 text-blue-800 border-blue-200",
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  shipped: "bg-violet-50 text-violet-800 border-violet-200",
  delivered: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelled: "bg-neutral-100 text-neutral-600 border-neutral-200",
  refunded: "bg-neutral-100 text-neutral-600 border-neutral-200",
};

function statusLabel(status: string) {
  return status.replace(/_/g, " ");
}

function statusClass(status: string) {
  return STATUS_STYLES[status] ?? "bg-surface text-muted border-border";
}

export function OrderHistory({ orders }: { orders: CustomerOrder[] }) {
  return (
    <section>
      <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            Orders
          </p>
          <h2 className="mt-1 font-serif text-2xl font-light tracking-tight">
            Order history
          </h2>
        </div>
        {orders.length > 0 && (
          <span className="text-[12px] tabular-nums text-muted">
            {orders.length} total
          </span>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="py-14 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border bg-surface/50">
            <Package className="h-6 w-6 text-muted" strokeWidth={1.25} />
          </span>
          <p className="mt-5 font-serif text-xl font-light">No orders yet</p>
          <p className="mt-2 text-[14px] text-muted">
            When you place an order, it will appear here.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-1.5 border border-foreground bg-foreground px-6 py-3 text-[11px] font-medium uppercase tracking-[0.08em] text-background transition-opacity hover:opacity-90"
          >
            Shop collection
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {orders.map((order) => {
            const itemCount = order.order_items?.length ?? 0;
            const currency = (order.currency as CurrencyCode) || "GHS";

            return (
              <li key={order.id} className="py-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium tabular-nums">{order.order_number}</p>
                      <span
                        className={cn(
                          "rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em]",
                          statusClass(order.status)
                        )}
                      >
                        {statusLabel(order.status)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] text-muted">
                      {new Date(order.created_at).toLocaleDateString("en-GH", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                      {itemCount > 0
                        ? ` · ${itemCount} item${itemCount === 1 ? "" : "s"}`
                        : ""}
                    </p>
                    {order.payment_method ? (
                      <p className="mt-1 text-[12px] capitalize text-muted/80">
                        Paid via {order.payment_method.replace("_", " ")}
                      </p>
                    ) : null}
                  </div>
                  <div className="text-right">
                    <p className="text-[15px] font-medium tabular-nums">
                      {formatPriceInCurrency(order.total, currency)}
                    </p>
                    <Link
                      href={`/order-confirmation?order=${encodeURIComponent(order.order_number)}&key=${encodeURIComponent(order.order_key)}`}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
                    >
                      View details
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
