
-- =====================================================
-- KATALOG BIO DEKRANASDA SIDOARJO
-- SUPABASE DATABASE SCHEMA
-- =====================================================

-- 1. MEMBUAT TABEL PROFILE
CREATE TABLE IF NOT EXISTS public.profile (
    id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    name TEXT,
    bio TEXT,
    logo_url TEXT,
    instagram TEXT,
    tiktok TEXT,
    email TEXT,
    whatsapp TEXT,
    threads TEXT
);

-- 2. MEMBUAT TABEL LINKS
CREATE TABLE IF NOT EXISTS public.links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    subtitle TEXT,
    url TEXT NOT NULL,
    image_url TEXT,
    visible BOOLEAN NOT NULL DEFAULT TRUE,
    sort INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. MEMBUAT TABEL COLLECTIONS
CREATE TABLE IF NOT EXISTS public.collections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    cover_url TEXT,
    visible BOOLEAN NOT NULL DEFAULT TRUE,
    sort INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. MEMBUAT TABEL PRODUCTS
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    collection_id UUID NOT NULL
        REFERENCES public.collections(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    price TEXT,
    image_url TEXT,
    shopee_url TEXT,
    link_title TEXT DEFAULT 'Beli di Shopee',
    visible BOOLEAN NOT NULL DEFAULT TRUE,
    sort INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================================================
-- 5. MENGAKTIFKAN ROW LEVEL SECURITY (RLS)
-- =====================================================

ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 6. MEMBERIKAN HAK AKSES DATABASE
-- =====================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON public.profile,
    public.links,
    public.collections,
    public.products
TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON public.profile,
    public.links,
    public.collections,
    public.products
TO authenticated;

-- =====================================================
-- 7. MENGHAPUS POLICY LAMA AGAR TIDAK DUPLIKAT
-- =====================================================

DROP POLICY IF EXISTS "publik baca profile"
ON public.profile;

DROP POLICY IF EXISTS "publik baca links"
ON public.links;

DROP POLICY IF EXISTS "publik baca collections"
ON public.collections;

DROP POLICY IF EXISTS "publik baca products"
ON public.products;

DROP POLICY IF EXISTS "admin kelola profile"
ON public.profile;

DROP POLICY IF EXISTS "admin kelola links"
ON public.links;

DROP POLICY IF EXISTS "admin kelola collections"
ON public.collections;

DROP POLICY IF EXISTS "admin kelola products"
ON public.products;

-- =====================================================
-- 8. POLICY PUBLIK: HANYA MEMBACA DATA
-- =====================================================

CREATE POLICY "publik baca profile"
ON public.profile
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "publik baca links"
ON public.links
FOR SELECT
TO anon, authenticated
USING (visible = TRUE);

CREATE POLICY "publik baca collections"
ON public.collections
FOR SELECT
TO anon, authenticated
USING (visible = TRUE);

CREATE POLICY "publik baca products"
ON public.products
FOR SELECT
TO anon, authenticated
USING (visible = TRUE);

-- =====================================================
-- 9. POLICY ADMIN: CRUD DATA
-- =====================================================

CREATE POLICY "admin kelola profile"
ON public.profile
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "admin kelola links"
ON public.links
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "admin kelola collections"
ON public.collections
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "admin kelola products"
ON public.products
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- =====================================================
-- 10. STORAGE BUCKET UNTUK FOTO
-- =====================================================

INSERT INTO storage.buckets (id, name, public)
VALUES ('catalog', 'catalog', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Hapus policy Storage lama
DROP POLICY IF EXISTS "publik lihat foto"
ON storage.objects;

DROP POLICY IF EXISTS "admin upload foto"
ON storage.objects;

DROP POLICY IF EXISTS "admin ubah foto"
ON storage.objects;

DROP POLICY IF EXISTS "admin hapus foto"
ON storage.objects;

-- Publik dapat melihat foto
CREATE POLICY "publik lihat foto"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (bucket_id = 'catalog');

-- Admin dapat upload foto
CREATE POLICY "admin upload foto"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'catalog');

-- Admin dapat mengubah foto
CREATE POLICY "admin ubah foto"
ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'catalog')
WITH CHECK (bucket_id = 'catalog');

-- Admin dapat menghapus foto
CREATE POLICY "admin hapus foto"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'catalog');

-- =====================================================
-- 11. DATA AWAL PROFILE
-- =====================================================

INSERT INTO public.profile (id, name, bio)
VALUES (
    1,
    'Katalog Dekranasda Sidoarjo',
    'Katalog resmi Dekranasda Sidoarjo, temukan produk lokal berkualitas untuk kebutuhan pribadi maupun hadiah spesial.'
)
ON CONFLICT (id) DO NOTHING;

-- =====================================================
-- 12. DATA AWAL LINKS
-- =====================================================

INSERT INTO public.links (title, subtitle, url, sort)
SELECT v.title, v.subtitle, v.url, v.sort
FROM (VALUES
    (
        'Full Produk Disini',
        '25 products',
        '#shop',
        1
    ),
    (
        'Explore Dekranasda Sidoarjo on Google Maps',
        'Dinas Koperasi Dan Usaha Mikro, Jl. Jaksa Agung',
        'https://www.google.com/maps/search/?api=1&query=Dinas+Koperasi+Dan+Usaha+Mikro+Sidoarjo',
        2
    )
) AS v(title, subtitle, url, sort)
WHERE NOT EXISTS (
    SELECT 1 FROM public.links l WHERE l.title = v.title
);

-- =====================================================
-- 13. DATA AWAL COLLECTIONS
-- =====================================================

INSERT INTO public.collections (title, sort)
SELECT v.title, v.sort
FROM (VALUES
    ('Sari Kenongo Batik Collection', 1),
    ('Handi Leather Collections', 2),
    ('Mon.Chydena Collections', 3)
) AS v(title, sort)
WHERE NOT EXISTS (
    SELECT 1
    FROM public.collections c
    WHERE c.title = v.title
);

-- =====================================================
-- 14. DATA AWAL PRODUCTS
-- =====================================================

INSERT INTO public.products (
    collection_id,
    name,
    price,
    shopee_url,
    sort
)
SELECT
    c.id,
    'Sari Kenongo Batik printing katun',
    'Rp 1.800',
    'https://shopee.co.id/',
    1
FROM public.collections c
WHERE c.title = 'Sari Kenongo Batik Collection'
AND NOT EXISTS (
    SELECT 1
    FROM public.products p
    WHERE p.collection_id = c.id
    AND p.name = 'Sari Kenongo Batik printing katun'
);

-- =====================================================
-- SELESAI
-- =====================================================

-- 10. OPSIONAL: tempatkan link pada koleksi tertentu (link tetap boleh tanpa koleksi)
ALTER TABLE public.links
    ADD COLUMN IF NOT EXISTS collection_id UUID NULL
    REFERENCES public.collections(id) ON DELETE SET NULL;
