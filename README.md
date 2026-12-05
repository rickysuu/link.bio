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

## Pembaruan panel admin
- Login dan dashboard admin memakai tampilan terang yang konsisten.
- Link dapat ditempatkan pada koleksi tertentu atau dibiarkan tanpa koleksi.
- Urutan link dan koleksi dapat diubah dengan drag-and-drop menggunakan mouse.
- Menu tindakan (⋯) pada baris item menyediakan Tampilkan/Sembunyikan, Edit, dan Hapus.
- Link yang dimasukkan ke koleksi ikut tampil pada halaman detail koleksi bersama produk.

Jika database Supabase sudah dibuat sebelum pembaruan ini, jalankan isi `sql/migration-link-collection.sql` satu kali melalui SQL Editor. Untuk instalasi baru, perubahan kolom ini juga sudah tercantum di bagian akhir `sql/schema.sql`.

## Tampilan & format harga
- `css/style.css` sudah diberi keterangan: baca "PETA CEPAT" di bagian atas file untuk tahu bagian CSS mana yang mengatur logo, judul, kartu, tombol, harga, admin, dan tampilan HP. Penanda `⚠ ditimpa Blok N` berarti nilai itu tidak berlaku; ubah di blok yang disebut.
- Harga tampil dengan format accounting (`Rp` di kiri, angka rata kanan, pemisah ribuan titik). Admin cukup mengetik angka (`150000`, `150.000`, atau `Rp 150.000`). Jumlah desimal dan simbol diatur di `js/config.js` (`PRICE_DECIMALS`, `PRICE_SYMBOL`).
