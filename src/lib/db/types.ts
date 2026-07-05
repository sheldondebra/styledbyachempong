export type DbProduct = {
  id: string;
  name: string;
  slug: string;
  category: string;
  image_url: string;
  regular_price: number;
  sale_price: number | null;
  on_sale: boolean;
  stock_quantity: number;
  status: "draft" | "published" | "archived";
  description: string | null;
  rating: number;
  review_count: number;
  featured: boolean;
  created_at: string;
  updated_at: string;
};

export type DbOrder = {
  id: string;
  order_number: string;
  order_key: string;
  status: string;
  customer_email: string;
  customer_phone: string | null;
  billing_address: Address;
  shipping_address: Address;
  subtotal: number;
  total: number;
  currency: string;
  payment_method: string | null;
  payment_reference: string | null;
  payment_status: string;
  customer_note: string | null;
  user_id: string | null;
  created_at: string;
  updated_at: string;
};

export type DbOrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  product_slug: string;
  product_image: string | null;
  unit_price: number;
  quantity: number;
  line_total: number;
};

export type DbJournalPost = {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string | null;
  content: string | null;
  image_url: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type DbCollection = {
  id: string;
  slug: string;
  label: string;
  href: string;
  image_url: string | null;
  sort_order: number;
  published: boolean;
  created_at: string;
};

export type DbContactSubmission = {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  status: "new" | "read" | "replied";
  created_at: string;
};

export type DbNewsletterSubscriber = {
  id: string;
  email: string;
  created_at: string;
};

export type DbSalesSignup = {
  id: string;
  phone: string;
  created_at: string;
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

export type OrderWithItems = DbOrder & {
  order_items: DbOrderItem[];
};
