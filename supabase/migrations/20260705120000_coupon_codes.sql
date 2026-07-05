-- Coupon codes for checkout discounts

create table public.coupon_codes (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  description text,
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  discount_value numeric(12, 2) not null check (discount_value > 0),
  min_order_amount numeric(12, 2) not null default 0,
  max_discount_amount numeric(12, 2),
  usage_limit int,
  usage_count int not null default 0,
  status text not null default 'active' check (status in ('active', 'disabled')),
  starts_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create index coupon_codes_code_idx on public.coupon_codes (upper(code));
create index coupon_codes_status_idx on public.coupon_codes (status);

create table public.coupon_redemptions (
  id uuid primary key default gen_random_uuid(),
  coupon_id uuid not null references public.coupon_codes(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  customer_email text,
  discount_amount numeric(12, 2) not null check (discount_amount >= 0),
  created_at timestamptz not null default now()
);

create index coupon_redemptions_coupon_id_idx on public.coupon_redemptions (coupon_id);

alter table public.coupon_codes enable row level security;
alter table public.coupon_redemptions enable row level security;

-- Seed starter coupons (safe to re-run)
insert into public.coupon_codes (code, description, discount_type, discount_value, min_order_amount, max_discount_amount)
values
  ('WELCOME10', '10% off your first order', 'percent', 10, 0, 500),
  ('VIP10', 'VIP members — extra 10% off', 'percent', 10, 0, 1000),
  ('SAVE100', '₵100 off orders over ₵500', 'fixed', 100, 500, null)
on conflict (code) do nothing;
