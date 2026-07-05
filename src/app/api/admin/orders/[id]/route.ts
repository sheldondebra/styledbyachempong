import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/supabase/admin";
import { fetchOrderById, updateOrderStatus } from "@/lib/orders";
import type { DbOrder } from "@/lib/db/types";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  try {
    await requireAdmin();
    const { id } = await params;
    const order = await fetchOrderById(id);
    return NextResponse.json(order);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status = message === "Unauthorized" || message === "Forbidden" ? 401 : 500;
    return NextResponse.json({ message }, { status });
  }
}

export async function PATCH(request: Request, { params }: Params) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = await request.json();
    const order = await updateOrderStatus(id, body.status as DbOrder["status"]);
    return NextResponse.json(order);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status = message === "Unauthorized" || message === "Forbidden" ? 401 : 500;
    return NextResponse.json({ message }, { status });
  }
}
