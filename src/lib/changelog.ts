export type ReleaseType = "MAJOR" | "MINOR" | "PATCH";

export type ChangeTag =
  | "FEAT"
  | "UX"
  | "SECURITY"
  | "FIX"
  | "INFRA"
  | "CONTENT";

export interface ChangelogItem {
  tag: ChangeTag;
  title: string;
  description: string;
}

export interface ChangelogRelease {
  version: string; // SemVer X.Y.Z
  date: string; // YYYY-MM-DD
  type: ReleaseType;
  title: string;
  items: ChangelogItem[];
}

export const CHANGELOG_RELEASES: ChangelogRelease[] = [
  {
    version: "1.22.0",
    date: "2026-12-24",
    type: "MINOR",
    title: "9 Paket Simulasi TIU Numerikal Sub-Bab, Audit Kunci TKP Menyeluruh, & Perbaikan UI Mobile",
    items: [
      {
        tag: "FEAT",
        title: "9 Paket Simulasi CAT Fokus Sub-Bab TIU Numerikal (25 Soal / 30 Menit)",
        description:
          "Menambahkan 9 paket simulasi CAT khusus di bawah Bab Penalaran Numerikal & Deret (Deret Angka, Deret Huruf, Berhitung Cepat, Aljabar, Geometri, Soal Cerita Matematika, Perbandingan Kuantitatif, Pola Bilangan dalam Tabel, dan Tabel Barisan Bilangan) masing-masing 25 soal / 30 menit lengkap dengan variasi kunci jawaban A–E, pembahasan jelas, serta aset SVG baru pada public/soal-images/.",
      },
      {
        tag: "FIX",
        title: "Audit & Perbaikan Kunci Jawaban serta Pembahasan 650 Baris Soal TKP",
        description:
          "Mengaudit seluruh 575 soal unik TKP (130 soal modul & 520 soal simulasi), membetulkan pergeseran tabel skor Garuda Eduka (termasuk No. 19, 24, 27, 28, dan 32 pada cpns-tkp-tanpa-waktu-45-soal), memisahkan 25 pembahasan ganda Grasindo, serta menyelaraskan optionScores (1–5), correctOption, dan pembahasan pada 41 ExampleQuestion, 196 SimulationQuestion, curriculum.json (41), dan pdf-question-bank.json (215).",
      },
      {
        tag: "UX",
        title: "Pemisahan Fokus Bab vs Sub-Bab di Halaman Modul & Responsivitas Mockup Landing Page",
        description:
          "Menghapus fallback otomatis paket simulasi dari Bab ke Sub-Bab pada src/lib/module-simulations.ts sehingga bagian Uji Pemahaman Mode CAT hanya tampil pada modul yang memiliki paket terkait langsung, serta menyempurnakan tampilan mobile kartu pratinjau CAT di LandingPage.tsx agar badge dan opsi tidak terpotong.",
      },
    ],
  },
  {
    version: "1.21.1",
    date: "2026-12-23",
    type: "PATCH",
    title: "Audit Menyeluruh & Perbaikan 194 Soal, Kunci Jawaban, dan Pembahasan Modul maupun Simulasi",
    items: [
      {
        tag: "FIX",
        title: "Sinkronisasi Pembahasan & Kunci Jawaban pada 61 Soal Modul serta 133 Soal Simulasi",
        description:
          "Memeriksa seluruh 1.095 soal modul (ExampleQuestion) dan 2.842 soal paket simulasi (SimulationQuestion) di PostgreSQL serta memperbaiki total 194 baris bermasalah secara in-place (menjaga integritas AttemptAnswer), termasuk pembahasan yang melenceng/tergeser nomor akibat ekstraksi OCR PDF (seperti soal Bhinneka Tunggal Ika inklusif & Ibu Kota Papua Barat) serta kunci jawaban yang bertentangan dengan isi pembahasannya (seperti soal Dekrit Presiden 5 Juli 1959 & Pancasila ideologi terbuka).",
      },
      {
        tag: "CONTENT",
        title: "Pembersihan Soal Tergabung, Stimulus Hilang, TKP Nyasar di TIU, & Sinkronisasi Bank JSON",
        description:
          "Memulihkan narasi stimulus yang terpotong, memisahkan soal yang tergandeng di pertanyaan/opsi, membetulkan 3 salinan skor TKP agar selaras dengan poin 5, mengganti 2 soal TKP yang keliru masuk ke modul/simulasi TIU, memperbaiki perhitungan numerik/silogisme dan artefak OCR, serta menyinkronkan perbaikan ke prisma/seed-data/curriculum.json dan src/lib/pdf-question-bank.json.",
      },
    ],
  },
  {
    version: "1.21.0",
    date: "2026-12-23",
    type: "MINOR",
    title: "Penambahan 2 Modul TIU Pola Bilangan Tabel & Penyempurnaan Modul Barisan/Deret Aritmatika",
    items: [
      {
        tag: "FEAT",
        title: "2 Modul Baru TIU Numerikal: Pola Bilangan dalam Tabel & Tabel Barisan Bilangan",
        description:
          "Menambahkan sub-bab 'Pola Bilangan dalam Tabel' (/materi/tiu-num-pola-bilangan-tabel — kotak 2×2 Diketahui & Soal) dan 'Tabel Barisan Bilangan' (/materi/tiu-num-tabel-barisan-bilangan — matriks angka 3×3) lengkap dengan 2 PDF materi berilustrasi SVG serta total 20 soal latihan SVG (/soal-images/pola-bilangan-tabel/pbt-01..10.svg & /soal-images/tabel-barisan-bilangan/tbb-01..10.svg).",
      },
      {
        tag: "CONTENT",
        title: "Pembaruan Judul & Penambahan 10 Soal Barisan/Deret Aritmatika Standar",
        description:
          "Memperjelas judul modul tiu-num-deret-aritmatika menjadi 'Barisan & Deret Aritmatika (Standar & Model Tabel)' serta menambahkan 10 soal latihan baru (order 11–20) untuk pola barisan berurutan biasa (Uₙ), jumlah deret aritmatika (Sₙ), suku tengah, dan soal cerita tanpa tabel di database dan curriculum.json.",
      },
    ],
  },
  {
    version: "1.20.1",
    date: "2026-12-23",
    type: "PATCH",
    title: "Pemasangan Vercel Web Analytics & Penghapusan Banner Modul SKB di Semua Halaman",
    items: [
      {
        tag: "INFRA",
        title: "Integrasi @vercel/analytics untuk Pelacakan Pengunjung & Page Views",
        description:
          "Menambahkan paket @vercel/analytics ke dependencies serta merender komponen <Analytics /> dari '@vercel/analytics/next' di src/app/layout.tsx agar data pengunjung, page views, dan bounce rate otomatis tercatat di dashboard Vercel saat dideploy.",
      },
      {
        tag: "UX",
        title: "Penghapusan Penuh Banner & Referensi Modul SKB Coming Soon",
        description:
          "Menghapus banner 'Modul Materi SKB (Seleksi Kompetensi Bidang) COMING SOON' dari halaman katalog materi (src/app/materi/page.tsx), membersihkan teks '(SKB Coming Soon)' di halaman login (src/app/login/page.tsx), dan merapikan komentar di dashboard agar seluruh UI terfokus pada materi SKD & PBJP.",
      },
    ],
  },
  {
    version: "1.20.0",
    date: "2026-12-23",
    type: "MINOR",
    title: "Pembaruan Menyeluruh 120 PDF Materi SKD (TWK, TIU, TKP) Berbasis KepmenPANRB 674/2026 & Modal Pratinjau PDF Admin",
    items: [
      {
        tag: "CONTENT",
        title: "Pembuatan & Penggantian 65 PDF TWK Modern di Semua Level (Bab 1–12)",
        description:
          "Menggantikan seluruh scan buku TWK lama (yang terpotong antar-bab, ber-watermark, atau belum merujuk EYD Edisi V) dengan 65 PDF baru berilustrasi vektor SVG (Piramida Pancasila & Hierarki UU 12/2011, Garis Waktu 5 Era Konstitusi, Linimasa NKRI, Zona Maritim UNCLOS 1982 & Astagatra, 9 Nilai KPK + UPG 30 Hari, 5 Nilai Bela Negara UU 23/2019, dan Matriks EYD Edisi V), studi kasus HOTS, serta melengkapi 12 Bab Level 1.",
      },
      {
        tag: "CONTENT",
        title: "Pembuatan & Penggantian 32 PDF TIU Modern + Sinkronisasi 35 Modul TIU",
        description:
          "Melengkapi seluruh 5 Bab Level 1 TIU dan mengganti 27 Sub-Bab Level 2 (termasuk 3 modul inti baru KepmenPANRB 674/2026: Penalaran Induktif, Perbandingan Kuantitatif P vs Q, dan Penalaran Matriks 3×3) dengan PDF berilustrasi SVG presisi (Diagram Venn Silogisme, Atlas Rumus Geometri, Kiralitas Huruf F, Seri Rotasi, 11 Jaring Kubus, Jaring Ruang, & Matriks XOR), sekaligus mempertahankan 3 PDF TIU Numerik 6 halaman yang sudah ada.",
      },
      {
        tag: "CONTENT",
        title: "Pembuatan & Penggantian 20 PDF TKP Modern dengan Rubrik Skor 5–1 & Ilustrasi",
        description:
          "Menghasilkan 20 PDF TKP baru (Level 1 Pengetahuan Dasar TKP, Level 2 Aspek-Aspek TKP & Strategi HOTS, 16 Aspek TKP Level 3, serta Anti Radikalisme 2026) yang dilengkapi ilustrasi konseptual, rubrik perbedaan opsi poin 5–4–3–2–1, jebakan BKN, dan studi kasus ASN modern, serta membersihkan puluhan file pecahan usang *-sumber-1/2.pdf.",
      },
      {
        tag: "UX",
        title: "Modal Pop-Up Pratinjau PDF di Admin Modul & Dukungan PDF pada Level 1",
        description:
          "Memperbarui src/components/AdminModulEditClient.tsx agar tombol mata (pratinjau materi) membuka modal pop-up responsif di atas halaman daripada muncul di bagian paling bawah, serta memperbarui src/app/materi/[slug]/page.tsx dan src/app/admin/modul/[moduleId]/page.tsx agar modul induk Level 1 menampilkan PDF pengantar bab secara langsung dan menyinkronkan seluruh 120 tautan PDF di PostgreSQL, materi-pdfs.json, materi-pdf-stats.json, dan kepmenpanrb-2026-modules.ts.",
      },
    ],
  },
  {
    version: "1.19.2",
    date: "2026-12-23",
    type: "PATCH",
    title: "Penyeimbangan Distribusi Opsi Jawaban Modul & Paket Soal serta Pembersihan Typo Halaman OCR",
    items: [
      {
        tag: "CONTENT",
        title: "Penyeimbangan Posisi Kunci Jawaban A–E / A–D di Seluruh Modul & Paket Simulasi",
        description:
          "Menjalankan scripts/rebalance-answer-options.mjs untuk menyeimbangkan distribusi kunci jawaban yang sebelumnya menumpuk (seperti 35,2% B pada TWK modul serta 29 modul ≥50% dan 28 paket simulasi ≥35% pada satu huruf): memperbarui 245 ExampleQuestion di 90 modul dan 346 SimulationQuestion berikut pemetaan ulang AttemptAnswer.selectedOption serta sinkronisasi curriculum.json dan kepmenpanrb-2026-modules.ts.",
      },
      {
        tag: "FIX",
        title: "Pembersihan Typo Sisa Nomor Halaman OCR pada Opsi Jawaban & Teks Soal",
        description:
          "Memperbaiki 'Nilai instrumental 591 i' → 'Nilai instrumental' serta 7 sisa kebocoran nomor halaman OCR lainnya ('Gabungan Politik Indonesia 171', '24 i 290 &', 'New York i 612', 'Undang-Undang 651 i', 'Jenderal Soedirman 715 i', '32, 34 717 i', dan '320 Rendra km.') pada pdf-question-bank.json, curriculum.json, dan tabel ExampleQuestion serta SimulationQuestion di PostgreSQL.",
      },
    ],
  },
  {
    version: "1.19.1",
    date: "2026-12-23",
    type: "PATCH",
    title: "Optimasi Performa Produksi Vercel, Caching Modul & Simulasi, serta Skeleton Loading",
    items: [
      {
        tag: "INFRA",
        title: "Penyelarasan Region Vercel ke Singapura (sin1) & Penambahan Index Prisma",
        description:
          "Menambahkan vercel.json dengan regions: ['sin1'] agar Serverless Function berjalan dekat dengan Neon PostgreSQL (ap-southeast-1), serta menambahkan index komposit pada prisma/schema.prisma (Module, ExampleQuestion, SimulationQuestion, SimulationAttempt, SimulationAccess, ModuleAccess) untuk mempercepat query filter.",
      },
      {
        tag: "INFRA",
        title: "Server-Side Caching Detail Modul & Katalog Simulasi",
        description:
          "Menambahkan getCachedModuleDetail & getUserCompletedModuleIds di src/lib/module-catalog.ts serta getCachedSimulationCatalog di src/lib/simulation-catalog.ts dengan invalidasi otomatis di seluruh API mutasi admin, memangkas waterfall query DB pada /dashboard, /materi, /materi/[slug], dan /simulasi.",
      },
      {
        tag: "UX",
        title: "Skeleton Loading Instan & Pengurangan Prefetch Berlebih",
        description:
          "Menambahkan PageLoadingSkeleton.tsx dan loading.tsx pada /dashboard, /materi, /materi/[slug], /simulasi, /cek-pg, dan /profil untuk transisi antar menu/modul yang responsif, serta menetapkan prefetch={false} pada tautan modul di MateriSidebar, MateriCatalogClient, dan halaman detail modul guna mencegah lonjakan request ?_rsc bersamaan.",
      },
      {
        tag: "FIX",
        title: "Efisiensi Alur Login & Polling Sesi Aktif",
        description:
          "Memparalelkan pengecekan rate-limit dengan pencarian akun di /api/auth/login (hanya menjalankan ensureSeeded() jika user belum ada dan clearLoginRateLimit() bila ada percobaan gagal), menghapus router.refresh() ganda saat redirect login, serta menyesuaikan polling /api/auth/me di AppNavbar menjadi tiap 60 detik dengan throttle fokus 15 detik.",
      },
    ],
  },
  {
    version: "1.19.0",
    date: "2026-12-23",
    type: "MINOR",
    title: "Landing Page Produk (/), Live Uji Coba CAT 20 Soal, Upgrade MathText & Perbaikan Bank Soal TKP",
    items: [
      {
        tag: "FEAT",
        title: "Landing Page Produk CPNS 2026 di Halaman Utama (/) & Dashboard di /dashboard",
        description:
          "Menghadirkan landing page publik di / (src/components/LandingPage.tsx) khusus CPNS 2026 dengan navbar sticky beranimasi smooth scroll + scroll-spy tombol aktif, statistik dinamis CPNS, pratinjau antarmuka CAT, cakupan TWK/TIU/TKP, FAQ, CTA Login, serta tombol WhatsApp Hubungi Admin (082288128811). Dashboard peserta dan tautan navigasi terkait dipindahkan ke /dashboard.",
      },
      {
        tag: "FEAT",
        title: "Uji Coba Live CAT Gratis Tanpa Login (/uji-coba)",
        description:
          "Menambahkan menu & section Uji Coba di landing page serta rute /uji-coba (DemoCatExamClient.tsx) berisi 20 soal campuran terbaik dan variatif (6 TWK, 7 TIU termasuk Deret Aritmatika Tabel, Kesetaraan Operasi, Pembagian Setara, & Matriks SVG, serta 7 TKP lintas aspek) lengkap dengan timer 20 menit, grid navigasi, evaluasi ambang batas proporsional, dan pembahasan rinci.",
      },
      {
        tag: "UX",
        title: "Peningkatan Rendering Subscript & Pecahan Berkurung di MathText",
        description:
          "Memperbarui src/components/MathText.tsx agar notasi indeks suku pada teks biasa (U_12, U_n, S_15, maupun U₁₂) otomatis dirender sebagai subscript rapi, serta mendukung pecahan berspasi/berkurung seperti 15 / 3 dan (23 − 14) / (7 − 4) menjadi pecahan bertumpuk vertikal.",
      },
      {
        tag: "FIX",
        title: "Perbaikan Bobot Skor TKP & Pembersihan Teks Sampul Buku di Bank Soal",
        description:
          "Memperbaiki bobot TKP dan typo 'apresiasi' pada soal penyelesaian tugas sebelum tenggat waktu (C=5, E=4, B=3, D=2, A=1), menghapus sisa teks promosi sampul buku Grasindo dari 6 soal modul dan 2 soal simulasi melalui scripts/fix-tkp-and-blurbs.mjs, serta menyempurnakan ke-20 butir soal pada src/lib/uji-coba-questions.json.",
      },
    ],
  },
  {
    version: "1.18.0",
    date: "2026-12-22",
    type: "MINOR",
    title: "3 Modul TIU Numerikal Terbaru 2026, Simulasi CAT Fokus Bab/Modul & Pembersihan Typo Menyeluruh",
    items: [
      {
        tag: "CONTENT",
        title: "3 Modul Materi TIU SKD 2024–2026 Baru Lengkap dengan PDF & Aset SVG",
        description:
          "Menambahkan 3 sub-bab baru di bawah Penalaran Numerikal & Deret (total 126 modul di DB): Deret Aritmatika (Model Tabel & Suku ke-n) (tiu-num-deret-aritmatika + PDF 6 halaman + 10 tabel SVG), Kesetaraan Operasi & Trik Perkalian (tiu-num-kesetaraan-operasi + PDF 6 halaman + 10 soal terverifikasi), dan Pembagian Setara & Trik Keterbagian (tiu-num-pembagian-setara + PDF 6 halaman + 10 soal terverifikasi).",
      },
      {
        tag: "FEAT",
        title: "Integrasi Simulasi CAT Fokus per Modul/Bab & 21 Paket Fokus Baru (Total 71 Paket)",
        description:
          "Menambahkan 15 paket Simulasi CAT Fokus Bab CPNS (12 Bab TWK & 3 Bab TIU), 6 paket Simulasi CAT fokus khusus untuk 3 sub-bab TIU baru (masing-masing 2 paket × 15 soal beserta 30 tabel SVG baru untuk Deret Aritmatika), serta backfill subCategory pada 295 soal paket fokus PBJP. Halaman /materi/[slug] kini menautkan Simulasi CAT Fokus langsung di dalam modul via src/lib/module-simulations.ts.",
      },
      {
        tag: "UX",
        title: "Pemisahan Tab Tryout & Paket Lengkap vs Fokus Modul/Bab di /simulasi",
        description:
          "Memisahkan katalog /simulasi menjadi tab Tryout & Paket Lengkap (34 paket) dan tab Fokus Modul / Bab (37 paket) lengkap dengan filter dropdown Bab / Modul serta tautan Materi Terkait pada kartu paket.",
      },
      {
        tag: "FIX",
        title: "Perbaikan Soal Berhitung Cepat & Audit Typo Bank Soal Menyeluruh",
        description:
          "Mengganti 3 soal salah tempat/OCR rusak dan merapikan 2 soal pada modul tiu-num-berhitung-cepat, serta menjalankan audit pembersihan typo menyeluruh via scripts/fix-all-question-typos.mjs di seluruh ExampleQuestion, SimulationQuestion, curriculum.json, dan src/lib/pdf-question-bank.json.",
      },
    ],
  },
  {
    version: "1.17.0",
    date: "2026-12-22",
    type: "MINOR",
    title: "Integrasi Bank Soal SKD 2025, Pembersihan Duplikat Contoh Soal Modul & 35 Aset Figural SVG",
    items: [
      {
        tag: "CONTENT",
        title: "Ekstraksi & Deduplikasi 3 Lapis Buku 1000 Soal SKD CPNS 2025 (+137 Soal Unik)",
        description:
          "Menambahkan 137 butir soal bersih unik hasil OCR halaman & dekode tabel skor TKP (24 TWK, 23 TIU, 90 TKP) sebagai sumber 1000 Soal SKD CPNS 2025 di src/lib/pdf-question-bank.json (total 2.693 soal), lengkap dengan badge, ringkasan, dan opsi filter di /admin/soal serta /api/admin/bank-soal.",
      },
      {
        tag: "FIX",
        title: "Penghapusan Total Duplikat & Soal Template pada 113 Modul Belajar CPNS",
        description:
          "Mengganti seluruh soal template berulang ([Latihan ... #N] / [Studi Kasus ... #N]) pada 94 modul daun (target 5 soal unik/modul) dan 19 modul induk (20 soal gabungan proporsional dari modul di bawahnya) melalui scripts/assign-module-questions.mjs dengan hasil 0 duplikat internal, 0 duplikat antar modul daun, dan 0 template tersisa.",
      },
      {
        tag: "FEAT",
        title: "Kurasi 166 Soal Penutup Kekurangan & 35 Gambar Figural SVG Terverifikasi",
        description:
          "Melengkapi seluruh 38 modul daun dan 2 bab induk yang sebelumnya masih kekurangan stok bank soal menggunakan 166 soal terkurasi (TWK, TKP, TIU teks, dan 35 soal Figural beserta 35 aset SVG di public/soal-images/figural/ untuk Klasifikasi, Seri, Analogi, Irama, Geometri Visual, Jaring Kubus, dan Jaring Bangun Ruang) hingga 100% modul terisi penuh.",
      },
      {
        tag: "UX",
        title: "Empty-State Informatif pada Latihan Contoh Soal Modul",
        description:
          "Menambahkan tampilan kondisi kosong yang rapi di src/components/ExampleQuizSection.tsx apabila suatu modul belum memiliki butir soal latihan.",
      },
    ],
  },
  {
    version: "1.16.0",
    date: "2026-12-22",
    type: "MINOR",
    title: "Format Matematika Proper (MathText), Integrasi Soal Modul di Bank Soal & Filter Dinamis",
    items: [
      {
        tag: "FEAT",
        title: "Integrasi Soal Modul Materi ke Bank Soal Admin (/admin/soal)",
        description:
          "Menampilkan seluruh soal ExampleQuestion dari modul materi yang belum terpetakan ke PDF sebagai sumber Modul Materi (ID modul-*, badge Modul) di /admin/soal lengkap dengan gambar soal (imageUrl), pemetaan taksonomi subCategory/subSubCategory melalui CPNS_TAXONOMY & classifyCpnsQuestion, serta dukungan Reviu, Edit, dan Hapus langsung pada tabel ExampleQuestion via PATCH/DELETE /api/admin/bank-soal/edit.",
      },
      {
        tag: "FEAT",
        title: "Filter Sub-Sub Kategori & Hitungan Filter Dinamis (Facet Counts)",
        description:
          "Menambahkan dropdown filter subSubCategory di /admin/soal dan GET /api/admin/bank-soal, serta menghitung facetCounts di queryBankSoalPage() agar angka pada tab Status, dropdown Sumber, Lokasi Penggunaan (Modul/Paket Soal), dan Status Reviu berubah dinamis mengikuti filter yang sedang aktif.",
      },
      {
        tag: "UX",
        title: "Komponen MathText untuk Penulisan Pecahan, Kuadrat & Simbol Matematika",
        description:
          "Menambahkan komponen src/components/MathText.tsx yang merender pangkat/eksponen (cm², x³), pecahan tersusun vertikal (2 1/2), akar, dan simbol matematika secara proper pada CatExamClient, ExampleQuizSection, MarkdownContent, halaman hasil simulasi, preview AdminModulEditClient, AdminSoalEditClient, serta AdminBankSoalClient (sementara textarea edit tetap teks mentah).",
      },
      {
        tag: "UX",
        title: "Perapian Kartu Ringkasan Kategori Bank Soal",
        description:
          "Memperbarui kartu Kategori TWK / TIU / TKP di /admin/soal dengan lebar badge seragam, format angka ribuan (toLocaleString), tabular-nums, serta whitespace-nowrap agar baris TWK tidak terpotong ke dua baris.",
      },
      {
        tag: "CONTENT",
        title: "Penandaan Soal Geometri Visual Tanpa Gambar untuk Reviu",
        description:
          "Menandai 10 butir soal Tes Geometri Visual di Bank Soal PDF yang tidak memiliki lampiran gambar dengan status NEEDS_FIX dan isFlagged pada PdfQuestionReview untuk ditindaklanjuti.",
      },
    ],
  },
  {
    version: "1.15.0",
    date: "2026-12-22",
    type: "MINOR",
    title: "Timer Mulai Presisi, Hapus Soal Bank PDF, Filter Riwayat Dashboard & Penyempurnaan UI Admin",
    items: [
      {
        tag: "FIX",
        title: "Sinkronisasi Timer Simulasi Saat Halaman Ujian Selesai Dimuat",
        description:
          "Membekukan penghitungan waktu pada POST /api/simulations/[id]/start hingga komponen ujian CAT (CatExamClient) benar-benar selesai di-mount lalu mengaktifkannya melalui POST /api/attempts/[attemptId]/resume, disertai skeleton loading di /simulasi/ujian/[attemptId] agar sisa waktu peserta tidak terpotong selama proses transisi.",
      },
      {
        tag: "FEAT",
        title: "Hapus Soal Bank PDF & Sinkronisasi ke Paket/Modul",
        description:
          "Menambahkan ikon hapus (Trash2) beserta modal konfirmasi di /admin/soal dan handler DELETE /api/admin/bank-soal/edit yang menandai soal terhapus secara persisten di PostgreSQL (PdfQuestionOverride), menghapus data reviu serta butir terkait di Paket Soal/Modul, dan memperbarui cache memori via applyDeleteToBankCache().",
      },
      {
        tag: "FEAT",
        title: "Filter Status & Paginasi Riwayat Simulasi di Dashboard Peserta",
        description:
          "Menambahkan komponen DashboardAttemptsHistory dengan filter status (Semua, Sudah Lulus, Sedang Berlangsung, Belum Lulus) serta pilihan tampilan 5 atau 10 riwayat per halaman dan menghapus batas 10 data pada query riwayat di dashboard.",
      },
      {
        tag: "UX",
        title: "Menu Titik Tiga Akun Admin & Modal Tambah Akun",
        description:
          "Memindahkan aksi Reset Password ke dalam menu titik tiga (⋮) di /admin/akun bersama tombol baru Salin Info Login (URL, Username, Password default), serta mengubah form Tambah Akun menjadi modal dialog.",
      },
      {
        tag: "UX",
        title: "Modal Edit Soal, Dropdown Jawaban/Pembahasan & Filter Kategori Dinamis di Paket Soal",
        description:
          "Mengubah form tambah/edit soal di /admin/paket-soal/[id] menjadi modal seragam dengan Bank Soal, menambahkan toggle Pilihan Ganda & Jawaban Benar serta Pembahasan pada setiap kartu soal, menyesuaikan opsi filter/PG/kategori secara dinamis sesuai isi paket, dan merapikan tombol Edit/Reviu/Tandai/Hapus di /admin/soal menjadi ikon di ujung kanan.",
      },
    ],
  },
  {
    version: "1.14.0",
    date: "2026-12-15",
    type: "MINOR",
    title: "Penambahan 4 Paket Tryout/Post-Test PBJP, KKM 65% & Jumlah Benar di Hasil Simulasi",
    items: [
      {
        tag: "CONTENT",
        title: "4 Paket Soal PBJP Baru & Penambahan Bank Soal (Total 734 Soal)",
        description:
          "Menambahkan paket Post-Test Pelatihan Kompetensi PBJP Level-1 (20 Soal), Tryout PBJP Level-1 Versi 3.1 (Set 1) (80 Soal), serta Tryout PBJP Level-1 Paket A & Paket B (masing-masing 80 Soal) lengkap dengan gambar tabel/kuitansi/surat pesanan studi kasus di public/soal-images/.",
      },
      {
        tag: "FEAT",
        title: "Penyesuaian KKM Program PBJP Menjadi 65%",
        description:
          "Menyesuaikan ambang batas kelulusan (passingGradeTotal) seluruh 22+ paket program PBJP menjadi 65% sesuai skala jumlah soal pada database serta memperbarui fallback logika kelulusan di src/lib/grade-attempt.ts, halaman katalog, hasil simulasi, dan dashboard.",
      },
      {
        tag: "UX",
        title: "Tampilan Jumlah Soal Benar per Total Soal di Halaman Hasil",
        description:
          "Menampilkan jumlah jawaban benar per total soal pada kotak Total Skor dan kartu masing-masing subtes di /simulasi/hasil/[attemptId], serta menyelaraskan badge status kelulusan PBJP dengan ambang batas 65%.",
      },
    ],
  },
  {
    version: "1.13.3",
    date: "2026-12-13",
    type: "PATCH",
    title: "Perbaikan Pembahasan Soal HPS & Sinkronisasi Kunci Konflik PBJP",
    items: [
      {
        tag: "FIX",
        title: "Koreksi Pembahasan Soal Pengecualian HPS (pbjp-tryout_100-q4)",
        description:
          "Memperbaiki narasi pembahasan soal pengecualian penyusunan HPS pada bank soal PBJP dan database agar merujuk tepat ke opsi D (Tender jasa lainnya senilai Rp201 juta), bukan pengadaan laptop Rp300 juta.",
      },
      {
        tag: "CONTENT",
        title: "Penyelesaian 3 Konflik Kunci Jawaban pada Paket Simulasi PBJP",
        description:
          "Menyelaraskan 3 soal yang memiliki kunci berbeda antar paket simulasi PBJP di database PostgreSQL (Jaminan pengadaan barang pada Versi 3.1.2, Tim Pelaksana Swakelola Tipe II pada Versi 3.1.1, serta Konsolidasi tahap persiapan pengadaan oleh PPK pada paket Pusdiklat 80 Soal).",
      },
    ],
  },
  {
    version: "1.13.2",
    date: "2026-12-13",
    type: "PATCH",
    title: "Peningkatan Retry Koneksi Neon PostgreSQL & Penyederhanaan Dashboard",
    items: [
      {
        tag: "INFRA",
        title: "Retry Bertahap untuk Cold-Start Neon PostgreSQL",
        description:
          "Memperkuat penanganan error koneksi transient di src/lib/prisma.ts menjadi 3x percobaan ulang bertahap (800 ms, 1500 ms, 2500 ms) agar proses bangun database Neon dari status suspend tidak memicu error P1001 pada request pertama.",
      },
      {
        tag: "UX",
        title: "Penghapusan Kartu SKB Coming Soon di Dashboard",
        description:
          "Menghapus kartu placeholder SKB (Seleksi Kompetensi Bidang — Segera Hadir 2026) pada halaman dashboard peserta dan menyesuaikan grid kartu materi SKD menjadi 3 kolom (TWK, TIU, TKP).",
      },
    ],
  },
  {
    version: "1.13.1",
    date: "2026-12-12",
    type: "PATCH",
    title: "Koreksi Kunci Jawaban Soal Negosiasi Kontrak PBJP (Kokoh Jaya)",
    items: [
      {
        tag: "FIX",
        title: "Pembaruan Kunci Jawaban & Pembahasan Soal Negosiasi Meubelair",
        description:
          "Memperbarui kunci jawaban soal pbjp-tryout_100-q92 (PPK Provinsi Kokoh Jaya melakukan negosiasi pengadaan Meubelair) pada bank soal PBJP dan database ke opsi B (untuk mengeksplorasi kondisi yang tidak biasa atau kompleks yang muncul) sesuai kunci resmi E-Learning LKPP.",
      },
    ],
  },
  {
    version: "1.13.0",
    date: "2026-12-12",
    type: "MINOR",
    title: "Jeda Timer Simulasi saat Keluar & Audit Mutu Bank Soal PBJP/CPNS",
    items: [
      {
        tag: "FEAT",
        title: "Jeda Timer Otomatis saat Keluar dari Simulasi Berwaktu",
        description:
          "Menyimpan sisa waktu pengerjaan saat peserta keluar dari simulasi berwaktu melalui endpoint /api/attempts/[attemptId]/pause dan utilitas src/lib/attempt-timer.ts, sehingga timer berhenti sementara hingga peserta melanjutkan ujian kembali.",
      },
      {
        tag: "CONTENT",
        title: "Audit Mutu Soal, Kunci Jawaban & Pengayaan Pembahasan PBJP & CPNS",
        description:
          "Melakukan audit dan perbaikan menyeluruh pada 556 soal PBJP dan 2.556 soal CPNS (pembersihan OCR/watermark, pembakuan ejaan KBBI, koreksi kunci jawaban dan bobot opsi, serta pengayaan narasi pembahasan pada 266 soal TKP) dan menyinkronkannya ke database PostgreSQL.",
      },
    ],
  },
  {
    version: "1.12.0",
    date: "2026-12-12",
    type: "MINOR",
    title: "Dukungan Instalasi Mobile (PWA), Perbaikan Filter UI /materi & Penyeragaman Menu",
    items: [
      {
        tag: "FEAT",
        title: "Dukungan Progressive Web App (PWA) untuk Instalasi di Mobile",
        description:
          "Menambahkan Web App Manifest (src/app/manifest.ts -> /manifest.webmanifest), ikon aplikasi 192x192, 512x512, maskable, dan Apple Touch Icon (public/icons/*), Service Worker aman-sesi (public/sw.js), serta komponen PwaRegister dan viewport themeColor di RootLayout agar aplikasi dapat di-install langsung di Android (Chrome) dan iOS (Safari).",
      },
      {
        tag: "UX",
        title: "Perbaikan Tata Letak Filter Kategori /materi & Penyeragaman Label Menu",
        description:
          "Merapikan tata letak filter kategori di /materi menjadi segmented control sejajar dengan indikator warna dan jumlah modul (konsisten dengan /simulasi), serta menyeragamkan label menu sidebar peserta menjadi Materi Belajar dan Simulasi CAT untuk seluruh akun.",
      },
    ],
  },
  {
    version: "1.11.1",
    date: "2026-12-11",
    type: "PATCH",
    title: "Perbaikan Statistik Skor & Total Pengerjaan Per Akun pada Kartu Simulasi",
    items: [
      {
        tag: "FIX",
        title: "Filter Statistik All-Time & Total Dikerjakan Berdasarkan Akun Login",
        description:
          "Memperbaiki query groupBy allTimeStats di /simulasi agar memfilter berdasarkan userId akun yang sedang login, sehingga akun baru tidak menampilkan skor tertinggi/terendah dan jumlah pengerjaan milik akun lain.",
      },
    ],
  },
  {
    version: "1.11.0",
    date: "2026-12-11",
    type: "MINOR",
    title: "Penyesuaian Antarmuka & Akses Khusus Program (CPNS vs PBJP) di Seluruh Halaman Peserta",
    items: [
      {
        tag: "FEAT",
        title: "Dashboard, Materi, Simulasi, Ujian & Hasil Dinamis Sesuai Program Akun",
        description:
          "Menyesuaikan Dashboard (/), /materi, MateriSidebar, /simulasi, /simulasi/ujian/[attemptId], /simulasi/hasil/[attemptId], serta brand & menu AppNavbar agar akun khusus PBJP menampilkan modul, judul, kartu skor, dan tabel riwayat khusus PBJP tanpa narasi atau kolom TWK/TIU/TKP/SKB/CPNS.",
      },
      {
        tag: "SECURITY",
        title: "Pembatasan Halaman Cek Passing Grade (/cek-pg) Khusus Program CPNS",
        description:
          "Menegakkan pengecekan allowedProgramCodes di /cek-pg agar hanya dapat diakses oleh ADMIN dan akun yang memiliki program CPNS, serta menyembunyikan menu dan tautan Cek Passing Grade bagi akun non-CPNS.",
      },
    ],
  },
  {
    version: "1.10.0",
    date: "2026-12-10",
    type: "MINOR",
    title:
      "CRUD Program Dinamis, Keluar Ujian & Sisa Waktu, Taksonomi CPNS, serta Ekspansi Paket Soal CPNS & PBJP",
    items: [
      {
        tag: "FEAT",
        title: "Halaman CRUD Program Belajar (/admin/program) & Sinkronisasi Sidebar Dinamis",
        description:
          "Menambahkan model Program dan UserProgramAccess beserta halaman /admin/program dan API /api/admin/programs untuk mengelola daftar program aktif/default, menampilkan dropdown sidebar admin (Modul, Paket Soal, Bank Soal) secara dinamis mengikuti program yang aktif, menambahkan editor akses program di /admin/akun/[userId], serta menyederhanakan kontrol akses agar terpusat per program.",
      },
      {
        tag: "FEAT",
        title: "Tombol Keluar Ujian, Double Validasi & Info Sisa Soal / Sisa Waktu",
        description:
          "Menambahkan tombol Keluar pada halaman ujian CAT (/simulasi/ujian/[attemptId]) untuk semua paket soal dan semua program. Paket dengan batas waktu menampilkan modal konfirmasi ('Apakah Anda yakin ingin keluar?') sebelum keluar, dan kartu paket pada /simulasi menampilkan Sisa Soal serta countdown Sisa Waktu secara real-time.",
      },
      {
        tag: "FEAT",
        title: "Taksonomi Sub-Kategori Soal CPNS, Kartu Ringkas Bank Soal & Target Waktu di /cek-pg",
        description:
          "Menambahkan klasifikasi subCategory dan subSubCategory (src/lib/cpns-taxonomy.ts) untuk seluruh soal CPNS, menyederhanakan kartu soal di /admin/soal dengan toggle Pilihan Ganda, Pembahasan, dan Reviu Admin, serta menambahkan tabel target waktu pengerjaan per subtes (TWK, TIU, TKP, Cek Ulang) pada halaman /cek-pg.",
      },
      {
        tag: "CONTENT",
        title: "Ekspansi Bank Soal PBJP (556 Soal), Paket Tryout PBJP & 9 Paket Fokus CPNS",
        description:
          "Menambahkan paket Try Out Kompetensi PBJP Level-1 (100 soal), 3 paket Google Form PBJP, Tryout PBJ Level-1 Pusat Diklat Nasional (100 soal), dan Tryout PBJP Level-1 Pusdiklat Pemerintahan RI (80 soal) sehingga Bank Soal PBJP mencapai 556 soal unik; serta menambahkan 9 paket fokus CPNS baru (3 paket TWK @ 30 soal, 3 paket TIU @ 35 soal, 3 paket TKP @ 45 soal — total 330 soal unik belum terpakai dengan distribusi sub-kategori merata).",
      },
      {
        tag: "FIX",
        title: "Audit & Deduplikasi Bank Soal, Ketahanan Koneksi Neon & Perbaikan Filter byBook",
        description:
          "Mengaudit dan membersihkan duplikasi serta opsi bermasalah pada bank soal CPNS, menambahkan mekanisme auto-retry pada Prisma Client untuk gangguan koneksi sementara Neon, membatasi label STANDAR RESMI BKN khusus paket CPNS, serta memperbaiki inisialisasi dinamis byBook pada bank-soal-server.ts.",
      },
    ],
  },
  {
    version: "1.9.0",
    date: "2026-12-09",
    type: "MINOR",
    title: "Kontrol Akses Program Terpusat di Kelola Akun & Log Aktivitas User",
    items: [
      {
        tag: "FEAT",
        title: "Pengaturan Akses Program CPNS & PBJP Terpusat di /admin/akun",
        description:
          "Menambahkan kolom User.hasCpnsAccess (default aktif), pilihan multiple-choice program (CPNS tercentang default & PBJP Level-1) pada form Tambah Akun Baru, serta tombol toggle 1-klik CPNS dan PBJP pada tabel Kelola Akun yang ditegakkan di Dashboard, /materi, /simulasi, dan API ujian.",
      },
      {
        tag: "FEAT",
        title: "Halaman & Menu Log Aktivitas User (/admin/log)",
        description:
          "Menambahkan menu Log pada sidebar admin serta model UserActivityLog (LOGIN, SIMULATION_START, SIMULATION_SUBMIT, MODULE_COMPLETE) dan kolom User.lastLoginAt / User.lastActiveAt untuk memantau login terakhir dan ringkasan penggunaan 3 hari, 7 hari, dan 1 bulan terakhir.",
      },
    ],
  },
  {
    version: "1.8.0",
    date: "2026-12-09",
    type: "MINOR",
    title: "Program PBJP Level-1 Eksklusif, Hak Akses Paket per Akun & Dropdown Sidebar Admin",
    items: [
      {
        tag: "FEAT",
        title: "Hak Akses Paket Soal & Modul Khusus Akun Tertentu",
        description:
          "Menambahkan model SimulationAccess dan ModuleAccess (isRestricted) beserta kontrol pemilihan akun peserta pada /admin/paket-soal dan /admin/paket-soal/[id], serta penegakan filter akses di Dashboard, /materi, /simulasi, dan API ujian.",
      },
      {
        tag: "FEAT",
        title: "Dropdown Sidebar Admin CPNS & PBJP (Modul, Paket Soal, Soal)",
        description:
          "Menambahkan sub-menu dropdown pada sidebar admin untuk memisahkan pengelolaan CPNS dan PBJP pada menu Modul (/admin/modul), Paket Soal (/admin/paket-soal), dan Bank Soal (/admin/soal?program=PBJP).",
      },
      {
        tag: "CONTENT",
        title: "6 Modul & 9 Paket Latihan PBJP Level-1 Eksklusif (Tanpa Duplikasi)",
        description:
          "Menambahkan 6 Modul PDF PBJP Level-1 beserta 220 soal unik (6 paket modul @ 20 soal, 1 paket gabungan 100 soal, paket Rekap Modul 2 @ 15 soal, dan paket Cheatsheet Modul 2 Batas % & Nominal @ 30 soal) khusus untuk akun alfarisidnanghilmana, lengkap dengan dukungan ujian 4 opsi (A–D) dan ambang batas 80%.",
      },
    ],
  },
  {
    version: "1.7.0",
    date: "2026-12-04",
    type: "MINOR",
    title: "Edit Soal Langsung (/admin/soal) & Penyesuaian KepmenPANRB Nomor 674 Tahun 2026",
    items: [
      {
        tag: "FEAT",
        title: "Edit Soal Langsung di /admin/soal & Sinkronisasi Otomatis",
        description:
          "Menambahkan model PdfQuestionOverride dan endpoint PATCH /api/admin/bank-soal/edit beserta tombol & modal Edit Soal pada /admin/soal agar admin dapat menyunting kategori, pertanyaan, pilihan A–E, kunci jawaban/skor TKP, dan pembahasan, sekaligus menyinkronkan perubahan secara otomatis ke butir soal Paket Simulasi dan Modul yang terhubung.",
      },
      {
        tag: "FEAT",
        title: "Pembaruan Aturan Passing Grade & Evaluasi Lintas Jalur (KepmenPANRB 674/2026)",
        description:
          "Memperbarui 5 jalur resmi pada /cek-pg dan src/lib/scoring.ts (Kebutuhan Umum, Cum Laude & Diaspora, Penyandang Disabilitas, Putra/Putri Papua, serta Olahragawan Berprestasi), menambahkan indikator skor kumulatif minimal di PassingGradeChecker, serta menampilkan panel Evaluasi Kelulusan per Jalur Kebutuhan pada halaman hasil simulasi.",
      },
      {
        tag: "CONTENT",
        title: "4 Modul Baru & 65 Soal Latihan Resmi KepmenPANRB 674/2026",
        description:
          "Menambahkan modul Penalaran Induktif (20 soal), Perbandingan Kuantitatif (20 soal), Penalaran Matriks (20 soal dengan diagram SVG 3×3), dan Anti Radikalisme TKP (5 soal), lengkap dengan kartu ringkasan materi resmi dan badge klasifikasi TWK (Empat Konsensus, Kisi-Kisi Inti 2026, Pengayaan) pada /materi.",
      },
    ],
  },
  {
    version: "1.6.0",
    date: "2026-12-04",
    type: "MINOR",
    title: "Penandaan & Keterangan Reviu Bank Soal (/admin/soal) serta Optimasi Performa Sistem",
    items: [
      {
        tag: "FEAT",
        title: "Penandaan (Flag), Status Reviu & Catatan Teks pada /admin/soal",
        description:
          "Menambahkan model PdfQuestionReview di PostgreSQL dan endpoint PATCH /api/admin/bank-soal/review agar admin dapat menandai soal (1-klik Tandai/Ditandai), memilih status reviu (Belum Direviu, Perlu Perbaikan, Sudah Oke), serta menyimpan keterangan teks perbaikan (mendukung Ctrl+Enter), lengkap dengan ringkasan penghitung, filter status reviu, dan pencarian isi catatan.",
      },
      {
        tag: "INFRA",
        title: "Optimasi Kecepatan Server, Caching Katalog & Query Login",
        description:
          "Membungkus getSessionUser() dengan React cache(), mem-cache katalog modul menggunakan unstable_cache dengan invalidasi otomatis saat CRUD admin, menyimpan guard memori pada ensureDatabaseSeeded(), memparalelkan query brute-force guard login, serta memindahkan pengindeksan & paginasi 3.221 soal /admin/soal ke cache server-side (/api/admin/bank-soal).",
      },
      {
        tag: "UX",
        title: "Responsivitas Katalog Materi, Simulasi & Latihan Soal",
        description:
          "Menambahkan kontrol pencarian/filter instan dan pemuatan bertahap (MateriCatalogClient & SimulasiCatalogClient) agar perpindahan menu, filter kategori, dan navigasi soal berjalan ringan dan responsif baik untuk peserta maupun admin.",
      },
    ],
  },
  {
    version: "1.5.1",
    date: "2026-12-03",
    type: "PATCH",
    title: "Perbaikan Deployment Rute /admin/soal pada Vercel",
    items: [
      {
        tag: "FIX",
        title: "Sertakan src/app/admin/soal dalam Git & Bundling Vercel",
        description:
          "Memperbaiki aturan .gitignore (soal/ menjadi /soal/) agar direktori rute src/app/admin/soal ikut ter-commit ke repositori serta mengimpor pdf-question-bank.json secara statis agar selalu terpaket di build serverless Vercel.",
      },
    ],
  },
  {
    version: "1.5.0",
    date: "2026-12-02",
    type: "MINOR",
    title: "Bank Soal PDF (/admin/soal), Paket Soal (/admin/paket-soal), 4 Paket 110 Soal & Proteksi Brute-Force Login",
    items: [
      {
        tag: "FEAT",
        title: "Menu Paket Soal (/admin/paket-soal) & Inventaris Bank Soal PDF (/admin/soal)",
        description:
          "Memindahkan manajemen paket simulasi CAT ke /admin/paket-soal dan menyulap /admin/soal menjadi eksplorer 3.221 soal dari 3 buku referensi PDF lengkap dengan status Sudah/Belum Digunakan, tautan Modul/Paket Soal terkait, tag TWK/TIU/TKP, pilihan ganda, kunci/skor, dan pembahasan.",
      },
      {
        tag: "SECURITY",
        title: "Proteksi Brute-Force Login (Maks. 5 Percobaan)",
        description:
          "Menambahkan model LoginAttemptGuard di PostgreSQL untuk membatasi maksimal 5 percobaan login gagal dalam 15 menit (penguncian sementara HTTP 429 dengan hitung mundur langsung pada halaman /login), serta reset otomatis saat berhasil masuk atau reset password admin.",
      },
      {
        tag: "CONTENT",
        title: "Pelengkapan 45 Soal TKP & Penambahan 4 Paket Lengkap 110 Soal",
        description:
          "Melengkapi seluruh paket TKP 45 soal dari 44 menjadi tepat 45 soal, serta menambahkan Paket 2 dan Paket 3 untuk Simulasi Resmi Standar BKN (110 soal, 100 menit) dan Latihan Bebas SKD Lengkap (110 soal, tanpa batas waktu) dari soal PDF yang belum terpakai.",
      },
      {
        tag: "UX",
        title: "Keamanan Akun, Paginasi 1 Soal/Halaman, Akses Changelog Admin & Perbaikan Hydration",
        description:
          "Menghapus field password opsional saat tambah akun, mengunci username di /profil, menambah modal konfirmasi ketik untuk reset password dan hapus akun, mengubah paginasi latihan materi menjadi 1 soal per halaman dengan navigasi First/Prev/Next/Last, merapikan grid CAT dan filter simulasi, membatasi /changelog khusus ADMIN, serta memperbaiki hydration mismatch iframe PDF via PdfViewerFrame.",
      },
    ],
  },
  {
    version: "1.4.0",
    date: "2026-12-02",
    type: "MINOR",
    title: "Peleburan Panel Admin (Akun, Modul, Soal), Single Active Session & Changelog",
    items: [
      {
        tag: "FEAT",
        title: "Menu Admin Terpisah: Akun, Modul, dan Soal",
        description:
          "Melebur menu Panel Admin menjadi 3 menu CRUD khusus: Kelola Akun (/admin/akun), Kelola Modul (/admin/modul), dan Kelola Paket Soal (/admin/soal) beserta manajemen butir soal di dalamnya.",
      },
      {
        tag: "SECURITY",
        title: "Single Active Session (Anti Multi-Login)",
        description:
          "Menambahkan validasi activeSessionId pada setiap sesi login sehingga satu akun hanya dapat digunakan oleh 1 perangkat/browser dalam satu waktu, dengan deteksi otomatis dan pengalihan ke halaman login.",
      },
      {
        tag: "FEAT",
        title: "Halaman Release Notes & Log Versi (Changelog)",
        description:
          "Menambahkan halaman /changelog bertema CAT CPNS 2026 lengkap dengan timeline versi SemVer (X.Y.Z), kategori perubahan, serta aturan wajib update changelog sebelum git push.",
      },
      {
        tag: "UX",
        title: "Paginasi Soal Atas & Bawah serta Sinkronisasi Nama Profil",
        description:
          "Menambahkan kontrol paginasi soal di bagian atas dan bawah daftar soal latihan serta menyinkronkan pembaruan nama tampilan langsung dari database pada sidebar.",
      },
    ],
  },
  {
    version: "1.3.0",
    date: "2026-12-01",
    type: "MINOR",
    title: "PDF Materi Viewer Per Sub-Bab, Halaman Irisan & Estimasi Waktu Belajar Dinamis",
    items: [
      {
        tag: "FEAT",
        title: "PDF Materi Viewer Menggantikan Narasi Teks",
        description:
          "Menampilkan halaman PDF asli yang sudah dipotong tepat sesuai halaman buku aktual per Sub-Bab dan Sub-Sub-Bab, serta menumpuk viewer secara vertikal jika materi memiliki lebih dari 1 sumber.",
      },
      {
        tag: "CONTENT",
        title: "Validasi 64 Titik Batas & Penambahan 31 Halaman Irisan",
        description:
          "Memvalidasi seluruh batas antar sub-bab pada 3 buku referensi (Bintang Wahyu, Grasindo, Garuda Eduka) dan menyertakan 31 halaman irisan ke kedua sub-bab terkait.",
      },
      {
        tag: "UX",
        title: "Estimasi Waktu Belajar Berbasis Halaman, Sumber & Format Jam/Menit",
        description:
          "Menghitung estimasi waktu belajar dari jumlah halaman PDF, jumlah sumber, dan jumlah latihan soal, menjumlahkan durasi sub-bab ke level Bab, serta memformat durasi >= 60 menit menjadi jam dan menit.",
      },
    ],
  },
  {
    version: "1.2.0",
    date: "2026-12-01",
    type: "MINOR",
    title: "Hierarki Materi 3 Tingkat, Bank Soal Lengkap & Peningkatan Simulasi CAT",
    items: [
      {
        tag: "FEAT",
        title: "Struktur Kurikulum 3 Tingkat & Sidebar Materi Collapsible",
        description:
          "Mengelompokkan seluruh materi TWK, TIU, dan TKP ke dalam Bab, Sub-Bab, dan Sub-Sub-Bab (15 Aspek TKP) dengan sidebar navigasi dropdown bertingkat yang dapat diperluas atau diciutkan.",
      },
      {
        tag: "CONTENT",
        title: "Bank Soal Latihan Bertingkat (100 / 20 / 5 Soal)",
        description:
          "Menyediakan 100 soal gabungan di level Bab dan Aspek TKP, 20 soal di tiap Sub-Bab, serta 5 soal di tiap Sub-Sub-Bab lengkap dengan paginasi 10 soal per halaman.",
      },
      {
        tag: "FEAT",
        title: "Simulasi CAT Tanpa Batas Waktu, Skor Min/Maks & Log Riwayat",
        description:
          "Menambahkan mode ujian bebas waktu, statistik skor terendah/tertinggi sepanjang masa, serta log riwayat pengerjaan simulasi.",
      },
    ],
  },
  {
    version: "1.1.0",
    date: "2026-11-30",
    type: "MINOR",
    title: "Pengaturan Profil, Cek Passing Grade & Branding CAT CPNS 2026",
    items: [
      {
        tag: "FEAT",
        title: "Halaman Profil Pengguna & Admin",
        description:
          "Menambahkan menu Profil (/profil) untuk mengubah username, nama tampilan, dan mengganti password akun.",
      },
      {
        tag: "UX",
        title: "Sidebar Navigasi Kiri, Logo Resmi & Tombol Kembali ke Atas",
        description:
          "Memindahkan navigasi utama ke sidebar kiri yang dapat diciutkan, menambahkan logo aplikasi, serta tombol gulir cepat ke atas halaman.",
      },
    ],
  },
  {
    version: "1.0.0",
    date: "2026-11-29",
    type: "MAJOR",
    title: "Peluncuran Awal Portal Simulasi CAT & Materi SKD CPNS 2026",
    items: [
      {
        tag: "FEAT",
        title: "Sistem Ujian CAT SKD Standar BKN",
        description:
          "Menghadirkan simulasi ujian Computer Assisted Test (CAT) untuk TWK, TIU, dan TKP lengkap dengan timer hitung mundur, navigasi nomor soal, dan evaluasi Passing Grade KepmenPANRB.",
      },
      {
        tag: "INFRA",
        title: "Autentikasi JWT & Database PostgreSQL (Neon)",
        description:
          "Membangun sistem autentikasi berbasis cookie JWT yang aman, manajemen peran USER/ADMIN, serta integrasi Prisma ORM dengan Neon PostgreSQL.",
      },
    ],
  },
];
