# System Architecture — CAT CPNS 2026

## 1. Tech Stack
- **Framework:** Next.js `16.4.6` (App Router + Turbopack)
- **Language:** TypeScript `^5`, React `19.3.0`
- **Styling:** Tailwind CSS `4.3.3` + `lucide-react` icons
- **Database & ORM:** PostgreSQL (Neon) + Prisma ORM `^6.19.3`
- **Authentication:** Stateless JWT (`jose` HS256) di HTTP-only cookie (`cpns_cat_session`) + validasi state sesi aktif di PostgreSQL (`User.activeSessionId`)
- **Password Hashing:** `bcryptjs` (`^3.0.3`)
- **Analytics:** Vercel Web Analytics (`@vercel/analytics/next` terpasang di `src/app/layout.tsx`)
- **PDF Processing & Generation (Offline Scripts):** Python `playwright` + `pymupdf` (`scripts/generate_tkp_pdfs.py`, `scripts/generate_tiu_pdfs.py`, `scripts/generate_twk_pdfs.py`, `scripts/generate_pola_tabel_modules.py`) untuk 122 modul SKD modern berilustrasi SVG + `scripts/split_materi_pdfs.py` (utilitas pemotongan historis).

---

## 2. Struktur Direktori Utama
```text
├── vercel.json                        # Konfigurasi region Vercel Serverless Function (sin1 / Singapura)
├── prisma/
│   ├── schema.prisma              # Skema database PostgreSQL
│   ├── seed.ts                    # Seeder utama (users, modules, simulations)
│   └── seed-data/
│       ├── curriculum.json        # Data kurikulum & bank soal latihan
│       └── kepmenpanrb-2026-modules.ts # 4 modul kisi-kisi resmi 2026 + 65 soal latihan SVG/TKP
├── public/
│   ├── logo.png                   # Logo aplikasi
│   └── materi-pdfs/               # 122 PDF materi SKD CPNS modern (65 TWK, 37 TIU, 20 TKP) & subfolder pbjp/ (6 PDF Modul PBJP Level-1)
├── scripts/
│   ├── generate_pola_tabel_modules.py # Generator modul & 20 SVG Pola Bilangan dalam Tabel + Tabel Barisan Bilangan
│   ├── generate_tkp_pdfs.py       # Generator 20 PDF TKP modern (SVG/ilustrasi + HOTS + rubrik 5-4-3-2-1)
│   ├── generate_tiu_pdfs.py       # Generator 32 PDF TIU modern (SVG figural/geometri/Venn + HOTS 2026)
│   ├── generate_twk_pdfs.py       # Generator 65 PDF TWK modern (SVG piramida/konstitusi/maritim/EYD V + HOTS)
│   ├── split_materi_pdfs.py       # Utilitas pemotongan PDF & statistik halaman historis
│   └── check-changelog-before-push.mjs # Validator changelog sebelum git push
├── src/
│   ├── app/
│   │   ├── page.tsx               # Landing Page Produk CPNS 2026 (publik + status sesi)
│   │   ├── dashboard/page.tsx     # Dashboard Peserta (Admin redirect ke /admin/akun)
│   │   ├── uji-coba/page.tsx      # Uji Coba Live CAT 20 soal campuran tanpa login
│   │   ├── login/page.tsx         # Halaman Login + notifikasi session_replaced + link WA Admin
│   │   ├── materi/                # Daftar Bab, layout sidebar materi, detail /materi/[slug]
│   │   ├── simulasi/              # Daftar simulasi, ujian CAT (loading.tsx + resume on mount), dan hasil evaluasi
│   │   ├── cek-pg/                # Kalkulator Passing Grade
│   │   ├── profil/                # Pengaturan profil & ubah password
│   │   ├── changelog/             # Halaman Release Notes & Log Versi
│   │   ├── admin/                 # Root redirect + /akun, /program, /log, /modul, /paket-soal, /soal
│   │   └── api/                   # Route Handlers (auth, profile, attempts, modules, admin, bank-soal)
│   ├── components/                # Client & shared UI components (LandingPage, DemoCatExamClient, AdminAkunClient, DashboardAttemptsHistory, MathText, dll.)
│   └── lib/
│       ├── activity-log.ts        # Pencatatan UserActivityLog & lastActiveAt
│       ├── programs.ts            # Inisialisasi default & query daftar Program
│       ├── auth.ts                # JWT sign/verify, bcrypt, getSessionUser() (cached per-request)
│       ├── ensure-seeded.ts       # Penjamin seeder dengan guard memori global
│       ├── login-rate-limit.ts    # Proteksi brute-force login (maks. 5 attempt / 15 menit)
│       ├── module-catalog.ts      # Cache katalog modul, detail modul per slug (unstable_cache), & progres user (React cache)
│       ├── module-simulations.ts  # Pemetaan relasi Modul ↔ Simulasi CAT Fokus & pengelompokan tab /simulasi
│       ├── simulation-catalog.ts  # Cache katalog simulasi terbit & jumlah soal per kategori (unstable_cache + tag)
│       ├── prisma.ts              # Singleton PrismaClient
│       ├── study-time.ts          # Kalkulasi & format durasi belajar
│       ├── uji-coba-questions.json# 20 soal campuran terbaik (6 TWK, 7 TIU, 7 TKP) untuk Live Uji Coba CAT
│       ├── changelog.ts           # Sumber data rilis SemVer X.Y.Z
│       ├── bank-soal-server.ts    # Indeks & cache server-side Bank Soal PDF + data reviu DB
│       ├── pdf-question-bank.ts   # Pencocokan Bank Soal PDF vs Modul & Paket Soal DB
│       ├── pdf-question-bank.json # Inventaris 3.221 soal SKD hasil ekstraksi 3 PDF
│       ├── pbjp-question-bank.json# Inventaris 220 soal unik PBJP Level-1 (6x20 + 100 gabungan)
│       ├── simulation-access.ts   # Helper filter & verifikasi hak akses SimulationAccess & ModuleAccess
│       ├── materi-pdfs.json       # Mapping slug -> array URL PDF
│       └── materi-pdf-stats.json  # Mapping slug -> { sources, pages }
```

