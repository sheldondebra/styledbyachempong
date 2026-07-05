-- Gift cards: purchase, codes, and redemption

create table if not exists public.gift_cards (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  initial_balance numeric(12, 2) not null check (initial_balance > 0),
  balance numeric(12, 2) not null check (balance >= 0),
  currency text not null default 'GHS',
  status text not null default 'active'
    check (status in ('active', 'depleted', 'disabled')),
  purchaser_email text not null,
  purchaser_name text,
  recipient_email text,
  recipient_name text,
  personal_message text,
  payment_reference text unique,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists gift_cards_code_idx on public.gift_cards (code);
create index if not exists gift_cards_purchaser_email_idx on public.gift_cards (purchaser_email);

create table if not exists public.gift_card_redemptions (
  id uuid primary key default gen_random_uuid(),
  gift_card_id uuid not null references public.gift_cards(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  amount numeric(12, 2) not null check (amount > 0),
  created_at timestamptz not null default now()
);

create index if not exists gift_card_redemptions_gift_card_id_idx
  on public.gift_card_redemptions (gift_card_id);

alter table public.gift_cards enable row level security;
alter table public.gift_card_redemptions enable row level security;

-- Only service role / admins access directly; public uses API routes
create policy "Admins manage gift cards"
  on public.gift_cards for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins manage gift card redemptions"
  on public.gift_card_redemptions for all
  using (public.is_admin())
  with check (public.is_admin());
