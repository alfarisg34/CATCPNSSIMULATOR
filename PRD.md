# Product Requirements Document (PRD) — CAT CPNS 2026

## 1. Ringkasan Produk
**CAT CPNS 2026** adalah platform pembelajaran dan simulasi **Computer Assisted Test (CAT) Seleksi Kompetensi Dasar (SKD)** berbasis web untuk calon peserta seleksi CPNS 2026. Aplikasi ini menggabungkan kurikulum materi terstruktur (TWK, TIU, TKP) berbasis PDF asli per sub-bab, bank soal latihan bertingkat, kalkulator evaluasi *Passing Grade* resmi KepmenPANRB, serta simulasi ujian CAT berbatas waktu maupun bebas waktu.

---

## 2. Tujuan & Sasaran Pengguna
### 2.1 Peran Pengguna
1. **Peserta (`USER`)**
   - Mempelajari materi SKD terstruktur (TWK, TIU, TKP) melalui PDF Viewer terintegrasi dan menandai progres belajar.
   - Berlatih soal per Bab (100 soal), Sub-Bab (20 soal), dan Sub-Sub-Bab (5 soal) lengkap dengan pembahasan.
   - Mengikuti simulasi CAT (110 soal / 100 menit standar BKN atau mode bebas waktu) dan memantau riwayat skor serta kelulusan Passing Grade.
   - Mengecek kelayakan skor menggunakan kalkulator Passing Grade dan mengelola profil akun pribadi.
2. **Administrator (`ADMIN`)**
   - Mengelola seluruh akun peserta dan admin (**Menu Akun**: `/admin/akun`).
   - Mengelola hierarki modul materi (**Menu Modul**: `/admin/modul`).
   - Mengelola paket simulasi CAT dan butir soal di dalamnya (**Menu Paket Soal**: `/admin/paket-soal`).
   - Memantau bank soal referensi PDF beserta status penggunaannya, menandai butir soal (*flag*), menetapkan status reviu, dan menulis keterangan perbaikan (**Menu Soal**: `/admin/soal`).
   - Memantau catatan rilis sistem (**Menu Changelog**: `/changelog`) dan profil (**Menu Profil**: `/profil`).

---

## 3. Fitur Utama & Persyaratan Fungsional

### 3.1 Autentikasi & Keamanan Sesi
- **Login & Role-Based Redirect:**
  - `USER` diarahkan ke Dashboard (`/`).
  - `ADMIN` diarahkan ke `/admin/akun`.
- **Single Active Session (Anti Multi-Login):**
  - Satu akun hanya dapat memiliki **1 sesi aktif** dalam satu waktu (`User.activeSessionId`).
  - Login di perangkat/browser baru otomatis menggantikan `activeSessionId` dan memutus sesi lama (redirect ke `/login?reason=session_replaced`).
- **Proteksi Brute Force Login (Maks. 5 Percobaan):**
  - Mencatat percobaan login gagal berdasarkan kombinasi IP dan username (`LoginAttemptGuard`).
  - Setelah **5 kali gagal** dalam 15 menit, akses login dikunci sementara selama **15 menit** (HTTP `429`) dengan hitung mundur langsung di halaman `/login`.
  - Penghitung otomatis di-reset saat login berhasil atau saat admin mereset password akun terkait.

### 3.2 Modul Materi SKD (`/materi` & `/materi/[slug]`)
- **Hierarki 3 Tingkat:**
  - Level 1: **Bab** (daftar sub-bab + 100 soal gabungan, tanpa ringkasan teks/PDF).
  - Level 2: **Sub-Bab** (PDF materi terpotong per sub-bab + 20 soal latihan; khusus `Aspek-Aspek TKP` berisi daftar 15 Sub-Sub-Bab + 100 soal).
  - Level 3: **Sub-Sub-Bab** (15 Aspek TKP, masing-masing memiliki PDF materi + 5 soal latihan).
- **PDF Materi Viewer:**
  - Menampilkan halaman PDF asli yang dipotong berdasarkan halaman aktual buku (termasuk halaman irisan antar sub-bab).
  - Jika sub-bab memiliki lebih dari 1 sumber buku, viewer ditampilkan bertumpuk vertikal dalam satu halaman tanpa mengekspos nama file atau nomor halaman sumber.
- **Estimasi Waktu Belajar:**
  - Dihitung dari jumlah halaman PDF, jumlah sumber, dan jumlah latihan soal.
  - Level Bab menjumlahkan estimasi waktu seluruh sub-bab di bawahnya + latihan soal Bab.
  - Durasi `>= 60` menit ditampilkan dalam format jam dan menit (`X jam Y menit` / `Xj Ym`).
