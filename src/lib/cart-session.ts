import { cookies } from "next/headers";
import type { StoredCart } from "@/lib/cart-types";

const CART_COOKIE = "sb_cart";

const emptyCart: StoredCart = { items: [] };

export async function readStoredCart(): Promise<StoredCart> {
  const jar = await cookies();
  const raw = jar.get(CART_COOKIE)?.value;
  if (!raw) return emptyCart;

  try {
    const parsed = JSON.parse(raw) as StoredCart;
    if (!Array.isArray(parsed.items)) return emptyCart;
    return parsed;
  } catch {
    return emptyCart;
  }
}

export async function writeStoredCart(cart: StoredCart) {
  const jar = await cookies();
  jar.set(CART_COOKIE, JSON.stringify(cart), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearStoredCart() {
  const jar = await cookies();
  jar.delete(CART_COOKIE);
}