---

## 3. Alur Autentikasi, Single Active Session & Brute-Force Guard
1. **`POST /api/auth/login`:**
   - Memeriksa status `LoginAttemptGuard` (`src/lib/login-rate-limit.ts`) berdasarkan IP dan username; menolak dengan HTTP `429` apabila sudah terkunci (5x gagal dalam 15 menit).
   - Memverifikasi username & password (`bcryptjs`). Kegagalan mencatat attempt (mengembalikan sisa percobaan hingga kunci 15 menit); keberhasilan mereset counter.
   - Menghasilkan `sessionId = randomUUID()` dan menyimpannya ke `User.activeSessionId` di Neon PostgreSQL.
   - Menandatangani JWT (`{ userId, username, name, role, sessionId }`) dan menyimpannya ke cookie `cpns_cat_session` (`httpOnly`, `sameSite: "lax"`).
2. **Validasi Server (`getSessionUser` di `src/lib/auth.ts`):**
   - Memverifikasi signature JWT.
   - Mengambil `username`, `name`, `role`, dan `activeSessionId` terbaru langsung dari database.
   - Mengembalikan `null` jika `dbUser.activeSessionId !== verified.sessionId`.
3. **Deteksi Client (`AppNavbar.tsx`):**
   - Memeriksa `/api/auth/me` saat tab difokuskan (dengan throttle 15 detik) dan setiap 60 detik; jika `401`, mengarahkan ke `/login?reason=session_replaced`.
4. **`POST /api/auth/logout`:**
   - Menghapus `activeSessionId` di database hanya jika cocok dengan `sessionId` sesi yang sedang logout, lalu menghapus cookie.

---

## 4. Pipeline Materi PDF & Estimasi Waktu
1. Seluruh **120 modul SKD CPNS** (`20` TKP, `35` TIU, `65` TWK) menggunakan pendekatan **1 Modul = 1 PDF Modern** (`/materi-pdfs/<slug>.pdf`) yang digenerate otomatis oleh `scripts/generate_tkp_pdfs.py`, `scripts/generate_tiu_pdfs.py`, dan `scripts/generate_twk_pdfs.py` (Playwright Chromium A4 + PyMuPDF stamping footer, disertai 3 PDF TIU Numerikal 2026 6 halaman).
2. Setiap dokumen menggantikan scan buku lama dengan materi mutakhir berbasis **KepmenPANRB No. 674/2026**, **EYD Edisi V**, **diagram/ilustrasi vektor SVG**, daftar jebakan BKN, serta studi kasus HOTS.
3. Pipeline sekaligus memperbarui `src/lib/materi-pdfs.json`, `src/lib/materi-pdf-stats.json`, dan menghapus file pecahan usang `*-sumber-1/2.pdf`.
4. `src/app/materi/[slug]/page.tsx` dan `src/app/admin/modul/[moduleId]/page.tsx` merender PDF baik pada modul Level 1 (Bab induk) maupun Level 2–3, sementara `src/components/AdminModulEditClient.tsx` menyediakan **modal pop-up pratinjau PDF**.
5. `src/lib/study-time.ts` menghitung estimasi waktu belajar dari jumlah halaman PDF, jumlah sumber, dan jumlah soal, serta mengagregasi waktu sub-bab ke level Bab (`buildModuleDurationMap`).

---

