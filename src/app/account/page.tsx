import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccountDashboard } from "@/components/account/AccountDashboard";
import {
  fetchAccountOrders,
  fetchAccountRewards,
  linkGuestOrdersToUser,
} from "@/lib/account-server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import Link from "next/link";

export const metadata: Metadata = {
  title: "My account",
};

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="mx-auto max-w-lg px-6 py-28 text-center">
        <h1 className="font-serif text-2xl font-light">Account unavailable</h1>
        <p className="mt-3 text-[14px] text-muted">
          Supabase is not configured for this environment yet.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block text-[13px] font-medium underline-offset-4 hover:underline"
        >
          Contact the studio
        </Link>
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/account/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, email")
    .eq("id", user.id)
    .single();

  if (profile?.role === "admin" || profile?.role === "staff") {
    redirect("/admin");
  }

  await linkGuestOrdersToUser(
    user.id,
    user.email ?? profile?.email ?? null
  );

  const [rewards, orders] = await Promise.all([
    fetchAccountRewards(user.id),
    fetchAccountOrders(),
  ]);

  return <AccountDashboard rewards={rewards} orders={orders} />;
}
