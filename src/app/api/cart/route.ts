import { NextResponse } from "next/server";
import {
  mergeCartItem,
  removeCartItem,
  updateCartItemQuantity,
} from "@/lib/cart";
import { resolveCart } from "@/lib/cart-server";
import { readStoredCart, writeStoredCart } from "@/lib/cart-session";

export async function GET() {
  try {
    const stored = await readStoredCart();
    const cart = await resolveCart(stored);
    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Failed to load cart" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const stored = await readStoredCart();
    let nextItems = stored.items;

    switch (body.action) {
      case "add":
        nextItems = mergeCartItem(
          stored.items,
          String(body.id),
          body.quantity ?? 1
        );
        break;
      case "update":
        nextItems = updateCartItemQuantity(
          stored.items,
          String(body.key ?? body.id),
          body.quantity
        );
        break;
      case "remove":
        nextItems = removeCartItem(
          stored.items,
          String(body.key ?? body.id)
        );
        break;
      default:
        return NextResponse.json({ message: "Unknown action" }, { status: 400 });
    }

    await writeStoredCart({ items: nextItems });
    const cart = await resolveCart({ items: nextItems });
    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Cart action failed" },
      { status: 500 }
    );
  }
}