## 5. Optimasi Performa, Caching & Bank Soal Server
1. **Per-Request & Katalog Cache (`auth.ts`, `module-catalog.ts`, `simulation-catalog.ts`, `ensure-seeded.ts`, `vercel.json`):**
   - `vercel.json` menetapkan `regions: ["sin1"]` (Singapura) agar Serverless Function sejajar dengan region Neon DB (`ap-southeast-1`), dilengkapi skeleton streaming (`loading.tsx` + `PageLoadingSkeleton.tsx`) di `/dashboard`, `/materi`, `/materi/[slug]`, `/simulasi`, `/cek-pg`, dan `/profil` serta `prefetch={false}` pada tautan modul di `MateriSidebar` dan kartu materi.
   - `getSessionUser()` dan `getUserCompletedModuleIds()` dibungkus `React.cache()` agar validasi sesi dan progres pada `layout` dan `page` dalam request yang sama hanya mengeksekusi 1 query PostgreSQL.
   - `getCachedModuleCatalog()`, `getCachedModuleDetail(slug)`, dan `getCachedSimulationCatalog()` menggunakan `unstable_cache` (tag `modules-catalog` & `simulations-catalog`) dan otomatis diinvalidasi (`revalidateTag`) setiap kali admin mengubah modul, paket simulasi, atau soal.
   - `ensureDatabaseSeeded()` menggunakan penanda in-memory (`globalThis.__cpnsSeededVerified`) dan di `/api/auth/login` hanya dipanggil apabila user belum ditemukan di database, sembari memparalelkan pemeriksaan rate-limit login.
2. **Bank Soal Server-Side, Reviu, Edit & Multi-Program (`/admin/soal`):**
   - `src/lib/bank-soal-server.ts` mem-build indeks terpisah per program (`CPNS`: **2.693** soal PDF di `src/lib/pdf-question-bank.json` termasuk sumber `1000 Soal SKD CPNS 2025` hasil ekstraksi & deduplikasi 3 lapis, serta soal `ExampleQuestion` modul materi berawalan `modul-*` dengan taksonomi `subCategory`/`subSubCategory`; `PBJP`: soal unik PBJP) beserta status pemakaian DB, `imageUrl`, `PdfQuestionReview`, dan `PdfQuestionOverride` sekali di memori, lalu menyajikannya terpaginasi berikut `facetCounts` dinamis via `GET /api/admin/bank-soal?program=...`.
   - Kurasi, penyeimbangan kunci jawaban, audit kesesuaian pembahasan terhadap soal dan opsi benar (`194` baris `ExampleQuestion`/`SimulationQuestion` diperbarui in-place sekaligus disinkronkan ke `curriculum.json` dan `pdf-question-bank.json`), serta distribusi soal ke 120 modul CPNS (`prisma/seed-data/curriculum.json` + `curated-*.json`, 35 aset SVG di `public/soal-images/figural/`, dan 40 tabel SVG di `public/soal-images/deret-aritmatika/`) dikelola melalui `scripts/assign-module-questions.mjs`, `scripts/generate-figural-svgs.mjs`, `scripts/merge-curated-shortages.mjs`, `scripts/rebalance-answer-options.mjs`, serta skrip seed modul/simulasi TIU Numerikal dan `scripts/seed-fokus-bab-simulations.mjs`.
   - Pembaruan reviu melalui `PATCH /api/admin/bank-soal/review` menyimpan ke PostgreSQL dan langsung memperbarui indeks cache melalui `applyReviewToBankCache()`.
   - Penyuntingan dan penghapusan butir soal melalui `PATCH` & `DELETE /api/admin/bank-soal/edit` menyimpan ke `PdfQuestionOverride` (untuk soal PDF) atau langsung ke `ExampleQuestion` (untuk entri `modul-*`), otomatis menyinkronkan/menghapus butir `SimulationQuestion` & `ExampleQuestion` yang terhubung, menginvalidasi cache modul, serta memperbarui cache melalui `applyEditToBankCache()` dan `applyDeleteToBankCache()`.
   - Hak akses program (`User.hasCpnsAccess`, `User.hasPbjpAccess`, dan `UserProgramAccess` via model `Program`) ditegakkan di server (`/`, `/materi`, `/materi/[slug]`, `/simulasi`, `/simulasi/ujian/[attemptId]`, `/cek-pg`, dan `POST /api/simulations/[id]/start`) melalui `src/lib/simulation-access.ts`, disertai penyesuaian UI dinamis per program di seluruh halaman peserta.
3. **PWA & Instalasi Mobile (`manifest.ts`, `public/sw.js`, `PwaRegister.tsx`):**
   - `/manifest.webmanifest` menyediakan metadata instalasi (`display: "standalone"`) dan ikon `public/icons/*`, sementara `public/sw.js` hanya men-cache aset statis (`/_next/static/`, `/icons/`) agar autentikasi dan timer ujian tetap real-time.
   - `src/lib/prisma.ts` membungkus `PrismaClient` dengan `$extends` auto-retry (1x jeda 600ms) untuk error koneksi sementara Neon serverless.

---

## 6. Penegakan Aturan Changelog (`pre-push`)
- `.git/hooks/pre-push` menjalankan `scripts/check-changelog-before-push.mjs`.
- Push diblokir jika ada perubahan di `src/` atau `prisma/` yang belum disertai pembaruan valid (SemVer `X.Y.Z`, tanggal `YYYY-MM-DD`, urutan menurun) pada `src/lib/changelog.ts`.
