-- Woolberry Tex — database schema (Layers 2 & 3)
-- Run this in the Supabase SQL editor (or via the Supabase CLI) on a new project.
-- Covers e-commerce (categories, products, orders) and the CMS (site_content),
-- plus a profiles table mirroring auth.users for buyer/admin roles.

-- ─────────────────────────────────────────────────────────────────────────────
-- Enums
-- ─────────────────────────────────────────────────────────────────────────────
do $$ begin
  create type purchase_mode as enum ('online', 'quote', 'both');
exception when duplicate_object then null; end $$;

do $$ begin
  create type product_status as enum ('draft', 'active', 'archived');
exception when duplicate_object then null; end $$;

do $$ begin
  create type order_type as enum ('payment', 'quote');
exception when duplicate_object then null; end $$;

do $$ begin
  create type order_status as enum ('pending', 'paid', 'quoted', 'confirmed', 'cancelled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type user_role as enum ('buyer', 'admin');
exception when duplicate_object then null; end $$;

-- ─────────────────────────────────────────────────────────────────────────────
-- Tables
-- ─────────────────────────────────────────────────────────────────────────────
create table if not exists categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  parent_id   uuid references categories(id) on delete set null,
  position    int not null default 0,
  image_url   text,
  blurb       text
);

create table if not exists products (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  name          text not null,
  category_id   uuid references categories(id) on delete set null,
  description   text,
  fabric        text,
  base_price    numeric(12,2) not null default 0,
  currency      text not null default 'USD',
  moq           int not null default 1,            -- minimum order quantity
  sizes         text[] not null default '{}',
  colors        text[] not null default '{}',
  images        text[] not null default '{}',
  purchase_mode purchase_mode not null default 'both',
  status        product_status not null default 'draft',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists products_category_idx on products(category_id);
create index if not exists products_status_idx on products(status);

create table if not exists orders (
  id                       uuid primary key default gen_random_uuid(),
  type                     order_type not null,
  status                   order_status not null default 'pending',
  buyer_id                 uuid references auth.users(id) on delete set null,
  buyer_name               text not null,
  buyer_email              text not null,
  buyer_company            text,
  buyer_phone              text,
  shipping_address         jsonb,
  currency                 text not null default 'USD',
  subtotal                 numeric(12,2) not null default 0,
  stripe_payment_intent_id text,
  notes                    text,
  created_at               timestamptz not null default now()
);
create index if not exists orders_buyer_idx on orders(buyer_id);
create index if not exists orders_status_idx on orders(status);

create table if not exists order_items (
  id           uuid primary key default gen_random_uuid(),
  order_id     uuid not null references orders(id) on delete cascade,
  product_id   uuid references products(id) on delete set null,
  product_name text not null,
  unit_price   numeric(12,2) not null default 0,
  quantity     int not null default 1,
  size         text,
  color        text,
  line_total   numeric(12,2) not null default 0
);
create index if not exists order_items_order_idx on order_items(order_id);

create table if not exists profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  company    text,
  role       user_role not null default 'buyer',
  created_at timestamptz not null default now()
);

-- CMS: section-keyed JSON mirroring lib/content.ts defaults.
create table if not exists site_content (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────────────────────
-- updated_at trigger
-- ─────────────────────────────────────────────────────────────────────────────
create or replace function set_updated_at() returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

drop trigger if exists products_updated_at on products;
create trigger products_updated_at before update on products
  for each row execute function set_updated_at();

drop trigger if exists site_content_updated_at on site_content;
create trigger site_content_updated_at before update on site_content
  for each row execute function set_updated_at();

-- ─────────────────────────────────────────────────────────────────────────────
-- Row Level Security
--   • public can read active products, categories and site_content
--   • only admins (profiles.role = 'admin') can write catalog/content
--   • buyers can read their own orders; admins read all
-- ─────────────────────────────────────────────────────────────────────────────
alter table categories   enable row level security;
alter table products      enable row level security;
alter table orders        enable row level security;
alter table order_items   enable row level security;
alter table profiles      enable row level security;
alter table site_content  enable row level security;

create or replace function is_admin() returns boolean as $$
  select exists (
    select 1 from profiles p where p.id = auth.uid() and p.role = 'admin'
  );
$$ language sql stable security definer;

-- categories
drop policy if exists categories_read on categories;
create policy categories_read on categories for select using (true);
drop policy if exists categories_write on categories;
create policy categories_write on categories for all using (is_admin()) with check (is_admin());

-- products
drop policy if exists products_read on products;
create policy products_read on products for select using (status = 'active' or is_admin());
drop policy if exists products_write on products;
create policy products_write on products for all using (is_admin()) with check (is_admin());

-- site_content
drop policy if exists site_content_read on site_content;
create policy site_content_read on site_content for select using (true);
drop policy if exists site_content_write on site_content;
create policy site_content_write on site_content for all using (is_admin()) with check (is_admin());

-- orders: buyers see their own; admins see all; anyone may insert (guest checkout)
drop policy if exists orders_insert on orders;
create policy orders_insert on orders for insert with check (true);
drop policy if exists orders_read on orders;
create policy orders_read on orders for select using (buyer_id = auth.uid() or is_admin());
drop policy if exists orders_update on orders;
create policy orders_update on orders for update using (is_admin()) with check (is_admin());

-- order_items: follow parent order visibility
drop policy if exists order_items_insert on order_items;
create policy order_items_insert on order_items for insert with check (true);
drop policy if exists order_items_read on order_items;
create policy order_items_read on order_items for select using (
  exists (select 1 from orders o where o.id = order_id and (o.buyer_id = auth.uid() or is_admin()))
);

-- profiles: a user reads/updates their own row; admins read all
drop policy if exists profiles_self on profiles;
create policy profiles_self on profiles for select using (id = auth.uid() or is_admin());
drop policy if exists profiles_update on profiles;
create policy profiles_update on profiles for update using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists profiles_insert on profiles;
create policy profiles_insert on profiles for insert with check (id = auth.uid());

-- ─────────────────────────────────────────────────────────────────────────────
-- New auth users get a buyer profile automatically
-- ─────────────────────────────────────────────────────────────────────────────
create or replace function handle_new_user() returns trigger as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();
