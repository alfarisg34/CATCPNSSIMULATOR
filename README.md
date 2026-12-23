# Simulasi CAT Tes CPNS 2026

Aplikasi web **Simulasi CAT (Computer Assisted Test) Tes CPNS 2026** menggunakan **Next.js 16**, **Tailwind CSS**, **Prisma ORM**, dan **Neon PostgreSQL** (siap deploy di **Vercel**).

## Fitur Utama
- **Landing Page & Uji Coba Live CAT (`/`, `/uji-coba`)**:
  - Halaman utama menampilkan landing page produk khusus **CPNS 2026** (statistik live, cakupan TWK/TIU/TKP, navigasi *smooth scroll* + *scroll-spy*, CTA **Masuk Akun** & **Hubungi Admin via WhatsApp**).
  - Fitur **Uji Coba** (`/uji-coba`) memungkinkan pengunjung mencoba langsung sistem CAT berwaktu (20 menit) dengan **20 soal campuran terbaik & variatif** (6 TWK, 7 TIU, 7 TKP) beserta skor dan pembahasan tanpa login.
- **Autentikasi & Role**:
  - Peserta (`USER`): `nenisrahmawulandari` / `nenis123`
  - Administrator (`ADMIN`): `admin` / `admin123`
  - Auto-seeding otomatis saat login pertama kali jika tabel user masih kosong.
- **Modul Materi SKD CPNS 2026 + Contoh Soal**:
  - **TWK** (Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Indonesia)
  - **TIU** (Kemampuan Verbal, Kemampuan Numerik, Kemampuan Figural & Pola)
  - **TKP** (Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, Anti-Radikalisme)
  - **SKB**: Ditandai *Coming Soon*.
  - Setiap modul dilengkapi contoh soal interaktif, tombol **Hapus Pilihan**, dan pembahasan.
- **Simulasi Tes CAT**:
  - 71 Paket Simulasi (terbagi ke tab **Tryout & Paket Lengkap** seperti Simulasi Resmi BKN 110 soal / 100 menit, Fokus TWK/TIU/TKP, HOTS Campuran, Evaluasi Kilat, Tryout PBJP 80–100 soal, serta tab **Fokus Modul / Bab** per Bab TWK/TIU, Modul 1–6 PBJP, dan sub-bab TIU Numerikal terbaru).
  - Timer hitung mundur real-time (auto-submit saat waktu habis).
  - Navigasi antar nomor soal (tombol Sebelumnya/Selanjutnya & grid nomor soal).
  - Pilihan radio button, tombol **Hapus Pilihan**, dan tombol **Tandai Soal (Ragu-ragu)**.
- **Skoring & Cek Passing Grade**:
  - TWK & TIU: Benar `+5`, Salah `0`, Kosong `0`.
  - TKP: Skala bobot `1–5`, Kosong `0`.
  - Kalkulator & tabel referensi Passing Grade (Umum, Cumlaude/Diaspora, Disabilitas, Putra/Putri Papua & Daerah Tertinggal).
- **Panel Admin (`/admin`)**:
  - Membuat paket simulasi baru, menambahkan soal baru, dan memantau hasil tryout peserta.

## Setup Database Neon & Deploy ke Vercel

1. Buat database PostgreSQL di [Neon](https://neon.tech) dan salin **Pooled connection string** (`DATABASE_URL`) serta **Direct connection string** (`DIRECT_URL`).
2. Salin `.env.example` menjadi `.env` untuk pengujian lokal:
   ```bash
   cp .env.example .env
   ```
3. Push skema Prisma ke Neon:
   ```bash
   npx prisma db push
   npm run db:seed
   ```
4. Deploy ke **Vercel** dan tambahkan Environment Variables di Project Settings Vercel:
   - `DATABASE_URL`
   - `DIRECT_URL`
   - `JWT_SECRET`
