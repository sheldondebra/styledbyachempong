import type { Product } from "@/lib/products";
import { fetchProductById } from "@/lib/products-server";
import {
  buildCart,
  buildCartItem,
  type Cart,
  type StoredCart,
} from "@/lib/cart";

export async function resolveCart(stored: StoredCart): Promise<Cart> {
  const errors: { message: string }[] = [];
  const items = [];

  for (const storedItem of stored.items) {
    const product: Product | null = await fetchProductById(storedItem.productId);
    if (!product) {
      errors.push({ message: "A product in your cart is no longer available." });
      continue;
    }
    if (product.status !== "published") {
      errors.push({ message: `${product.name} is no longer available.` });
      continue;
    }
    if (product.stockQuantity <= 0) {
      errors.push({ message: `${product.name} is out of stock.` });
      continue;
    }

    const quantity = Math.min(storedItem.quantity, product.stockQuantity);
    items.push(buildCartItem(product, quantity));
  }

  return buildCart(items, errors);
}
