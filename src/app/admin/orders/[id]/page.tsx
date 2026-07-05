import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { fetchOrderById } from "@/lib/orders";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatPrice } from "@/lib/products";
import type { DbOrderItem } from "@/lib/db/types";

type Props = { params: Promise<{ id: string }> };

export default async function AdminOrderDetailPage({ params }: Props) {
  if (!isSupabaseConfigured()) redirect("/admin/setup");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { id } = await params;

  let order;
  try {
    order = await fetchOrderById(id);
  } catch {
    notFound();
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email")
    .eq("id", user.id)
    .single();

  const billing = order.billing_address as Record<string, string>;
  const shipping = order.shipping_address as Record<string, string>;

  return (
    <AdminShell
      userName={profile?.full_name ?? user.email ?? "Admin"}
      title={`Order #${order.order_number}`}
      description={`Placed ${new Date(order.created_at).toLocaleString("en-GH")}`}
    >
      <Link
        href="/admin/orders"
        className="mb-6 inline-block text-[13px] text-muted hover:text-foreground"
      >
        ← Back to orders
      </Link>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Customer">
          <p>{order.customer_email}</p>
          {order.customer_phone && <p className="text-muted">{order.customer_phone}</p>}
        </Section>
        <Section title="Payment">
          <p className="capitalize">{order.payment_status}</p>
          {order.payment_reference && (
            <p className="text-[13px] text-muted">Ref: {order.payment_reference}</p>
          )}
          <p className="mt-2 font-medium">{formatPrice(Number(order.total))}</p>
        </Section>
        <Section title="Billing">
          <AddressBlock address={billing} />
        </Section>
        <Section title="Shipping">
          <AddressBlock address={shipping} />
        </Section>
      </div>

      <div className="mt-8 border border-border bg-background">
        <div className="border-b border-border px-5 py-3 text-[11px] uppercase tracking-[0.12em] text-muted">
          Items
        </div>
        <ul>
          {(order.order_items as DbOrderItem[]).map((item) => (
            <li
              key={item.id}
              className="flex justify-between border-b border-border px-5 py-4 last:border-0"
            >
              <div>
                <p className="font-medium">{item.product_name}</p>
                <p className="text-[12px] text-muted">Qty {item.quantity}</p>
              </div>
              <p>{formatPrice(Number(item.line_total))}</p>
            </li>
          ))}
        </ul>
      </div>

      {order.customer_note && (
        <div className="mt-6 border border-border bg-background p-5">
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">
            Customer note
          </p>
          <p className="mt-2 whitespace-pre-wrap text-[14px]">{order.customer_note}</p>
        </div>
      )}
    </AdminShell>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-border bg-background p-5">
      <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{title}</p>
      <div className="mt-3 text-[14px]">{children}</div>
    </div>
  );
}

function AddressBlock({ address }: { address: Record<string, string> }) {
  return (
    <div className="space-y-1 text-[14px]">
      <p>
        {address.first_name} {address.last_name}
      </p>
      <p>{address.address_1}</p>
      {address.address_2 && <p>{address.address_2}</p>}
      <p>
        {address.city}, {address.state} {address.postcode}
      </p>
      <p>{address.country}</p>
    </div>
  );
}
