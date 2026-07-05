"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { formatPrice } from "@/lib/products";
import type { DbOrder, DbOrderItem } from "@/lib/db/types";

type OrderRow = DbOrder & { order_items: DbOrderItem[] };

const STATUS_OPTIONS = [
  "pending",
  "paid",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
] as const;

export function OrdersManager() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadOrders() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/orders");
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setOrders(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load orders");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) loadOrders();
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="overflow-x-auto border border-border bg-background">
      <table className="min-w-full text-left text-[13px]">
        <thead className="border-b border-border bg-surface text-[11px] uppercase tracking-[0.12em] text-muted">
          <tr>
            <th className="px-4 py-3">Order</th>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Items</th>
            <th className="px-4 py-3">Total</th>
            <th className="px-4 py-3">Payment</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-border last:border-0">
              <td className="px-4 py-4">
                <Link
                  href={`/admin/orders/${order.id}`}
                  className="font-medium hover:underline"
                >
                  #{order.order_number}
                </Link>
              </td>
              <td className="px-4 py-4">
                <p>{order.customer_email}</p>
                {order.customer_phone && (
                  <p className="text-[12px] text-muted">{order.customer_phone}</p>
                )}
              </td>
              <td className="px-4 py-4 text-muted">
                {order.order_items?.length ?? 0} items
              </td>
              <td className="px-4 py-4">{formatPrice(Number(order.total))}</td>
              <td className="px-4 py-4 capitalize">{order.payment_status}</td>
              <td className="px-4 py-4">
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value)}
                  className="border border-border bg-background px-2 py-1 text-[12px]"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </td>
              <td className="px-4 py-4 text-muted">
                {new Date(order.created_at).toLocaleDateString("en-GH")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!orders.length && (
        <p className="px-4 py-12 text-center text-muted">No orders yet.</p>
      )}
    </div>
  );
}
