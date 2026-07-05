-- Styled by Acheampong — custom commerce & CMS schema

create extension if not exists "pgcrypto";

-- Profiles (admin users linked to Supabase Auth)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'admin' check (role in ('admin', 'staff')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'admin')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Categories
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  label text not null,
  image_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Products
create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  category text not null default 'Ladies',
  image_url text not null,
  regular_price numeric(12, 2) not null check (regular_price >= 0),
  sale_price numeric(12, 2) check (sale_price >= 0),
  on_sale boolean not null default false,
  stock_quantity int not null default 0,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  description text,
  rating numeric(3, 2) not null default 0,
  review_count int not null default 0,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index products_status_idx on public.products (status);
create index products_slug_idx on public.products (slug);
create index products_featured_idx on public.products (featured) where featured = true;

-- Orders
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  order_key text unique not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled')),
  customer_email text not null,
  customer_phone text,
  billing_address jsonb not null default '{}',
  shipping_address jsonb not null default '{}',
  subtotal numeric(12, 2) not null,
  total numeric(12, 2) not null,
  currency text not null default 'GHS',
  payment_method text,
  payment_reference text,
  payment_status text not null default 'pending' check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  customer_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index orders_status_idx on public.orders (status);
create index orders_created_at_idx on public.orders (created_at desc);

-- Order items
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  product_slug text not null,
  product_image text,
  unit_price numeric(12, 2) not null,
  quantity int not null check (quantity > 0),
  line_total numeric(12, 2) not null
);

create index order_items_order_id_idx on public.order_items (order_id);

-- Journal posts
create table public.journal_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text not null,
  excerpt text,
  content text,
  image_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Collections (homepage / nav)
create table public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  label text not null,
  href text not null,
  image_url text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Contact submissions
create table public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied')),
  created_at timestamptz not null default now()
);

-- Newsletter subscribers
create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now()
);

-- VIP sales signups
create table public.sales_signups (
  id uuid primary key default gen_random_uuid(),
  phone text not null,
  created_at timestamptz not null default now()
);

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger products_updated_at before update on public.products
  for each row execute function public.set_updated_at();
create trigger orders_updated_at before update on public.orders
  for each row execute function public.set_updated_at();
create trigger journal_posts_updated_at before update on public.journal_posts
  for each row execute function public.set_updated_at();

-- RLS
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.journal_posts enable row level security;
alter table public.collections enable row level security;
alter table public.contact_submissions enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.sales_signups enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'staff')
  );
$$;

-- Public read: published products
create policy "Public can view published products"
  on public.products for select
  using (status = 'published');

-- Admin full access on products
create policy "Admins manage products"
  on public.products for all
  using (public.is_admin())
  with check (public.is_admin());

-- Public read: published journal
create policy "Public can view published journal"
  on public.journal_posts for select
  using (published = true);

create policy "Admins manage journal"
  on public.journal_posts for all
  using (public.is_admin())
  with check (public.is_admin());

-- Public read: published collections
create policy "Public can view published collections"
  on public.collections for select
  using (published = true);

create policy "Admins manage collections"
  on public.collections for all
  using (public.is_admin())
  with check (public.is_admin());

-- Categories public read
create policy "Public can view categories"
  on public.categories for select
  using (true);

create policy "Admins manage categories"
  on public.categories for all
  using (public.is_admin())
  with check (public.is_admin());

-- Profiles: users read own, admins read all
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Admins manage profiles"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

-- Orders: anon can insert (checkout), admins manage
create policy "Anyone can create orders"
  on public.orders for insert
  with check (true);

create policy "Admins manage orders"
  on public.orders for select
  using (public.is_admin());

create policy "Admins update orders"
  on public.orders for update
  using (public.is_admin())
  with check (public.is_admin());

-- Order items
create policy "Anyone can create order items"
  on public.order_items for insert
  with check (true);

create policy "Admins view order items"
  on public.order_items for select
  using (public.is_admin());

