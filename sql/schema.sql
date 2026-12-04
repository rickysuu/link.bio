-- Jalankan di Supabase: SQL Editor > New query > Run
create table if not exists profile (
  id int primary key default 1 check (id = 1),
  name text, bio text, logo_url text,
  instagram text, tiktok text, email text, whatsapp text, threads text
);
create table if not exists links (
  id uuid primary key default gen_random_uuid(),
  title text not null, subtitle text, url text not null, image_url text,
  visible boolean not null default true, sort int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists collections (
  id uuid primary key default gen_random_uuid(),
  title text not null, cover_url text,
  visible boolean not null default true, sort int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references collections(id) on delete cascade,
  name text not null, price text, image_url text,
  shopee_url text, link_title text default 'Beli di Shopee',
  visible boolean not null default true, sort int not null default 0,
  created_at timestamptz not null default now()
);

-- Keamanan (RLS): publik hanya boleh MEMBACA, admin (user login) boleh CRUD
alter table profile enable row level security;
alter table links enable row level security;
alter table collections enable row level security;
alter table products enable row level security;

create policy "publik baca profile" on profile for select to anon using (true);
create policy "publik baca links" on links for select to anon using (visible);
create policy "publik baca collections" on collections for select to anon using (visible);
create policy "publik baca products" on products for select to anon using (visible);

create policy "admin kelola profile" on profile for all to authenticated using (true) with check (true);
create policy "admin kelola links" on links for all to authenticated using (true) with check (true);
create policy "admin kelola collections" on collections for all to authenticated using (true) with check (true);
create policy "admin kelola products" on products for all to authenticated using (true) with check (true);

-- Storage untuk upload foto
insert into storage.buckets (id, name, public) values ('catalog', 'catalog', true)
on conflict (id) do nothing;
create policy "publik lihat foto" on storage.objects for select using (bucket_id = 'catalog');
create policy "admin upload foto" on storage.objects for insert to authenticated with check (bucket_id = 'catalog');
create policy "admin ubah foto" on storage.objects for update to authenticated using (bucket_id = 'catalog');
create policy "admin hapus foto" on storage.objects for delete to authenticated using (bucket_id = 'catalog');

-- Data awal
insert into profile (id, name, bio) values (1, 'Katalog Dekranasda Sidoarjo',
 'Katalog resmi Dekranasda Sidoarjo, temukan produk lokal berkualitas untuk kebutuhan pribadi maupun hadiah spesial.')
on conflict (id) do nothing;

insert into links (title, subtitle, url, sort) values
 ('Full Produk Disini', '25 products', '#shop', 1),
 ('Explore Dekranasda Sidoarjo on Google Maps', 'Dinas Koperasi Dan Usaha Mikro, Jl. Jaksa Agung',
  'https://www.google.com/maps/search/?api=1&query=Dinas+Koperasi+Dan+Usaha+Mikro+Sidoarjo', 2);

with c as (
  insert into collections (title, sort) values
   ('Sari Kenongo Batik Collection', 1), ('Handi Leather Collections', 2), ('Mon.Chydena Collections', 3)
  returning id, title
)
insert into products (collection_id, name, price, shopee_url, sort)
select id, 'Sari Kenongo Batik printing katun', 'Rp 1.800', 'https://shopee.co.id/', 1
from c where title like 'Sari Kenongo%';
