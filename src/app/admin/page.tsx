import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatCard } from "@/components/admin/StatCard";
import { formatPrice } from "@/lib/products";
import { getDashboardStats } from "@/lib/orders";
import Link from "next/link";

export default async function AdminDashboardPage() {
  if (!isSupabaseConfigured()) {
    redirect("/admin/setup");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email")
    .eq("id", user.id)
    .single();

  let stats = {
    productCount: 0,
    orderCount: 0,
    pendingOrders: 0,
    newContacts: 0,
    subscribers: 0,
    salesSignups: 0,
    revenue: 0,
  };

  try {
    stats = await getDashboardStats();
  } catch {
    // Stats require service role — show zeros if not configured
  }

  const userName = profile?.full_name ?? profile?.email ?? user.email ?? "Admin";

  return (
    <AdminShell
      userName={userName}
      title="Dashboard"
      description="Overview of your store at a glance."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Products" value={stats.productCount} />
        <StatCard label="Orders" value={stats.orderCount} />
        <StatCard
          label="Revenue"
          value={formatPrice(stats.revenue)}
          hint="Paid orders"
        />
        <StatCard
          label="Pending"
          value={stats.pendingOrders}
          hint="Orders needing action"
        />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="New messages" value={stats.newContacts} />
        <StatCard label="Newsletter" value={stats.subscribers} />
        <StatCard label="VIP signups" value={stats.salesSignups} />
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <QuickLink href="/admin/products/new" label="Add product" />
        <QuickLink href="/admin/orders" label="View orders" />
        <QuickLink href="/admin/journal" label="Manage journal" />
        <QuickLink href="/admin/submissions" label="View submissions" />
      </div>
    </AdminShell>
  );
}

function QuickLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="border border-border bg-background px-5 py-4 text-[13px] font-medium transition-colors hover:border-foreground/20"
    >
      {label} →
    </Link>
  );
}
