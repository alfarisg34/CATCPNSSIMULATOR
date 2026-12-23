# -*- coding: utf-8 -*-
"""Data lengkap Modul TIU Bab 5 (Kemampuan Tes Figural 2D & 3D - 9 Modul dengan Diagram SVG)."""

SVG_KLASIFIKASI = """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="128" rx="8" fill="#f8fafc"/>
  <text x="18" y="20" font-size="9.2" font-weight="800" fill="#0e7490">DEMO JEBAKAN KLASIFIKASI: ROTASI vs PENCERMINAN (KIRALITAS HURUF 'F' ASIMETRIS)</text>
  <g transform="translate(18,32)">
    <!-- A: normal F 0 deg -->
    <rect x="0" y="0" width="84" height="74" rx="6" fill="#fff" stroke="#94a3b8"/>
    <path d="M30,14 L30,52 M30,14 L52,14 M30,32 L46,32" fill="none" stroke="#1e3a8a" stroke-width="5" stroke-linecap="square"/>
    <text x="42" y="68" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">A (0°)</text>
    <!-- B: F rotated +90 deg CW -->
    <rect x="96" y="0" width="84" height="74" rx="6" fill="#fff" stroke="#94a3b8"/>
    <g transform="translate(138,34) rotate(90)">
      <path d="M-10,-19 L-10,19 M-10,-19 L12,-19 M-10,-1 L6,-1" fill="none" stroke="#1e3a8a" stroke-width="5" stroke-linecap="square"/>
    </g>
    <text x="138" y="68" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">B (+90° CW)</text>
    <!-- C: F rotated 180 deg -->
    <rect x="192" y="0" width="84" height="74" rx="6" fill="#fff" stroke="#94a3b8"/>
    <g transform="translate(234,34) rotate(180)">
      <path d="M-10,-19 L-10,19 M-10,-19 L12,-19 M-10,-1 L6,-1" fill="none" stroke="#1e3a8a" stroke-width="5" stroke-linecap="square"/>
    </g>
    <text x="234" y="68" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">C (180°)</text>
    <!-- D: Mirrored F! (DIFFERENT) -->
    <rect x="288" y="0" width="84" height="74" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <g transform="translate(330,34) scale(-1,1)">
      <path d="M-10,-19 L-10,19 M-10,-19 L12,-19 M-10,-1 L6,-1" fill="none" stroke="#dc2626" stroke-width="5" stroke-linecap="square"/>
    </g>
    <text x="330" y="68" text-anchor="middle" font-size="7.5" font-weight="800" fill="#dc2626">D (CERMIN ✓)</text>
    <!-- E: F rotated 270 deg CW (-90) -->
    <rect x="384" y="0" width="84" height="74" rx="6" fill="#fff" stroke="#94a3b8"/>
    <g transform="translate(426,34) rotate(270)">
      <path d="M-10,-19 L-10,19 M-10,-19 L12,-19 M-10,-1 L6,-1" fill="none" stroke="#1e3a8a" stroke-width="5" stroke-linecap="square"/>
    </g>
    <text x="426" y="68" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">E (+270° CW)</text>
    <!-- Explanation -->
    <text x="486" y="18" font-size="8.4" font-weight="800" fill="#0f172a">Aturan Tangan / Arah Putar:</text>
    <text x="486" y="34" font-size="8.1" fill="#334155">• Gambar A, B, C, E <tspan font-weight="700">kongruen 2D</tspan>: cukup</text>
    <text x="486" y="47" font-size="8.1" fill="#334155">  diputar searah kertas tanpa dibalik.</text>
    <text x="486" y="62" font-size="8.1" fill="#dc2626" font-weight="700">• D adalah hasil pencerminan (terbalik),</text>
    <text x="486" y="74" font-size="8.1" fill="#dc2626">  tidak pernah bisa dicapai dengan rotasi!</text>
  </g>
</svg>
</div>"""

SVG_ANALOGI_FIG = """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 124" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="124" rx="8" fill="#f8fafc"/>
  <text x="18" y="20" font-size="9.2" font-weight="800" fill="#0e7490">DEMO ANALOGI GAMBAR (A : B = C : ?): TUKAR LUAR–DALAM + INVERSI WARNA</text>
  <g transform="translate(18,30)">
    <!-- A: white outer square, black inner triangle -->
    <rect x="0" y="0" width="76" height="72" rx="6" fill="#fff" stroke="#94a3b8"/>
    <rect x="16" y="12" width="44" height="44" fill="#fff" stroke="#1e3a8a" stroke-width="2.2"/>
    <polygon points="38,21 51,47 25,47" fill="#1e3a8a"/>
    <text x="38" y="67" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">Gambar A</text>

    <text x="90" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">→</text>

    <!-- B: black outer triangle, white inner square -->
    <rect x="104" y="0" width="76" height="72" rx="6" fill="#fff" stroke="#94a3b8"/>
    <polygon points="142,8 168,56 116,56" fill="#1e3a8a"/>
    <rect x="132" y="30" width="20" height="20" fill="#fff" stroke="#fff" stroke-width="1.5"/>
    <text x="142" y="67" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">Gambar B</text>

    <text x="196" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">::</text>

    <!-- C: white outer circle, black inner diamond -->
    <rect x="212" y="0" width="76" height="72" rx="6" fill="#fff" stroke="#94a3b8"/>
    <circle cx="250" cy="34" r="22" fill="#fff" stroke="#0f766e" stroke-width="2.2"/>
    <polygon points="250,20 264,34 250,48 236,34" fill="#0f766e"/>
    <text x="250" y="67" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">Gambar C</text>

    <text x="302" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">→</text>

    <!-- D: black outer diamond, white inner circle -->
    <rect x="316" y="0" width="76" height="72" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <polygon points="354,8 378,34 354,58 330,34" fill="#0f766e"/>
    <circle cx="354" cy="34" r="10" fill="#fff"/>
    <text x="354" y="67" text-anchor="middle" font-size="7.5" font-weight="800" fill="#059669">JAWABAN D</text>

    <text x="412" y="18" font-size="8.4" font-weight="800" fill="#0f172a">2 Langkah Transformasi A → B:</text>
    <text x="412" y="34" font-size="8.1" fill="#334155">1. Bangun <tspan font-weight="700">dalam</tspan> membesar menjadi bangun <tspan font-weight="700">luar</tspan> (&amp; sebaliknya).</text>
    <text x="412" y="49" font-size="8.1" fill="#334155">2. Warna tertukar: putih menjadi gelap, gelap menjadi putih.</text>
    <text x="412" y="64" font-size="8.1" fill="#059669" font-weight="700">∴ Belah ketupat gelap luar + Lingkaran putih dalam.</text>
  </g>
</svg>
</div>"""

