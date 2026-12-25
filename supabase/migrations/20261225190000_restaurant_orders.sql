-- Restaurant ordering foundation for Al-Shabah.
-- Run this migration in the Supabase SQL Editor or with the Supabase CLI.
-- Real menu prices and delivery fees must be entered by the restaurant owner.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.restaurant_staff (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'staff' check (role in ('manager', 'staff')),
  created_at timestamptz not null default now()
);

create or replace function public.is_restaurant_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.restaurant_staff
    where user_id = (select auth.uid())
  );
$$;

create or replace function public.is_restaurant_manager()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.restaurant_staff
    where user_id = (select auth.uid())
      and role = 'manager'
  );
$$;

revoke all on function public.is_restaurant_staff() from public, anon;
revoke all on function public.is_restaurant_manager() from public, anon;
grant execute on function public.is_restaurant_staff() to authenticated;
grant execute on function public.is_restaurant_manager() to authenticated;

create table if not exists public.restaurant_settings (
  id smallint primary key default 1 check (id = 1),
  pickup_enabled boolean not null default true,
  delivery_enabled boolean not null default true,
  delivery_fee_sar numeric(10, 2) check (delivery_fee_sar is null or delivery_fee_sar >= 0),
  minimum_order_sar numeric(10, 2) check (minimum_order_sar is null or minimum_order_sar >= 0),
  updated_at timestamptz not null default now()
);

insert into public.restaurant_settings (id, pickup_enabled, delivery_enabled)
values (1, true, true)
on conflict (id) do nothing;

create table if not exists public.menu_items (
  id text primary key,
  name_ar text not null,
  category text not null,
  price_sar numeric(10, 2) check (price_sar is null or price_sar >= 0),
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number bigint generated always as identity unique,
  customer_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  fulfillment_type text not null check (fulfillment_type in ('pickup', 'delivery')),
  delivery_address text,
  customer_notes text,
  staff_notes text,
  status text not null default 'new'
    check (status in ('new', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'completed', 'cancelled')),
  payment_method text not null default 'cash'
    check (payment_method in ('cash')),
  payment_status text not null default 'unpaid'
    check (payment_status in ('unpaid', 'pending', 'paid', 'failed', 'refunded')),
  subtotal_sar numeric(10, 2) not null check (subtotal_sar >= 0),
  delivery_fee_sar numeric(10, 2) not null default 0 check (delivery_fee_sar >= 0),
  total_sar numeric(10, 2) not null check (total_sar >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint delivery_address_required
    check (fulfillment_type <> 'delivery' or nullif(trim(delivery_address), '') is not null)
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  menu_item_id text references public.menu_items(id) on delete set null,
  item_name_ar text not null,
  quantity integer not null check (quantity between 1 and 50),
  selected_bread text,
  selected_extras jsonb not null default '[]'::jsonb
    check (jsonb_typeof(selected_extras) = 'array'),
  item_note text,
  unit_price_sar numeric(10, 2) not null check (unit_price_sar >= 0),
  line_total_sar numeric(10, 2) not null check (line_total_sar >= 0),
  created_at timestamptz not null default now()
);

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_status_created_at_idx on public.orders (status, created_at desc);
create index if not exists orders_customer_id_idx on public.orders (customer_id);
create index if not exists order_items_order_id_idx on public.order_items (order_id);
create index if not exists menu_items_available_idx on public.menu_items (is_available);

drop trigger if exists set_menu_items_updated_at on public.menu_items;
create trigger set_menu_items_updated_at
before update on public.menu_items
for each row execute function public.set_updated_at();

drop trigger if exists set_restaurant_settings_updated_at on public.restaurant_settings;
create trigger set_restaurant_settings_updated_at
before update on public.restaurant_settings
for each row execute function public.set_updated_at();

drop trigger if exists set_orders_updated_at on public.orders;
create trigger set_orders_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

alter table public.restaurant_staff enable row level security;
alter table public.restaurant_settings enable row level security;
alter table public.menu_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- A signed-in employee can only read their own staff membership.
drop policy if exists "Staff can read own membership" on public.restaurant_staff;
create policy "Staff can read own membership"
on public.restaurant_staff for select to authenticated
using (user_id = (select auth.uid()));

-- Available menu items are public; managers can also see unavailable items.
drop policy if exists "Public can read available menu items" on public.menu_items;
create policy "Public can read available menu items"
on public.menu_items for select to anon, authenticated
using (is_available = true or public.is_restaurant_manager());

drop policy if exists "Managers can insert menu items" on public.menu_items;
create policy "Managers can insert menu items"
on public.menu_items for insert to authenticated
with check (public.is_restaurant_manager());

drop policy if exists "Managers can update menu items" on public.menu_items;
create policy "Managers can update menu items"
on public.menu_items for update to authenticated
using (public.is_restaurant_manager())
with check (public.is_restaurant_manager());

drop policy if exists "Managers can delete menu items" on public.menu_items;
create policy "Managers can delete menu items"
on public.menu_items for delete to authenticated
using (public.is_restaurant_manager());

-- Only restaurant staff can read orders. Customers will only see their own
-- orders after customer accounts are connected in a later phase.
drop policy if exists "Staff can read orders" on public.orders;
create policy "Staff can read orders"
on public.orders for select to authenticated
using (public.is_restaurant_staff());

drop policy if exists "Staff can update order workflow fields" on public.orders;
create policy "Staff can update order workflow fields"
on public.orders for update to authenticated
using (public.is_restaurant_staff())
with check (public.is_restaurant_staff());

drop policy if exists "Staff can read order items" on public.order_items;
create policy "Staff can read order items"
on public.order_items for select to authenticated
using (
  exists (
    select 1 from public.orders
    where public.orders.id = order_items.order_id
      and public.is_restaurant_staff()
  )
);

drop policy if exists "Managers can read restaurant settings" on public.restaurant_settings;
create policy "Managers can read restaurant settings"
on public.restaurant_settings for select to authenticated
using (public.is_restaurant_manager());

drop policy if exists "Managers can update restaurant settings" on public.restaurant_settings;
create policy "Managers can update restaurant settings"
on public.restaurant_settings for update to authenticated
using (public.is_restaurant_manager())
with check (public.is_restaurant_manager());

-- The app cannot create orders directly from the browser. A server-side
-- Edge Function will validate menu prices and create orders in the next phase.
revoke all on public.orders from anon, authenticated;
revoke all on public.order_items from anon, authenticated;
grant select on public.orders, public.order_items to authenticated;
grant update (status, staff_notes) on public.orders to authenticated;
grant select on public.menu_items to anon, authenticated;
grant insert, update, delete on public.menu_items to authenticated;
grant select, update on public.restaurant_settings to authenticated;
grant select on public.restaurant_staff to authenticated;
