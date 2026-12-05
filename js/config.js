/* Konfigurasi: isi SB_URL dan SB_KEY dari Supabase (Project Settings > API) */
const SB_URL = "https://hbhzdaismpvllmlnanxt.supabase.co";
const SB_KEY = "sb_publishable_Zyko8qtPJIzorURC8n8Iew_rjX6urgE";
const DEFAULT_SHOPEE = "https://shopee.co.id/";
const LOGO = "assets/logo.jpg";
/* Format harga (accounting): simbol di kiri, angka rata kanan, pemisah ribuan titik.
   PRICE_DECIMALS: 0 => "Rp  150.000"   2 => "Rp  150.000,00"  */
const PRICE_SYMBOL = "Rp";
const PRICE_DECIMALS = 0;
/* Ikon sosial di header. SOCIAL_ALWAYS=false: hanya ikon yang sudah diisi di admin yang tampil (isi 1 atau beberapa saja). true: kelima ikon selalu tampil, yang kosong pudar. */
const SOCIAL_ORDER = ["instagram", "tiktok", "threads", "email", "whatsapp"];
const SOCIAL_ALWAYS = false;
/* Banner & 2 background (web / HP) disimpan sebagai file kecil di storage -> tidak perlu ubah tabel Supabase */
const SETTINGS_FILE = "settings/site.json";
const SETTING_KEYS = ["banner_url", "bg_web_url", "bg_mobile_url"];