SVG_IRAMA_FIG = """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 122" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="122" rx="8" fill="#f8fafc"/>
  <text x="18" y="20" font-size="9.2" font-weight="800" fill="#0e7490">DEMO IRAMA GAMBAR: POLA LOMPAT SELANG-SELING (1–3–5 DAN 2–4–6)</text>
  <g transform="translate(18,30)">
    <!-- 1 -->
    <rect x="0" y="0" width="68" height="66" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
    <circle cx="34" cy="28" r="14" fill="none" stroke="#1e3a8a" stroke-width="2"/>
    <circle cx="34" cy="28" r="3" fill="#1e3a8a"/>
    <text x="34" y="59" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e40af">(1) 1 Titik</text>
    <!-- 2 -->
    <rect x="78" y="0" width="68" height="66" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
    <rect x="98" y="14" width="28" height="28" fill="none" stroke="#b45309" stroke-width="2"/>
    <line x1="98" y1="28" x2="126" y2="28" stroke="#b45309" stroke-width="2"/>
    <text x="112" y="59" text-anchor="middle" font-size="7.5" font-weight="700" fill="#b45309">(2) 0°</text>
    <!-- 3 -->
    <rect x="156" y="0" width="68" height="66" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
    <circle cx="190" cy="28" r="14" fill="none" stroke="#1e3a8a" stroke-width="2"/>
    <circle cx="185" cy="28" r="3" fill="#1e3a8a"/><circle cx="195" cy="28" r="3" fill="#1e3a8a"/>
    <text x="190" y="59" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e40af">(3) 2 Titik</text>
    <!-- 4 -->
    <rect x="234" y="0" width="68" height="66" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
    <rect x="254" y="14" width="28" height="28" fill="none" stroke="#b45309" stroke-width="2"/>
    <line x1="256" y1="40" x2="280" y2="16" stroke="#b45309" stroke-width="2"/>
    <text x="268" y="59" text-anchor="middle" font-size="7.5" font-weight="700" fill="#b45309">(4) 45°</text>
    <!-- 5 -->
    <rect x="312" y="0" width="68" height="66" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <circle cx="346" cy="28" r="14" fill="none" stroke="#059669" stroke-width="2"/>
    <circle cx="340" cy="31" r="2.8" fill="#059669"/><circle cx="352" cy="31" r="2.8" fill="#059669"/><circle cx="346" cy="22" r="2.8" fill="#059669"/>
    <text x="346" y="59" text-anchor="middle" font-size="7.5" font-weight="800" fill="#059669">(5) 3 Titik ✓</text>

    <text x="398" y="18" font-size="8.4" font-weight="800" fill="#0f172a">Tips Deteksi Irama Cepat:</text>
    <text x="398" y="34" font-size="8.1" fill="#334155">• Jika kotak (1) ke (2) tampak tidak nyambung,</text>
    <text x="398" y="48" font-size="8.1" fill="#334155">  langsung uji <tspan font-weight="700" fill="#1e40af">Larik Ganjil (1→3→5)</tspan> &amp; <tspan font-weight="700" fill="#b45309">Genap (2→4→6)</tspan>!</text>
    <text x="398" y="63" font-size="8.1" fill="#059669" font-weight="700">• Pada contoh: Ganjil tambah 1 titik; Genap putar +45°.</text>
  </g>
</svg>
</div>"""

SVG_GEOMETRI_VISUAL = """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 134" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="134" rx="8" fill="#f8fafc"/>
  <text x="18" y="20" font-size="9.2" font-weight="800" fill="#0e7490">DEMO GEOMETRI VISUAL: HITUNG SEGITIGA BERTINGKAT &amp; BONGKAR LIPATAN KERTAS</text>
  <!-- Triangle counter left -->
  <g transform="translate(22,32)">
    <polygon points="85,4 15,82 155,82" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2"/>
    <line x1="85" y1="4" x2="55" y2="82" stroke="#2563eb" stroke-width="1.6"/>
    <line x1="85" y1="4" x2="115" y2="82" stroke="#2563eb" stroke-width="1.6"/>
    <line x1="50" y1="43" x2="120" y2="43" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="4 2"/>
    <text x="41" y="75" font-size="8" font-weight="800" fill="#1e3a8a">1</text>
    <text x="82" y="75" font-size="8" font-weight="800" fill="#1e3a8a">2</text>
    <text x="122" y="75" font-size="8" font-weight="800" fill="#1e3a8a">3</text>
    <text x="172" y="24" font-size="8.4" font-weight="800" fill="#1e3a8a">Rumus Kilat Hitung Segitiga:</text>
    <text x="172" y="40" font-size="8.1" fill="#334155">Alas terbagi <tspan font-weight="700">n = 3</tspan> ruang, garis mendatar <tspan font-weight="700">k = 2</tspan> tingkat:</text>
    <text x="172" y="57" font-size="9" font-weight="800" fill="#059669">Total = k × [n(n+1)/2] = 2 × (3×4/2) = 12 segitiga!</text>
  </g>
  <!-- Paper folding right -->
  <g transform="translate(465,30)">
    <rect x="0" y="0" width="275" height="90" rx="7" fill="#fff" stroke="#cbd5e1"/>
    <text x="12" y="18" font-size="8.3" font-weight="800" fill="#b45309">Pencerminan Lipatan Kertas (Paper Fold):</text>
    <rect x="14" y="28" width="44" height="44" fill="#fef3c7" stroke="#d97706" stroke-dasharray="3 2"/>
    <line x1="36" y1="28" x2="36" y2="72" stroke="#d97706" stroke-width="1.5"/>
    <line x1="14" y1="50" x2="58" y2="50" stroke="#d97706" stroke-width="1.5"/>
    <circle cx="48" cy="38" r="4" fill="#dc2626"/>
    <text x="68" y="54" font-size="12" font-weight="800" fill="#d97706">→</text>
    <rect x="86" y="28" width="44" height="44" fill="#ecfdf5" stroke="#059669"/>
    <line x1="108" y1="28" x2="108" y2="72" stroke="#94a3b8" stroke-dasharray="2 2"/>
    <line x1="86" y1="50" x2="130" y2="50" stroke="#94a3b8" stroke-dasharray="2 2"/>
    <circle cx="96" cy="38" r="3.5" fill="#059669"/><circle cx="120" cy="38" r="3.5" fill="#059669"/>
    <circle cx="96" cy="62" r="3.5" fill="#059669"/><circle cx="120" cy="62" r="3.5" fill="#059669"/>
    <text x="140" y="42" font-size="7.8" fill="#334155">1 lubang di lipatan 4</text>
    <text x="140" y="55" font-size="7.8" fill="#334155">menjadi <tspan font-weight="700" fill="#059669">4 lubang simetris</tspan></text>
    <text x="140" y="68" font-size="7.8" fill="#334155">saat kertas dibuka penuh.</text>
  </g>
</svg>
</div>"""

