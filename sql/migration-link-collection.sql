-- Jalankan satu kali di Supabase SQL Editor untuk database yang sudah berjalan.
-- Membuat relasi opsional antara link dan koleksi.
ALTER TABLE public.links
    ADD COLUMN IF NOT EXISTS collection_id UUID NULL
    REFERENCES public.collections(id) ON DELETE SET NULL;
