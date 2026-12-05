-- Jalankan sekali jika database sudah dibuat sebelumnya
ALTER TABLE public.profile ADD COLUMN IF NOT EXISTS banner_url TEXT;