SVG_JARING_RUANG = """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="132" rx="8" fill="#f8fafc"/>
  <text x="18" y="20" font-size="9.2" font-weight="800" fill="#0e7490">ATLAS JARING-JARING BANGUN RUANG NON-KUBUS (TABUNG, KERUCUT, LIMAS, PRISMA)</text>
  <!-- Tabung -->
  <g transform="translate(18,32)">
    <rect width="170" height="86" rx="6" fill="#fff" stroke="#cbd5e1"/>
    <rect x="28" y="24" width="60" height="34" fill="#dbeafe" stroke="#1e40af" stroke-width="1.6"/>
    <circle cx="58" cy="14" r="10" fill="#bfdbfe" stroke="#1e40af" stroke-width="1.4"/>
    <circle cx="58" cy="68" r="10" fill="#bfdbfe" stroke="#1e40af" stroke-width="1.4"/>
    <text x="100" y="34" font-size="8.2" font-weight="800" fill="#1e40af">Tabung</text>
    <text x="100" y="47" font-size="7.3" fill="#334155">2 lingkaran di sisi</text>
    <text x="100" y="58" font-size="7.3" fill="#334155">berlawanan (tutup</text>
    <text x="100" y="69" font-size="7.3" fill="#334155">&amp; alas persegi pjg)</text>
  </g>
  <!-- Kerucut -->
  <g transform="translate(200,32)">
    <rect width="170" height="86" rx="6" fill="#fff" stroke="#cbd5e1"/>
    <path d="M52,18 L24,52 A32,32 0 0,0 80,52 Z" fill="#d1fae5" stroke="#059669" stroke-width="1.6"/>
    <circle cx="52" cy="66" r="11" fill="#a7f3d0" stroke="#059669" stroke-width="1.4"/>
    <text x="95" y="34" font-size="8.2" font-weight="800" fill="#065f46">Kerucut</text>
    <text x="95" y="47" font-size="7.3" fill="#334155">Juring lingkaran</text>
    <text x="95" y="58" font-size="7.3" fill="#334155">(bukan segitiga!)</text>
    <text x="95" y="69" font-size="7.3" fill="#334155">+ 1 lingkaran alas</text>
  </g>
  <!-- Limas Segiempat -->
  <g transform="translate(382,32)">
    <rect width="175" height="86" rx="6" fill="#fff" stroke="#cbd5e1"/>
    <rect x="44" y="32" width="24" height="24" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <polygon points="44,32 68,32 56,12" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/>
    <polygon points="44,56 68,56 56,76" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/>
    <polygon points="44,32 44,56 24,44" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/>
    <polygon points="68,32 68,56 88,44" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/>
    <text x="98" y="34" font-size="8.2" font-weight="800" fill="#b45309">Limas Segi-4</text>
    <text x="98" y="47" font-size="7.3" fill="#334155">1 alas persegi +</text>
    <text x="98" y="58" font-size="7.3" fill="#334155">4 segitiga yg</text>
    <text x="98" y="69" font-size="7.3" fill="#334155">berujung temu 1 titik</text>
  </g>
  <!-- Prisma Segitiga -->
  <g transform="translate(569,32)">
    <rect width="173" height="86" rx="6" fill="#fff" stroke="#cbd5e1"/>
    <rect x="20" y="30" width="22" height="26" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.4"/>
    <rect x="42" y="30" width="22" height="26" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.4"/>
    <rect x="64" y="30" width="22" height="26" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.4"/>
    <polygon points="42,30 64,30 53,13" fill="#a5b4fc" stroke="#4338ca" stroke-width="1.4"/>
    <polygon points="42,56 64,56 53,73" fill="#a5b4fc" stroke="#4338ca" stroke-width="1.4"/>
    <text x="95" y="34" font-size="8.2" font-weight="800" fill="#4338ca">Prisma Segi-3</text>
    <text x="95" y="47" font-size="7.3" fill="#334155">3 sisi tegak persegi</text>
    <text x="95" y="58" font-size="7.3" fill="#334155">panjang + 2 segitiga</text>
    <text x="95" y="69" font-size="7.3" fill="#334155">di sisi berlawanan</text>
  </g>
</svg>
</div>"""

