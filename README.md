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
