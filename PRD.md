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
  - Pengunjung halaman utama (`/`) melihat **Landing Page Produk CPNS 2026** beserta akses menuju **Uji Coba Live CAT** (`/uji-coba`) dan `/login`.
  - Setelah login, `USER` diarahkan ke Dashboard (`/dashboard`), sedangkan `ADMIN` diarahkan ke `/admin/akun`.
- **Single Active Session (Anti Multi-Login):**
  - Satu akun hanya dapat memiliki **1 sesi aktif** dalam satu waktu (`User.activeSessionId`).
  - Login di perangkat/browser baru otomatis menggantikan `activeSessionId` dan memutus sesi lama (redirect ke `/login?reason=session_replaced`).
- **Proteksi Brute Force Login (Maks. 5 Percobaan):**
  - Mencatat percobaan login gagal berdasarkan kombinasi IP dan username (`LoginAttemptGuard`).
  - Setelah **5 kali gagal** dalam 15 menit, akses login dikunci sementara selama **15 menit** (HTTP `429`) dengan hitung mundur langsung di halaman `/login`.
  - Penghitung otomatis di-reset saat login berhasil atau saat admin mereset password akun terkait.

### 3.2 Modul Materi SKD (`/materi` & `/materi/[slug]`)
- **Hierarki 3 Tingkat:**
  - Level 1: **Bab** (daftar sub-bab, **PDF Pengantar/Master Bab terkurasi** sesuai KepmenPANRB No. 674/2026, + **20 soal gabungan proporsional** dari modul di bawahnya tanpa duplikasi).
  - Level 2: **Sub-Bab** (PDF materi modern terstruktur berilustrasi SVG per sub-bab + **5 soal latihan unik** pada sub-bab reguler atau **20 soal** pada sub-bab Kisi-Kisi 2026, dilengkapi **35 soal Figural SVG** untuk 7 sub-bab gambar; khusus `Aspek-Aspek TKP` berisi PDF ringkasan induk, daftar **16 Aspek TKP**, + **20 soal gabungan proporsional**).
  - Level 3: **Sub-Sub-Bab** (**16 Aspek TKP**, masing-masing memiliki PDF materi modern lengkap dengan rubrik skor 5-4-3-2-1 & ilustrasi + **5 soal latihan unik** tanpa duplikasi).
- **PDF Materi Viewer (122 Modul SKD Terkurasi):**
  - Seluruh **122 modul SKD CPNS** (`65` TWK, `37` TIU, `20` TKP) di semua level kini memiliki **1 PDF resmi terstandarisasi** (`/materi-pdfs/<slug>.pdf`) yang menggantikan scan buku lama, lengkap dengan ilustrasi/diagram vektor SVG, tabel perbandingan, kotak jebakan BKN, dan studi kasus HOTS terbaru (`KepmenPANRB No. 674/2026` & `EYD Edisi V`).
  - Halaman modul Level 1 dan Level 2–3 menampilkan PDF viewer langsung di halaman materi secara seragam.
- **Estimasi Waktu Belajar:**
  - Dihitung dari jumlah halaman PDF, jumlah sumber, dan jumlah latihan soal.
  - Level Bab menjumlahkan estimasi waktu seluruh sub-bab di bawahnya + latihan soal Bab.
  - Durasi `>= 60` menit ditampilkan dalam format jam dan menit (`X jam Y menit` / `Xj Ym`).