FIGURAL_MODULES = [
    {
        "slug": "tiu-kemampuan-figural",
        "title": "Kemampuan Tes Figural (Gambar 2D & 3D)",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 5 TIU",
        "subtitle": "Panduan Terpadu Analogi Gambar, Ketidaksamaan, Serial, Irama, Jaring Kubus/Ruang & Penalaran Matriks 3×3 (KepmenPANRB 2026)",
        "accent": "#0e7490",
        "accent_soft": "#ecfeff",
        "theme": "figural",
        "diagram_key": "figural",
        "intro": (
            "<strong>Tes Kemampuan Figural</strong> menguji daya nalar visual-spasial peserta melalui manipulasi bentuk 2D dan bangun ruang 3D "
            "tanpa bergantung pada teks panjang atau hitung-hitungan rumit. Pada SKD CPNS 2026, porsi figural (sekitar 8–10 dari 35 soal TIU) "
            "mencakup <em>Ketidaksamaan (Klasifikasi)</em>, <em>Analogi Gambar</em>, <em>Serial Gambar</em>, <em>Jaring Kubus/Ruang</em>, serta "
            "format HOTS terbaru yaitu <strong>Penalaran Matriks 3×3</strong>."
        ),
        "sections": [
            (
                "Peta 8 Sub-Bab Kemampuan Figural",
                [
                    ("1. Klasifikasi / Perbedaan Gambar", "Mencari 1 gambar ganjil yang melanggar rotasi 2D (tercermin), jumlah sisi, atau konsistensi simbol."),
                    ("2. Seri / Deret Gambar", "Melacak perubahan rotasi sudut, penambahan elemen, dan pergeseran titik dari kotak (1) ke (5)."),
                    ("3. Analogi Gambar", "Meniru operasi transformasi pasangan A → B untuk diterapkan ke gambar C → ?."),
                    ("4. Irama Gambar", "Membaca pola bergantian (1-3-5 vs 2-4-6) dan irama multi-komponen sekaligus."),
                    ("5. Tes Geometri Visual", "Menghitung banyak segitiga/kubus bertumpuk serta memprediksi hasil lipatan kertas berlubang."),
                    ("6. Jaring-Jaring Kubus", "Menguasai 11 pola sah jaring kubus, prinsip sisi berhadapan, dan orientasi simbol saat dilipat."),
                    ("7. Jaring-Jaring Bangun Ruang", "Mengenali jaring valid Balok, Limas, Prisma, Tabung, dan Kerucut beserta panjang sisi pertemuannya."),
                    ("8. Penalaran Matriks 3×3 (Kisi-Kisi Baru 2026)", "Menemukan aturan baris & kolom matriks 3×3 (overlay/XOR, rotasi bertingkat, distribusi 3 bentuk)."),
                ],
            )
        ],
        "traps": [
            "Mengamati seluruh gambar sekaligus (paralel) — akibatnya mata tertipu pengecoh mirip. Lacaklah 1 elemen pada satu waktu!",
            "Mengabaikan kiralitas (pencerminan): gambar yang dicerminkan TIDAK BISA dihasilkan dengan memutar gambar di bidang datar.",
            "Pada soal jaring kubus, langsung memilih opsi hanya karena memuat dua sisi yang sama padahal letaknya bertolak belakang atau salah arah rotasi.",
        ],
        "cases": [
            {
                "judul": "Protokol 15 Detik Memecahkan Soal Figural Kompleks",
                "soal": "Jika sebuah kotak soal figural berisi 4 komponen sekaligus (panah, titik sudut, bangun poligon, dan warna arsiran), langkah paling efisien adalah:",
                "langkah": [
                    "1. Pilih 1 komponen yang paling mudah dilacak (misalnya panah utama) lalu periksa opsi A–E untuk mengeliminasi 2–3 pilihan yang arahnya salah.",
                    "2. Jangan cek seluruh elemen jika tinggal 2 opsi tersisa — cukup cek 1 komponen pembeda di antara 2 opsi tersebut (misalnya warna hitam/putih atau posisi titik).",
                    "3. Terapkan prinsip 'Lacak Elemen → Eliminasi Cepat' agar 10 soal figural rampung dalam ≤ 5 menit dengan akurasi maksimal.",
                ],
                "jawaban": "Lacak komponen per komponen sambil langsung mengeliminasi opsi jawaban A–E.",
            },
        ],
    },
    {
        "slug": "tiu-fig-klasifikasi",
        "title": "Klasifikasi / Perbedaan Gambar",
        "level": 2,
        "badge": "Sub-Bab 5.1 · Figural",
        "subtitle": "Deteksi Gambar Asing: Rotasi vs Pencerminan (Kiralitas), Hitung Sisi/Titik, Simetri & Hubungan Antar-Elemen",
        "accent": "#0e7490",
        "accent_soft": "#ecfeff",
        "theme": "figural",
        "custom_svg": SVG_KLASIFIKASI,
        "intro": (
            "Soal <strong>Klasifikasi (Ketidaksamaan Gambar)</strong> menampilkan 5 gambar (A–E), di mana 4 gambar mengikuti satu aturan atau merupakan "
            "bentuk kongruen yang hanya diputar, sedangkan <strong>1 gambar menyimpang</strong>. Kesalahan paling umum terjadi ketika peserta mengira gambar "
            "hasil pencerminan adalah hasil rotasi biasa."
        ),
        "table_title": "5 Dimensi Pembeda Utama pada Klasifikasi Gambar",
        "table_headers": ["Dimensi Cek", "Contoh Aturan 4 Gambar Sama", "Ciri 1 Gambar Pengecoh (Jawaban)"],
        "table_rows": [
            ["Rotasi vs Cermin", "Keempat gambar diputar 0°, 90°, 180°, 270°", "Satu gambar dicerminkan (cabang pendek berbalik sisi)"],
            ["Jumlah Sisi / Sudut", "Segi-3, Segi-4, Segi-5, Segi-6 (atau sisi genap)", "Jumlah sisi ganjil sendiri atau kurva lengkung"],
            ["Titik / Garis Dalam", "Banyak titik dalam selalu = jumlah sisi bangun luar", "Selisih 1 titik atau titik keluar dari batas bangun"],
            ["Arah Panah / Putaran", "Ujung panah bergerak searah jarum jam (CW)", "Satu panah menunjuk berlawanan arah (CCW)"],
            ["Interaksi Elemen", "Dua bangun bersinggungan pada titik sudut", "Dua bangun saling berpotongan atau terpisah jauh"],
        ],
        "traps": [
            "Langsung menjawab karena 'bentuknya mirip' tanpa mengecek arah relatif kanan/kiri dari bangun asimetris (seperti huruf F, J, L, R, atau panah bercabang).",
            "Terjebak perbedaan ukuran kecil saat aturan sebenarnya ada pada jumlah garis atau sudut siku-siku.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Uji Kiralitas Tangan pada Bangun Asimetris",
                "soal": "Lima gambar (A–E) menampilkan huruf 'L' tebal dengan lingkaran kecil di ujung kaki kanan bawah saat posisi tegak (0°). Pada gambar A (0°), B (90° CW), C (180°), D (tegak dengan kaki L mengarah ke kiri & lingkaran di kiri bawah), E (270° CW). Gambar mana yang berbeda?",
                "langkah": [
                    "1. Bayangkan Anda berjalan sepanjang tiang vertikal huruf 'L' dari atas ke sudut siku-siku. Pada gambar A (0°), kaki L belok ke KIRI Anda jika menghadap ke bawah (atau ke KANAN pada pandangan pembaca).",
                    "2. Cek B (+90° CW), C (180°), dan E (+270° CW): orientasi belokan relatif saat diputar tetap identik dengan A.",
                    "3. Gambar D dibalik horizontal (dicerminkan) sehingga belokannya berlawanan arah.",
                ],
                "jawaban": "D (merupakan pencerminan, bukan hasil rotasi 2D)",
            },
            {
                "judul": "Kasus 2: Hubungan Banyak Sisi vs Jumlah Elemen Dalam",
                "soal": "A: Segitiga berisi 3 titik; B: Persegi berisi 4 titik; C: Segilima berisi 4 titik; D: Segienam berisi 6 titik; E: Segitujuh berisi 7 titik. Manakah gambar yang berbeda?",
                "langkah": [
                    "1. Hitung rasio (Jumlah Sisi Luar : Jumlah Titik Dalam): A (3:3), B (4:4), D (6:6), E (7:7).",
                    "2. Pada gambar C, segilima (5 sisi) hanya berisi 4 titik — tidak sama!",
                ],
                "jawaban": "C (jumlah titik tidak sama dengan banyak sisi poligon)",
            },
        ],
    },
    {
        "slug": "tiu-fig-seri",
        "title": "Seri / Deret Gambar",
        "level": 2,
        "badge": "Sub-Bab 5.2 · Figural",
        "subtitle": "Pelacakan Progresif Multi-Elemen: Rotasi Sudut Konstan/Bertingkat, Penambahan Elemen & Pergeseran Posisi",
        "accent": "#0e7490",
        "accent_soft": "#ecfeff",
        "theme": "figural",
        "diagram_key": "seri",
        "intro": (
            "Soal <strong>Seri Gambar</strong> menyuguhkan rangkaian gambar (biasanya 3–5 kotak berurutan) dan meminta Anda memprediksi gambar berikutnya "
            "berdasarkan perubahan yang konsisten. Seperti deret angka, seri gambar memiliki aturan bertingkat, seperti sudut putar bertambah +45°, +90°, +135°."
        ),
        "sections": [
            (
                "3 Pola Perubahan Paling Sering Muncul di Seri Figural",
                [
                    ("Rotasi Sudut Bertingkat", "Tidak hanya +90° konstan; soal HOTS sering memakai progresi +45° → +90° → +135° → +180° (atau jarum panjang +90° CW, jarum pendek -45° CCW)."),
                    ("Translasi Lintasan Grid", "Titik/bintang melompati sisi/sudut kotak searah jarum jam: ½ sisi, 1 sisi, 1½ sisi, dst."),
                    ("Penambahan & Pengurangan Silang", "Ketika satu komponen bertambah (+1 garis tiap kotak), komponen lain berkurang (-1 titik hitam) atau berganti warna (putih-hitam-putih-hitam)."),
                ],
            )
        ],
        "traps": [
            "Menganggap putaran selalu searah jarum jam; padahal ada elemen yang berputar berlawanan arah jarum jam (CCW) secara bersamaan.",
            "Lupa memperhitungkan sudut 360° (setelah +270° lalu +90° kembali ke posisi 0°).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Dua Jarum Berputar Berlawanan Arah",
                "soal": "Kotak 1: Jarum panjang di angka 12, jarum pendek di angka 12. Kotak 2: Panjang di 3 (+90° CW), pendek di 10 (-60° CCW). Kotak 3: Panjang di 6 (+90° CW), pendek di 8 (-60° CCW). Tentukan posisi Kotak 4!",
                "langkah": [
                    "1. Lacak jarum panjang: 12 → 3 → 6 → (+90° CW) = angka 9.",
                    "2. Lacak jarum pendek: 12 → 10 → 8 → (-2 jam = -60° CCW) = angka 6.",
                ],
                "jawaban": "Jarum panjang di angka 9, jarum pendek di angka 6.",
            },
            {
                "judul": "Kasus 2: Progresi Penambahan Garis & Rotasi",
                "soal": "Kotak 1: 1 garis tegak + 1 titik di atas; Kotak 2: 2 garis menyiku (L) + 2 titik di kanan; Kotak 3: 3 garis bentuk U + 3 titik di bawah. Prediksi Kotak 4!",
                "langkah": [
                    "1. Garis bertambah +1 sisi membentuk poligon tertutup: 1 garis → 2 → 3 → 4 sisi (persegi tertutup).",
                    "2. Jumlah titik +1 (menjadi 4 titik) dan posisinya berputar +90° CW (atas → kanan → bawah → sisi KIRI).",
                ],
                "jawaban": "Persegi tertutup (4 sisi) dengan 4 titik di sisi kiri.",
            },
        ],
    },
    {
        "slug": "tiu-fig-analogi",
        "title": "Analogi Gambar",
        "level": 2,
        "badge": "Sub-Bab 5.3 · Figural",
        "subtitle": "Memindahkan Operasi Transformasi dari Pasangan Pertama (A → B) ke Pasangan Kedua (C → ?) Secara Presisi",
        "accent": "#0e7490",
        "accent_soft": "#ecfeff",
        "theme": "figural",
        "custom_svg": SVG_ANALOGI_FIG,
        "intro": (
            "Prinsip <strong>Analogi Gambar (A : B :: C : ?)</strong> identik dengan analogi verbal, namun hubungannya berupa "
            "<strong>operasi geometri/visual</strong> dari gambar A ke gambar B (misalnya rotasi, pencerminan, penambahan sisi, "
            "inversi warna, atau pertukaran posisi dalam-luar). Operasi yang tepat sama wajib Anda terapkan pada gambar C."
        ),
        "table_title": "Katalog Operator Transformasi pada Analogi Gambar",
        "table_headers": ["Operator A → B", "Contoh Perubahan Fisik", "Hasil yang Wajib Diulang di C → D"],
        "table_rows": [
            ["Inversi Dalam–Luar", "Lingkaran kecil di dalam persegi → Persegi kecil di dalam lingkaran", "Tukar posisi bangun luar C menjadi di dalam, bangun dalam jadi luar"],
            ["Penambahan/Pengurangan Sisi", "Segitiga (3) → Segiempat (4) (+1 sisi)", "Segilima (5) → Segienam (6) (+1 sisi)"],
            ["Refleksi Horizontal/Vertikal", "Huruf/ikon dicerminkan terhadap sumbu tegak", "Cerminkan C terhadap sumbu tegak yang sama (kiri↔kanan)"],
            ["Rotasi + Inversi Arsiran", "Putar +90° CW lalu warna hitam↔putih tertukar", "Putar C +90° CW dan balik semua arsiran hitam↔putih"],
        ],
        "traps": [
            "Mengira gambar B dan D harus punya bentuk yang sama persis, padahal yang sama adalah ATURAN PERUBAHANNYA.",
            "Lupa menukar warna/arsiran setelah melakukan rotasi atau pertukaran dalam-luar.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Kombinasi Penambahan Sisi + Pergeseran Warna",
                "soal": "A: Segitiga putih dengan 1 lingkaran hitam di atas. B: Persegi hitam dengan 2 lingkaran putih di bawah. Jika C adalah Segilima putih dengan 2 panah hitam di atas, maka D adalah:",
                "langkah": [
                    "1. Bangun utama: +1 sisi dan warna terbalik (Segitiga putih 3 → Persegi hitam 4). Maka Segilima putih (5) → Segienam hitam (6).",
                    "2. Elemen luar: jumlah ×2 (atau +1), warna terbalik, pindah atas → bawah. Maka 2 panah hitam di atas → 4 (atau 3) panah putih di bawah (cek opsi yang konsisten).",
                ],
                "jawaban": "Segienam hitam dengan panah putih di sisi bawah.",
            },
            {
                "judul": "Kasus 2: Pencerminan + Pemisahan Bagian",
                "soal": "A: Satu persegi utuh terbelah diagonal menjadi 2 segitiga menyatu. B: Dua segitiga tersebut terpisah menjauh dan berhadapan terbalik. Jika C adalah 1 lingkaran terbelah vertikal menjadi 2 setengah lingkaran menyatu, maka D adalah:",
                "langkah": [
                    "1. Operasi A → B: memisahkan dua belahan bangun dan membalik arah lengkung/sudut masing-masing 180° (saling memunggungi/berhadapan).",
                    "2. Terapkan pada 2 setengah lingkaran: terpisah dengan sisi lengkung saling berhadapan atau memunggungi sesuai rotasi 180° tiap belahan.",
                ],
                "jawaban": "Dua setengah lingkaran terpisah dengan posisi tiap belahan terbalik 180°.",
            },
        ],
    },
    {
        "slug": "tiu-fig-irama",
        "title": "Irama Gambar",
        "level": 2,
        "badge": "Sub-Bab 5.4 · Figural",
        "subtitle": "Pola Ritme Periodik, Larik Ganjil-Genap Berselang & Sinkronisasi Multi-Komponen Berulang",
        "accent": "#0e7490",
        "accent_soft": "#ecfeff",
        "theme": "figural",
        "custom_svg": SVG_IRAMA_FIG,
        "intro": (
            "Berbeda dengan seri linear biasa yang bergerak satu arah (+1, +1, +1), <strong>Irama Gambar</strong> menampilkan "
            "perubahan periodik atau bolak-balik seperti musik/ketukan: misalnya <em>besar–kecil–sedang–besar–kecil</em>, "
            "rotasi ayunan <em>+45° lalu -90°</em>, atau <strong>2 sub-deret berseling (larik ganjil vs larik genap)</strong>."
        ),
        "sections": [
            (
                "3 Pola Irama Kunci yang Sering Terlewat",
                [
                    ("Irama 2 Larik (Alternating 1-3-5 & 2-4-6)", "Saat kotak 1 ke 2 terlihat melompat jauh tanpa pola, bandingkan langsung kotak 1 → 3 → 5 dan kotak 2 → 4 → 6."),
                    ("Irama Siklus 3 Langkah (A–B–C–A–B–C)", "Tiga konfigurasi warna atau bentuk muncul bergantian dalam periode 3 kotak (misal: Putih → Abu → Hitam → Putih → Abu → Hitam)."),
                    ("Irama Bolak-Balik (Pendulum)", "Elemen bergerak ke ujung kanan lalu memantul kembali ke kiri (kiri → tengah → kanan → tengah → kiri)."),
                ],
            )
        ],
        "traps": [
            "Memaksakan pola berurutan 1 → 2 → 3 padahal soal menggunakan irama selang-seling 1 → 3 → 5.",
            "Lupa memantulkan arah gerakan ketika elemen sudah mentok di tepi/ujung kotak (efek pantul pendulum).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Irama Pendulum 4 Posisi",
                "soal": "Posisi titik bergerak pada garis horizontal berpetak 4 (kolom 1, 2, 3, 4): Kotak 1 di kolom 1; Kotak 2 di kolom 2; Kotak 3 di kolom 3; Kotak 4 di kolom 4; Kotak 5 di kolom 3. Di kolom manakah Kotak 7 berada?",
                "langkah": [
                    "1. Pola gerakan memantul bolak-balik di ujung petak: 1 → 2 → 3 → 4 → 3 → 2 → 1.",
                    "2. Kotak 5 = 3, Kotak 6 = 2, maka Kotak 7 = kolom 1.",
                ],
                "jawaban": "Kolom 1 (siklus pendulum panjang 6 langkah).",
            },
            {
                "judul": "Kasus 2: Siklus 3 Warna + Rotasi 90°",
                "soal": "Kotak 1: Segitiga Putih menghadap Atas; Kotak 2: Segitiga Arsir menghadap Kanan; Kotak 3: Segitiga Hitam menghadap Bawah; Kotak 4: Segitiga Putih menghadap Kiri. Prediksi Kotak 5!",
                "langkah": [
                    "1. Irama warna bersiklus periode 3: Putih → Arsir → Hitam → Putih → Arsir.",
                    "2. Irama arah berputar +90° CW: Atas → Kanan → Bawah → Kiri → Atas.",
                ],
                "jawaban": "Segitiga Arsir menghadap ke Atas.",
            },
        ],
    },
    {
        "slug": "tiu-fig-geometri-visual",
        "title": "Tes Geometri Visual",
        "level": 2,
        "badge": "Sub-Bab 5.5 · Figural",
        "subtitle": "Menghitung Bangun Datar Bertumpuk, Kubus Susun 3D, Potong-Tempel Bentuk (Tangram) & Lipatan Kertas Berlubang",
        "accent": "#0e7490",
        "accent_soft": "#ecfeff",
        "theme": "figural",
        "custom_svg": SVG_GEOMETRI_VISUAL,
        "intro": (
            "<strong>Tes Geometri Visual</strong> menguji ketelitian menghitung dan membayangkan gabungan atau belahan bangun secara visual: "
            "menghitung jumlah segitiga/persegi dalam grid bersarang, menghitung banyak kubus satuan pada tumpukan tangga (termasuk kubus yang "
            "tersembunyi di bawah!), menyusun potongan tangram, serta memprediksi lubang kertas yang dilipat simetris."
        ),
        "sections": [
            (
                "Teknik Hitung Anti-Terlewat pada Geometri Visual",
                [
                    ("Hitung Segitiga dari Titik Puncak", "Jika segitiga dibagi n ruas alas & k baris horizontal, pakai k × n(n+1)/2 tanpa perlu menghitung satu-satu!"),
                    ("Hitung Kubus Tumpukan per Kolom Vertikal", "Tulis angka ketinggian di atas tiap kolom tapak dari depan-ke-belakang, lalu jumlahkan angkanya (jangan hanya hitung muka yang terlihat!)."),
                    ("Buka Lipatan Kertas Selangkah demi Selangkah (Reverse Fold)", "Cerminkan posisi lubang ke seberang garis lipatan TERAKHIR lebih dulu, lalu buka lipatan sebelumnya sebagai cermin kedua."),
                ],
            )
        ],
        "traps": [
            "Pada hitungan kubus tumpuk 3D, melupakan kubus penyangga yang tersembunyi di lapisan bawah bagian belakang.",
            "Pada lipatan kertas, langsung mengalikan jumlah lubang × 4 padahal lubang menempel tepat di tepi lipatan (yang menyatu menjadi lubang lebih besar/lonjong, bukan 2 lubang terpisah!).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Menghitung Tumpukan Kubus Satuan Bertangga",
                "soal": "Sebuah tangga kubus 3×3 di bagian tapak memiliki tinggi: baris belakang 3 kubus (3 kolom), baris tengah 2 kubus (3 kolom), dan baris depan 1 kubus (3 kolom). Berapa total kubus satuan seluruhnya?",
                "langkah": [
                    "1. Hitung per kolom vertikal: baris belakang = 3 × 3 = 9 kubus.",
                    "2. Baris tengah = 3 × 2 = 6 kubus; baris depan = 3 × 1 = 3 kubus.",
                    "3. Jumlahkan: 9 + 6 + 3 = 18 kubus satuan (jauh lebih cepat & anti-terlewat dibanding menghitung permukaan tampak!).",
                ],
                "jawaban": "18 kubus satuan",
            },
            {
                "judul": "Kasus 2: Lubang Tepat di Sumbu Lipatan Diagonal",
                "soal": "Kertas persegi dilipat vertikal dari kiri ke kanan, lalu dilubangi berbentuk setengah lingkaran tepat menempel di garis lipatan tengah sisi kanan-kiri tersebut. Saat dibuka penuh, bentuk lubang yang muncul adalah:",
                "langkah": [
                    "1. Garis lipatan bertindak sebagai cermin datar.",
                    "2. Setengah lingkaran yang menempel di sumbu lipatan akan tercemin menyatu di sisi seberangnya menjadi 1 lingkaran penuh tepat di tengah kertas.",
                ],
                "jawaban": "1 lubang lingkaran penuh di sumbu lipatan tengah.",
            },
        ],
    },
    {
        "slug": "tiu-fig-jaring-kubus",
        "title": "Jaring-Jaring Kubus",
        "level": 2,
        "badge": "Sub-Bab 5.6 · Figural 3D",
        "subtitle": "11 Pola Jaring Kubus Sah, Prinsip 3 Pasang Sisi Berhadapan (Selang-1 & L-Rule) serta Pelacakan Arah Simbol 3D",
        "accent": "#0e7490",
        "accent_soft": "#ecfeff",
        "theme": "figural",
        "diagram_key": "kubus",
        "intro": (
            "Soal <strong>Jaring-Jaring Kubus</strong> merupakan soal klasik TIU BKN yang sangat mudah ditebak apabila Anda menguasai "
            "<strong>11 pola jaring kubus resmi</strong> dan dua hukum emas sisi kubus: (1) <em>Dua sisi yang berhadapan tidak akan pernah "
            "muncul bersebelahan pada satu gambar kubus 3D</em>, dan (2) <em>Orientasi/putaran simbol di muka kubus ikut berotasi 90° saat dilipat menyudut</em>."
        ),
        "table_title": "Aturan Emas Eliminasi Jaring Kubus dalam 10 Detik",
        "table_headers": ["Aturan", "Cara Melihat di Jaring 2D", "Implikasi pada Kubus 3D Jadi"],
        "table_rows": [
            ["Selang-1 Lurus (1-x-2)", "Sisi 1 dan sisi 2 terpisah tepat 1 kotak di jalur lurus", "Sisi 1 & 2 PASTI BERHADAPAN → tidak boleh tampak berdua di kubus 3D!"],
            ["Aturan Lompat L (Huruf Z/L)", "Dari sisi awal belok 90° dua kotak lalu belok lagi", "Sisi pada ujung-ujung Z/L berukuran 2×3 juga berhadapan."],
            ["Rotasi Lipat Sudut 90°", "Ketika 2 sisi bersebelahan membentuk siku-siku 90° saat dilipat", "Simbol panah/garis di sisi sayap ikut berputar ±90° mengikuti tepi temu!"],
            ["Aturan Tangan Kanan (3 Muka)", "Tentukan urutan searah jarum jam (CW) dari titik temu 3 muka (Depan→Atas→Kanan)", "Pada kubus 3D, urutan putar CW ketiga muka harus sama (tidak boleh terbalik menjadi CCW)!"],
        ],
        "traps": [
            "Hanya mengecek apakah 3 simbol ada di jaring tanpa mengecek apakah dua di antaranya saling berhadapan (selang-1 kotak) — langsung coret opsi yang menampilkan 2 sisi berhadapan sekaligus!",
            "Salah memperkirakan arah garis diagonal atau ujung panah setelah sisi dilipat 90° membentuk sudut.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Eliminasi Sisi Berhadapan (Selang-1 Kotak)",
                "soal": "Sebuah jaring pola 1–4–1 memiliki deret horizontal 4 kotak: [Lingkaran] – [Bintang] – [Segitiga] – [Plus], dengan [Kotak] di atas Bintang dan [Silang] di bawah Bintang. Manakah kubus 3D yang TIDAK MUNGKIN terbentuk?",
                "langkah": [
                    "1. Pasangan berhadapan (selang-1): Lingkaran ↔ Segitiga; Bintang ↔ Plus; Kotak ↔ Silang.",
                    "2. Cek tiap opsi A–E: jika ada gambar kubus 3D yang menampilkan Lingkaran DAN Segitiga tampak bersamaan, atau Bintang & Plus, atau Kotak & Silang — opsi itu 100% mustahil.",
                ],
                "jawaban": "Kubus yang menampakkan pasangan berhadapan bersamaan (mis. Lingkaran + Segitiga sekaligus).",
            },
            {
                "judul": "Kasus 2: Mengecek Arah Rotasi Simbol di Tepi Pertemuan",
                "soal": "Pada jaring, sisi Depan memiliki huruf 'T' tegak dan tepat di kanannya terdapat sisi Kanan dengan panah menunjuk ke ATAS (sejajar batang T). Jika dilipat ke belakang 90°:",
                "langkah": [
                    "1. Tepi kiri sisi Kanan menempel pada tepi kanan sisi Depan.",
                    "2. Arah ke ATAS di kedua sisi sejajar sebelum dan sesudah dilipat menjadi sudut 90°, sehingga pada kubus 3D panah tetap menunjuk ke atas (tegak sejajar tiang T).",
                ],
                "jawaban": "Panah pada sisi kanan tetap mengarah ke atas tegak lurus tepi alas.",
            },
        ],
    },
    {
        "slug": "tiu-fig-jaring-ruang",
        "title": "Jaring-Jaring Bangun Ruang",
        "level": 2,
        "badge": "Sub-Bab 5.7 · Figural 3D",
        "subtitle": "Validitas Jaring Balok, Limas Segitiga/Segiempat, Prisma Segitiga, Tabung & Kerucut dengan Sisi Pertemuan Presisi",
        "accent": "#0e7490",
        "accent_soft": "#ecfeff",
        "theme": "figural",
        "custom_svg": SVG_JARING_RUANG,
        "intro": (
            "Selain kubus, CPNS kerap mengujikan jaring bangun ruang lain: <strong>Balok</strong> (3 pasang persegi panjang identik yang berbeda ukuran), "
            "<strong>Limas Segiempat/Segitiga (Tetrahedron)</strong>, <strong>Prisma Segitiga</strong>, <strong>Tabung</strong>, dan <strong>Kerucut</strong>. "
            "Kunci utamanya adalah memastikan <em>panjang rusuk yang bertemu harus sama</em> dan <em>tutup tidak bertumpuk</em>."
        ),
        "table_title": "Syarat Sah Jaring Bangun Ruang Non-Kubus",
        "table_headers": ["Bangun Ruang", "Komposisi Sisi", "Kesalahan Klasik pada Jaring Palsu"],
        "table_rows": [
            ["Balok (p×l×t)", "2(p×l) + 2(p×t) + 2(l×t)", "Ukuran panjang sisi pertemuan tidak cocok (misal lebar l bertemu panjang p) atau dua sisi besar bersebelahan."],
            ["Tabung", "1 persegi panjang (selimut) + 2 lingkaran", "Kedua lingkaran berada pada SISI YANG SAMA dari selimut (tabung tanpa alas, tutup ganda!)."],
            ["Kerucut", "1 juring lingkaran (selimut melengkung) + 1 lingkaran", "Selimut berbentuk segitiga siku-siku/sama kaki lurus, bukan lengkung busur juring."],
            ["Prisma Segitiga", "3 persegi panjang tegak + 2 segitiga kongruen", "Kedua segitiga alas & tutup berada di sisi atas yang sama, bukan saling berlawanan."],
            ["Limas Segiempat", "1 persegi alas + 4 segitiga selimut", "Ada segitiga yang posisinya terlipat menumpuk di sisi yang sama sehingga satu sisi limas bolong."],
        ],
        "traps": [
            "Mengira jaring 1 persegi panjang + 2 lingkaran di atas semua adalah tabung yang sah (padahal alas dan tutup wajib mengapit di sisi berlawanan!).",
            "Pada balok, lupa mengecek kesamaan panjang rusuk antara tutup kecil (l×t) dengan sisi tegak yang menempelinya.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Memeriksa Kesesuaian Rusuk Balok",
                "soal": "Sebuah balok berukuran 10×6×4 cm dibuka jaringnya dalam deret 4 sisi tengah: [10×6] – [10×4] – [10×6] – [10×4]. Sayap tutup kiri dan kanan menempel pada sisi [10×4]. Berapa ukuran yang wajib dimiliki kedua sayap tutup agar balok tertutup rapat?",
                "langkah": [
                    "1. Sisi yang sudah ada adalah alas/atas (10×6) dan depan/belakang (10×4).",
                    "2. Sisi yang belum ada adalah kiri dan kanan berukuran 6×4 cm. Karena menempel pada tepi berukuran 4 cm dari sisi [10×4], tepi tempelnya wajib berukuran 4 cm (bukan 6 cm!).",
                ],
                "jawaban": "Dua persegi panjang berukuran 6×4 cm dengan sisi 4 cm menempel pada rusuk 4 cm.",
            },
            {
                "judul": "Kasus 2: Mendeteksi Jaring Tetrahedron (Limas Segitiga Sama Sisi)",
                "soal": "Jaring tetrahedron terdiri atas 4 segitiga sama sisi. Mana di antara pola berikut yang SAH membentuk limas segitiga: (A) Deret 4 segitiga bersambung garis lurus Zig-Zag atau (B) 4 segitiga melingkari satu titik sudut?",
                "langkah": [
                    "1. Jika 4 segitiga sama sisi bertemu di satu titik sudut pusat (total sudut = 4 × 60° = 240°), bila dilipat 3 sisi saja cukup membentuk puncak (3×60°=180°), sisi ke-4 bertumpuk / tidak menutup dasar!",
                    "2. Pola segitiga pusat dikelilingi 3 segitiga di tiap sisinya (bintang) atau deret zig-zag 4 segitiga membentuk limas tertutup sempurna.",
                ],
                "jawaban": "Pola zig-zag 4 segitiga atau 1 segitiga pusat dengan 3 segitiga di tiap rusuknya.",
            },
        ],
    },
    {
        "slug": "tiu-fig-penalaran-matriks",
        "title": "Penalaran Matriks",
        "level": 2,
        "badge": "Sub-Bab 5.8 · Kisi-Kisi Inti Baru 2026",
        "subtitle": "Menguasai Matriks Figural 3×3: Aturan Baris-Kolom, Distribusi 3 Bentuk (Sudoku), Overlay/XOR Garis & Rotasi Bertahap",
        "accent": "#0e7490",
        "accent_soft": "#ecfeff",
        "theme": "figural",
        "diagram_key": "matriks",
        "intro": (
            "<strong>Penalaran Matriks (Matriks 3×3)</strong> merupakan sub-materi inti SKD CPNS terbaru yang menempatkan gambar dalam grid 3 baris × 3 kolom "
            "dengan satu kotak kosong (`?`) di kanan bawah. Untuk menaklukkannya dalam ≤ 45 detik, cukup kuasai <strong>4 pola universal matriks 3×3</strong>."
        ),
        "table_title": "4 Pola Universal Matriks Figural 3×3",
        "table_headers": ["Pola Matriks", "Ciri Pengenal di Baris 1 & Baris 2", "Rumus Menentukan Kotak (?, Baris 3 Kolom 3)"],
        "table_rows": [
            ["1. Distribusi (Sudoku)", "Setiap baris memuat tepat 3 bentuk, 3 warna, atau 3 posisi yang berbeda (tanpa pengulangan).", "Cari bentuk/warna/posisi yang BELUM MUNCUL di Baris 3 (cek juga konsistensi Kolom 3)."],
            ["2. Overlay (Penjumlahan)", "Kotak 3 tampak jauh lebih penuh — berisi seluruh garis/bentuk dari Kotak 1 + Kotak 2.", "Gabungkan elemen Kotak (3,1) dan (3,2) dalam satu frame."],
            ["3. XOR (Saling Hapus)", "Garis yang muncul di Kotak 1 DAN Kotak 2 justru HILANG di Kotak 3!", "Sisakan HANYA garis/titik yang muncul di salah satu kotak (unik), hapus yang beririsan."],
            ["4. Progresi Baris/Kolom", "Elemen berputar +45°/+90° atau jumlah titik bertambah (+1) dari kiri ke kanan.", "Teruskan hitungan/rotasi dari (3,1) → (3,2) → (3,3)."],
        ],
        "traps": [
            "Hanya mengecek pola per baris lalu lupa memverifikasi secara vertikal per kolom — soal HOTS sering menggabungkan aturan horizontal (bentuk) + vertikal (warna)!",
            "Salah membedakan Overlay Biasa vs XOR (penjumlahan bersyarat): periksa bagian yang beririsan di Baris 1 dan Baris 2 apakah tetap ada atau hilang di Kolom 3.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Matriks XOR (Saling Menghapus Garis Kembar)",
                "soal": "Pada Baris 1: Kotak 1 berisi persegi dengan 2 diagonal (×). Kotak 2 berisi persegi saja (tanpa diagonal). Kotak 3 hanya berisi tanda silang (×) tanpa bingkai persegi! Pada Baris 3: Kotak 1 berisi lingkaran + tanda tambah (+); Kotak 2 berisi tanda tambah (+) + titik tengah. Apa isi Kotak (3,3)?",
                "langkah": [
                    "1. Verifikasi aturan Baris 1: bingkai persegi ada di Kotak 1 DAN Kotak 2 → saling menghapus (HILANG di Kotak 3). Tanda silang (×) hanya ada di Kotak 1 → MUNCUL di Kotak 3. Jadi aturannya adalah XOR!",
                    "2. Terapkan XOR ke Baris 3: tanda tambah (+) muncul di Kotak 1 & Kotak 2 → HILANG.",
                    "3. Lingkaran (hanya di Kotak 1) dan titik tengah (hanya di Kotak 2) tetap ada → bergabung menjadi lingkaran dengan titik di tengah.",
                ],
                "jawaban": "Lingkaran dengan 1 titik di tengah (tanpa tanda +).",
            },
            {
                "judul": "Kasus 2: Matriks Sudoku Ganda (Bentuk di Baris + Arsiran di Kolom)",
                "soal": "Pada setiap baris harus ada {Lingkaran, Segitiga, Persegi} dan pada setiap kotak harus ada 1 dari {Putih, Arsir Garis, Hitam Pekat}. Di Baris 3: Kotak 1 = Lingkaran Putih; Kotak 2 = Persegi Hitam. Kotak (3,3) wajib berbentuk:",
                "langkah": [
                    "1. Cek bentuk yang belum muncul di Baris 3: Segitiga.",
                    "2. Cek arsiran yang belum muncul di Baris 3 (Putih & Hitam sudah dipakai): Arsir Garis.",
                ],
                "jawaban": "Segitiga dengan Arsir Garis.",
            },
        ],
    },
]
