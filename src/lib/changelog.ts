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
    version: "1.11.0",
    date: "2026-12-10",
    type: "MINOR",
    title: "CRUD Program Admin (/admin/program), Kontrol Akses PBJP Terpusat & Ketahanan Koneksi DB",
    items: [
      {
        tag: "FEAT",
        title: "Halaman & Menu CRUD Program Belajar (/admin/program)",
        description:
          "Menambahkan model Program dan UserProgramAccess beserta halaman /admin/program dan API /api/admin/programs untuk mengelola daftar program (CPNS, PBJP, dan program baru), status aktif/default, serta dropdown Program pada halaman edit Paket Soal (/admin/paket-soal/[id]) dan edit Modul (/admin/modul/[moduleId]).",
      },
      {
        tag: "FEAT",
        title: "Migrasi Akses PBJP Berbasis Akun (User.hasPbjpAccess) & Edit Program di Detail Akun",
        description:
          "Menambahkan User.hasPbjpAccess agar seluruh modul dan paket soal PBJP terbuka bagi akun yang memiliki akses PBJP (tidak lagi terkunci 1 akun), menambahkan editor akses program CPNS & PBJP di /admin/akun/[userId], serta menampilkan hanya program aktif pada kolom Akses Program di /admin/akun.",
      },
      {
        tag: "FIX",
        title: "Auto-Retry Koneksi Neon, Hapus Badge Sidebar PBJP & Perbaikan Label Paket",
        description:
          "Menambahkan mekanisme auto-retry pada Prisma Client untuk gangguan koneksi sementara Neon, menghapus badge PBJP di sub-menu sidebar admin, serta membatasi label STANDAR RESMI BKN agar hanya tampil untuk paket CPNS.",
      },
    ],
  },
  {
    version: "1.10.0",
    date: "2026-12-10",
    type: "MINOR",
    title: "Paket Try Out Kompetensi PBJP Level-1 (100 Soal) & Pembaruan Bank Soal PBJP",
    items: [
      {
        tag: "CONTENT",
        title: "Paket Try Out Kompetensi PBJP Level-1 — Paket Lengkap (100 Soal)",
        description:
          "Menambahkan 100 soal Try Out Pelatihan Kompetensi PBJP Level-1 (4 opsi A–D, durasi 120 menit, passing grade 80% / skor 400 dari 500) lengkap dengan kunci jawaban terverifikasi, pembahasan, serta penugasan akses untuk akun program PBJP.",
      },
      {
        tag: "FIX",
        title: "Tampilan Dinamis Jumlah Bank Soal PBJP & Force-Dynamic Paket Soal",
        description:
          "Memperbarui judul dan deskripsi Bank Soal PBJP di /admin/soal agar menampilkan total soal secara dinamis (320 soal) dan memastikan /admin/paket-soal selalu memuat data terbaru dari database.",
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