- **Materi & Ringkasan Resmi 2026, Update TIU Numerikal & PBJP Level-1:**
  - Dilengkapi 4 modul kisi-kisi resmi **KepmenPANRB Nomor 674 Tahun 2026** beserta 65 soal latihan tambahan (*Penalaran Induktif*, *Perbandingan Kuantitatif*, *Penalaran Matriks* dengan diagram matriks SVG 3×3, *Anti Radikalisme*) serta **5 modul pengayaan pola terbaru TIU** di bawah *Penalaran Numerikal & Deret* (**Barisan & Deret Aritmatika (Standar & Model Tabel)** dengan 20 soal, *Kesetaraan Operasi & Trik Perkalian*, *Pembagian Setara & Trik Keterbagian*, *Pola Bilangan dalam Tabel* 2×2, dan *Tabel Barisan Bilangan* 3×3 lengkap dengan PDF & ilustrasi SVG).
  - Halaman modul (`/materi/[slug]`) menautkan seksi **Uji Pemahaman Mode CAT (Simulasi CAT Fokus)** secara langsung per modul tanpa fallback otomatis dari Bab induk ke Sub-Bab, mencakup paket **Fokus Bab** maupun **Fokus Sub-Bab TIU Numerikal** (25 soal / 30 menit per sub-bab).
  - Katalog modul TWK menampilkan penanda klasifikasi (**Empat Konsensus**, **Kisi-Kisi Inti 2026**, dan **Pengayaan**).
  - Mendukung program khusus **Pelatihan PBJP Level-1** (6 Modul PDF + 20 soal latihan unik per modul) yang dibatasi aksesnya secara eksklusif untuk akun tertentu (`ModuleAccess`).
- **Paginasi Latihan Soal:**
  - 1 soal per halaman dengan navigasi `<< First`, `< Prev`, nomor halaman, `Next >`, `Last >>` di **atas** dan **bawah** soal.

### 3.3 Simulasi CAT & Uji Coba Publik (`/uji-coba`, `/simulasi`, `/simulasi/ujian/[attemptId]`, `/simulasi/hasil/[attemptId]`)
- Pengunjung publik dapat mencoba langsung **Live CAT Uji Coba** di `/uji-coba` dengan 20 soal campuran variatif (6 TWK, 7 TIU, 7 TKP), timer hitung mundur 20 menit, evaluasi skor proporsional, serta pembahasan lengkap tanpa login.
- Katalog `/simulasi` memisahkan dua tab utama: **Tryout & Paket Lengkap** (`34` paket) dan **Fokus Modul / Bab** (`37` paket untuk Bab TWK/TIU, sub-bab TIU Numerikal terbaru, serta Modul 1–6 PBJP) lengkap dengan dropdown filter **Bab / Modul** dan tautan balik ke materi terkait.
- Mendukung mode **berbatas waktu** (sesuai durasi paket, standar 100 menit) dan **bebas waktu (untimed)**, termasuk tombol **Keluar** dari ujian (dengan double validasi konfirmasi pada paket berbatas waktu) serta tampilan **Sisa Soal** dan countdown **Sisa Waktu** pada kartu `/simulasi`.
- Evaluasi skor otomatis berdasarkan bobot resmi:
  - TWK & TIU: Benar `+5`, Salah/Kosong `0`.
  - TKP: Skala `1–5` per opsi, Kosong `0`.
- Mendukung riwayat pengerjaan dengan filter status (**Semua**, **Sudah Lulus**, **Sedang Berlangsung**, **Belum Lulus**) dan paginasi 5/10 per halaman di dashboard, skor terendah/tertinggi sepanjang masa, rincian pembahasan per soal, serta panel **Evaluasi Kelulusan per Jalur Kebutuhan (KepmenPANRB No. 674 Tahun 2026)** pada hasil paket SKD lengkap.
- Penghitungan timer simulasi baru dimulai saat komponen ujian selesai dimuat (`resume` saat mount) agar waktu peserta tidak berkurang selama proses loading perpindahan halaman.

### 3.4 Cek Passing Grade (`/cek-pg`)
- Halaman khusus `ADMIN` dan peserta yang memiliki akses program **CPNS** (akun non-CPNS otomatis diarahkan ke `/`, dan menu disembunyikan di navbar).
- Kalkulator interaktif sesuai **KepmenPANRB Nomor 674 Tahun 2026** (20 November 2026) untuk 5 jalur kebutuhan: **Kebutuhan Umum** (`TWK ≥ 65`, `TIU ≥ 80`, `TKP ≥ 166`), **Cum Laude & Diaspora** (`Kumulatif ≥ 311`, `TIU ≥ 85`), **Penyandang Disabilitas** (`Kumulatif ≥ 286`, `TIU ≥ 60`), **Putra/Putri Papua** (`Kumulatif ≥ 286`, `TIU ≥ 60`), dan **Olahragawan Berprestasi (Kemenpora)** (ambang batas dinamis nilai terendah pelamar), lengkap dengan indikator skor kumulatif minimal dan **tabel target waktu pengerjaan per subtes**.

