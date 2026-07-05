import { createAdminClient } from "@/lib/supabase/admin";
import type { Address, DbOrder, DbOrderItem } from "@/lib/db/types";
import type { Cart } from "@/lib/cart";
import { cartSubtotal } from "@/lib/cart";

function generateOrderNumber() {
  const date = new Date();
  const stamp = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("");
  const suffix = Math.floor(Math.random() * 9000 + 1000);
  return `AC${stamp}${suffix}`;
}

function generateOrderKey() {
  return crypto.randomUUID().replace(/-/g, "");
}

export type CreateOrderInput = {
  cart: Cart;
  billing_address: Address;
  shipping_address: Address;
  payment_method: string;
  payment_reference?: string;
  payment_status?: "pending" | "paid" | "failed" | "refunded";
  customer_note?: string;
  user_id?: string | null;
};

export async function createOrder(input: CreateOrderInput) {
  const admin = createAdminClient();
  const subtotal = cartSubtotal(input.cart);
  const orderNumber = generateOrderNumber();
  const orderKey = generateOrderKey();
  const isPaid = input.payment_status === "paid";

  const { data: order, error: orderError } = await admin
    .from("orders")
    .insert({
      order_number: orderNumber,
      order_key: orderKey,
      status: isPaid ? "paid" : "pending",
      customer_email: input.billing_address.email ?? "",
      customer_phone: input.billing_address.phone ?? input.shipping_address.phone,
      billing_address: input.billing_address,
      shipping_address: input.shipping_address,
      subtotal,
      total: subtotal,
      currency: input.cart.totals.currency_code,
      payment_method: input.payment_method,
      payment_reference: input.payment_reference ?? null,
      payment_status: input.payment_status ?? "pending",
      customer_note: input.customer_note ?? null,
      user_id: input.user_id ?? null,
    })
    .select("*")
    .single();

  if (orderError || !order) {
    throw new Error(orderError?.message ?? "Failed to create order");
  }

  const orderItems: Omit<DbOrderItem, "id">[] = input.cart.items.map((item) => ({
    order_id: order.id,
    product_id: item.productId,
    product_name: item.name,
    product_slug: item.slug,
    product_image: item.images[0]?.src ?? null,
    unit_price:
      Number(item.totals.line_total) /
      item.quantity /
      10 ** input.cart.totals.currency_minor_unit,
    quantity: item.quantity,
    line_total:
      Number(item.totals.line_total) /
      10 ** input.cart.totals.currency_minor_unit,
  }));

  const { error: itemsError } = await admin.from("order_items").insert(orderItems);
  if (itemsError) {
    throw new Error(itemsError.message);
  }

  return order as DbOrder;
}

export async function fetchOrders(limit = 50) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .select("*, order_items(*)")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function fetchOrderById(id: string) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .select("*, order_items(*)")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateOrderStatus(
  id: string,
  status: DbOrder["status"]
) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .update({ status })
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data as DbOrder;
}

export async function fetchCustomerOrders(userId: string, limit = 20) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  return (data ?? []) as DbOrder[];
}

export async function getDashboardStats() {
  const admin = createAdminClient();

  const [
    { count: productCount },
    { count: orderCount },
    { count: pendingOrders },
    { count: newContacts },
    { count: subscribers },
    { count: salesSignups },
    { data: revenueRows },
  ] = await Promise.all([
    admin.from("products").select("*", { count: "exact", head: true }),
    admin.from("orders").select("*", { count: "exact", head: true }),
    admin
      .from("orders")
      .select("*", { count: "exact", head: true })
      .in("status", ["pending", "paid", "processing"]),
    admin
      .from("contact_submissions")
      .select("*", { count: "exact", head: true })
      .eq("status", "new"),
    admin.from("newsletter_subscribers").select("*", { count: "exact", head: true }),
    admin.from("sales_signups").select("*", { count: "exact", head: true }),
    admin
      .from("orders")
      .select("total")
      .eq("payment_status", "paid"),
  ]);

  const revenue =
    revenueRows?.reduce((sum, row) => sum + Number(row.total), 0) ?? 0;

  return {
    productCount: productCount ?? 0,
    orderCount: orderCount ?? 0,
    pendingOrders: pendingOrders ?? 0,
    newContacts: newContacts ?? 0,
    subscribers: subscribers ?? 0,
    salesSignups: salesSignups ?? 0,
    revenue,
  };
}
