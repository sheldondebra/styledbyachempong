import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/supabase/admin";
import { fetchOrders, getDashboardStats } from "@/lib/orders";

export async function GET(request: Request) {
  try {
    await requireAdmin();
    const { searchParams } = new URL(request.url);

    if (searchParams.get("stats") === "1") {
      const stats = await getDashboardStats();
      return NextResponse.json(stats);
    }

    const orders = await fetchOrders();
    return NextResponse.json(orders);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status = message === "Unauthorized" || message === "Forbidden" ? 401 : 500;
    return NextResponse.json({ message }, { status });
  }
}