- **Materi & Ringkasan Resmi 2026 & PBJP Level-1:**
  - Dilengkapi 4 modul kisi-kisi resmi **KepmenPANRB Nomor 674 Tahun 2026** beserta 65 soal latihan tambahan: *Penalaran Induktif* (20 soal), *Perbandingan Kuantitatif* (20 soal), *Penalaran Matriks* (20 soal dengan diagram matriks SVG 3×3), dan *Anti Radikalisme* (5 soal TKP).
  - Katalog modul TWK menampilkan penanda klasifikasi (**Empat Konsensus**, **Kisi-Kisi Inti 2026**, dan **Pengayaan**).
  - Mendukung program khusus **Pelatihan PBJP Level-1** (6 Modul PDF + 20 soal latihan unik per modul) yang dibatasi aksesnya secara eksklusif untuk akun tertentu (`ModuleAccess`).
- **Paginasi Latihan Soal:**
  - 1 soal per halaman dengan navigasi `<< First`, `< Prev`, nomor halaman, `Next >`, `Last >>` di **atas** dan **bawah** soal.

### 3.3 Simulasi CAT (`/simulasi`, `/simulasi/ujian/[attemptId]`, `/simulasi/hasil/[attemptId]`)
- Mendukung mode **berbatas waktu** (sesuai durasi paket, standar 100 menit) dan **bebas waktu (untimed)**.
- Evaluasi skor otomatis berdasarkan bobot resmi:
  - TWK & TIU: Benar `+5`, Salah/Kosong `0`.
  - TKP: Skala `1–5` per opsi, Kosong `0`.
- Menampilkan riwayat pengerjaan, skor terendah/tertinggi sepanjang masa, rincian pembahasan per soal, serta panel **Evaluasi Kelulusan per Jalur Kebutuhan (KepmenPANRB No. 674 Tahun 2026)** pada hasil paket SKD lengkap.

### 3.4 Cek Passing Grade (`/cek-pg`)
- Kalkulator interaktif sesuai **KepmenPANRB Nomor 674 Tahun 2026** (20 November 2026) untuk 5 jalur kebutuhan: **Kebutuhan Umum** (`TWK ≥ 65`, `TIU ≥ 80`, `TKP ≥ 166`), **Cum Laude & Diaspora** (`Kumulatif ≥ 311`, `TIU ≥ 85`), **Penyandang Disabilitas** (`Kumulatif ≥ 286`, `TIU ≥ 60`), **Putra/Putri Papua** (`Kumulatif ≥ 286`, `TIU ≥ 60`), dan **Olahragawan Berprestasi (Kemenpora)** (ambang batas dinamis nilai terendah pelamar), lengkap dengan indikator skor kumulatif minimal.

### 3.5 Panel Admin Terpadu
- **Akun (`/admin/akun`):** CRUD akun (`USER`/`ADMIN`), filter peran, validasi username unik *case-insensitive*, pembuatan akun dengan password default, reset password dan hapus akun dengan modal konfirmasi ketik ulang (`username` / `"HAPUS"`).
- **Modul (`/admin/modul`):** Dropdown **Modul CPNS** & **Modul PBJP** untuk CRUD modul (Bab/Sub-Bab/Sub-Sub-Bab), editor PDF materi belajar dengan unggahan file ke PostgreSQL, dukungan tampilan PDF sub-modul pada Bab induk, serta CRUD butir latihan.
- **Paket Soal (`/admin/paket-soal`):** Dropdown **Paket Soal CPNS** & **Paket Soal PBJP** untuk CRUD paket simulasi (judul, deskripsi, durasi, passing grade, status Terbit/Draft, serta **Hak Akses Peserta**: *Semua Akun* vs *Khusus Akun Tertentu*) dan CRUD butir soal di dalamnya. Tersedia paket standar CPNS plus paket khusus **PBJP Level-1** untuk akun `alfarisidnanghilmana` (6 paket modul × 20 soal, 1 paket gabungan 100 soal unik, Rekap Modul 2 15 soal, dan Cheatsheet Modul 2 30 soal).
- **Soal / Bank Soal (`/admin/soal`):** Dropdown **Soal CPNS** (3.221 soal PDF) & **Soal PBJP** (220 soal unik PBJP Level-1), lengkap dengan status Sudah/Belum Digunakan beserta tautan ke Modul atau Paket Soal terkait, pertanyaan, pilihan ganda (`A–E` atau `A–D`), kunci jawaban, pembahasan, fitur **Penandaan & Keterangan Reviu Soal**, serta fitur **Edit Soal Langsung** yang otomatis tersinkronisasi ke `SimulationQuestion` & `ExampleQuestion` terkait.

### 3.6 Changelog (`/changelog`)
- Halaman khusus `ADMIN` (peserta biasa diarahkan kembali ke `/`) untuk memantau *Release Notes & Log Versi* dengan Semantic Versioning (`X.Y.Z`), lengkap dengan aturan wajib pembaruan sebelum `git push`.
