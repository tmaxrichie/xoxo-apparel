-- XOXO Apparel: products, shop settings and product photos
-- Paste all of this into Supabase > SQL Editor > New query, then press Run.
-- ($$text$$ is used instead of quotes, so copying through WhatsApp can't break it.)

create table if not exists public.products (
  id bigint primary key,
  name text not null,
  cat text not null,
  price integer not null,
  was integer,                      -- old price, shown crossed out when on sale
  tag text,                         -- e.g. New, Hot, Limited, Bundle
  description text,
  sized boolean not null default true,
  shoe boolean not null default false,
  sold_out boolean not null default false,
  hidden boolean not null default false,
  img text not null,                -- main photo
  hover text,                       -- second photo shown on hover
  colors jsonb not null default $$[]$$::jsonb,   -- [{key, img, out}]
  sort integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.settings enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.products, public.settings to anon, authenticated;
grant insert, update, delete on public.products, public.settings to authenticated;

-- Shoppers can see products that are not hidden, and the shop settings.
drop policy if exists products_public_read on public.products;
create policy products_public_read on public.products for select to anon using (not hidden);
drop policy if exists settings_public_read on public.settings;
create policy settings_public_read on public.settings for select to anon using (true);

-- The logged-in admin can see and change everything.
drop policy if exists products_admin_all on public.products;
create policy products_admin_all on public.products for all to authenticated using (true) with check (true);
drop policy if exists settings_admin_all on public.settings;
create policy settings_admin_all on public.settings for all to authenticated using (true) with check (true);

-- Storage for product photos uploaded from the admin page (anyone can view, only the admin can upload).
insert into storage.buckets (id, name, public) values ($$products$$, $$products$$, true)
  on conflict (id) do nothing;

drop policy if exists product_photos_upload on storage.objects;
create policy product_photos_upload on storage.objects for insert to authenticated with check (bucket_id = $$products$$);
drop policy if exists product_photos_change on storage.objects;
create policy product_photos_change on storage.objects for update to authenticated using (bucket_id = $$products$$);
drop policy if exists product_photos_delete on storage.objects;
create policy product_photos_delete on storage.objects for delete to authenticated using (bucket_id = $$products$$);
