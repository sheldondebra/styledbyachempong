-- Customer auth (OTP) + rewards program

-- Extend profiles for customers
alter table public.profiles
  add column if not exists phone text;

alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles
  add constraint profiles_role_check
  check (role in ('admin', 'staff', 'customer'));

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  user_role text;
begin
  user_role := coalesce(nullif(new.raw_user_meta_data->>'role', ''), 'customer');

  insert into public.profiles (id, email, phone, full_name, role)
  values (
    new.id,
    new.email,
    new.phone,
    coalesce(
      new.raw_user_meta_data->>'full_name',
      split_part(coalesce(new.email, new.phone, 'member'), '@', 1)
    ),
    user_role
  );
  return new;
end;
$$;

-- Link orders to authenticated customers
alter table public.orders
  add column if not exists user_id uuid references auth.users(id) on delete set null;

create index if not exists orders_user_id_idx on public.orders (user_id);

-- Rewards balance per customer
create table if not exists public.customer_rewards (
  user_id uuid primary key references auth.users(id) on delete cascade,
  points_balance int not null default 0 check (points_balance >= 0),
  lifetime_points int not null default 0 check (lifetime_points >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Reward ledger
create table if not exists public.reward_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null check (type in ('earn', 'redeem', 'adjust')),
  points int not null check (points > 0),
  description text not null,
  order_id uuid references public.orders(id) on delete set null,
  created_at timestamptz not null default now()
);

create unique index if not exists reward_transactions_order_earn_unique
  on public.reward_transactions (order_id)
  where type = 'earn' and order_id is not null;

create index if not exists reward_transactions_user_id_idx
  on public.reward_transactions (user_id, created_at desc);

create trigger customer_rewards_updated_at
  before update on public.customer_rewards
  for each row execute function public.set_updated_at();

-- Welcome bonus when a customer profile is created
create or replace function public.init_customer_rewards()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role = 'customer' then
    insert into public.customer_rewards (user_id, points_balance, lifetime_points)
    values (new.id, 25, 25)
    on conflict (user_id) do nothing;

    insert into public.reward_transactions (user_id, type, points, description)
    select new.id, 'earn', 25, 'Welcome bonus — thank you for joining'
    where not exists (
      select 1 from public.reward_transactions
      where user_id = new.id and description like 'Welcome bonus%'
    );
  end if;
  return new;
end;
$$;

drop trigger if exists on_profile_created_rewards on public.profiles;
create trigger on_profile_created_rewards
  after insert on public.profiles
  for each row execute function public.init_customer_rewards();

-- RLS
alter table public.customer_rewards enable row level security;
alter table public.reward_transactions enable row level security;

create policy "Customers view own rewards"
  on public.customer_rewards for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Customers view own reward history"
  on public.reward_transactions for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Admins manage rewards"
  on public.customer_rewards for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins manage reward transactions"
  on public.reward_transactions for all
  using (public.is_admin())
  with check (public.is_admin());

-- Customers can update own profile (not role)
create policy "Customers update own profile"
  on public.profiles for update
  using (auth.uid() = id and role = 'customer')
  with check (auth.uid() = id and role = 'customer');

-- Customers view own orders
create policy "Customers view own orders"
  on public.orders for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Customers view own order items"
  on public.order_items for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.orders o
      where o.id = order_items.order_id and o.user_id = auth.uid()
    )
  );
