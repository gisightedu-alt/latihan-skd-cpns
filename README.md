# Latihan SKD CPNS 2026
## Hosting (GitHub Pages)
Unggah SEMUA file ini ke repository, lalu Settings > Pages > Deploy from a branch > main.

## Akun dan progres per pengguna (Supabase)
1. Buat project di supabase.com.
2. SQL Editor: jalankan isi `schema.sql`.
3. Authentication > URL Configuration: isi Site URL dengan alamat GitHub Pages Anda.
4. Project Settings > API: salin Project URL dan kunci anon/publishable ke `config.js`, lalu unggah ulang.
5. Uji dengan dua akun: progres keduanya harus terpisah.
Progres semua peserta bisa Anda lihat di Table Editor > progress.
Tanpa `config.js` terisi, web berjalan dalam mode lokal (per perangkat, tanpa kata sandi).

## Menambah soal
`tambahan.js`: [topik, subtopik, soal, [jawaban benar, 4 pengecoh], pembahasan]

## Try Out
Menu "Try Out": 3 paket TWK, 3 paket TIU, 3 paket TKP, masing-masing 110 soal, tanpa soal yang sama antarpaket, waktu 100 menit.
Paket dibentuk otomatis dari seluruh bank soal. Menambah soal ke bank akan menggeser isi paket.
File: tryout.js (logika), tambah3.js (soal TWK dan TKP tambahan hasil pola).
