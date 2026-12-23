# Design System — CAT CPNS 2026

## 1. Filosofi Visual
Antarmuka **CAT CPNS 2026** mengusung gaya **Clean Academic & Professional Government Portal** dengan palet terang (*light mode*), kontras tinggi untuk kenyamanan membaca soal dalam waktu lama, serta hierarki visual yang jelas antara navigasi, konten belajar, dan kontrol ujian.

---

## 2. Palet Warna (Tailwind CSS v4)
- **Latar Utama:** `bg-slate-50` (`#f8fafc`)
- **Permukaan Kartu:** `bg-white` dengan border `border-slate-200` dan `shadow-xs`
- **Warna Primer (Aksi & Brand):** `blue-800` (`#1e40af`) / `blue-900` (`#1e3a8a`) dengan aksen gradien `from-blue-900 via-blue-800 to-indigo-900` pada hero/CTA banner
- **Warna Semantik:**
  - **Sukses / Lulus / Selesai / UI-UX:** `emerald-600` / `emerald-700` (`bg-emerald-50`, `border-emerald-200`)
  - **Peringatan / Admin / Keamanan:** `amber-700` / `amber-800` (`bg-amber-50` / `bg-amber-100`)
  - **Error / Hapus / Tidak Lulus:** `red-600` / `rose-700` (`bg-red-50`, `border-red-200`)
  - **Info / Materi:** `sky-700` / `indigo-700`
- **Warna Kategori SKD:**
  - **TWK:** `bg-red-50 text-red-700 border-red-200`
  - **TIU:** `bg-blue-50 text-blue-700 border-blue-200`
  - **TKP:** `bg-emerald-50 text-emerald-700 border-emerald-200`
- **Teks:**
  - Heading & teks utama: `text-slate-900`
  - Teks sekunder / deskripsi: `text-slate-600`
  - Metadata / label kecil: `text-slate-400` / `text-slate-500`

---

## 3. Tipografi & Ikonografi
- **Ikon:** `lucide-react` berukuran konsisten (`h-3.5 w-3.5` untuk badge/tombol kecil, `h-4 w-4` untuk navigasi/toolbar, `h-5 w-5` untuk header halaman).
- **Hierarki Judul:**
  - Judul halaman: `text-2xl font-bold text-slate-900` (atau `text-3xl sm:text-4xl font-extrabold` pada header Changelog).
  - Judul section/kartu: `text-base font-bold text-slate-900` atau `text-sm font-bold`.
  - Label tabel & form: `text-xs font-semibold text-slate-700`.

---

## 4. Layout & Komponen Utama
1. **Sidebar Navigasi Kiri (`AppNavbar.tsx`) & Landing Page (`LandingPage.tsx`):**
   - Landing page publik di `/` menampilkan header sticky dengan menu anchor beranimasi *smooth scroll* + indikator aktif (*scroll-spy*), hero CTA menuju `/login` & WhatsApp Admin (`082288128811`), serta kartu menuju Live Uji Coba `/uji-coba`.
   - Navigasi aplikasi setelah login bersifat responsif: drawer pada mobile (`md:hidden`) dan sidebar tetap di desktop (`md:w-64`, dapat diciutkan menjadi `md:w-20` dengan state tersimpan di `localStorage`).
   - Memisahkan tampilan menu **Peserta** (`Dashboard` di `/dashboard`, `Materi SKD`, `Simulasi CAT`, `Cek Passing Grade`, `Profil`) dan **Admin** (`Akun`, dropdown `Modul` [CPNS/PBJP], dropdown `Paket Soal` [CPNS/PBJP], dropdown `Soal` [CPNS/PBJP], `Changelog`, `Profil`), serta dilengkapi skeleton transisi (`PageLoadingSkeleton.tsx` via `loading.tsx`) pada rute utama peserta.
2. **Sidebar Kurikulum Materi (`MateriSidebar.tsx`):**
   - Pohon navigasi 3 tingkat dengan toggle expand/collapse per kategori (`TWK`, `TIU`, `TKP`), Bab, dan `Aspek-Aspek TKP`.
   - Menampilkan estimasi durasi belajar ringkas (`~21m`, `~1j 20m`) dan indikator selesai.
