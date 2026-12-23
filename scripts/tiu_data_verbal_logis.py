# -*- coding: utf-8 -*-
"""Data lengkap Modul TIU Bab 1 (Penalaran Verbal) dan Bab 3 (Penalaran Logis)."""

VERBAL_LOGIS_MODULES = [
    {
        "slug": "tiu-penalaran-verbal",
        "title": "Penalaran Verbal",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 1 TIU",
        "subtitle": "Fondasi Kosakata KBBI, Analogi Hubungan Kata/Kalimat, Pemahaman Bacaan, dan Penalaran Induktif KepmenPANRB No. 674/2026",
        "accent": "#1e40af",
        "accent_soft": "#eff6ff",
        "theme": "verbal",
        "diagram_key": "verbal",
        "intro": (
            "<strong>Penalaran Verbal</strong> mengukur kemampuan peserta memahami informasi tertulis secara akurat, "
            "menemukan kesepadanan hubungan kata atau konsep, membedakan fakta dan opini, serta menarik kesimpulan probabilistik "
            "dari data teks tanpa terjebak asumsi luar. Pada SKD CPNS 2026 (35 soal TIU, PG Umum ≥ 80), subtes Verbal menjadi lumbung "
            "poin tercepat karena tidak membutuhkan perhitungan panjang apabila konsep relasinya dikuasai."
        ),
        "sections": [
            (
                "Daftar Sub-Bab & Pemetaan Kisi-Kisi Resmi 2026",
                [
                    ("1. Sinonim (Pengayaan KBBI)", "Memperkaya perbendaharaan kata serapan & ilmiah untuk mempercepat pembacaan soal bacaan dan analogi."),
                    ("2. Antonim (Pengayaan KBBI)", "Melatih kepekaan makna berlawanan agar kebal terhadap pengecoh bermakna sama/mirip."),
                    ("3. Analogi (Kisi-Kisi Inti)", "Menghubungkan padanan relasi antarkata atau antarkalimat dengan Jembatan Kalimat searah."),
                    ("4. Pengelompokan Kata (Pengayaan)", "Melatih klasifikasi kategori semantik dan mendeteksi kata asing di luar kelompok."),
                    ("5. Pemahaman Bacaan (Fondasi Literasi)", "Menentukan gagasan utama, fakta vs opini, ringkasan, dan kesimpulan teks panjang."),
                    ("6. Penalaran Induktif (Kisi-Kisi Inti Baru 2026)", "Merumuskan generalisasi, kausalitas, dan prediksi paling berpeluang benar dari fakta/data empiris."),
                ],
            )
        ],
        "traps": [
            "Mengandalkan asumsi pribadi di luar isi teks bacaan atau premis.",
            "Membalik arah hubungan pada soal Analogi (misal 'Alat → Pekerja' dibalas 'Pekerja → Alat').",
            "Memilih kata dengan kesimpulan mutlak ('semua', 'pasti', 'selalu') pada soal Penalaran Induktif.",
        ],
        "cases": [
            {
                "judul": "Strategi Manajemen Waktu Verbal (Target ≤ 40 Detik / Soal)",
                "soal": "Pada soal bacaan atau induktif dengan paragraf panjang, urutan membaca yang paling hemat waktu adalah:",
                "langkah": [
                    "1. Baca kalimat pertanyaan di akhir soal terlebih dahulu (cari tahu apa yang ditanya: ide pokok, kelemahan argumen, atau kesimpulan paling berpeluang).",
                    "2. Lakukan scanning kalimat pertama & terakhir paragraf, atau data angka/tren yang muncul.",
                    "3. Eliminasi opsi yang mengandung kata mutlak ekstrem atau informasi baru di luar teks.",
                ],
                "jawaban": "Selalu baca pertanyaan sebelum paragraf untuk memotong waktu baca hingga 40%.",
            }
        ],
    },
    {
        "slug": "tiu-verbal-sinonim",
        "title": "Sinonim (Persamaan Kata)",
        "level": 2,
        "badge": "Sub-Bab Verbal · Pengayaan Kosakata",
        "subtitle": "Teknik Menebak Makna Kata Serapan & Ilmiah KBBI serta Daftar Kosakata Langganan SKD CPNS",
        "accent": "#1e40af",
        "accent_soft": "#eff6ff",
        "theme": "verbal",
        "intro": (
            "<strong>Sinonim</strong> adalah bentuk bahasa yang maknanya mirip atau sama dengan bentuk bahasa lain (persamaan kata). "
            "Meskipun KepmenPANRB terbaru menggabungkan pengujian kosakata ke dalam Analogi dan Bacaan, penguasaan kosakata serapan KBBI tetap vital "
            "agar Anda tidak gagal paham saat membaca istilah baku dalam soal SKD maupun bacaan birokrasi."
        ),
        "sections": [
            (
                "3 Teknik Menebak Sinonim Kata Asing Tanpa Menghafal Kamus",
                [
                    ("1. Cek Akar Kata Serapan (Latin/Yunani/Inggris)", "Contoh: <em>eklektik</em> (pilih-pilih), <em>evokasi</em> (penggugah rasa), <em>rabat</em> (potongan harga), <em>dikotomi</em> (dua kutub berlawanan)."),
                    ("2. Uji Substitusi Kalimat", "Masukkan kata soal ke kalimat sederhana (misal 'kebijakan itu bersifat <em>temporer</em>') lalu uji tiap opsi menggantikan posisi tersebut."),
                    ("3. Waspadai Jebakan Bunyi Mirip & Antonim", "Pembuat soal kerap menyelipkan lawan kata atau kata mirip bunyi (misal <em>kognisi</em> vs <em>konjungsi</em>, atau <em>skeptis</em> vs <em>optimis</em>)."),
                ],
            )
        ],
        "table_title": "Daftar Kosakata Sinonim Langganan Tes CPNS (Terkoreksi KBBI)",
        "table_headers": ["Kata Baku", "Padanan Sinonim", "Kata Baku", "Padanan Sinonim"],
        "table_rows": [
            ["Abolisi", "Penghapusan (hukuman)", "Eklektik", "Pilih-pilih / terbaik dari berbagai sumber"],
            ["Afirmasi", "Penegasan / Penguatan", "Elusif", "Sulit dipahami / sukar ditangkap"],
            ["Akselerasi", "Percepatan", "Empiris", "Berdasarkan pengalaman / observasi"],
            ["Ambigu", "Bermakna ganda / kabur", "Eskalasi", "Peningkatan / perluasan"],
            ["Anomali", "Penyimpangan / keanehan", "Evokasi", "Penggugah rasa"],
            ["Artifisial", "Buatan / tiruan", "Fluktuasi", "Ketidaktetapan / gejolak naik-turun"],
            ["Baku", "Standar / utama", "Hegemoni", "Dominasi / kepemimpinan pengaruh"],
            ["Bonafide", "Dapat dipercaya", "Implisit", "Tersirat / terkandung di dalam"],
            ["Delik", "Tindak pidana / pelanggaran", "Insinuasi", "Sindiran tersembunyi"],
            ["Disparitas", "Kesenjangan / perbedaan", "Kredibel", "Dapat dipercaya / sahih"],
            ["Egaliter", "Sederajat / sama derajat", "Militan", "Bersemangat tinggi / penuh gairah"],
            ["Niscaya", "Pasti / tidak boleh tidak", "Tentatif", "Belum pasti / masih dapat berubah"],
        ],
        "traps": [
            "Terkecoh kata berbunyi mirip (misal memilih 'peduli/cantik' tanpa mengecek konteks ungkapan 'tak mengindahkan' = mempedulikan).",
            "Memilih lawan kata karena terburu-buru (ingat soal Sinonim meminta MAKNA SAMA).",
        ],
        "cases": [
            {
                "judul": "Contoh Bedah Soal Sinonim — Kata Serapan & Pengecoh Antonim",
                "soal": "Sinonim kata DISPARITAS adalah ... (A) Kesamaan (B) Kesenjangan (C) Keadilan (D) Keseimbangan (E) Kedekatan",
                "langkah": [
                    "Identifikasi akar kata Inggris 'disparity' → ketidaksetaraan / jarak perbedaan yang mencolok.",
                    "Opsi A, C, D, E justru bermakna setara/dekat (antonim!). Maka jawaban tepat adalah B (Kesenjangan).",
                ],
                "jawaban": "B. Kesenjangan",
            }
        ],
    },
    {
        "slug": "tiu-verbal-antonim",
        "title": "Antonim (Lawan Kata)",
        "level": 2,
        "badge": "Sub-Bab Verbal · Pengayaan Kosakata",
        "subtitle": "Klasifikasi Antonim Mutlak–Bergradasi, Strategi Anti-Pengecoh Sinonim, dan Daftar Pasangan Kata SKD",
        "accent": "#2563eb",
        "accent_soft": "#eff6ff",
        "theme": "verbal",
        "intro": (
            "<strong>Antonim</strong> adalah hubungan dua kata yang menyatakan makna berlawanan atau bertentangan secara semantik. "
            "Dalam ujian, kesulitan utama antonim bukanlah mencari kata asingnya, melainkan jebakan psikologis di mana opsi A–B sengaja diisi sinonimnya agar peserta yang kurang fokus langsung mengklik."
        ),
        "sections": [
            (
                "4 Jenis Antonim & Kaidah Konsistensi Kelas Kata",
                [
                    ("1. Antonim Mutlak (Biner)", "Tidak ada tingkatan antara keduanya: Hidup ↔ Mati, Hadir ↔ Absen, Tunggal ↔ Jamak."),
                    ("2. Antonim Bergradasi", "Memiliki spektrum tingkat: Kaya ↔ Miskin, Besar ↔ Kecil, Tinggi ↔ Rendah, Panas ↔ Dingin."),
                    ("3. Antonim Relasional", "Saling melengkapi arah peran: Menjual ↔ Membeli, Guru ↔ Murid, Kreditor ↔ Debitor."),
                    ("4. Konsistensi Kelas Kata", "Jika kata soal berupa Kata Sifat (adjektiva), utamakan jawaban Kata Sifat (misal <em>Sporadis</em> ↔ <em>Sering/Teratur</em>, bukan kata benda)."),
                ],
            )
        ],
        "table_title": "Pasangan Antonim Penting dalam Tes Intelegensia Umum",
        "table_headers": ["Kata Soal", "Lawan Kata (Antonim)", "Kata Soal", "Lawan Kata (Antonim)"],
        "table_rows": [
            ["Absurd", "Masuk akal / Rasional", "Konkaf (Cekung)", "Konveks (Cembung)"],
            ["Amatir", "Profesional / Pakar", "Mandiri", "Dependen / Bergantung"],
            ["Antipati", "Simpati", "Monoton", "Bervariasi / Dinamis"],
            ["Autentik", "Palsu / Tiruan", "Nomaden", "Menetap / Sedenter"],
            ["Defisit", "Surplus", "Otentik", "Fiktif / Palsu"],
            ["Destruktif", "Konstruktif", "Progresif", "Regresif / Konservatif"],
            ["Ekspansi", "Kontraksi / Penyusutan", "Sekuler", "Keagamaan / Religius"],
            ["Ephemeral", "Kekal / Abadi", "Skeptis", "Yakin / Optimis"],
            ["Heterogen", "Homogen", "Sporadis", "Sering / Kontinu"],
            ["Inklusif", "Eksklusif", "Stagnan", "Dinamis / Berkembang"],
        ],
        "traps": [
            "Langsung memilih arti katanya (sinonim) di opsi A karena lupa bahwa soal bertanda '><' atau 'Antonim'.",
            "Terkecoh prefiks mirip (misal <em>imigrasi</em> vs <em>emigrasi</em>, <em>induksi</em> vs <em>deduksi</em>).",
        ],
        "cases": [
            {
                "judul": "Contoh Bedah Soal Antonim — Jebakan Sinonim di Opsi Awal",
                "soal": "Lawan kata SPORADIS adalah ... (A) Jarang (B) Terkadang (C) Menyebar (D) Kerap / Berkesinambungan (E) Terpisah",
                "langkah": [
                    "Cek makna SPORADIS = terjadi kadang-kadang, jarang, atau tidak tentu waktunya (opsi A, B, C, E adalah makna dekat/sinonim!).",
                    "Karena diminta ANTONIM, pilih kebalikan dari jarang/terputus yaitu kerap / berkesinambungan (D).",
                ],
                "jawaban": "D. Kerap / Berkesinambungan",
            }
        ],
    },
    {
        "slug": "tiu-verbal-analogi",
        "title": "Analogi (Padanan Hubungan)",
        "level": 2,
        "badge": "Sub-Bab Verbal · Kisi-Kisi Inti 2026",
        "subtitle": "Teknik Jembatan Kalimat Searah, 9 Pola Hubungan Kata, hingga Analogi Kalimat Utuh SKD Terbaru",
        "accent": "#0284c7",
        "accent_soft": "#f0f9ff",
        "theme": "verbal",
        "intro": (
            "<strong>Analogi</strong> merupakan salah satu tulang punggung Kemampuan Verbal dalam kisi-kisi resmi CPNS terbaru. "
            "Peserta tidak cukup mengenal arti kata, melainkan wajib menemukan <strong>kesamaan pola hubungan</strong> antara pasangan kata/kalimat pertama dan pasangan kedua—baik dalam format <code>A : B = C : D</code> maupun format terbaru <strong>analogi kalimat setara</strong>."
        ),
        "sections": [
            (
                "3 Aturan Emas Jembatan Kalimat (Bridge Sentence)",
                [
                    ("1. Buat Kalimat Penghubung Spesifik", "Untuk pasangan <code>KULIT : SISIK</code>, buat kalimat: '<em>Kulit tubuh reptil/ikan ditutupi oleh...</em>' atau cari jenis relasi: '<em>Penutup luar ikan/ular adalah sisik, sedangkan penutup luar burung adalah bulu</em>'."),
                    ("2. Jaga Arah Hubungan (Kiri → Kanan)", "Jika ruas kiri adalah <code>[Alat] : [Profesi]</code> (<code>STETOSKOP : DOKTER</code>), maka ruas kanan HARUS <code>[Alat] : [Profesi]</code> (<code>PALU HAKIM : HAKIM</code>), BUKAN terbalik!"),
                    ("3. Samakan Kelas Kata & Derajat", "Perhatikan jika ada 2 opsi berelasi sama; persempit kalimat jembatan hingga tersisa 1 jawaban paling persis."),
                ],
            )
        ],
        "table_title": "9 Pola Hubungan Analogi yang Paling Sering Keluar",
        "table_headers": ["Jenis Hubungan", "Contoh Pasangan Setara", "Kalimat Jembatan"],
        "table_rows": [
            ["Sebab → Akibat", "Kuman : Penyakit = Api : Kebakaran", "X menimbulkan/menyebabkan Y"],
            ["Alat → Fungsi/Pengguna", "Kompas : Arah = Termometer : Suhu", "X digunakan untuk mengukur/menentukan Y"],
            ["Bagian → Keseluruhan", "Bait : Puisi = Pasal : Undang-Undang", "X adalah unit penyusun Y"],
            ["Bahan Baku → Produk", "Gandum : Roti = Kedelai : Tempe", "X diolah menjadi Y"],
            ["Derajat / Intensitas", "Dingin : Beku = Panas : Mendidih", "Y adalah tingkat ekstrem dari X"],
            ["Pelaku → Karya/Tempat", "Arsitek : Rancangan = Apoteker : Obat", "X menghasilkan/meracik Y"],
            ["Karakteristik / Sifat", "Es : Dingin = Gurun : Kering", "X memiliki ciri khas mutlak Y"],
            ["Urutan / Tahapan", "Benih : Tunas = Rencana : Realisasi", "Setelah tahap X berlanjut ke Y"],
            ["Pencegahan / Penawar", "Vaksin : Wabah = Payung : Hujan", "X melindungi dari Y"],
        ],
        "traps": [
            "Terbalik posisi ruas kanan (misal 'KAYU : MEJA' dipasangkan dengan 'ROTI : GANDUM').",
            "Memilih hubungan yang sekadar satu tema tetapi tidak identik logikanya (misal 'DOKTER : RUMAH SAKIT' disamakan dengan 'MURID : BUKU').",
        ],
        "cases": [
            {
                "judul": "Contoh Analogi Format Kalimat Terbaru SKD 2025–2026",
                "soal": "Kalimat acuan: 'Nelayan menggunakan jaring untuk menangkap ikan di laut.' Hubungan setara terdapat pada kalimat...",
                "langkah": [
                    "Pola kalimat acuan: [Subjek Profesi] menggunakan [Alat] untuk [Tindakan + Objek] di [Lokasi Kerja].",
                    "Bandingkan dengan opsi: 'Petani menggunakan traktor untuk membajak sawah di ladang' → memenuhi 5 unsur tepat secara berurutan!",
                ],
                "jawaban": "Petani menggunakan traktor untuk membajak sawah di ladang.",
            }
        ],
    },
    {
        "slug": "tiu-verbal-pengelompokan",
        "title": "Pengelompokan Kata",
        "level": 2,
        "badge": "Sub-Bab Verbal · Klasifikasi Semantik",
        "subtitle": "Teknik Menentukan 1 Kata di Luar Kelompok (Odd One Out) Berbasis Taksonomi & Sifat Khas",
        "accent": "#3b82f6",
        "accent_soft": "#eff6ff",
        "theme": "verbal",
        "intro": (
            "<strong>Pengelompokan Kata</strong> menguji daya kategorisasi abstrak: dari 5 pilihan kata, empat kata memiliki "
            "kesamaan ciri spesifik (misalnya sama-sama cabang biologi, mamalia bertelur, alat ukur listrik, atau ibu kota negara) "
            "dan <strong>hanya satu kata</strong> yang menyimpang dari kelompok mayoritas."
        ),
        "sections": [
            (
                "4 Lapisan Uji Kategori untuk Menemukan Kata Berbeda",
                [
                    ("1. Cek Kategori Taksonomi Umum", "Apakah 4 kata berasal dari jenis/kelas yang sama? (Misal: Melati, Mawar, Anggrek, Kamboja = bunga; Beringin = pohon non-hias bunga utama)."),
                    ("2. Cek Ciri Fisik / Sifat Khusus", "Misal 4 hewan bertelur vs 1 melahirkan, atau 4 benda logam konduktor vs 1 isolator."),
                    ("3. Cek Aspek Tata Bahasa / Fungsi", "Misal 4 kata kerja aktif vs 1 kata benda, atau 4 alat musik petik vs 1 alat musik tiup."),
                    ("4. Prinsip Kesepakatan Mayoritas (4 vs 1)", "Aturan pengelompokan harus berlaku sah untuk KEEMPAT kata sekaligus, bukan kebetulan hanya 2–3 kata."),
                ],
            )
        ],
        "traps": [
            "Mengelompokkan berdasarkan huruf awal atau panjang kata (tidak pernah diuji kecuali tertulis).",
            "Menggunakan kriteria terlalu umum sehingga kelima kata masuk semua.",
        ],
        "cases": [
            {
                "judul": "Contoh Soal Pengelompokan Kata Tingkat Klasifikasi Ilmiah",
                "soal": "Manakah yang TIDAK termasuk kelompoknya? (A) Paus (B) Lumba-lumba (C) Pesut (D) Dugong (E) Hiu",
                "langkah": [
                    "Kelimanya hidup di air, namun cek kelas biologisnya: Paus, Lumba-lumba, Pesut, dan Dugong seluruhnya adalah MAMALIA air (bernapas dengan paru-paru & melahirkan).",
                    "Hiu bernapas dengan insang (kelas PISCES/ikan bertulang rawan).",
                ],
                "jawaban": "E. Hiu",
            }
        ],
    },
    {
        "slug": "tiu-verbal-bacaan",
        "title": "Pemahaman Bacaan",
        "level": 2,
        "badge": "Sub-Bab Verbal · Literasi Paragraf",
        "subtitle": "Menemukan Ide Pokok (Deduktif–Induktif), Membedakan Fakta vs Opini, serta Ringkasan & Simpulan Tersirat",
        "accent": "#1d4ed8",
        "accent_soft": "#eff6ff",
        "theme": "verbal",
        "intro": (
            "<strong>Pemahaman Bacaan</strong> mengukur ketelitian membaca wacana panjang dalam waktu singkat. "
            "Empat jenis pertanyaan klasik yang wajib dikuasai ialah: (1) Ide Pokok / Kalimat Utama, (2) Fakta vs Opini, "
            "(3) Pernyataan yang Sesuai/Tidak Sesuai Isi Teks, dan (4) Simpulan atau Makna Tersirat."
        ),
        "sections": [
            (
                "4 Konsep Kunci Bedah Paragraf",
                [
                    ("1. Ide Pokok (Deduktif vs Induktif)", "Paragraf deduktif meletakkan ide pokok di kalimat pertama; induktif di kalimat akhir (ditandai kata <em>jadi, oleh karena itu, dengan demikian</em>)."),
                    ("2. Fakta vs Opini", "<strong>Fakta:</strong> objektif, memuat data/angka/waktu/peristiwa terverifikasi. <strong>Opini:</strong> mengandung kata penilaian subjektif (<em>sebaiknya, sangat bagus, diduga, berpotensi</em>)."),
                    ("3. Ringkasan vs Simpulan", "<strong>Ringkasan</strong> memadatkan semua gagasan utama secara berurutan. <strong>Simpulan</strong> merumuskan makna menyeluruh dari premis-premis teks."),
                    ("4. Uji Kesesuaian Pernyataan", "Jika suatu opsi mengubah kata 'sebagian' menjadi 'seluruh' atau menambah info dari luar teks, opsi tersebut otomatis SALAH sebagai pernyataan sesuai teks."),
                ],
            )
        ],
        "traps": [
            "Terjebak pernyataan yang secara pengetahuan umum benar, tetapi TIDAK TERTULIS di dalam paragraf soal.",
            "Tertukar antara kalimat penjelas spesifik dan gagasan utama yang merangkum keseluruhan paragraf.",
        ],
        "cases": [
            {
                "judul": "Contoh Analisis Fakta vs Opini & Makna Tersirat",
                "soal": "Teks: 'Pada tahun 2025, tingkat adopsi layanan publik digital di Kabupaten X mencapai 78% menurut laporan Kominfo daerah. Capaian ini sangat menggembirakan dan seharusnya menjadi percontohan nasional.' Kalimat kedua merupakan...",
                "langkah": [
                    "Kalimat 1 = Fakta (ada tahun 2025, angka 78%, sumber laporan Kominfo).",
                    "Kalimat 2 memakai frasa penilaian & anjuran ('sangat menggembirakan', 'seharusnya') → termasuk OPINI penulis.",
                ],
                "jawaban": "Opini (memuat penilaian subjektif dan saran normatif).",
            }
        ],
    },
    {
        "slug": "tiu-verbal-penalaran-induktif",
        "title": "Penalaran Induktif",
        "level": 2,
        "badge": "Sub-Bab Verbal · Kisi-Kisi Inti Baru 2026",
        "subtitle": "Generalisasi, Hubungan Kausalitas, Prediksi Tren Data, & Memperkuat/Memperlemah Argumen (KepmenPANRB No. 674/2026)",
        "accent": "#0f766e",
        "accent_soft": "#f0fdfa",
        "theme": "verbal",
        "intro": (
            "<strong>Penalaran Induktif</strong> tercantum resmi dalam Lampiran I Huruf F.1.b.1).b) <strong>KepmenPANRB No. 674 Tahun 2026</strong>. "
            "Tujuannya mengukur kemampuan mengidentifikasi pola hubungan, tren, atau prinsip umum dari rangkaian informasi/data empiris "
            "untuk merumuskan generalisasi, penjelasan, atau perkiraan yang <strong>paling berpeluang benar</strong> (bersifat probabilistik, berbeda dengan Silogisme deduktif yang pasti mutlak)."
        ),
        "sections": [
            (
                "4 Pola Soal Penalaran Induktif di SKD 2026",
                [
                    ("1. Generalisasi Induktif", "Menarik kecenderungan umum dari beberapa sampel/divisi tanpa melompat mengklaim 'seluruh dunia/semua instansi'."),
                    ("2. Hubungan Sebab-Akibat (Kausalitas)", "Menentukan faktor paling masuk akal yang memicu perubahan tren sebelum vs sesudah suatu kebijakan."),
                    ("3. Prediksi / Perkiraan Tren", "Memproyeksikan kejadian yang paling berpeluang terjadi bila syarat pemicu historis terpenuhi kembali."),
                    ("4. Memperkuat / Memperlemah Argumen", "Memilih fakta tambahan yang makin mendukung atau justru menggugurkan klaim penyebab pada teks."),
                ],
            )
        ],
        "table_title": "Perbandingan Kata Kunci: Sah (Induktif) vs Jebakan Melampaui Fakta",
        "table_headers": ["Ciri Opsi Jawaban TEPAT (Probabilistik)", "Ciri Opsi JEBAKAN (Over-Generalization)"],
        "table_rows": [
            ["Menggunakan kata pembatas: cenderung, berpotensi, berpeluang besar", "Memakai kata mutlak: pasti, selalu, semua, seluruh, wajib, tak mungkin"],
            ["Membatasi ruang lingkup sesuai sampel/instansi dalam teks", "Meluaskan klaim ke semua kantor/negara tanpa data pendukung"],
            ["Menghubungkan dua variabel sesuai data korelasi/sebab-akibat teks", "Memasukkan sebab atau akibat baru yang tidak dibahas teks"],
        ],
        "traps": [
            "Menggunakan logika deduktif mutlak sehingga menganggap opsi berbunyi 'berpeluang' lemah — padahal dalam induksi justru kata 'berpeluang/cenderung' yang benar!",
            "Mengira korelasi dua peristiwa pasti membuktikan yang satu penyebab tunggal tanpa mengecek alternatif lain.",
        ],
        "cases": [
            {
                "judul": "Contoh HOTS Penalaran Induktif — Prediksi Data Historis",
                "soal": "Selama 4 tahun terakhir, tiap kali curah hujan di hulu melebihi 150 mm/hari selama 3 hari berturut-turut, debit pos hilir naik di atas status siaga. Minggu ini hujan hulu 175 mm/hari selama 3 hari. Kesimpulan paling berpeluang benar...",
                "langkah": [
                    "Syarat pemicu (>150 mm selama 3 hari) terpenuhi (175 mm selama 3 hari).",
                    "Coret opsi ekstrem: 'Seluruh wilayah hilir pasti banjir bandang' atau 'Tanggul pasti jebol' (melampaui fakta).",
                    "Pilih kesimpulan terukur: 'Debit air pos pantau hilir berpeluang besar meningkat melampaui status siaga.'",
                ],
                "jawaban": "Debit air di pos pantau hilir berpeluang besar meningkat melampaui status siaga.",
            }
        ],
    },
    {
        "slug": "tiu-penalaran-logis",
        "title": "Penalaran Logis (Silogisme)",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 3 TIU",
        "subtitle": "Logika Deduktif Formal: Proposisi, Ekuivalensi Kontraposisi, Aturan Kuantor, & Anti Kesesatan Logika",
        "accent": "#4338ca",
        "accent_soft": "#eef2ff",
        "theme": "logis",
        "diagram_key": "logis",
        "intro": (
            "<strong>Penalaran Logis (Silogisme)</strong> menilai kemampuan menarik satu kesimpulan deduktif yang <strong>pasti sah secara logika</strong> "
            "dari dua atau lebih premis. Dalam KepmenPANRB No. 674/2026, aturan paling ketat pada subtes ini ialah: "
            "<strong>jangan menilai kebenaran premis menurut kenyataan dunia nyata, melainkan ikuti hukum logika berdasarkan premis yang diberikan!</strong>"
        ),
        "sections": [
            (
                "5 Aturan Emas Penarikan Kesimpulan Silogisme",
                [
                    ("1. Semua + Semua = Semua", "Jika Semua A = B dan Semua B = C, maka Semua A = C."),
                    ("2. Semua + Sebagian = Sebagian", "Begitu muncul satu premis 'sebagian/ada/beberapa', kesimpulan wajib berkuantor 'sebagian/ada' (TIDAK BOLEH 'semua')."),
                    ("3. Sebagian + Sebagian = Tidak Sah / Belum Pasti", "Dua premis partikular tidak menjamin irisan bersama → 'Tidak dapat ditarik kesimpulan'."),
                    ("4. Negatif + Negatif = Tidak Ada Kesimpulan", "Dari dua premis yang keduanya berisi 'tidak ada / bukan', tidak dapat disimpulkan hubungan positif baru."),
                    ("5. Selalu Cek Kontraposisi", "Jika tidak ada opsi berbentuk <code>p ⇒ r</code>, cari bentuk setaranya <code>~r ⇒ ~p</code> ('Jika bukan r maka bukan p')."),
                ],
            )
        ],
        "traps": [
            "Terjebak kesesatan <em>Affirming Consequent</em> (Premis: p ⇒ q, Fakta: q, lalu menyimpulkan p — SALAH!).",
            "Memilih kesimpulan 'Semua...' padahal salah satu premis diawali kata 'Sebagian/Ada'.",
        ],
        "cases": [
            {
                "judul": "Contoh Kesesatan Logika vs Kesimpulan Sah",
                "soal": "P1: Jika hujan deras, jalanan macet. P2: Jalanan hari ini macet. Kesimpulan yang sah?",
                "langkah": [
                    "P1: p ⇒ q. P2: q (bukan p, dan bukan ~q!).",
                    "Jalan macet bisa disebabkan kecelakaan atau perbaikan jalan, bukan harus hujan → TIDAK DAPAT DITARIK KESIMPULAN bahwa hari ini hujan deras.",
                ],
                "jawaban": "Tidak dapat ditarik kesimpulan.",
            }
        ],
    },
    {
        "slug": "tiu-logis-dasar",
        "title": "Materi Dasar Logika Matematika",
        "level": 2,
        "badge": "Sub-Bab Logis · Logika Proposisi",
        "subtitle": "Konjungsi, Disjungsi, Implikasi, Biimplikasi, Tabel Kebenaran, Negasi Kalimat Majemuk & Kuantor",
        "accent": "#4338ca",
        "accent_soft": "#eef2ff",
        "theme": "logis",
        "intro": (
            "Untuk menaklukkan soal silogisme majemuk modern yang memakai kata hubung <em>'dan'</em>, <em>'atau'</em>, "
            "<em>'jika... maka...'</em>, serta pernyataan negasi/ingkaran, peserta perlu menguasai hukum logika proposisi dasar berikut ini."
        ),
        "table_title": "Ringkasan Operasi Logika, Ekuivalensi & Negasi Wajib Hafal",
        "table_headers": ["Bentuk Pernyataan", "Simbol", "Ekuivalensi Penting", "Negasi / Ingkaran (~)"],
        "table_rows": [
            ["Konjungsi (p dan q)", "p ∧ q", "Benar hanya jika B dan B", "~(p ∧ q) ≡ ~p ∨ ~q"],
            ["Disjungsi (p atau q)", "p ∨ q", "Salah hanya jika S dan S", "~(p ∨ q) ≡ ~p ∧ ~q (De Morgan)"],
            ["Implikasi (Jika p maka q)", "p ⇒ q", "p ⇒ q ≡ ~p ∨ q ≡ ~q ⇒ ~p", "~(p ⇒ q) ≡ p ∧ ~q (p terjadi, q tidak!)"],
            ["Biimplikasi (jika & hanya jika)", "p ⇔ q", "Benar jika p dan q bernilai sama", "(p ∧ ~q) ∨ (q ∧ ~p)"],
            ["Kuantor Universal (Semua)", "∀x P(x)", "Berlaku untuk seluruh anggota", "Ada/Beberapa x yang TIDAK P(x)"],
            ["Kuantor Eksistensial (Ada)", "∃x P(x)", "Minimal satu anggota memenuhi", "Semua/Tidak ada x yang P(x)"],
        ],
        "sections": [
            (
                "Kapan Implikasi 'Jika p maka q' Bernilai SALAH?",
                [
                    ("Aturan Tunggal Implikasi", "<code>p ⇒ q</code> HANYA bernilai SALAH ketika <strong>syarat p terpenuhi (Benar), namun akibat q tidak terjadi (Salah)</strong>."),
                    ("Contoh Nyata Negasi Implikasi", "Kalimat: 'Jika ASN rajin, maka pelayanan cepat.' Ingkarannya BUKAN 'Jika ASN malas, pelayanan lambat', melainkan: <strong>'ASN rajin DAN pelayanan TIDAK cepat'</strong> (<code>p ∧ ~q</code>)!"),
                ],
            )
        ],
        "traps": [
            "Menganggap ingkaran dari 'Semua peserta hadir' adalah 'Semua peserta tidak hadir' (padahal cukup 'Ada peserta yang tidak hadir').",
            "Mengira negasi dari 'Jika p maka q' adalah 'Jika ~p maka ~q' (itu invers, bukan negasi!).",
        ],
        "cases": [
            {
                "judul": "Contoh Soal Negasi & Ekuivalensi Pernyataan Majemuk",
                "soal": "Ingkaran dari pernyataan: 'Semua peserta SKD membawa kartu ujian dan berpakaian rapi' adalah...",
                "langkah": [
                    "Ubah kuantor: 'Semua' menjadi 'Ada/Beberapa'.",
                    "Terapkan Hukum De Morgan pada 'dan' (∧): ~(p ∧ q) ≡ ~p ∨ ~q ('atau').",
                    "Hasil: 'Ada peserta SKD yang tidak membawa kartu ujian ATAU tidak berpakaian rapi.'",
                ],
                "jawaban": "Ada peserta SKD yang tidak membawa kartu ujian atau tidak berpakaian rapi.",
            }
        ],
    },
    {
        "slug": "tiu-logis-kesimpulan",
        "title": "Penarikan Kesimpulan Penalaran Logis",
        "level": 2,
        "badge": "Sub-Bab Logis · Silogisme & Kuantor",
        "subtitle": "Modus Ponens, Modus Tollens, Silogisme Hipotetis–Disjungtif, serta Strategi Kuantor Diagram Venn",
        "accent": "#3730a3",
        "accent_soft": "#eef2ff",
        "theme": "logis",
        "intro": (
            "Inilah inti dari soal Silogisme SKD CPNS. Dengan memadukan <strong>4 aturan deduksi resmi</strong> dan "
            "<strong>visualisasi Diagram Venn untuk kata 'Semua / Sebagian / Sementara'</strong>, soal panjang dapat diselesaikan akurat dalam 30 detik."
        ),
        "table_title": "4 Kaidah Deduksi Sah vs 2 Kesesatan Pengecoh",
        "table_headers": ["Nama Aturan", "Premis 1 & Premis 2", "Kesimpulan Sah / Catatan"],
        "table_rows": [
            ["Modus Ponens", "P1: p ⇒ q  |  P2: p", "∴ q (Sah)"],
            ["Modus Tollens", "P1: p ⇒ q  |  P2: ~q", "∴ ~p (Sah)"],
            ["Silogisme Hipotetis", "P1: p ⇒ q  |  P2: q ⇒ r", "∴ p ⇒ r  atau  ~r ⇒ ~p (Sah)"],
            ["Silogisme Disjungtif", "P1: p ∨ q  |  P2: ~p", "∴ q (Sah)"],
            ["Jebakan: Affirming Consequent", "P1: p ⇒ q  |  P2: q", "TIDAK SAH (Jangan simpulkan p!)"],
            ["Jebakan: Denying Antecedent", "P1: p ⇒ q  |  P2: ~p", "TIDAK SAH (Jangan simpulkan ~q!)"],
        ],
        "sections": [
            (
                "Trik Menghadapi Kata 'Sebagian / Ada / Sementara' + 'Semua'",
                [
                    ("Langkah 1 — Gambar Himpunan Terbesar", "Misal: 'Semua pegawai Dinas A memakai seragam korpri.' Gambar lingkaran <em>Pegawai Dinas A</em> di dalam lingkaran <em>Memakai Korpri</em>."),
                    ("Langkah 2 — Tempatkan Irisan 'Sebagian'", "Jika Premis 2 berbunyi: 'Sebagian pegawai Dinas A datang naik kereta', maka yang pasti benar adalah: <strong>'Sebagian yang memakai seragam korpri datang naik kereta'</strong>."),
                    ("Langkah 3 — Jangan Mengklaim 'Sebagian yang Tidak...'", "Dalam logika formal TKP/TIU BKN, kata 'Sebagian A adalah B' tidak otomatis menjamin 'Sebagian A bukan B' (kecuali tertulis di opsi paling tepat tanpa alternatif)."),
                ],
            )
        ],
        "traps": [
            "Menganggap 'Semua tidak X' sama dengan 'Tidak semua X' ('Tidak semua X' artinya 'Sebagian tidak X', BUKAN seluruhnya!).",
            "Memilih kesimpulan invers (~p ⇒ ~q) ketika premis aslinya (p ⇒ q).",
        ],
        "cases": [
            {
                "judul": "Contoh HOTS Silogisme Rantai + Kontraposisi + Kuantor",
                "soal": "P1: Semua peserta yang lolos administrasi mengikuti ujian CAT. P2: Sebagian peserta ujian CAT memakai kacamata. P3: Budi tidak mengikuti ujian CAT. Kesimpulan yang paling tepat?",
                "langkah": [
                    "Dari P1 (Lolos Adm ⇒ Ikut CAT) dan P3 (~Ikut CAT), pakai Modus Tollens: Budi TIDAK lolos administrasi.",
                    "Dari P1 & P2: Tidak dapat disimpulkan kaitan pasti antara 'lolos administrasi' dan 'kacamata' karena belum tentu semua peserta CAT hanya dari satu kelompok tanpa irisan tambahan—kecuali soal menanyakan Budi: <strong>Budi tidak lolos administrasi</strong> adalah 100% pasti!",
                ],
                "jawaban": "Budi tidak lolos seleksi administrasi.",
            }
        ],
    },
]
