import { createAdminClient } from "@/lib/supabase/admin";

/** 1 point for every ₵10 spent (or equivalent in order currency). */
export function calculateOrderPoints(total: number): number {
  if (total <= 0) return 0;
  return Math.floor(total / 10);
}

export async function awardOrderPoints(
  userId: string,
  orderId: string,
  total: number
) {
  const points = calculateOrderPoints(total);
  if (points <= 0) return { points: 0 };

  const admin = createAdminClient();

  const { data: existing } = await admin
    .from("reward_transactions")
    .select("id")
    .eq("order_id", orderId)
    .eq("type", "earn")
    .maybeSingle();

  if (existing) return { points: 0, skipped: true };

  const { error: txError } = await admin.from("reward_transactions").insert({
    user_id: userId,
    type: "earn",
    points,
    description: `Points earned on order`,
    order_id: orderId,
  });

  if (txError) throw new Error(txError.message);

  const { data: rewards } = await admin
    .from("customer_rewards")
    .select("points_balance, lifetime_points")
    .eq("user_id", userId)
    .maybeSingle();

  if (rewards) {
    const { error: updateError } = await admin
      .from("customer_rewards")
      .update({
        points_balance: rewards.points_balance + points,
        lifetime_points: rewards.lifetime_points + points,
      })
      .eq("user_id", userId);

    if (updateError) throw new Error(updateError.message);
  } else {
    const { error: insertError } = await admin.from("customer_rewards").insert({
      user_id: userId,
      points_balance: points,
      lifetime_points: points,
    });

    if (insertError) throw new Error(insertError.message);
  }

  return { points };
}

export async function getCustomerRewards(userId: string) {
  const admin = createAdminClient();

  const [{ data: balance }, { data: transactions }] = await Promise.all([
    admin
      .from("customer_rewards")
      .select("points_balance, lifetime_points")
      .eq("user_id", userId)
      .maybeSingle(),
    admin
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