3. **PDF Materi Viewer (`src/components/PdfViewerFrame.tsx` & `src/app/materi/[slug]/page.tsx`):**
   - Menggunakan komponen client `PdfViewerFrame` berisi `<iframe>` (`h-[540px] sm:h-[720px]`) di dalam kartu bersih beserta tombol **Buka di Tab Baru** untuk kompatibilitas browser seluler.
   - Multi-sumber ditumpuk vertikal (`space-y-6`) dengan label netral (`Materi Belajar — Sumber 1`, `Sumber 2`).
4. **Latihan Soal & Rendering Matematika (`ExampleQuizSection.tsx`, `MathText.tsx`):**
   - 1 soal per halaman dengan navigasi `<< First`, `< Prev`, nomor halaman, `Next >`, `Last >>` di **atas** dan **bawah** soal, opsi radio interaktif, tombol cek pembahasan, penanda benar/salah atau skor TKP `1–5`, dukungan gambar figural SVG (`public/soal-images/figural/`), serta empty-state informatif jika suatu modul belum memiliki soal.
   - Komponen `MathText` merender eksponen/pangkat (`cm²`, `x³`), subscript indeks (`U_12`, `Uₙ`, `S_15`), pecahan vertikal (termasuk spasi & pembilang/penyebut berkurung seperti `15 / 3` dan `(23 − 14) / (7 − 4)`), akar, dan simbol matematika secara rapi di halaman latihan modul, ujian CAT, hasil simulasi, Live Uji Coba, materi Markdown, dan Bank Soal.
5. **Changelog Timeline (`ChangelogTimelineClient.tsx`):**
   - Garis waktu vertikal dengan pill versi di sisi kiri, header rilis (`Version X.Y.Z`, tanggal, badge `MAJOR`/`MINOR`/`PATCH`), kartu perubahan berkategori (`FEAT`, `UI / UX`, `SECURITY`, `FIX`, `INFRA`, `MATERI`), serta tombol ekspansi versi lama.
6. **Bank Soal, Paket Soal, & Manajemen Akun Admin (`AdminBankSoalClient.tsx`, `AdminSoalEditClient.tsx`, `AdminAkunClient.tsx`):**
   - Kartu ringkasan 4 kolom dengan perataan angka `tabular-nums`, filter taksonomi lengkap (`Kategori`, `Sub Kategori`, `Sub-Sub Kategori`), sumber **1000 Soal SKD CPNS 2025** dan **Modul Materi** beserta hitungan filter dinamis (`facetCounts`), pratinjau gambar soal (`imageUrl`), status reviu (`Perlu Perbaikan` bertema `rose`, `Ditandai` bertema `amber`, `Sudah Oke` bertema `emerald`), paginasi server-side per 15 soal, tombol aksi ikon di ujung kanan kartu (**Edit**, **Reviu**, **Tandai**, dan **Hapus**), badge `Diedit` untuk soal yang telah disunting, modal **Edit/Tambah Butir Soal**, toggle **Pilihan Ganda & Jawaban Benar** serta **Pembahasan** di `/admin/soal` dan `/admin/paket-soal/[id]`, panel catatan reviu inline, serta menu titik tiga (`⋮`) dan modal **Tambah Akun Baru** di `/admin/akun`.
7. **Klasifikasi Kisi-Kisi Materi, Integrasi Simulasi CAT & Riwayat Dashboard (`MateriCatalogClient.tsx`, `materi/[slug]/page.tsx`, `SimulasiCatalogClient.tsx`, `DashboardAttemptsHistory.tsx`):**
   - Badge klasifikasi modul TWK (**Empat Konsensus** bertema `amber`, **Kisi-Kisi Inti 2026** bertema `blue`, **Pengayaan** bertema `slate`), kategori **PBJP** bertema `indigo`, kartu **Ringkasan Materi Resmi (KepmenPANRB No. 674 Tahun 2026)** bagi modul tanpa PDF, kartu **Uji Pemahaman Mode CAT (Simulasi CAT Fokus)** tertaut langsung di `/materi/[slug]`, pemisahan tab **Tryout & Paket Lengkap** vs **Fokus Modul / Bab** beserta dropdown filter **Bab / Modul** di `/simulasi`, penyembunyian otomatis Opsi E pada soal 4 pilihan (PBJP), serta tabel riwayat simulasi dashboard dengan filter status dan pilihan paginasi 5/10 baris.