-- Submissions: public insert, admin read
create policy "Anyone can submit contact"
  on public.contact_submissions for insert
  with check (true);

create policy "Admins manage contact"
  on public.contact_submissions for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Anyone can subscribe"
  on public.newsletter_subscribers for insert
  with check (true);

create policy "Admins manage newsletter"
  on public.newsletter_subscribers for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Anyone can sales signup"
  on public.sales_signups for insert
  with check (true);

create policy "Admins manage sales signups"
  on public.sales_signups for all
  using (public.is_admin())
  with check (public.is_admin());

-- Seed categories
insert into public.categories (slug, label, sort_order) values
  ('tops', 'Tops', 1),
  ('pants', 'Pants', 2),
  ('kaftans', 'Kaftans', 3),
  ('trousers', 'Trousers', 4),
  ('ladies', 'Ladies', 5),
  ('men', 'Men', 6);

-- Seed products (from existing catalog)
insert into public.products (name, slug, category, image_url, regular_price, sale_price, on_sale, stock_quantity, status, rating, review_count, featured) values
  ('ACH001', 'ach001', 'Ladies', 'https://styledbyachempong.com/wp-content/uploads/2024/10/243A7465.jpg', 1000, 1000, false, 10, 'published', 0, 0, true),
  ('Floralkiki', 'floralkiki', 'Ladies', 'https://styledbyachempong.com/wp-content/uploads/2024/02/PHOTO-2024-01-23-10-40-56.jpg', 1250, 1250, false, 10, 'published', 0, 0, true),
  ('JIJI', 'jiji', 'Ladies', 'https://styledbyachempong.com/wp-content/uploads/2024/02/PHOTO-2024-01-23-10-40-54.jpg', 950, 800, true, 10, 'published', 5, 1, true),
  ('Mini Chantilly Exposé', 'mini-chantilly-expose', 'Ladies', 'https://styledbyachempong.com/wp-content/uploads/2024/02/PHOTO-2024-01-23-10-40-56-3.jpg', 850, 850, false, 10, 'published', 0, 0, false),
  ('Scilla', 'scilla', 'Ladies', 'https://styledbyachempong.com/wp-content/uploads/2024/10/FMA-11-scaled.jpg', 900, 900, false, 10, 'published', 0, 0, false),
  ('She', 'she', 'Ladies', 'https://styledbyachempong.com/wp-content/uploads/2024/10/FMA-5-scaled.jpg', 800, 800, false, 10, 'published', 0, 0, false),
  ('Ye`', 'ye', 'Ladies', 'https://styledbyachempong.com/wp-content/uploads/2024/10/243A7366.jpg', 1100, 1100, false, 10, 'published', 0, 0, false);

-- Seed collections
insert into public.collections (slug, label, href, image_url, sort_order) values
  ('tops', 'Tops', '/shop?category=tops', '/images/brand/tops-sequin.png', 1),
  ('pants', 'Pants', '/shop?category=pants', '/images/brand/pants-black-dress.png', 2),
  ('kaftans', 'Kaftans', '/shop?category=kaftans', '/images/brand/kaftans-blue.png', 3),
  ('trousers', 'Trousers', '/shop?category=trousers', '/images/brand/trousers-lace.png', 4);

-- Seed journal posts
insert into public.journal_posts (title, slug, category, excerpt, image_url, published, published_at) values
  ('The Art of Layering', 'the-art-of-layering', 'Style', 'Master the craft of building depth without losing silhouette.', '/images/brand/trousers-lace.png', true, now()),
  ('Evening Elegance', 'evening-elegance', 'Inspiration', 'Refined pieces for moments that matter.', '/images/brand/editorial-lavender.png', true, now()),
  ('Heritage Meets Modern', 'heritage-meets-modern', 'Inspiration', 'Where tradition informs tomorrow''s trends.', '/images/brand/editorial-orange.png', true, now());
