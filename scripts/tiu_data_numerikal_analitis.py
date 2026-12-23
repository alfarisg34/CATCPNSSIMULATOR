# -*- coding: utf-8 -*-
"""Data lengkap Modul TIU Bab 2 (Penalaran Numerikal & Deret) dan Bab 4 (Penalaran Analitis)."""

NUMERIKAL_ANALITIS_MODULES = [
    {
        "slug": "tiu-penalaran-numerikal",
        "title": "Penalaran Numerikal & Deret",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 2 TIU",
        "subtitle": "Strategi Hitung Mental Cepat, Deret & Tabel Aritmatika, Aljabar–Geometri, Soal Cerita, & Perbandingan Kuantitatif 2026",
        "accent": "#0284c7",
        "accent_soft": "#f0f9ff",
        "theme": "numerikal",
        "diagram_key": "numerikal",
        "intro": (
            "<strong>Penalaran Numerikal</strong> merupakan kelompok soal paling menentukan dalam TIU SKD CPNS karena mencakup "
            "berhitung cepat, deret pola bilangan/tabel, perbandingan kuantitatif (<code>P</code> vs <code>Q</code>), serta soal cerita aplikatif. "
            "Karena peserta dilarang memakai kalkulator saat CAT, kunci suksesnya adalah <strong>penyederhanaan pecahan, hafalan pecahan istimewa, "
            "taksiran angka cerdas, dan trik eliminasi opsi</strong>."
        ),
        "table_title": "Cheat Sheet Pecahan Istimewa, Kuadrat & Persentase Wajib Hafal",
        "table_headers": ["Pecahan", "Desimal", "Persen", "Kuadrat / Kubik Cepat"],
        "table_rows": [
            ["1/2 · 1/4 · 3/4", "0,5 · 0,25 · 0,75", "50% · 25% · 75%", "11²=121 · 12²=144 · 13²=169 · 14²=196"],
            ["1/3 · 2/3", "0,333 · 0,667", "33,33% · 66,67%", "15²=225 · 16²=256 · 17²=289 · 18²=324"],
            ["1/5 · 2/5 · 3/5 · 4/5", "0,2 · 0,4 · 0,6 · 0,8", "20% · 40% · 60% · 80%", "19²=361 · 21²=441 · 24²=576 · 25²=625"],
            ["1/6 · 5/6", "0,167 · 0,833", "16,67% · 83,33%", "2³=8 · 3³=27 · 4³=64 · 5³=125"],
            ["1/8 · 3/8 · 5/8 · 7/8", "0,125 · 0,375 · 0,625 · 0,875", "12,5% · 37,5% · 62,5% · 87,5%", "6³=216 · 7³=343 · 8³=512 · 9³=729"],
            ["1/9 · 1/11", "0,111... · 0,0909...", "11,11% · 9,09%", "√2≈1,41 · √3≈1,73 · π≈22/7 atau 3,14"],
        ],
        "sections": [
            (
                "Cakupan 10 Sub-Bab di Bab Penalaran Numerikal",
                [
                    ("Fondasi Hitung & Pola Klasik", "Deret Angka, Deret Huruf, Berhitung Cepat, Aljabar, Geometri, dan Soal Cerita."),
                    ("Kisi-Kisi Inti & Pola Terbaru 2024–2026", "Perbandingan Kuantitatif (KepmenPANRB No. 674/2026), Deret Aritmatika Tabel, Kesetaraan Operasi, & Pembagian Setara."),
                ],
            )
        ],
        "traps": [
            "Menghitung pembagian atau perkalian panjang secara manual penuh sebelum mengecek digit satuan dan penyederhanaan pecahan.",
            "Lupa aturan bahwa pembagian pecahan harus dibalik menjadi perkalian kebalikannya.",
        ],
        "cases": [
            {
                "judul": "Demo Trik Pecahan Istimewa — Hitung 5 Detik",
                "soal": "Hitung nilai dari 37,5% × 480 + 16,67% × 120 = ...",
                "langkah": [
                    "Ubah ke pecahan istimewa: 37,5% = 3/8 dan 16,67% = 1/6.",
                    "(3/8 × 480) + (1/6 × 120) = (3 × 60) + 20 = 180 + 20 = 200.",
                ],
                "jawaban": "200 (selesai dalam < 8 detik tanpa cakaran panjang).",
            }
        ],
    },
    {
        "slug": "tiu-num-deret-angka",
        "title": "Deret Angka",
        "level": 2,
        "badge": "Sub-Bab Numerikal · Pola Barisan",
        "subtitle": "7 Pola Utama Deret Angka CAT BKN: Bertingkat, Fibonacci, 2–3 Larik Selang-Seling, Kombinasi Operasi & Pecahan",
        "accent": "#0284c7",
        "accent_soft": "#f0f9ff",
        "theme": "numerikal",
        "intro": (
            "<strong>Deret Angka</strong> menguji kecepatan mengenali aturan perubahan dari satu suku ke suku berikutnya. "
            "Di tes CAT BKN, pola jarang hanya berjarak tambah konstan; sering muncul <strong>deret bertingkat dua/tiga, "
            "lompat dua larik (selang-seling), deret Fibonacci, serta operasi gabungan kali-tambah</strong>."
        ),
        "table_title": "Panduan Cepat Mengenali 7 Pola Deret dalam 10 Detik",
        "table_headers": ["Ciri Tampilan Barisan", "Kemungkinan Pola Utama", "Contoh & Aturan"],
        "table_rows": [
            ["Naik/turun stabil dan rapat", "Aritmatika (+b / −b) atau Geometri (×r / ÷r)", "4, 7, 10, 13, 16 → (+3 konstan)"],
            ["Naik makin tajam, selisih tidak tetap", "Aritmatika Bertingkat 2 atau 3", "2, 5, 10, 17, 26 → selisih +3, +5, +7, +9 (tingkat 2: +2)"],
            ["Angka naik–turun zig-zag", "2 Larik atau 3 Larik (Lompat-lompat)", "5, 20, 8, 17, 11, 14 → Larik ganjil +3; genap −3"],
            ["Dua angka awal kecil lalu membesar", "Fibonacci (jumlah 2 suku sebelumnya)", "1, 1, 2, 3, 5, 8, 13, 21 (atau variasi +k)"],
            ["Melonjak sangat cepat (2× lebih)", "Operasi Kombinasi (×a ± b) atau Kuadrat±k", "3, 7, 15, 31, 63 → (×2 + 1) atau selisih ×2 (+4,+8,+16,+32)"],
            ["Berisi pecahan campuran / desimal", "Samakan penyebut atau cek pembilang–penyebut terpisah", "1/2, 3/4, 5/8, 7/16 → atas +2, bawah ×2"],
            ["Terdapat pasangan angka kembar di awal", "Larik pengali ×1, ×2, ×3 atau dua larik bertumpuk", "2, 2, 4, 12, 48, ... → ×1, ×2, ×3, ×4 → 240"],
        ],
        "traps": [
            "Terpaku mencari pola 1 larik ketika barisan naik-turun zig-zag (segera cek 2 larik: suku 1–3–5 dan suku 2–4–6!).",
            "Lupa menguji apakah pola berlaku konsisten sampai suku terakhir sebelum menyimpulkan jawaban.",
        ],
        "cases": [
            {
                "judul": "Contoh 1 — Deret Bertingkat Ganjil & Fibonacci",
                "soal": "Tentukan dua suku berikutnya: 3, 5, 9, 17, 33, ...",
                "langkah": [
                    "Cek selisih tingkat 1: 5−3 = +2; 9−5 = +4; 17−9 = +8; 33−17 = +16.",
                    "Terlihat selisih selalu dikali 2 (+2, +4, +8, +16) → berikutnya +32 dan +64.",
                    "33 + 32 = 65; lalu 65 + 64 = 129.",
                ],
                "jawaban": "65 dan 129 (atau aturan setara: ×2 − 1).",
            },
            {
                "judul": "Contoh 2 — Deret Dua Larik Berlawanan Arah",
                "soal": "Lengkapi: 42, 13, 38, 17, 34, 21, ..., ...",
                "langkah": [
                    "Angka naik-turun beraturan → pisahkan 2 larik:",
                    "Larik Ganjil (suku 1, 3, 5, 7): 42 → 38 → 34 (selalu −4) → 30.",
                    "Larik Genap (suku 2, 4, 6, 8): 13 → 17 → 21 (selalu +4) → 25.",
                ],
                "jawaban": "30 dan 25.",
            },
        ],
    },
    {
        "slug": "tiu-num-deret-huruf",
        "title": "Deret Huruf",
        "level": 2,
        "badge": "Sub-Bab Numerikal · Pola Abjad",
        "subtitle": "Teknik Konversi Cepat Abjad A=1..Z=26 dengan Patokan EJOTY (5–10–15–20–25) & Pola Putar Modulo 26",
        "accent": "#0369a1",
        "accent_soft": "#f0f9ff",
        "theme": "numerikal",
        "intro": (
            "<strong>Deret Huruf</strong> pada hakikatnya adalah deret angka yang disamarkan menjadi 26 huruf alfabet (<code>A=1</code> hingga <code>Z=26</code>). "
            "Alih-alih menghitung jari dari A setiap kali mengerjakan soal, gunakan patokan 5 huruf kunci <strong>E–J–O–T–Y (5–10–15–20–25)</strong> "
            "untuk mengonversi huruf menjadi angka dalam kurang dari 1 detik!"
        ),
        "table_title": "Peta Konversi Alfabet Cepat (Anchor: E=5, J=10, O=15, T=20, Y=25)",
        "table_headers": ["Huruf", "Angka", "Huruf", "Angka", "Huruf", "Angka", "Huruf", "Angka"],
        "table_rows": [
            ["A · B · C · D", "1 · 2 · 3 · 4", "E (Anchor)", "5", "F · G · H · I", "6 · 7 · 8 · 9", "J (Anchor)", "10"],
            ["K · L · M · N", "11 · 12 · 13 · 14", "O (Anchor)", "15", "P · Q · R · S", "16 · 17 · 18 · 19", "T (Anchor)", "20"],
            ["U · V · W · X", "21 · 22 · 23 · 24", "Y (Anchor)", "25", "Z", "26", "Putar Balik", "27≡A · 0≡Z"],
        ],
        "sections": [
            (
                "3 Pola Deret Huruf yang Paling Sering Muncul",
                [
                    ("1. Pola Lompat Tetap / Bertingkat", "Ubah seluruh huruf menjadi angka lalu cek selisihnya (misal A, C, F, J, O → 1, 3, 6, 10, 15 → selisih +2, +3, +4, +5 → +6 = 21 = U)."),
                    ("2. Pola Putar Balik Melewati Z / A (Modulo 26)", "Jika hitungan melewati 26, kurangi 26 (misal Y(25) + 4 = 29 → 29 − 26 = 3 = C). Jika mundur di bawah 1, tambah 26 (misal B(2) − 4 = −2 → +26 = 24 = X)."),
                    ("3. Pola Fibonacci / Pasangan Berlawanan & Campuran", "Bisa berupa pasangan huruf cermin (A–Z, B–Y, C–X di mana jumlah indeks = 27) atau kombinasi huruf & angka."),
                ],
            )
        ],
        "traps": [
            "Salah menghitung jarak huruf karena menghitung huruf awal ikut sebagai langkah ke-1.",
            "Lupa aturan putar balik modulo 26 saat melewati huruf Z atau mundur sebelum A.",
        ],
        "cases": [
            {
                "judul": "Contoh Deret Huruf Bertingkat & Lompat Melewati Z",
                "soal": "Tentukan huruf selanjutnya: C, F, J, O, U, ...",
                "langkah": [
                    "Konversi memakai EJOTY: C=3, F=6, J=10, O=15, U=21.",
                    "Cek selisih: 3→6 (+3), 6→10 (+4), 10→15 (+5), 15→21 (+6).",
                    "Langkah berikutnya +7: 21 + 7 = 28. Karena melewati Z (26), 28 − 26 = 2 → huruf ke-2 = B.",
                ],
                "jawaban": "B.",
            }
        ],
    },
    {
        "slug": "tiu-num-berhitung-cepat",
        "title": "Berhitung Cepat",
        "level": 2,
        "badge": "Sub-Bab Numerikal · Aritmatika Dasar",
        "subtitle": "Aturan Urutan Operasi, Pecahan–Desimal–Persen, Trik Faktorisasi Kuadrat & Pembulatan Taksiran Cerdas",
        "accent": "#0284c7",
        "accent_soft": "#f0f9ff",
        "theme": "numerikal",
        "intro": (
            "<strong>Berhitung Cepat</strong> menguji ketelitian operasi hitung campuran bilangan bulat, pecahan, persentase, akar, dan pangkat tanpa kalkulator. "
            "Di tes CAT, soal berhitung jarang mengharuskan perkalian digit raksasa secara manual—hampir selalu ada sifat aljabar atau pecahan istimewa di baliknya."
        ),
        "sections": [
            (
                "4 Jurus Hitung Kilat Tanpa Kalkulator",
                [
                    ("1. Urutan Operasi (KABATAKU / PEMDAS)", "Kurung <code>( )</code> → Pangkat/Akar → Kali <code>×</code> / Bagi <code>÷</code> (kiri ke kanan) → Tambah <code>+</code> / Kurang <code>−</code>."),
                    ("2. Selisih Dua Kuadrat: a² − b² = (a − b)(a + b)", "Contoh: <code>2026² − 2024²</code> = (2026 − 2024)(2026 + 2024) = 2 × 4050 = <strong>8.100</strong> dalam 3 detik!"),
                    ("3. Sifat Distributif (Tarik Faktor Sama)", "<code>37 × 64 + 37 × 36</code> = 37 × (64 + 36) = 37 × 100 = <strong>3.700</strong>."),
                    ("4. Aproksimasi / Taksiran Cerdas", "Jika opsi jaraknya berjauhan, bulatkan bilangan desimal ke pecahan sederhana terdekat (misal <code>0,334 ≈ 1/3</code>; <code>24,9% ≈ 1/4</code>)."),
                ],
            )
        ],
        "table_title": "Aturan Tanda, Akar, & Pembagian Pecahan",
        "table_headers": ["Operasi", "Aturan / Rumus Praktis", "Contoh Singkat"],
        "table_rows": [
            ["Penjumlahan/Pengurangan Pecahan", "a/b ± c/d = (ad ± bc) / (bd) atau samakan KPK", "2/3 + 3/4 = (8 + 9)/12 = 17/12"],
            ["Pembagian Pecahan", "(a/b) ÷ (c/d) = (a/b) × (d/c)", "(5/7) ÷ (3/4) = 5/7 × 4/3 = 20/21"],
            ["Persentase Desimal", "a% dari b = b% dari a (boleh ditukar!)", "16% dari 25 = 25% dari 16 = 4"],
            ["Perkalian Koma Desimal", "Kalikan bilangan bulat lalu hitung total angka di belakang koma", "0,04 × 0,15 → 4×15=60 (4 desimal) = 0,006"],
            ["Akar Pecahan / Desimal", "√(a/b) = √a / √b (ubah 0,0064 jadi 64 × 10⁻⁴)", "√0,0064 = √64 × 10⁻² = 0,08"],
        ],
        "traps": [
            "Menjumlahkan sebelum mengalikan/membagi saat tidak ada tanda kurung.",
            "Salah menghitung jumlah angka nol desimal saat menarik akar (misal mengira √0,09 = 0,03 padahal seharusnya 0,3).",
        ],
        "cases": [
            {
                "judul": "Contoh Kombinasi Trik Tukar Persen & Selisih Kuadrat",
                "soal": "Nilai dari (45² − 35²) ÷ (20% dari 80) adalah ...",
                "langkah": [
                    "Pembilang: 45² − 35² = (45 − 35)(45 + 35) = 10 × 80 = 800.",
                    "Penyebut: 20% dari 80 = 1/5 × 80 = 16.",
                    "Bagi: 800 ÷ 16 = 50.",
                ],
                "jawaban": "50.",
            }
        ],
    },
    {
        "slug": "tiu-num-aljabar",
        "title": "Matematika Aljabar",
        "level": 2,
        "badge": "Sub-Bab Numerikal · Persamaan & Eksponen",
        "subtitle": "Persamaan Linear 1–2 Variabel, Sifat Eksponen, Bentuk Akar Bertingkat, & Identitas Kuadrat Istimewa",
        "accent": "#0369a1",
        "accent_soft": "#f0f9ff",
        "theme": "numerikal",
        "intro": (
            "<strong>Matematika Aljabar</strong> menguji manipulasi simbol variabel (<code>x, y, a, b</code>), penyederhanaan pangkat/akar, "
            "serta penyelesaian sistem persamaan linear maupun kuadrat dalam bentuk perbandingan maupun substitusi cepat."
        ),
        "table_title": "Rumus Aljabar & Eksponen yang Paling Sering Keluar",
        "table_headers": ["Topik", "Identitas / Rumus Kunci", "Contoh Penerapan"],
        "table_rows": [
            ["Kuadrat Penjumlahan", "(a + b)² = a² + 2ab + b²  ⇒  a² + b² = (a+b)² − 2ab", "Jika a+b=10 dan ab=21, maka a²+b² = 100 − 42 = 58"],
            ["Kuadrat Selisih", "(a − b)² = a² − 2ab + b²", "(x − 1/x)² = x² − 2 + 1/x²"],
            ["Sifat Pangkat", "aᵐ · aⁿ = aᵐ⁺ⁿ  |  aᵐ / aⁿ = aᵐ⁻ⁿ  |  (aᵐ)ⁿ = aᵐⁿ", "2⁵ × 4² = 2⁵ × 2⁴ = 2⁹"],
            ["Pangkat Nol & Negatif", "a⁰ = 1 (a ≠ 0)  |  a⁻ⁿ = 1 / aⁿ", "3⁻² = 1/9"],
            ["Akar dalam Akar", "√[(a + b) ± 2√(ab)] = √a ± √b (syarat a > b)", "√(8 + 2√15) = √5 + √3 (karena 5+3=8, 5×3=15)"],
            ["Pertidaksamaan", "Dikali / dibagi bilangan NEGATIF → Tanda DIBALIK!", "−2x < 6  ⇒  x > −3"],
        ],
        "traps": [
            "Lupa membalik tanda pertidaksamaan (< menjadi >) saat membagi atau mengalikan kedua ruas dengan bilangan negatif.",
            "Menganggap (a + b)² = a² + b² tanpa suku tengah +2ab.",
        ],
        "cases": [
            {
                "judul": "Contoh Aljabar Tanpa Menghitung Akar Satu-Per-Satu",
                "soal": "Jika 3x + 5y = 27 dan 2x + 4y = 20, berapakah nilai dari 5x + 9y?",
                "langkah": [
                    "Perhatikan koefisien yang ditanya: 5x + 9y. Jangan langsung eliminasi x dan y!",
                    "Coba jumlahkan kedua persamaan: (3x + 2x) + (5y + 4y) = 5x + 9y = 27 + 20 = 47!",
                ],
                "jawaban": "47 (selesai dalam 5 detik tanpa mencari x dan y!).",
            }
        ],
    },
    {
        "slug": "tiu-num-geometri",
        "title": "Matematika Geometri",
        "level": 2,
        "badge": "Sub-Bab Numerikal · Bangun Datar & Ruang",
        "subtitle": "Visualisasi Bangun Datar & Ruang, Tripel Pythagoras, Keliling–Luas–Volume, & Trik Perubahan Skala",
        "accent": "#0f766e",
        "accent_soft": "#f0fdfa",
        "theme": "numerikal",
        "diagram_key": "geometri",
        "intro": (
            "<strong>Matematika Geometri</strong> menguji penguasaan rumus keliling, luas bangun datar, serta luas permukaan dan volume bangun ruang. "
            "Dalam SKD CPNS, soal geometri sering dikemas dalam bentuk <strong>perubahan persentase ukuran</strong> (misal jari-jari diperbesar 20%) "
            "atau gabungan dua bangun datar/ruang."
        ),
        "sections": [
            (
                "3 Trik Geometri HOTS yang Sering Muncul",
                [
                    ("1. Aturan Skala Pangkat (Panjang → Luas → Volume)", "Jika semua sisi/jari-jari diperbesar <code>k</code> kali, maka: Keliling ikut <code>k</code> kali, <strong>Luas menjadi <code>k²</code> kali</strong>, dan <strong>Volume menjadi <code>k³</code> kali</strong>!"),
                    ("2. Perubahan Persentase Berturut-turut (Panjang & Lebar)", "Jika panjang persegi panjang naik +20% dan lebar turun −10%, perubahan luas = <code>1,20 × 0,90 = 1,08</code> → naik <strong>+8%</strong> (JANGAN langsung 20% − 10% = 10%!)."),
                    ("3. Tripel Pythagoras Tanpa Hitung Akar", "Hafalkan kelipatan <code>(3,4,5)</code>, <code>(5,12,13)</code>, <code>(7,24,25)</code>, dan <code>(8,15,17)</code>. Misal sisi miring 26 dan alas 10 = kelipatan 2× dari (5,12,13) → tinggi pasti 2×12 = 24!"),
                ],
            )
        ],
        "traps": [
            "Menjumlahkan persentase perubahan panjang dan lebar secara langsung saat menghitung luas (seharusnya dikalikan faktor 1±p).",
            "Tertukar antara jari-jari (r) dan diameter (d = 2r) pada rumus luas lingkaran atau tabung.",
        ],
        "cases": [
            {
                "judul": "Contoh Geometri HOTS — Perubahan Persentase & Perbandingan",
                "soal": "Sebuah taman persegi panjang diperpanjang sisi panjangnya sebesar 25% dan dikurangi lebarnya sebesar 20%. Bagaimana perubahan luas taman tersebut?",
                "langkah": [
                    "Misalkan luas awal = 100% (1,0 × 1,0).",
                    "Faktor panjang baru = 1 + 0,25 = 1,25 (= 5/4). Faktor lebar baru = 1 − 0,20 = 0,80 (= 4/5).",
                    "Luas baru = (5/4) × (4/5) = 1,00 → Luas taman TETAP / tidak berubah (0%)!",
                ],
                "jawaban": "Luas tetap sama (berubah 0%).",
            }
        ],
    },
    {
        "slug": "tiu-num-soal-cerita",
        "title": "Soal Cerita Matematika",
        "level": 2,
        "badge": "Sub-Bab Numerikal · Kisi-Kisi Inti 2026",
        "subtitle": "5 Tema Wajib: Jarak–Kecepatan (Papasan/Susul), Pekerja–Waktu, Kerja Bersama, Aritmatika Sosial, & Rata-Rata Gabungan",
        "accent": "#d97706",
        "accent_soft": "#fffbeb",
        "theme": "numerikal",
        "diagram_key": "jarak",
        "intro": (
            "<strong>Soal Cerita</strong> merupakan bagian wajib pada Kemampuan Numerik KepmenPANRB No. 674/2026. "
            "Keterampilan utamanya adalah menerjemahkan narasi kejadian sehari-hari menjadi model matematika sederhana dalam 10–15 detik."
        ),
        "table_title": "Ringkasan Rumus 5 Tema Wajib Soal Cerita SKD",
        "table_headers": ["Tema Soal", "Kunci Membedakan & Rumus", "Contoh Cepat"],
        "table_rows": [
            ["Perbandingan Senilai", "A naik → B ikut naik (A₁/B₁ = A₂/B₂)", "5 liter bensin = 60 km ⇒ 8 liter = 96 km"],
            ["Perbandingan Berbalik Nilai", "A naik → B turun (Pekerja₁ × Hari₁ = Pekerja₂ × Hari₂)", "12 pekerja selesai 10 hari ⇒ 15 pekerja = (12×10)/15 = 8 hari"],
            ["Kerja Bersama / Pipa", "1/t_total = 1/t₁ + 1/t₂  atau  t = (t₁·t₂)/(t₁+t₂)", "A butuh 6 jam, B butuh 3 jam ⇒ bersama = (6×3)/(6+3) = 2 jam"],
            ["Aritmatika Sosial", "Diskon bertingkat a% lalu b%: bayar = (1−a)(1−b)×Harga", "Diskon 50% + 20% = bayar 0,5 × 0,8 = 40% (diskon total 60%)"],
            ["Rata-Rata Gabungan", "(n₁·x̄₁ + n₂·x̄₂) / (n₁ + n₂) atau Metode Selisih", "Jika rata-rata awal 80 (4 orang) masuk 1 orang nilai 90 ⇒ +10/5 = 82"],
        ],
        "traps": [
            "Menganggap 'diskon 50% + 20%' sama dengan diskon 70% (padahal 20% dihitung dari harga setelah diskon 50%, total diskon 60%!).",
            "Memakai perbandingan senilai pada soal jumlah pekerja vs hari selesai (seharusnya BERBALIK NILAI; ingat kurangi juga hari yang sudah dikerjakan sebelum pekerja berhenti!).",
        ],
        "cases": [
            {
                "judul": "Contoh 1 — Berpapasan dengan Jam Berangkat Berbeda",
                "soal": "Kota P dan Q berjarak 275 km. Andi berangkat dari P pukul 07.00 kecepatan 50 km/jam. Budi berangkat dari Q pukul 07.30 kecepatan 40 km/jam. Pukul berapa mereka berpapasan?",
                "langkah": [
                    "Samakan jam berangkat di 07.30: Andi sudah jalan 0,5 jam × 50 = 25 km.",
                    "Sisa jarak pukul 07.30 = 275 − 25 = 250 km.",
                    "Waktu papasan = 250 / (50 + 40) = 250 / 90 = 2 jam 46 menit 40 detik → 07.30 + 2j 46m 40d = 10.16.40.",
                ],
                "jawaban": "10.16 WIB lebih 40 detik.",
            },
            {
                "judul": "Contoh 2 — Proyek Berhenti di Tengah Jalan (Berbalik Nilai)",
                "soal": "Suatu pekerjaan direncanakan selesai oleh 20 pekerja dalam 30 hari. Setelah bekerja 6 hari, pekerjaan terhenti 4 hari. Berapa tambahan pekerja agar tepat waktu?",
                "langkah": [
                    "Sisa target normal jika tetap: 30 − 6 = 24 hari untuk 20 pekerja.",
                    "Karena libur 4 hari, sisa hari tinggal: 24 − 4 = 20 hari.",
                    "Pekerja dibutuhkan = (20 × 24) / 20 = 24 pekerja → Tambahan = 24 − 20 = 4 orang!",
                ],
                "jawaban": "4 pekerja tambahan.",
            },
        ],
    },
    {
        "slug": "tiu-num-perbandingan-kuantitatif",
        "title": "Perbandingan Kuantitatif",
        "level": 2,
        "badge": "Sub-Bab Numerikal · Kisi-Kisi Inti Baru 2026",
        "subtitle": "Membandingkan Hubungan Nilai P dan Q, Jebakan Akar Kuadrat & Pecahan (0 &lt; x &lt; 1), serta Analisis Kecukupan Data",
        "accent": "#1e40af",
        "accent_soft": "#eff6ff",
        "theme": "numerikal",
        "intro": (
            "<strong>Perbandingan Kuantitatif</strong> merupakan subtes resmi pada Lampiran I KepmenPANRB No. 674 Tahun 2026. "
            "Peserta disajikan dua besaran (<code>P</code> dan <code>Q</code>, atau <code>X</code> dan <code>Y</code>) lalu diminta menentukan hubungannya "
            "berdasarkan 5 opsi baku BKN: (A) <code>P &gt; Q</code>, (B) <code>P &lt; Q</code>, (C) <code>P = Q</code>, "
            "(D) Hubungan lain seperti <code>2P = 3Q</code>, atau (E) <strong>Informasi yang diberikan tidak cukup untuk memutuskan salah satu pilihan</strong>."
        ),
        "table_title": "4 Jebakan Klasik P vs Q yang Wajib Diwaspadai",
        "table_headers": ["Bentuk Soal", "Asumsi Keliru Peserta", "Realita Matematika yang Benar"],
        "table_rows": [
            ["Diketahui x² = 25, P = x, Q = 5", "Langsung menganggap x = 5 ⇒ P = Q", "x bisa +5 atau −5! Jika x=5 (P=Q), jika x=−5 (P &lt; Q) ⇒ Tidak dapat ditentukan!"],
            ["Diketahui 0 < x < 1, P = x², Q = x", "Mengira pangkat dua selalu makin besar", "Untuk pecahan (misal x=1/2): x²=1/4 < 1/2 ⇒ P < Q!"],
            ["Diketahui a > b, P = −2a, Q = −2b", "Tetap mengira P > Q karena a > b", "Dikali negatif tanda berbalik: −2a < −2b ⇒ P < Q!"],
            ["Dua variabel beda skala: P = x + y, Q = 10", "Memilih P > Q saat baru tahu x > 4", "Tanpa batas bawah/atas nilai y, hasil x + y bisa <10, =10, atau >10 ⇒ Tidak cukup!"],
        ],
        "sections": [
            (
                "Trik Uji Cepat Tanpa Menghitung Penuh",
                [
                    ("1. Uji 3 Titik Sampel (Untuk Pertidaksamaan)", "Jika variabel punya rentang bebas, uji selalu dengan angka <strong>negatif, nol/pecahan, dan positif</strong>. Begitu ditemukan dua sampel yang memberi arah berbeda (satu <code>&gt;</code>, satu <code>&lt;</code>), langsung pilih <strong>Informasi tidak cukup / Tidak dapat ditentukan</strong>!"),
                    ("2. Sederhanakan Dua Sisi Seperti Timbangan", "Jika <code>P = 3/7 × 420</code> dan <code>Q = 180</code>, langsung coret/bandingkan rasio kedua sisi tanpa mengalikan besar-besaran."),
                ],
            )
        ],
        "traps": [
            "Terburu-buru mengambil akar kuadrat √25 = 5 saja pada persamaan kuadrat x² = 25 tanpa mengingat akar negatif x = −5.",
            "Menghitung nilai penuh ketika membandingkan dua bentuk faktor yang bisa langsung disederhanakan silang.",
        ],
        "cases": [
            {
                "judul": "Contoh 1 — Uji Rentang Variabel Pecahan & Negatif",
                "soal": "Diketahui −2 < x < 2 dan x ≠ 0. Jika P = x³ dan Q = x², hubungan yang tepat antara P dan Q adalah...",
                "langkah": [
                    "Uji x = 1/2 (positif pecahan): P = 1/8, Q = 1/4 → P < Q.",
                    "Uji x = −1 (negatif): P = −1, Q = 1 → P < Q.",
                    "Uji x = 3/2 (= 1,5): P = 27/8 = 3,375, Q = 9/4 = 2,25 → P > Q!",
                    "Karena bisa P < Q maupun P > Q, maka hubungan tidak dapat ditentukan!",
                ],
                "jawaban": "E. Informasi yang diberikan tidak cukup untuk menentukan hubungan P dan Q.",
            }
        ],
    },
    {
        "slug": "tiu-penalaran-analitis",
        "title": "Penalaran Analitis",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 4 TIU",
        "subtitle": "Memetakan Syarat Kompleks ke Garis Urutan, Kotak Slot, Meja Bundar, dan Tabel Matriks ✓/✗",
        "accent": "#b45309",
        "accent_soft": "#fffbeb",
        "theme": "analitis",
        "diagram_key": "analitis",
        "intro": (
            "<strong>Penalaran Analitis</strong> mengukur kemampuan mengurai informasi kompleks, memetakan struktur relasi "
            "antarvariabel, serta menyusun atau mengevaluasi kombinasi keputusan yang sah berdasarkan seperangkat syarat. "
            "Kesalahan paling umum peserta ialah mencoba menghafal syarat di kepala—padahal mengubah teks menjadi simbol/bagan buram langsung menghemat separuh waktu."
        ),
        "sections": [
            (
                "Prosedur Baku 3 Langkah Menaklukkan Soal Analitis",
                [
                    ("1. Ubah Semua Kalimat Menjadi Notasi Simbol", "Jangan menulis kalimat ulang! Gunakan <code>A &gt; B</code>, <code>[A, B]</code> (berdampingan), atau <code>A ⇒ ~B</code>."),
                    ("2. Mulai dari Syarat Paling Mengikat (Anchor)", "Cari syarat posisi pasti (misal 'C duduk di kursi nomor 3' atau 'Rina tidak pernah di urutan terakhir') sebelum syarat bebas."),
                    ("3. Cek Eliminasi Opsi Secara Langsung", "Banyak soal analitis meminta 'Mana susunan yang BENAR?' atau 'Mana yang PASTI SALAH?' — cukup uji tiap opsi terhadap daftar syarat satu per satu!"),
                ],
            )
        ],
        "traps": [
            "Menghafalkan semua syarat di kepala tanpa menulis simbol pertidaksamaan atau slot di kertas buram.",
            "Tertukar antara 'A tepat di depan B' (bersebelahan langsung) dan 'A di depan B' (boleh ada orang di antaranya).",
        ],
        "cases": [
            {
                "judul": "Strategi Eliminasi Opsi untuk Soal Memilih Urutan yang Valid",
                "soal": "Jika soal menyajikan 5 opsi urutan lengkap (misal A-B-C-D-E), haruskah kita menyusun seluruh kemungkinan dari nol?",
                "langkah": [
                    "TIDAK PERLU! Untuk soal bertipe 'Urutan yang memenuhi syarat adalah...', langsung jadikan 3–4 syarat pada soal sebagai FILTER terhadap opsi A sampai E.",
                    "Syarat 1 biasanya langsung mencoret 2 opsi; Syarat 2 mencoret 2 opsi lagi → tersisa 1 jawaban sah dalam 15 detik!",
                ],
                "jawaban": "Gunakan syarat soal sebagai filter langsung pada 5 opsi jawaban.",
            }
        ],
    },
    {
        "slug": "tiu-analitis-kualitas",
        "title": "Analitis: Urutan Kualitas",
        "level": 2,
        "badge": "Sub-Bab Analitis · Peringkat & Skor",
        "subtitle": "Memetakan Peringkat Nilai, Kepandaian, Kecepatan Kerja, dan Urutan Prioritas dengan Garis Pertidaksamaan",
        "accent": "#b45309",
        "accent_soft": "#fffbeb",
        "theme": "analitis",
        "intro": (
            "<strong>Urutan Kualitas</strong> menguji pemeringkatan objek/peserta berdasarkan sifat kualitatif atau skor "
            "seperti kepandaian, keahlian, keindahan, nilai ujian, atau kecepatan penyelesaian tugas (<em>lebih cepat / lebih baik / juara</em>)."
        ),
        "sections": [
            (
                "Aturan Simbolisasi Urutan Kualitas",
                [
                    ("Tetapkan Satu Arah Konsisten (Kiri = Terbaik)", "Selalu gunakan tanda <code>&gt;</code> untuk berarti 'lebih baik / lebih dulu selesai / lebih tinggi nilainya'. Ubah 'C lebih lambat dari B' langsung menjadi <code>B &gt; C</code> agar semua panah menghadap satu arah!"),
                    ("Pisahkan Jalur Cabang yang Belum Terhubung", "Jika diketahui <code>A &gt; B</code> dan <code>C &gt; D</code> tanpa info kaitan A dengan C, gambar di dua baris berbeda agar tidak mengasumsikan urutan yang tidak pasti."),
                ],
            )
        ],
        "traps": [
            "Menganggap dua variabel yang sama-sama di bawah A (misal A > B dan A > C) sudah pasti urutannya B > C.",
            "Terkecoh kata 'tidak lebih baik' (artinya bisa lebih buruk ATAU sama dengan, yakni ≤).",
        ],
        "cases": [
            {
                "judul": "Contoh Soal Analitis Urutan Kualitas Penyelesaian Tugas",
                "soal": "Dalam ujian CAT: D selesai sebelum C; A selesai sebelum D; C selesai sebelum B; dan B selesai sebelum A? Tunggu—cek syarat: D sebelum C, A sebelum D, dan B sebelum A. Urutan selesai dari yang pertama adalah...",
                "langkah": [
                    "Terjemahkan satu arah ('selesai lebih dulu' = >): D > C ; A > D ; B > A.",
                    "Rangkai rantai tunggalnya: B > A > D > C.",
                    "Maka yang pertama selesai adalah B, lalu A, D, dan terakhir C.",
                ],
                "jawaban": "B – A – D – C.",
            }
        ],
    },
    {
        "slug": "tiu-analitis-kuantitas",
        "title": "Analitis: Urutan Kuantitas",
        "level": 2,
        "badge": "Sub-Bab Analitis · Angka & Rentang",
        "subtitle": "Menyusun Urutan Usia, Tinggi Badan, Berat, Harga, & Selisih Kuantitatif Menggunakan Garis Bilangan",
        "accent": "#d97706",
        "accent_soft": "#fffbeb",
        "theme": "analitis",
        "intro": (
            "<strong>Urutan Kuantitas</strong> melibatkan perbandingan besaran terukur seperti usia, tinggi badan, berat, jarak, dan biaya. "
            "Selain urutan relatif (<code>&gt;</code>), soal HOTS sering menyisipkan <strong>selisih angka spesifik</strong> (misal '3 tahun lebih tua' atau 'dua kali berat')."
        ),
        "sections": [
            (
                "Teknik Garis Bilangan & Nilai Acuan",
                [
                    ("1. Gunakan Angka Pemisalan Sederhana", "Jika tidak ada angka mutlak dan semua syarat berupa selisih relatif (misal 'X lebih tinggi 5 cm dari Y, Z lebih pendek 3 cm dari Y'), tetapkan saja <code>Y = 100</code>, lalu hitung <code>X = 105</code> dan <code>Z = 97</code>!"),
                    ("2. Cek Kalimat Negatif Pembatas", "'Paling sedikit 2 tahun lebih tua dari...' berarti selisih <code>≥ 2</code>, bukan tepat 2."),
                ],
            )
        ],
        "traps": [
            "Salah menyimpulkan selisih ekstrem karena melupakan batas minimum/maksimum syarat lain.",
            "Tertukar antara 'lebih muda' (usia lebih kecil, tahun lahir lebih besar!) dan 'lebih tua'.",
        ],
        "cases": [
            {
                "judul": "Contoh Soal Kuantitas Usia dengan Selisih Angka",
                "soal": "Usia Rina 4 tahun lebih tua dari Sinta. Sinta 2 tahun lebih muda dari Tono. Budi 3 tahun lebih tua dari Rina. Siapakah yang termuda dan berapa selisihnya dengan yang tertua?",
                "langkah": [
                    "Misalkan usia Sinta = 20 tahun.",
                    "Rina = 20 + 4 = 24. Tono = 20 + 2 = 22. Budi = 24 + 3 = 27.",
                    "Urutan tertua → termuda: Budi (27) > Rina (24) > Tono (22) > Sinta (20).",
                    "Selisih tertua & termuda = 27 − 20 = 7 tahun.",
                ],
                "jawaban": "Sinta termuda, selisih dengan Budi (tertua) adalah 7 tahun.",
            }
        ],
    },
    {
        "slug": "tiu-analitis-kombinatorik",
        "title": "Analitis: Kombinatorik Posisi & Jadwal",
        "level": 2,
        "badge": "Sub-Bab Analitis · Meja Bundar & Jadwal",
        "subtitle": "Posisi Duduk Sebaris, Meja Bundar/Berhadapan, Penjadwalan Antrean, & Pemilihan Anggota Bersyarat",
        "accent": "#b45309",
        "accent_soft": "#fffbeb",
        "theme": "analitis",
        "intro": (
            "<strong>Kombinatorik Analitis</strong> merupakan jenis soal analitis paling sering muncul dalam SKD CPNS terbaru: "
            "mengatur posisi duduk (lurus atau <strong>meja melingkar</strong>), menyusun jadwal piket/presentasi, atau memilih formasi tim berdasarkan batasan ketat."
        ),
        "sections": [
            (
                "3 Aturan Khusus Posisi Duduk Melingkar & Berhadapan",
                [
                    ("1. Gunakan Jam sebagai Arah Meja Bundar", "Pada meja bundar beranggotakan 6 atau 8 orang, selalu gambarkan lingkaran dengan posisi pukul 12, 2, 4, 6, 8, 10 (atau N, E, S, W). Dua kursi saling <strong>berhadapan</strong> selalu berjarak N/2 langkah!"),
                    ("2. Arah 'Kiri' vs 'Kanan' Menghadap Meja", "Untuk orang yang duduk menghadap pusat meja: 'Di sebelah KANAN A' berarti bergerak <strong>berlawanan arah jarum jam (CCW)</strong> dari titik A; 'Di sebelah KIRI A' bergerak <strong>searah jarum jam (CW)</strong>!"),
                    ("3. Blok Kursi Berdampingan", "Jika syarat menyebut 'P dan Q selalu duduk bersebelahan', ikat keduanya sebagai satu blok <code>[P|Q]</code> (ingat urutannya bisa P–Q atau Q–P!)."),
                ],
            )
        ],
        "traps": [
            "Terbalik menentukan 'kanan' dan 'kiri' orang yang duduk di sisi atas meja (menghadap ke bawah/dalam meja).",
            "Lupa memperhitungkan dua kemungkinan urutan untuk pasangan yang berdampingan ([A,B] atau [B,A]).",
        ],
        "cases": [
            {
                "judul": "Contoh HOTS Meja Bundar 6 Kursi",
                "soal": "A, B, C, D, E, F duduk mengelilingi meja bundar (menghadap ke dalam). A berhadapan dengan D. B di antara A dan C. F tepat di sebelah kiri A, dan C berhadapan dengan F. Di manakah E duduk?",
                "langkah": [
                    "Tempatkan A di posisi bawah (pukul 6). Karena A berhadapan D, maka D di atas (pukul 12).",
                    "F tepat di kiri A (bagi orang di pukul 6 menghadap ke dalam, kiri = arah jarum jam → pukul 8). Maka C (hadapan F) ada di pukul 2!",
                    "B di antara A (6) dan C (2) → B di pukul 4. Tersisa satu kursi kosong yaitu pukul 10 (antara F dan D) → ditempati E!",
                ],
                "jawaban": "E duduk di antara D dan F (berhadapan dengan B).",
            }
        ],
    },
    {
        "slug": "tiu-analitis-implikasi",
        "title": "Analitis: Hubungan Antarsyarat (Implikasi)",
        "level": 2,
        "badge": "Sub-Bab Analitis · Syarat Bersyarat",
        "subtitle": "Memecahkan Aturan Bersyarat (Jika–Maka, Kecuali Jika, Paling Banyak) Memakai Matriks Kemungkinan",
        "accent": "#92400e",
        "accent_soft": "#fffbeb",
        "theme": "analitis",
        "intro": (
            "<strong>Analitis Implikasi</strong> menguji pemetaan aturan bersyarat seperti jadwal kuliah/proyek, syarat kelulusan seleksi, "
            "dan kombinasi anggota yang boleh/tidak boleh muncul bersamaan. Satu kesalahan membaca kata <em>'hanya jika'</em> atau <em>'tidak keduanya'</em> "
            "akan menggeser seluruh kombinasi."
        ),
        "table_title": "Kamus Terjemahan Kalimat Syarat ke Logika Praktis",
        "table_headers": ["Kalimat Syarat dalam Soal", "Arti Logis", "Tindakan Pengujian"],
        "table_rows": [
            ["Jika A dipilih, maka B harus dipilih", "A ⇒ B", "Jika A ada namun B tidak ada → GUGUR! (Jika A tidak ada, B bebas)"],
            ["Jika A dipilih, maka B tidak boleh dipilih", "A ⇒ ~B", "A dan B TIDAK BOLEH muncul bersamaan di satu tim"],
            ["A dipilih HANYA JIKA B dipilih", "A ⇒ B", "Sama dengan 'Jika A maka B' (B syarat perlu untuk A)"],
            ["Minimal / Paling sedikit 2 dari {P, Q, R}", "Jumlah ≥ 2", "Boleh 2 atau 3, tetapi jika hanya 0 atau 1 → GUGUR"],
            ["Tepat salah satu dari A atau B", "A ⊕ B (XOR)", "Wajib ada 1 saja; ada 2 atau 0 keduanya → GUGUR"],
        ],
        "traps": [
            "Mengira 'Jika A maka B' melarang B dipilih sendirian tanpa A (padahal B boleh dipilih saat A tidak dipilih!).",
            "Melewatkan aturan berantai (A memicu B, lalu B melarang C → jadi memilih A otomatis melarang C).",
        ],
        "cases": [
            {
                "judul": "Contoh Pemilihan Tim Proyek Bersyarat Berantai",
                "soal": "Sebuah tim beranggotakan 3 orang dipilih dari {A, B, C, D, E}. Syarat: (1) Jika A masuk, B juga harus masuk. (2) B dan D tidak boleh satu tim. (3) Jika E masuk, C tidak masuk. Manakah kombinasi tim yang VALID jika A terpilih?",
                "langkah": [
                    "A terpilih → menurut Syarat (1), B WAJIB ikut → sementara {A, B, ...}.",
                    "Karena B ikut → menurut Syarat (2), D GUGUR tidak boleh masuk.",
                    "Sisa kandidat untuk kursi ke-3 hanyalah C atau E → sehingga tim yang valid adalah {A, B, C} atau {A, B, E}!",
                ],
                "jawaban": "Kombinasi sah apabila A masuk hanyalah {A, B, C} atau {A, B, E}.",
            }
        ],
    },
]
