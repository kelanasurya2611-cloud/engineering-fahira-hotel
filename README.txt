ENGINEERING FAHIRA HOTEL PADANG - STARTER V2

PENTING:
- Ini adalah paket sumber aplikasi, belum menjadi aplikasi online/live.
- Jangan bagikan password database atau Supabase Secret/service_role key.
- config.js hanya boleh berisi Project URL dan Publishable key (atau anon public key).

CARA KONFIGURASI:
1. Ekstrak ZIP ini ke folder lokal yang bisa diedit.
2. Buka config.js dengan editor teks/kode.
3. Ganti TEMPEL_PROJECT_URL_DI_SINI dengan Project URL dari Supabase.
4. Ganti TEMPEL_PUBLISHABLE_KEY_DI_SINI dengan Publishable key dari Supabase.
5. Simpan config.js.
6. Pastikan tabel sudah dibuat dengan menjalankan supabase_schema.sql di Supabase SQL Editor.
7. Buat akun admin melalui Supabase > Authentication > Users > Add user.

PENTING TENTANG HOSTING:
Aplikasi perlu diunggah ke hosting statis HTTPS seperti Netlify, Vercel, atau Cloudflare Pages.
Setelah online, buka URL hosting di Safari iPhone > Share > Add to Home Screen.
Jangan buka index.html langsung dari aplikasi Files karena modul dan koneksi cloud memerlukan hosting HTTPS.

FITUR VERSI AWAL:
- Login administrator
- Catatan meter PLN/PDAM
- Log maintenance
- Log genset (hour meter, bahan bakar, beban)
- Riwayat data terbaru

Catatan: Checklist belum disimpan ke cloud pada versi ini. Data memerlukan internet.