### 3.5 Panel Admin Terpadu
- **Program (`/admin/program`):** CRUD program belajar (`CPNS`, `PBJP`, dan program baru), status aktif/default, serta sinkronisasi dinamis sub-menu dropdown sidebar admin.
- **Akun (`/admin/akun`):** CRUD akun (`USER`/`ADMIN`), modal Tambah Akun dengan validasi username unik *case-insensitive* dan password default, filter peran, pengaturan akses program terpusat, menu aksi titik tiga (`⋮`) untuk **Salin Info Login** dan **Reset Password**, serta hapus akun dengan modal konfirmasi ketik ulang (`username` / `"HAPUS"`).
- **Modul (`/admin/modul`):** Dropdown dinamis per program aktif (CPNS & PBJP) untuk CRUD modul (Bab/Sub-Bab/Sub-Sub-Bab), editor PDF materi belajar dengan unggahan file ke PostgreSQL, **modal pop-up pratinjau PDF** (mata/preview) yang bersih, dukungan tampilan PDF modul induk maupun sub-modul pada Bab, serta CRUD butir latihan.
- **Paket Soal (`/admin/paket-soal`):** Dropdown dinamis per program aktif untuk CRUD paket simulasi (judul, deskripsi, durasi, passing grade dinamis sesuai kategori soal, status Terbit/Draft) dan modal CRUD butir soal yang seragam dengan Bank Soal lengkap dengan toggle *Pilihan Ganda & Jawaban Benar* serta *Pembahasan* dan filter kategori dinamis per paket. Tersedia paket standar & paket fokus CPNS (TWK/TIU/TKP) serta paket **PBJP Level-1** (paket modul, gabungan 100 soal, tryout 100 soal Pusat Diklat Nasional, tryout 80 soal Pusdiklat Pemerintahan RI, dan paket latihan lainnya).
- **Soal / Bank Soal (`/admin/soal`):** Dropdown dinamis per program aktif (**Soal CPNS** dengan taksonomi `subCategory` & `subSubCategory` yang mencakup **2.693** soal PDF dari *Bintang Wahyu*, *Grasindo*, *Garuda Eduka*, dan *1000 Soal SKD CPNS 2025* serta sumber **Modul Materi** dari DB, dan **Soal PBJP**), hitungan filter dinamis (`Status`, `Sumber`, `Lokasi Penggunaan`, `Status Reviu`) mengikuti filter aktif, pratinjau gambar soal (`imageUrl`) & penulisan matematika (`MathText`), tampilan kartu ringkas dengan toggle Pilihan Ganda, Pembahasan, dan Reviu Admin, tombol aksi ikon di ujung kanan (**Edit**, **Reviu**, **Tandai**, dan **Hapus** beserta modal konfirmasi hapus yang tersinkronisasi ke Modul/Paket Soal terkait), serta fitur **Edit Soal Langsung** yang otomatis tersinkronisasi ke `SimulationQuestion` & `ExampleQuestion` terkait. Seluruh **1.095** butir soal modul dan **3.067** butir soal simulasi (di **80** paket simulasi) telah melalui audit kesesuaian soal, kunci jawaban, bobot skor TKP (1–5), dan pembahasan serta disinkronkan dengan `curriculum.json` dan `pdf-question-bank.json`.

### 3.6 Changelog (`/changelog`)
- Halaman khusus `ADMIN` (peserta biasa diarahkan kembali ke `/`) untuk memantau *Release Notes & Log Versi* dengan Semantic Versioning (`X.Y.Z`), lengkap dengan aturan wajib pembaruan sebelum `git push`.

### 3.7 Dukungan Mobile PWA (Installable App)
- Aplikasi mendukung instalasi sebagai **Progressive Web App (PWA)** di Android & iOS melalui `/manifest.webmanifest`, ikon `192x192` / `512x512` / `maskable` / `apple-touch-icon`, dan Service Worker `public/sw.js`.
