# Katalog Dekranasda Sidoarjo (Vue 3 + Supabase)

Vue 3 tanpa build step: tidak perlu Node/npm. Cukup upload folder ke hosting statis.

## Struktur
```
index.html                      kerangka + urutan script
css/style.css                   tampilan
assets/logo.jpg                 logo bawaan
sql/schema.sql                  tabel, RLS, storage, data awal
js/config.js                    SB_URL, SB_KEY (ISI DI SINI)
js/utils.js                     helper & ikon
js/store.js                     state bersama + koneksi Supabase
js/app.js                       komponen utama + router hash
js/components/
  AppMenu.js                    tombol menu (Login, Chat, Tutup tab)
  ProfileHeader.js              logo, judul, subtitle, sosial, tab
  HomeList.js / ShopList.js     daftar link / koleksi
  ProductSheet.js               daftar produk -> link Shopee
  AdminLogin.js                 login admin
  AdminDashboard.js             halaman Content (CRUD)
  RowItem.js / EntityForm.js    baris item & form tambah/ubah
```
Urutan `<script>` di index.html jangan diubah.
Library dimuat dari CDN jsDelivr (Vue 3.4.38, supabase-js 2.45.4).

## Pasang
1. Supabase > SQL Editor: jalankan `sql/schema.sql`.
2. Authentication > Users: buat user admin; matikan "Allow new users to sign up".
3. Isi `SB_URL` dan `SB_KEY` (anon key) di `js/config.js`.
4. Upload seluruh folder ke Netlify / Vercel / GitHub Pages.
5. Admin: `alamat-situs/#admin`.

Jangan pakai service_role key di file ini.
