import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { DbOrder } from "@/lib/db/types";

export type CustomerOrder = DbOrder & {
  order_items?: { id: string }[];
};

export async function linkGuestOrdersToUser(userId: string, email: string | null) {
  if (!email?.trim()) return;

  try {
    const admin = createAdminClient();
    await admin
      .from("orders")
      .update({ user_id: userId })
      .ilike("customer_email", email.trim())
      .is("user_id", null);
  } catch {
    /* optional — requires service role */
  }
}

export async function fetchAccountOrders(): Promise<CustomerOrder[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(id)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(25);

  if (error || !data) return [];
  return data as CustomerOrder[];
}

export async function fetchAccountRewards(userId: string) {
  const supabase = await createClient();

  const [{ data: balance }, { data: transactions }] = await Promise.all([
    supabase
      .from("customer_rewards")
      .select("points_balance, lifetime_points")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("reward_transactions")
      .select("id, type, points, description, created_at, order_id")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  return {
    points_balance: balance?.points_balance ?? 0,
    lifetime_points: balance?.lifetime_points ?? 0,
    transactions: transactions ?? [],
  };
}
