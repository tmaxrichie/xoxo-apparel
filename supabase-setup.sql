-- XOXO Apparel: orders database
-- Paste all of this into Supabase > SQL Editor > New query, then press Run.
-- ($$text$$ is used instead of quotes, so copying through WhatsApp can't break it.)

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  ref text not null,
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  address text not null,
  city text not null,
  note text,
  area text not null,                -- Benin City or Outside Benin City
  items jsonb not null,              -- [{name, color, size, qty, price}]
  subtotal integer not null,
  delivery integer not null,
  total integer not null,
  status text not null default $$new$$
    check (status in ($$new$$,$$confirmed$$,$$paid$$,$$shipped$$,$$delivered$$,$$cancelled$$))
);

alter table public.orders enable row level security;

-- Let the website's API reach the table.
grant usage on schema public to anon, authenticated;
grant insert on public.orders to anon;
grant select, update on public.orders to authenticated;

-- Customers (not logged in) can only ADD a new order. They cannot read, change or delete orders.
drop policy if exists customers_place_orders on public.orders;
create policy customers_place_orders on public.orders
  for insert to anon with check (status = $$new$$);

-- The shop owner (logged in through admin.html) can see and update orders.
drop policy if exists admin_read_orders on public.orders;
create policy admin_read_orders on public.orders
  for select to authenticated using (true);

drop policy if exists admin_update_orders on public.orders;
create policy admin_update_orders on public.orders
  for update to authenticated using (true) with check (true);
