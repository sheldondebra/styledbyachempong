import type { Product } from "@/lib/products";
import { toMinorUnits, parseCartPrice } from "@/lib/money";
import type {
  Cart,
  CartItem,
  StoredCart,
  StoredCartItem,
} from "@/lib/cart-types";

export type {
  Address,
  Cart,
  CartItem,
  CartTotals,
  StoredCart,
  StoredCartItem,
} from "@/lib/cart-types";

export {
  formatCartTotal,
  fromMinorUnits,
  parseCartPrice,
  toMinorUnits,
} from "@/lib/money";

const MINOR_UNIT = 2;
const CURRENCY = "GHS";
const CURRENCY_SYMBOL = "₵";

function priceToMinorString(amount: number) {
  return String(toMinorUnits(amount, MINOR_UNIT));
}

export function buildCartItem(product: Product, quantity: number): CartItem {
  const lineTotal = product.price * quantity;

  return {
    key: product.id,
    id: product.id,
    productId: product.id,
    quantity,
    name: product.name,
    slug: product.slug,
    permalink: `/shop/${product.slug}`,
    images: [{ src: product.image, thumbnail: product.image }],
    prices: {
      price: priceToMinorString(product.price),
      regular_price: priceToMinorString(product.regularPrice),
      sale_price: priceToMinorString(product.salePrice),
    },
    totals: {
      line_subtotal: priceToMinorString(lineTotal),
      line_total: priceToMinorString(lineTotal),
    },
  };
}

export function buildCart(
  items: CartItem[],
  errors: { message: string }[] = []
): Cart {
  const items_count = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalMinor = items.reduce(
    (sum, item) => sum + Number(item.totals.line_total),
    0
  );

  return {
    items,
    items_count,
    totals: {
      total_items: String(items_count),
      total_price: String(totalMinor),
      currency_code: CURRENCY,
      currency_symbol: CURRENCY_SYMBOL,
      currency_minor_unit: MINOR_UNIT,
    },
    errors,
  };
}

export function mergeCartItem(
  existing: StoredCartItem[],
  productId: string,
  quantity: number
): StoredCartItem[] {
  const index = existing.findIndex((item) => item.productId === productId);
  if (index === -1) {
    return [...existing, { productId, quantity }];
  }

  return existing.map((item, i) =>
    i === index
      ? { ...item, quantity: item.quantity + quantity }
      : item
  );
}

export function updateCartItemQuantity(
  existing: StoredCartItem[],
  productId: string,
  quantity: number
): StoredCartItem[] {
  if (quantity <= 0) {
    return existing.filter((item) => item.productId !== productId);
  }

  return existing.map((item) =>
    item.productId === productId ? { ...item, quantity } : item
  );
}

export function removeCartItem(
  existing: StoredCartItem[],
  productId: string
): StoredCartItem[] {
  return existing.filter((item) => item.productId !== productId);
}

export function cartSubtotal(cart: Cart): number {
  return parseCartPrice(cart.totals.total_price, cart.totals.currency_minor_unit);
}
