export type StoredCartItem = {
  productId: string;
  quantity: number;
};

export type StoredCart = {
  items: StoredCartItem[];
};

export type CartItem = {
  key: string;
  id: string;
  productId: string;
  quantity: number;
  name: string;
  slug: string;
  permalink: string;
  images: { src: string; thumbnail: string }[];
  prices: {
    price: string;
    regular_price: string;
    sale_price: string;
  };
  totals: {
    line_subtotal: string;
    line_total: string;
  };
};

export type CartTotals = {
  total_items: string;
  total_price: string;
  currency_code: string;
  currency_symbol: string;
  currency_minor_unit: number;
};

export type Cart = {
  items: CartItem[];
  items_count: number;
  totals: CartTotals;
  errors: { message: string }[];
};

export type Address = {
  first_name: string;
  last_name: string;
  company?: string;
  address_1: string;
  address_2?: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email?: string;
  phone?: string;
};
