// configsupabase.js
const SUPABASE_URL = "https://ptlurnpkcnuayxgoxwov.supabase.co";
const SUPABASE_KEY = "sb_publishable_HnKYbr8MHhNs_dqFlCdLww_pLDyiltv";

// Gunakan window.supabase agar bisa diakses global oleh semua file tanpa bentrok deklarasi
window.supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);