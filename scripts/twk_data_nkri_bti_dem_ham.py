# -*- coding: utf-8 -*-
"""Data lengkap Modul TWK Bab 3 (NKRI: 6 modul), Bab 4 (Bhinneka Tunggal Ika: 5 modul), Bab 5 (Demokrasi: 4 modul), Bab 6 (HAM: 4 modul)."""

NKRI_BTI_DEM_HAM_MODULES = [
    # --- BAB 3: NKRI (6 modul) ---
    {
        "slug": "twk-nkri",
        "title": "Negara Kesatuan Republik Indonesia (NKRI)",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 3 TWK (Pilar Negara)",
        "subtitle": "Sejarah Pergerakan & Proklamasi, Bentuk Kesatuan Pasal 1 & Pasal 37(5) UUD 1945, Desentralisasi Otonomi serta Era Reformasi",
        "accent": "#0f766e",
        "accent_soft": "#f0fdfa",
        "theme": "nkri_sejarah_geo",
        "diagram_key": "nkri_timeline",
        "intro": (
            "<strong>Negara Kesatuan Republik Indonesia (NKRI)</strong> menegaskan bahwa Indonesia adalah satu negara berdaulat penuh dengan "
            "pemerintahan tunggal di bawah sistem desentralisasi (otonomi daerah). Dalam SKD CPNS 2026, materi NKRI meliputi perjalanan perjuangan "
            "dari masa kolonial hingga Reformasi, mekanisme hubungan pemerintah pusat–daerah (Pasal 18 UUD 1945), serta ketahanan persatuan dari disintegrasi."
        ),
        "sections": [
            (
                "Peta 5 Sub-Bab NKRI",
                [
                    ("1. Indonesia Sebelum Kemerdekaan & Kolonial", "VOC, Tanam Paksa, Politik Etis, Kebangkitan Nasional 1908, & Sumpah Pemuda 1928."),
                    ("2. Konsep Negara Kesatuan Menurut UUD 1945", "Pasal 1(1), Pasal 18 desentralisasi, Pasal 25A negara kepulauan, & larangan ubah bentuk (Pasal 37 ayat 5)."),
                    ("3. Proklamasi Kemerdekaan", "Peristiwa Rengasdengklok, penyusunan naskah di rumah Laksamana Maeda, & 3 Sidang PPKI awal."),
                    ("4. Masa Orde Baru", "Supersemar 1966, Pelita/Repelita, Trilogi Pembangunan, hingga krisis moneter 1997–1998."),
                    ("5. Masa Reformasi", "Agenda 6 tuntutan Reformasi 1998, pemberantasan KKN, lahirnya KPK, Otonomi Daerah, & Amandemen UUD 1945."),
                ],
            )
        ],
        "traps": [
            "Mengira otonomi daerah membuat daerah menjadi negara bagian seperti federal; nyatanya daerah tetap bagian NKRI dengan 6 urusan absolut mutlak di tangan Pusat.",
        ],
        "cases": [
            {
                "judul": "Studi Kasus HOTS — Batas Otonomi Daerah dalam Negara Kesatuan",
                "soal": "Sebuah pemerintah provinsi berinisiatif menandatangani perjanjian kerja sama pertahanan militer secara langsung dengan negara tetangga tanpa persetujuan pemerintah pusat. Kebijakan tersebut melanggar prinsip NKRI karena:",
                "langkah": [
                    "Berdasarkan UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, terdapat 6 urusan pemerintahan absolut yang menjadi kewenangan mutlak Pemerintah Pusat: Politik Luar Negeri, Pertahanan, Keamanan, Yustisi, Moneter/Fiskal Nasional, dan Agama.",
                ],
                "jawaban": "Pertahanan dan Politik Luar Negeri merupakan urusan pemerintahan absolut Pemerintah Pusat.",
            },
        ],
    },
    {
        "slug": "twk-nkri-kolonial",
        "title": "Indonesia Sebelum Kemerdekaan & Masa Kolonial",
        "level": 2,
        "badge": "Sub-Bab 3.1 · NKRI",
        "subtitle": "Perlawanan Kedaerahan vs Kebangkitan Nasional 1908, Politik Etis, Sumpah Pemuda 1928 & Pendudukan Jepang",
        "accent": "#0f766e",
        "accent_soft": "#f0fdfa",
        "theme": "nkri_sejarah_geo",
        "intro": (
            "Perlawanan rakyat Nusantara sebelum 1908 selalu gagal dipatahkan politik <em>devide et impera</em> (adu domba) karena masih bersifat "
            "kedaerahan, fisik semata, dan bergantung pada satu tokoh karismatik. Setelah <strong>Budi Utomo (20 Mei 1908)</strong>, perjuangan bergeser "
            "ke organisasi modern nasionalis yang puncaknya melahirkan <strong>Sumpah Pemuda 28 Oktober 1928</strong>."
        ),
        "table_title": "Perbandingan Corak Perjuangan Sebelum vs Sesudah 1908",
        "table_headers": ["Pembeda", "Sebelum 1908 (Kedaerahan)", "Sesudah 1908 (Pergerakan Nasional)"],
        "table_rows": [
            ["Sifat & Jangkauan", "Lokal per kerajaan/wilayah (Diponegoro, Imam Bonjol, Pattimura, Hasanuddin).", "Nasional lintas suku/pulau melalui organisasi (BU, SI, Indische Partij, PNI)."],
            ["Metode Perjuangan", "Senjata fisik langsung; jika pemimpin tertangkap perlawanan padam.", "Diplomasi, pers, pendidikan (Taman Siswa), & kongres persatuan."],
            ["Dampak Politik Etis", "Belum muncul kaum terpelajar modern.", "Trilogi Van Deventer (Edukasi, Irigasi, Emigrasi) melahirkan elite terpelajar penggerak bangsa."],
        ],
        "traps": [
            "Tertukar pendiri organisasi awal: Budi Utomo digagas dr. Wahidin Sudirohusodo & didirikan Dr. Sutomo (1908); Indische Partij oleh Tiga Serangkai (Douwes Dekker, Cipto Mangunkusumo, Suwardi Suryaningrat).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Makna Strategis Kongres Pemuda II (28 Oktober 1928)",
                "soal": "Saat kongres pemuda, organisasi Jong Java, Jong Sumatranen Bond, dan Jong Celebes melebur ke dalam ikrar satu tanah air, satu bangsa, dan bahasa persatuan. Perubahan mendasar yang terjadi adalah:",
                "langkah": [
                    "Ego primordial kedaerahan berhasil ditransformasikan menjadi kesadaran kolektif identitas bangsa Indonesia yang satu.",
                ],
                "jawaban": "Peralihan dari nasionalisme etnik/kedaerahan menuju kesadaran persatuan nasional Indonesia.",
            },
        ],
    },
    {
        "slug": "twk-nkri-konsep-uud",
        "title": "Konsep Negara Kesatuan Menurut UUD 1945",
        "level": 2,
        "badge": "Sub-Bab 3.2 · NKRI",
        "subtitle": "Pasal 1(1), Pasal 18 Otonomi Seluas-Luasnya, Sentralisasi-Desentralisasi-Dekonsentrasi-Tugas Pembantuan",
        "accent": "#0f766e",
        "accent_soft": "#f0fdfa",
        "theme": "nkri_sejarah_geo",
        "intro": (
            "Indonesia memilih bentuk <strong>Negara Kesatuan yang berdesentralisasi</strong> (Pasal 1 ayat 1 & Pasal 18 ayat 1–7 UUD NRI 1945). "
            "Pemerintah daerah diberi kewenangan otonomi seluas-luasnya untuk mengurus sendiri urusan pemerintahan kecuali 6 urusan absolut pusat."
        ),
        "table_title": "3 Asas Penyelenggaraan Pemerintahan Daerah di NKRI (UU 23/2014)",
        "table_headers": ["Asas", "Pengertian Hukum", "Contoh Nyata"],
        "table_rows": [
            ["Desentralisasi", "Penyerahan kewenangan pemerintahan oleh Pemerintah Pusat kepada Daerah Otonom.", "Pemda mengelola dinas kesehatan daerah, pasar daerah, & APBD."],
            ["Dekonsentrasi", "Pelimpahan sebagian urusan Pusat kepada Gubernur sebagai wakil Pusat di daerah.", "Pelaksanaan koordinasi pembangunan pusat oleh Gubernur di provinsi."],
            ["Tugas Pembantuan", "Penugasan dari Pusat/Provinsi ke daerah lebih rendah dengan kewajiban lapor.", "Kabupaten melaksanakan program ketahanan pangan penugasan Kementerian."],
        ],
        "traps": [
            "Tertukar antara Desentralisasi (wewenang penuh menjadi urusan rumah tangga pemda otonom) dengan Dekonsentrasi (pelaksana di daerah hanya menjalankan tugas atas nama Pusat).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Membedakan 6 Urusan Absolut vs Urusan Konkuren",
                "soal": "Berikut ini yang TIDAK BOLEH diserahkan kepada Pemerintah Kabupaten/Kota melalui asas desentralisasi karena merupakan urusan absolut Pemerintah Pusat adalah:",
                "langkah": [
                    "Cek 6 urusan absolut: Politik Luar Negeri, Pertahanan, Keamanan, Yustisi, Moneter & Fiskal Nasional, Agama.",
                ],
                "jawaban": "Kebijakan moneter pencetakan mata uang Rupiah, pertahanan negara, & hubungan luar negeri.",
            },
        ],
    },
    {
        "slug": "twk-nkri-proklamasi",
        "title": "Proklamasi Kemerdekaan",
        "level": 2,
        "badge": "Sub-Bab 3.3 · NKRI",
        "subtitle": "Peristiwa Rengasdengklok 16 Agustus, Perumusan Naskah 17 Agustus 1945 & Hasil 3 Sidang PPKI (18, 19, 22 Agustus 1945)",
        "accent": "#0f766e",
        "accent_soft": "#f0fdfa",
        "theme": "nkri_sejarah_geo",
        "intro": (
            "Setelah Jepang menyerah tanpa syarat kepada Sekutu (15 Agustus 1945) menyusul bom atom Hiroshima (6 Ags) dan Nagasaki (9 Ags), "
            "golongan muda mendesak kemerdekaan segera diproklamasikan tanpa menunggu PPKI buatan Jepang. Teks Proklamasi dirumuskan Soekarno–Hatta–Soebardjo "
            "di kediaman Laksamana Tadashi Maeda (Jl. Imam Bonjol No. 1), diketik oleh <strong>Sayuti Melik</strong>, dan dibacakan di Jl. Pegangsaan Timur No. 56 pukul 10.00 WIB."
        ),
        "table_title": "Keputusan Penting 3 Sidang Awal PPKI Pasca-Proklamasi",
        "table_headers": ["Tanggal Sidang PPKI", "Keputusan Utama Pembentukan Alat Kelengkapan Negara"],
        "table_rows": [
            ["18 Agustus 1945", "1) Mengesahkan UUD 1945; 2) Memilih Soekarno (Presiden) & Moh. Hatta (Wapres); 3) Tugas presiden sementara dibantu Komite Nasional."],
            ["19 Agustus 1945", "1) Membentuk 12 Kementerian & 4 Menteri Negara; 2) Membagi wilayah RI menjadi 8 Provinsi + gubernurnya (Sumatera, Jabar, Jateng, Jatim, Sunda Kecil, Maluku, Sulawesi, Borneo)."],
            ["22 Agustus 1945", "Membentuk 3 badan penting: 1) KNIP (Komite Nasional Indonesia Pusat), 2) PNI (partai), dan 3) BKR (Badan Keamanan Rakyat → cikal bakal TNI)."],
        ],
        "traps": [
            "Mengira PPKI langsung membentuk TNI pada 18 Agustus; padahal 22 Agustus dibentuk BKR lebih dulu, lalu menjadi TKR (5 Oktober 1945), TRI, hingga TNI.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Makna Yuridis dan Politis Teks Proklamasi 17 Agustus 1945",
                "soal": "Secara hukum tata negara, Proklamasi Kemerdekaan 17 Agustus 1945 menjadi titik kulminasi perjuangan karena bermakna sebagai:",
                "langkah": [
                    "Proklamasi memutus tata hukum kolonial Hindia Belanda dan melahirkan tata hukum nasional Indonesia merdeka.",
                ],
                "jawaban": "Berakhirnya hukum kolonial dan lahirnya tata hukum nasional Indonesia sebagai negara berdaulat.",
            },
        ],
    },
    {
        "slug": "twk-nkri-orde-baru",
        "title": "Masa Orde Baru",
        "level": 2,
        "badge": "Sub-Bab 3.4 · NKRI",
        "subtitle": "Tritura, Supersemar 11 Maret 1966, Trilogi Pembangunan, Pelita/Swasembada Beras & Penyebab Krisis 1998",
        "accent": "#0f766e",
        "accent_soft": "#f0fdfa",
        "theme": "nkri_sejarah_geo",
        "intro": (
            "Orde Baru (1966–1998) lahir pasca-peristiwa G30S/PKI dan tuntutan mahasiswa dalam <strong>Tritura</strong> (Bubarkan PKI, Bersihkan kabinet Dwikora, "
            "Turunkan harga) melalui penerbitan <strong>Supersemar</strong> (11 Maret 1966). Fokus utama era ini ialah stabilitas politik dan pembangunan "
            "ekonomi bertahap (Repelita) berpedoman pada <em>Trilogi Pembangunan</em>."
        ),
        "sections": [
            (
                "Capaian Ekonomi & Kelemahan Struktural Orde Baru",
                [
                    ("Capaian Pembangunan", "Swasembada beras (1984, penghargaan FAO), program KB, SD Inpres, serta kembalinya RI ke PBB (1966) & ikut memelopori ASEAN (1967)."),
                    ("Kelemahan Menjelang 1998", "Sentralisasi kekuasaan tinggi, pembatasan kebebasan pers/partai (fusi 3 parpol 1973), praktik KKN, serta utang swasta yang rapuh saat krisis moneter 1997."),
                ],
            )
        ],
        "traps": [
            "Tertukar 3 isi TRITURA (Bubarkan PKI, Bersihkan Kabinet, Turunkan Harga) dengan 6 Agenda Reformasi 1998 (Adili Soeharto, Amandemen UUD, Otonomi, Dwifungsi ABRI, KKN, Supremasi Hukum).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Pelajaran Ketatanegaraan dari Akhir Era Orde Baru",
                "soal": "Pertumbuhan ekonomi tinggi pada era 1980–1990an tidak mampu membendung krisis multidimensi 1998 akibat lemahnya pengawasan legislatif dan sentralisasi kekuasaan. Pelajaran utama bagi birokrasi modern adalah pentingnya:",
                "langkah": [
                    "Tanpa checks and balances, keterbukaan, dan tata kelola bebas KKN, stabilitas ekonomi rapuh menghadapi guncangan.",
                ],
                "jawaban": "Tata kelola pemerintahan yang transparan, berimbang (checks and balances), dan bebas KKN.",
            },
        ],
    },
    {
        "slug": "twk-nkri-reformasi",
        "title": "Masa Reformasi",
        "level": 2,
        "badge": "Sub-Bab 3.5 · NKRI",
        "subtitle": "6 Agenda Reformasi 1998, Kebijakan Presiden Habibie–SBY–Jokowi, Lahirnya KPK/MK/DPD & Otonomi Daerah",
        "accent": "#0f766e",
        "accent_soft": "#f0fdfa",
        "theme": "nkri_sejarah_geo",
        "intro": (
            "Gerakan <strong>Reformasi 1998</strong> meruntuhkan sentralisasi kekuasaan dan membuka era demokrasi konstitusional. "
            "Di bawah 6 agenda utama Reformasi, Indonesia menjalankan Amandemen UUD 1945 sebanyak 4 kali (1999–2002), Pemilu langsung presiden, "
            "kemerdekaan pers (UU 40/1999), penghapusan dwifungsi ABRI, pemberlakuan Otonomi Daerah, dan pembentukan KPK."
        ),
        "table_title": "6 Agenda Tuntutan Reformasi 1998 & Wujud Realisasinya",
        "table_headers": ["Tuntutan Agenda Reformasi", "Realisasi Kelembagaan & Hukum"],
        "table_rows": [
            ["1. Amandemen UUD 1945", "Perubahan I–IV (1999–2002); pembatasan masa jabatan presiden maks. 2 periode."],
            ["2. Adili Soeharto & kroninya", "TAP MPR XI/MPR/1998 tentang Penyelenggara Negara Bersih & Bebas KKN."],
            ["3. Hapus Dwifungsi ABRI", "Pemisahan TNI (pertahanan) dan Polri (keamanan/kamtibmas) sejak 1999–2000."],
            ["4. Otonomi Daerah Seluas-Luasnya", "UU Pemerintahan Daerah & Pilkada langsung."],
            ["5. Supremasi Hukum & HAM", "UU 39/1999 tentang HAM, pembebasan tahanan politik & kemerdekaan pers."],
            ["6. Pemerintahan Bebas KKN", "Pembentukan KPK (UU 30/2002 jo. UU 19/2019), Ombudsman, & PPATK."],
        ],
        "traps": [
            "Mengira Pilkada langsung sudah diterapkan pada Pemilu 1999; Pemilu 1999 masih memilih anggota parlemen & MPR yang memilih Presiden (Gus Dur), sedangkan Pilpres langsung pertama kali terjadi tahun 2004.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Dampak Reformasi terhadap Kemerdekaan Pers & Pemisahan TNI–Polri",
                "soal": "Pasca-Reformasi 1998, pencabutan SIUPP oleh Presiden B.J. Habibie serta terbitnya UU No. 40 Tahun 1999 merupakan wujud langsung agenda reformasi di bidang:",
                "langkah": [
                    "SIUPP adalah izin penerbitan pers yang kerap dipakai membungkam media di era sebelumnya; pencabutannya menegakkan kebebasan pers sebagai pilar ke-4 demokrasi.",
                ],
                "jawaban": "Kebebasan pers dan demokratisasi informasi publik.",
            },
        ],
    },

    # --- BAB 4: BHINNEKA TUNGGAL IKA (5 modul) ---
    {
        "slug": "twk-bhinneka-tunggal-ika",
        "title": "Bhinneka Tunggal Ika",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 4 TWK (Pilar Negara)",
        "subtitle": "Semboyan Pemersatu dari Kitab Sutasoma, Prinsip Persatuan dalam Keberagaman, Moderasi Beragama & Penangkal Disintegrasi",
        "accent": "#b45309",
        "accent_soft": "#fffbeb",
        "theme": "pancasila_bti",
        "diagram_key": "bti_matrix",
        "intro": (
            "<strong>Bhinneka Tunggal Ika</strong> (<em>berbeda-beda tetapi tetap satu jua</em>) merupakan pengakuan realistis sekaligus komitmen etis "
            "bangsa Indonesia terhadap kemajemukan suku, agama, bahasa, ras, dan pulau. Pada SKD CPNS 2026, materi ini erat kaitannya dengan "
            "<strong>toleransi aktif</strong>, pelayanan publik ASN tanpa diskriminasi SARA, serta penanganan konflik sosial/digital."
        ),
        "sections": [
            (
                "Peta 4 Sub-Bab Bhinneka Tunggal Ika",
                [
                    ("1. Sejarah Bhinneka Tunggal Ika", "Asal-usul Kitab Sutasoma (Mpu Tantular), peran Moh. Yamin & Sultan Hamid II, serta PP 66/1951."),
                    ("2. Nilai & Konteks Kebinekaan Indonesia", "4 prinsip BTI: Common Denominator, Tidak Sektarian, Tidak Formalistis, & Konvergen."),
                    ("3. Implementasi BTI dalam NKRI", "Pelayanan ASN inklusif, muatan budaya lokal, & Sumpah Pemuda sebagai instrumen pemersatu."),
                    ("4. Ancaman terhadap BTI", "Mengatasi primordialisme, etnosentrisme, eksklusivisme, fanatisme sempit & hoaks SARA."),
                ],
            )
        ],
        "traps": [
            "Menganggap 'Bhinneka Tunggal Ika' bermakna menyeragamkan semua budaya daerah (asimilasi paksa); justru keunikan lokal dijaga sebagai kekayaan nasional (konvergensi).",
        ],
        "cases": [
            {
                "judul": "Studi Kasus HOTS — Netralitas & Sikap Inklusif ASN di Wilayah Multikultural",
                "soal": "Seorang ASN ditempatkan di daerah dengan bahasa, adat, dan mayoritas agama yang berbeda dari latar belakangnya. Agar mencerminkan semangat Bhinneka Tunggal Ika dalam pelayanan kantor, sikap paling tepat ialah:",
                "langkah": [
                    "Pelayanan publik wajib profesional, setara, menghormati adat setempat selama tidak melanggar hukum, dan tidak memprioritaskan kelompok sendiri.",
                ],
                "jawaban": "Memberikan pelayanan prima setara kepada semua warga serta menghormati kearifan lokal setempat.",
            },
        ],
    },
    {
        "slug": "twk-bti-sejarah",
        "title": "Sejarah Bhinneka Tunggal Ika",
        "level": 2,
        "badge": "Sub-Bab 4.1 · Bhinneka Tunggal Ika",
        "subtitle": "Kakawin Sutasoma Abad XIV, Konteks Rukun Siwa–Buddha Majapahit hingga Pengesahan Lambang Garuda Pancasila (PP 66/1951)",
        "accent": "#b45309",
        "accent_soft": "#fffbeb",
        "theme": "pancasila_bti",
        "intro": (
            "Ungkapan <em>Bhinneka Tunggal Ika</em> bersumber dari Kakawin <strong>Sutasoma</strong> pupuh 139 bait 5 gubahan pujangga besar Majapahit, "
            "<strong>Mpu Tantular</strong>, pada era pemerintahan Raja Hayam Wuruk (abad ke-14). Kalimat utuhnya berbunyi: <em>'Bhinneka tunggal ika tan hana "
            "dharma mangrwa'</em> (berbeda-beda itu, satu itu, tak ada kebenaran/pengabdian yang mendua) untuk merukunkan umat Hindu Siwa dan Buddha."
        ),
        "sections": [
            (
                "Jejak Masuknya Semboyan ke Lambang Negara RI",
                [
                    ("Usulan dalam Sidang BPUPKI & Kabinet", "Muh. Yamin mengusulkan semboyan ini kepada Soekarno, lalu dipadukan ke rancangan lambang Garuda Pancasila karya Sultan Hamid II (Pontianak)."),
                    ("Pengesahan Resmi Negara", "Diresmikan dalam Sidang Kabinet RIS 11 Februari 1950, diatur detail melalui PP No. 66 Tahun 1951 (17 Oktober 1951), dan diperkuat Pasal 36A UUD 1945 (Amandemen II)."),
                ],
            )
        ],
        "traps": [
            "Tertukar pengarang kitab: Mpu Tantular menulis Kakawin Sutasoma (Bhinneka Tunggal Ika), sedangkan Mpu Prapanca menulis Negarakertagama.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Makna Filosofis 'Tan Hana Dharma Mangrwa'",
                "soal": "Frasa penutup 'tan hana dharma mangrwa' dalam kitab Sutasoma mengajarkan makna historis bagi warga negara modern berupa:",
                "langkah": [
                    "Meskipun keyakinan atau bentuk budaya berbeda, nilai kebenaran, kejujuran, dan pengabdian kebangsaan menuju kebaikan bersama tetap satu.",
                ],
                "jawaban": "Tidak ada kebenaran atau pengabdian mulia yang mendua di balik keberagaman.",
            },
        ],
    },
    {
        "slug": "twk-bti-nilai-konteks",
        "title": "Nilai-Nilai & Konteks Bhinneka Tunggal Ika di Indonesia",
        "level": 2,
        "badge": "Sub-Bab 4.2 · Bhinneka Tunggal Ika",
        "subtitle": "4 Prinsip Pokok BTI: Common Denominator, Non-Sektarian, Non-Formalistis & Bersifat Konvergen",
        "accent": "#b45309",
        "accent_soft": "#fffbeb",
        "theme": "pancasila_bti",
        "intro": (
            "Untuk menjaga persatuan Indonesia yang memiliki lebih dari 1.300 kelompok etnis dan 700 bahasa daerah, "
            "penerapan Bhinneka Tunggal Ika bertumpu pada empat prinsip ilmiah: <strong>Common Denominator</strong> (titik temu kesamaan), "
            "<strong>Tidak Bersifat Sektarian</strong>, <strong>Tidak Bersifat Formalistis</strong>, dan <strong>Konvergen</strong>."
        ),
        "table_title": "4 Prinsip Operasional Bhinneka Tunggal Ika",
        "table_headers": ["Prinsip BTI", "Artinya", "Implementasi Nyata"],
        "table_rows": [
            ["Common Denominator", "Mencari titik temu persatuan tanpa menghilangkan keunikan masing-masing budaya/agama.", "Menghormati tata cara adat pernikahan daerah namun tunduk pada UU Perkawinan nasional."],
            ["Tidak Sektarian/Eksklusif", "Kelompok mayoritas tidak memaksakan kehendak & minoritas tidak menutup diri.", "Semua warga bebas berpartisipasi setara tanpa merasa 'paling berhak'."],
            ["Tidak Bersifat Formalistis", "Dilandasi cinta kasih, saling percaya, & rukun sejati — bukan basa-basi seremonial.", "Bekerja sama nyata saat tetangga terkena musibah tanpa memandang suku."],
            ["Bersifat Konvergen", "Perbedaan diarahkan bertemu di satu titik tujuan persatuan (bukan divergen/menjauh).", "Festival budaya nusantara mempertemukan keragaman menjadi kebanggaan bersama."],
        ],
        "traps": [
            "Mengira sifat konvergen sama dengan peleburan total yang menghapus adat; konvergen artinya perbedaan tetap ada namun bergerak menuju titik temu yang harmonis.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Memahami Prinsip Tidak Bersifat Sektarian",
                "soal": "Sekelompok oknum berupaya menghalangi pembangunan fasilitas umum hanya karena diusulkan warga dari suku pendatang, padahal izin telah sah. Sikap oknum tersebut secara langsung bertentangan dengan prinsip BTI yaitu:",
                "langkah": [
                    "Mengutamakan ego kelompok sendiri dan menyingkirkan kelompok lain adalah sikap sektarian/eksklusif.",
                ],
                "jawaban": "Prinsip Tidak Bersifat Sektarian dan Eksklusif.",
            },
        ],
    },
    {
        "slug": "twk-bti-implementasi",
        "title": "Implementasi Bhinneka Tunggal Ika dalam NKRI",
        "level": 2,
        "badge": "Sub-Bab 4.3 · Bhinneka Tunggal Ika",
        "subtitle": "Perilaku Inklusif, Akomodatif & Moderasi Beragama dalam Lingkungan Kerja ASN dan Masyarakat Digital",
        "accent": "#b45309",
        "accent_soft": "#fffbeb",
        "theme": "pancasila_bti",
        "intro": (
            "Implementasi nyata Bhinneka Tunggal Ika oleh ASN terwujud lewat <strong>empat pilar perilaku inklusif</strong>: "
            "berperilaku akomodatif terhadap keberagaman bahasa/budaya, mengedepankan musyawarah untuk konflik kepentingan, "
            "mengedepankan layanan publik yang imparsial, serta menjaga <strong>moderasi beragama</strong> (toleransi aktif tanpa sinkretisme)."
        ),
        "sections": [
            (
                "Bentuk Toleransi Aktif vs Batasan Keyakinan",
                [
                    ("Toleransi Sosial & Kemanusiaan", "Bekerja sama dalam kerja bakti, ekonomi, keamanan lingkungan, dan menghormati hak umat lain menjalankan ibadah dengan tenang."),
                    ("Bukan Sinkretisme Agama", "Toleransi TIDAK berarti mencampuradukkan ajaran akidah agama; keyakinan pribadi tetap utuh sembari menjaga kedamaian sosial ('bagimu agamamu, bagiku agamaku')."),
                ],
            )
        ],
        "traps": [
            "Memilih opsi yang terkesan ekstrem mengorbankan tugas kantor atau memaksakan satu tradisi ke semua pegawai dengan dalih persatuan.",
        ],
        "cases": [
            {
                "judul": "Kasus HOTS: Penjadwalan Rapat Instansi Lintas Keyakinan",
                "soal": "Sebuah unit kerja yang anggotanya beragam agama menyusun jadwal rapat evaluasi bulanan pada hari Jumat pukul 11.30–13.00. Anggota muslim keberatan karena bertepatan dengan salat Jumat. Sikap pemimpin rapat paling sesuai dengan Bhinneka Tunggal Ika adalah:",
                "langkah": [
                    "Mengakomodasi hak beribadah rekan kerja tanpa menunda produktivitas kerja (sikap akomodatif & toleransi aktif).",
                ],
                "jawaban": "Menggeser jadwal rapat ke sore hari atau hari lain agar semua anggota dapat hadir dan beribadah tenang.",
            },
        ],
    },
    {
        "slug": "twk-bti-ancaman",
        "title": "Ancaman terhadap Bhinneka Tunggal Ika",
        "level": 2,
        "badge": "Sub-Bab 4.4 · Bhinneka Tunggal Ika",
        "subtitle": "Mengenali & Menangkal Primordialisme Sempit, Etnosentrisme, Fanatisme, Sukuisme, Radikalisme & Disinformasi SARA",
        "accent": "#b45309",
        "accent_soft": "#fffbeb",
        "theme": "pancasila_bti",
        "intro": (
            "Keberagaman Indonesia memiliki kerentanan konflik horizontal apabila dibiarkan terpapar paham pemecah persatuan. "
            "Dalam soal TWK penalaran BKN, peserta kerap diminta mengidentifikasi istilah tepat untuk perilaku patologi sosial tersebut."
        ),
        "table_title": "Kamus Istilah Ancaman Sosial terhadap Bhinneka Tunggal Ika",
        "table_headers": ["Istilah Ancaman", "Definisi Akurat", "Contoh Kasus Nyata"],
        "table_rows": [
            ["Primordialisme (Sempit)", "Ikatan berlebih pada hal bawaan lahir (suku, ras, daerah) sehingga menolak pihak luar.", "Merekrut pegawai hanya dari marga/daerah sendiri meski ada kandidat lebih kompeten."],
            ["Etnosentrisme", "Menganggap budaya/suku sendiri paling unggul lalu merendahkan budaya lain.", "Mengejek logat bahasa atau pakaian adat daerah lain sebagai 'kuno'."],
            ["Chauvinisme", "Cinta tanah air/kelompok berlebih yang memandang rendah bangsa lain.", "Klaim ras unggul yang memicu agresi (seperti fasisme/Nazisme)."],
            ["Stereotip & Prasangka", "Melabeli seluruh kelompok berdasarkan generalisasi negatif tanpa bukti.", "Menuduh suatu etnis pasti pemalas/keras tanpa mengenal individu bersangkutan."],
        ],
        "traps": [
            "Tertukar antara Primordialisme (loyalitas/ikatan berlebih ke asal bawaan lahir) dengan Etnosentrisme (menilai budaya lain dengan standar budaya sendiri sambil merendahkannya).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Membedakan Primordialisme vs Etnosentrisme",
                "soal": "Seorang pejabat daerah membuat kebijakan tak tertulis agar proyek konstruksi hanya dimenangkan kontraktor asli putra daerah meskipun ada penawaran lebih transparan dan berkualitas. Sikap tersebut paling kuat menunjukkan gejala:",
                "langkah": [
                    "Mengutamakan ikatan asal daerah/kelahiran di atas profesionalisme dan aturan umum adalah Primordialisme/Sukuisme.",
                ],
                "jawaban": "Primordialisme sempit (kedaerahan).",
            },
        ],
    },

    # --- BAB 5: DEMOKRASI INDONESIA (4 modul) ---
    {
        "slug": "twk-demokrasi-indonesia",
        "title": "Demokrasi Indonesia",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 5 TWK (Pengayaan & Sistem Negara)",
        "subtitle": "Kedaulatan Rakyat Pasal 1(2), Demokrasi Langsung vs Perwakilan, Evolusi Demokrasi RI & Pemilu LUBER JURDIL",
        "accent": "#1d4ed8",
        "accent_soft": "#eff6ff",
        "theme": "uud_ham_demokrasi",
        "diagram_key": "demokrasi_ham",
        "intro": (
            "<strong>Demokrasi Indonesia</strong> adalah Demokrasi Pancasila yang berlandaskan kedaulatan rakyat dan berpadu dengan prinsip "
            "negara hukum (<em>nomokrasi</em>), sebagaimana ditegaskan Pasal 1 ayat (2) dan (3) UUD NRI 1945. Sub-bab ini merangkum pengertian "
            "klasik demokrasi, klasifikasi sistem presidensial vs parlementer, serta sejarah demokrasi Indonesia dari 1945 hingga Era Reformasi."
        ),
        "sections": [
            (
                "Peta 3 Sub-Bab Demokrasi Indonesia",
                [
                    ("1. Arti & Perkembangan Demokrasi", "Makna demos-kratos, Abraham Lincoln, tonggak Magna Charta 1215, John Locke & Trias Politica Montesquieu."),
                    ("2. Bentuk-Bentuk Demokrasi", "Langsung vs Perwakilan, Presidensial vs Parlementer, Referendum & prinsip Check and Balances."),
                    ("3. Demokrasi di Indonesia", "4 Era: Parlementer (1945–59), Terpimpin (1959–65), Pancasila Orba (1966–98), & Era Reformasi (1998–kini)."),
                ],
            )
        ],
        "traps": [
            "Mengira Demokrasi Pancasila berarti suara terbanyak (voting 50%+1) adalah satu-satunya jalan — cara utama Demokrasi Pancasila adalah musyawarah mufakat berdasar hikmat kebijaksanaan; voting baru dipakai jika mufakat tidak tercapai.",
        ],
        "cases": [
            {
                "judul": "Kasus HOTS: Integrasi Demokrasi & Negara Hukum (Pasal 1 ayat 2 & 3)",
                "soal": "Sebuah peraturan daerah disahkan mayoritas suara di DPRD, namun dibatalkan Mahkamah Agung karena merampas hak warga dan melanggar UU di atasnya. Kasus ini menegaskan bahwa Indonesia menjalankan demokrasi berlandaskan:",
                "langkah": [
                    "Mayoritas suara di parlemen tidak boleh melanggar hukum konstitusi karena kedaulatan rakyat dilaksanakan menurut UUD (Pasal 1 ayat 2) dan Indonesia adalah negara hukum (Pasal 1 ayat 3).",
                ],
                "jawaban": "Negara hukum demokratis (konstitusionalisme — suara mayoritas dibatasi hukum).",
            },
        ],
    },
    {
        "slug": "twk-demokrasi-arti",
        "title": "Arti dan Perkembangan Demokrasi",
        "level": 2,
        "badge": "Sub-Bab 5.1 · Demokrasi Indonesia",
        "subtitle": "Dari Demokrasi Athena, Magna Charta 1215, John Locke (Legislatif-Eksekutif-Federatif) & Trias Politica Montesquieu",
        "accent": "#1d4ed8",
        "accent_soft": "#eff6ff",
        "theme": "uud_ham_demokrasi",
        "intro": (
            "Demokrasi berasal dari kata Yunani <em>demos</em> (rakyat) dan <em>kratos/kratein</em> (kekuasaan/pemerintahan). "
            "Abraham Lincoln merumuskannya secara populer sebagai <em>pemerintahan dari rakyat, oleh rakyat, dan untuk rakyat</em>. "
            "Untuk mencegah tirani absolut, para filsuf Pencerahan merancang pembagian kekuasaan negara."
        ),
        "table_title": "Perbandingan Pembagian Kekuasaan John Locke vs Montesquieu",
        "table_headers": ["Tokoh", "3 Cabang Kekuasaan", "Catatan Penting"],
        "table_rows": [
            ["John Locke (1690)", "Legislatif (buat UU), Eksekutif (laksana + adili), Federatif (hub. luar negeri).", "Yudikatif masih digabung ke dalam Eksekutif."],
            ["Montesquieu (Trias Politica, 1748)", "Legislatif (buat UU), Eksekutif (laksana UU), Yudikatif (mengadili pelanggaran).", "Lembaga Yudikatif terpisah independen; Indonesia memakai modifikasi pembagian kekuasaan (division of power)."],
        ],
        "traps": [
            "Tertukar cabang ke-3 John Locke ('Federatif' = hubungan luar negeri/perjanjian negara) dengan Montesquieu ('Yudikatif' = kehakiman).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Mengidentifikasi Soko Guru Demokrasi Menurut Alamoudi / Dahl",
                "soal": "Sebuah negara rutin menggelar pemilihan umum, namun oposisi dilarang bersuara dan pers disensor ketat oleh penguasa. Secara substantif, negara tersebut belum demokratis karena meniadakan prinsip:",
                "langkah": [
                    "Demokrasi modern menuntut Pemilu bebas + kebebasan pers + jaminan hak minoritas/oposisi.",
                ],
                "jawaban": "Kebebasan berpendapat, pers bebas, dan persaingan politik yang adil.",
            },
        ],
    },
    {
        "slug": "twk-demokrasi-bentuk",
        "title": "Bentuk-Bentuk Demokrasi",
        "level": 2,
        "badge": "Sub-Bab 5.2 · Demokrasi Indonesia",
        "subtitle": "Demokrasi Langsung vs Perwakilan (Referendum), Sistem Presidensial vs Parlementer & Ciri Pemilu LUBER JURDIL",
        "accent": "#1d4ed8",
        "accent_soft": "#eff6ff",
        "theme": "uud_ham_demokrasi",
        "intro": (
            "Berdasarkan cara penyaluran kehendak rakyat dan hubungan antarlembaga eksekutif–legislatif, praktik demokrasi di dunia terbagi menjadi "
            "beberapa model utama. Indonesia menganut demokrasi perwakilan disertai pemilihan langsung Presiden/Kepala Daerah sejak era Reformasi."
        ),
        "table_title": "Perbedaan Sistem Pemerintahan Presidensial (RI Kini) vs Parlementer",
        "table_headers": ["Aspek Pembanding", "Sistem Presidensial (Indonesia)", "Sistem Parlementer (Inggris / RIS '49)"],
        "table_rows": [
            ["Kepala Negara & Pemerintahan", "Dipegang satu orang (Presiden RI).", "Terpisah: Raja/Presiden (Kepala Negara) vs Perdana Menteri (Kepala Pemerintahan)."],
            ["Masa Jabatan Eksekutif", "Tetap (Fixed Term 5 tahun); DPR tidak dapat menjatuhkan Presiden karena beda kebijakan.", "Tidak tetap; mosi tidak percaya parlemen dapat menjatuhkan Perdana Menteri kapan saja."],
            ["Pertanggungjawaban Menteri", "Menteri bertanggung jawab penuh kepada Presiden.", "Kabinet/Menteri bertanggung jawab kepada Parlemen."],
        ],
        "traps": [
            "Mengira DPR dapat menjatuhkan Presiden RI dengan mosi tidak percaya politik seperti di Inggris — di Indonesia pemberhentian Presiden hanya bisa lewat impeachment MPR atas putusan pelanggaran hukum oleh MK (Pasal 7A–7B UUD 1945).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Ciri Stabilitas Sistem Presidensial di Indonesia",
                "soal": "Menteri Keuangan ditunjuk oleh Presiden dan hanya dapat diberhentikan oleh Presiden, bukan oleh pemungutan suara mosi tidak percaya DPR. Kondisi ini merupakan ciri utama sistem:",
                "langkah": [
                    "Menteri adalah pembantu Presiden (Pasal 17 UUD 1945) dan tidak bertanggung jawab ke parlemen dalam sistem Presidensial.",
                ],
                "jawaban": "Sistem Pemerintahan Presidensial.",
            },
        ],
    },
    {
        "slug": "twk-demokrasi-indonesia-sub",
        "title": "Demokrasi di Indonesia",
        "level": 2,
        "badge": "Sub-Bab 5.3 · Demokrasi Indonesia",
        "subtitle": "Perjalanan 4 Fase Demokrasi Indonesia (1945–Reformasi) + Asas Pemilu LUBER JURDIL (Pasal 22E) & Penyelenggara Pemilu",
        "accent": "#1d4ed8",
        "accent_soft": "#eff6ff",
        "theme": "uud_ham_demokrasi",
        "intro": (
            "Sejarah demokrasi Indonesia bergerak dari <strong>Demokrasi Parlementer</strong> (1945–1959) yang diwarnai jatuh-bangunnya 7 kabinet, "
            "bergeser ke <strong>Demokrasi Terpimpin</strong> (1959–1965) dengan penyimpangan Presiden seumur hidup (TAP MPRS III/1963), "
            "dilanjutkan <strong>Demokrasi Pancasila Orde Baru</strong>, hingga kini memasuki <strong>Demokrasi Pancasila Era Reformasi</strong>."
        ),
        "sections": [
            (
                "3 Lembaga Penyelenggara Pemilu Mandiri (UU No. 7/2017)",
                [
                    ("KPU (Komisi Pemilihan Umum)", "Pelaksana teknis pemungutan, rekapitulasi, & penetapan hasil Pemilu."),
                    ("Bawaslu (Badan Pengawas Pemilu)", "Pengawas tahapan, pencegah & penindak awal pelanggaran pemilu."),
                    ("DKPP (Dewan Kehormatan Penyelenggara Pemilu)", "Penegak kode etik penyelenggara (anggota KPU & Bawaslu)."),
                ],
            )
        ],
        "traps": [
            "Tertukar penyimpangan Orde Lama: Pengangkatan Presiden seumur hidup (TAP MPRS III/1963) dan pembubaran DPR hasil Pemilu 1955 diganti DPR-GR terjadi pada era Demokrasi Terpimpin (1959–1965).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Membedakan Tugas KPU, Bawaslu, dan MK dalam Sengketa Pemilu",
                "soal": "Sebuah partai politik memprotes ketidaksesuaian hasil rekapitulasi suara nasional yang ditetapkan secara final oleh KPU. Lembaga yang berwenang memutus perselisihan hasil Pemilu tingkat akhir tersebut adalah:",
                "langkah": [
                    "Berdasarkan Pasal 24C ayat (1) UUD NRI 1945, memutus perselisihan tentang hasil pemilihan umum merupakan kewenangan konstitusional Mahkamah Konstitusi (MK).",
                ],
                "jawaban": "Mahkamah Konstitusi (MK) — sedangkan pelanggaran etik penyelenggara diperiksa DKPP.",
            },
        ],
    },

    # --- BAB 6: HAK ASASI MANUSIA (4 modul) ---
    {
        "slug": "twk-ham",
        "title": "Hak Asasi Manusia (HAM)",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 6 TWK (Pengayaan & Konstitusi)",
        "subtitle": "Konsep Dasar HAM, Pasal 28A–28J UUD 1945, Non-Derogable Rights, UU 39/1999 & Pengadilan HAM (UU 26/2000)",
        "accent": "#065f46",
        "accent_soft": "#ecfdf5",
        "theme": "uud_ham_demokrasi",
        "diagram_key": "demokrasi_ham",
        "intro": (
            "<strong>Hak Asasi Manusia (HAM)</strong> ialah hak dasar yang melekat secara kodrati pada setiap manusia sebagai anugerah Tuhan Yang Maha Esa "
            "(Pasal 1 UU No. 39 Tahun 1999). Pasca-Amandemen II UUD 1945 (2000), Indonesia mengadopsi rumusan HAM paling komprehensif dalam "
            "<strong>Bab XA Pasal 28A–28J</strong> yang menyeimbangkan kebebasan asasi dengan kewajiban menghormati hak orang lain."
        ),
        "sections": [
            (
                "Peta 3 Sub-Bab HAM",
                [
                    ("1. Pengertian & Sifat HAM", "4 Sifat HAM: Hakiki, Universal, Tidak Dapat Dicabut, Tidak Dapat Dibagi + sejarah instrumen dunia (DUHAM 1948)."),
                    ("2. Penjabaran HAM dalam UUD 1945", "Pasal 28A–28J serta daftar 7 Hak Mutlak (Non-Derogable Rights) pada Pasal 28I ayat (1)."),
                    ("3. Hak dan Kewajiban Warga Negara", "Keseimbangan hak (Pasal 27, 28, 31) vs kewajiban bela negara, taat hukum & bayar pajak (Pasal 23A, 27, 30, 28J)."),
                ],
            )
        ],
        "traps": [
            "Mengira HAM di Indonesia bersifat mutlak tanpa batas seperti liberalisme Barat — Pasal 28J ayat (2) UUD 1945 menegaskan HAM dapat dibatasi dengan UNDANG-UNDANG demi menghormati hak orang lain, moral, nilai agama, keamanan, dan ketertiban umum.",
        ],
        "cases": [
            {
                "judul": "Studi Kasus HOTS — Batasan Kebebasan Berpendapat (Pasal 28E vs 28J)",
                "soal": "Sebuah akun media sosial menyebarkan fitnah dan ujaran kebencian berbau SARA dengan dalih kebebasan berekspresi Pasal 28E. Menurut kerangka HAM UUD 1945, penindakan hukum atas ujaran kebencian tersebut sah karena:",
                "langkah": [
                    "Cek Pasal 28J ayat (1) & (2): setiap orang wajib menghormati hak orang lain dan tunduk pada pembatasan yang ditetapkan UU demi menjamin pengakuan serta penghormatan atas hak/kebebasan orang lain dan ketertiban umum.",
                ],
                "jawaban": "Kebebasan berekspresi dibatasi oleh kewajiban menghormati hak orang lain & ketertiban umum (Pasal 28J).",
            },
        ],
    },
    {
        "slug": "twk-ham-pengertian",
        "title": "Pengertian Hak Asasi Manusia",
        "level": 2,
        "badge": "Sub-Bab 6.1 · Hak Asasi Manusia",
        "subtitle": "4 Sifat Dasar HAM, Instrumen Internasional (Magna Charta, DUHAM 1948) & Jenis Pelanggaran HAM Berat (UU 26/2000)",
        "accent": "#065f46",
        "accent_soft": "#ecfdf5",
        "theme": "uud_ham_demokrasi",
        "intro": (
            "HAM memiliki empat ciri pokok: <strong>Hakiki</strong> (ada sejak lahir), <strong>Universal</strong> (berlaku bagi semua tanpa memandang suku/gender), "
            "<strong>Tidak Dapat Dicabut</strong>, dan <strong>Tidak Dapat Dibagi</strong> (semua hak sipil, politik, ekonomi, sosial, budaya saling terhubung). "
            "Untuk pelanggaran luar biasa berat, Indonesia membentuk Pengadilan HAM berdasarkan UU No. 26 Tahun 2000."
        ),
        "table_title": "2 Jenis Pelanggaran HAM Berat Menurut Pasal 7 UU No. 26 Tahun 2000",
        "table_headers": ["Jenis Pelanggaran HAM Berat", "Unsur Utama (Pasal 8 & Pasal 9)", "Catatan Peradilan"],
        "table_rows": [
            ["1. Kejahatan Genosida (Pasal 8)", "Perbuatan dengan maksud menghancurkan atau memusnahkan seluruh/sebagian kelompok bangsa, ras, etnis, atau agama.", "Membunuh anggota kelompok, memindahkan paksa anak, atau cegah kelahiran."],
            ["2. Kejahatan terhadap Kemanusiaan (Pasal 9)", "Serangan yang meluas atau sistematik ditujukan secara langsung terhadap penduduk sipil.", "Pembunuhan massal, pemusnahan, perbudakan, pengusiran paksa, penyiksaan, atau apartheid."],
        ],
        "traps": [
            "Mengira kasus pencurian biasa atau perkelahian antarkampung diadili oleh Pengadilan HAM — kejahatan kriminal biasa ditangani Peradilan Umum (Polri/PN); Pengadilan HAM KHUSUS mengadili Genosida dan Kejahatan Kemanusiaan yang meluas/sistematik.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Membedakan Genosida vs Kejahatan terhadap Kemanusiaan",
                "soal": "Sebuah rezim melakukan pengusiran paksa dan penyiksaan secara terstruktur dan sistematis terhadap penduduk sipil penentang kebijakan tanpa menargetkan penghapusan etnis tertentu. Dalam UU No. 26/2000, peristiwa tersebut tergolong:",
                "langkah": [
                    "Genosida mensyaratkan intensi memusnahkan suatu kelompok ras/etnis/agama; sedangkan serangan meluas atau sistematik kepada penduduk sipil tanpa niat pemusnahan etnis tertentu termasuk Kejahatan terhadap Kemanusiaan.",
                ],
                "jawaban": "Kejahatan terhadap Kemanusiaan (Pasal 9 UU No. 26 Tahun 2000).",
            },
        ],
    },
    {
        "slug": "twk-ham-uud1945",
        "title": "Penjabaran Hak-Hak Asasi Manusia dalam UUD 1945",
        "level": 2,
        "badge": "Sub-Bab 6.2 · Hak Asasi Manusia",
        "subtitle": "Katalog Lengkap Bab XA (Pasal 28A s.d. 28J) & 7 Hak Mutlak Non-Derogable Rights (Pasal 28I ayat 1)",
        "accent": "#065f46",
        "accent_soft": "#ecfdf5",
        "theme": "uud_ham_demokrasi",
        "intro": (
            "Pasca-Amandemen II UUD 1945, daftar hak asasi manusia dijamin tegas mulai <strong>Pasal 28A hingga Pasal 28J</strong>. "
            "Di dalamnya tercantum tujuh hak yang bersifat mutlak dan tidak dapat dikurangi dalam keadaan apa pun (<em>non-derogable rights</em>), "
            "bahkan pada kondisi darurat perang sekalipun."
        ),
        "table_title": "Panduan Cepat Pasal 28A–28J UUD NRI 1945",
        "table_headers": ["Pasal", "Jaminan Hak Konstitusional"],
        "table_rows": [
            ["Pasal 28A", "Hak untuk hidup dan mempertahankan hidup dan kehidupannya."],
            ["Pasal 28B", "Hak membentuk keluarga (ayat 1) & hak anak bebas dari kekerasan/diskriminasi (ayat 2)."],
            ["Pasal 28C", "Hak mengembangkan diri melalui pendidikan, ilmu pengetahuan, & memajukan diri kolektif."],
            ["Pasal 28D", "Hak pengakuan/perlakuan hukum yang adil, hak bekerja & upah layak, hak status kewarganegaraan."],
            ["Pasal 28E", "Hak kebebasan memeluk agama, meyakini kepercayaan, berserikat, berkumpul, & mengeluarkan pendapat."],
            ["Pasal 28F–28H", "Hak berkomunikasi/informasi (28F); bebas rasa takut/siksaan (28G); hidup sejahtera, lingkungan sehat, pelayanan kesehatan & jaminan sosial (28H)."],
            ["Pasal 28I (1)", "7 NON-DEROGABLE RIGHTS: Hak hidup, tidak disiksa, kemerdekaan pikiran & hati nurani, beragama, tidak diperbudak, diakui pribadi di depan hukum, & tidak dituntut atas hukum surut (retroaktif)."],
            ["Pasal 28J", "Kewajiban menghormati HAM orang lain (ayat 1) & tunduk pada pembatasan UU (ayat 2)."],
        ],
        "traps": [
            "Tertukar antara larangan penuntutan atas dasar hukum yang berlaku surut (asas non-retroaktif pada Pasal 28I ayat 1) dengan asas praduga tak bersalah.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Mengenali Prinsip Non-Derogable Rights dalam Keadaan Darurat",
                "soal": "Suatu wilayah sedang berada dalam status darurat bencana/konflik. Manakah hak di bawah ini yang menurut Pasal 28I ayat (1) UUD 1945 TETAP TIDAK BOLEH dikurangi dalam keadaan apa pun?",
                "langkah": [
                    "Hak berkumpul/lalu lintas dapat dibatasi sementara saat darurat (derogable), sedangkan hak bebas dari penyiksaan dan hak tidak diperbudak bersifat mutlak (non-derogable).",
                ],
                "jawaban": "Hak bebas dari penyiksaan, hak beragama, hak hidup, dan hak tidak diperbudak (Pasal 28I ayat 1).",
            },
        ],
    },
    {
        "slug": "twk-ham-hak-kewajiban",
        "title": "Hak dan Kewajiban Warga Negara",
        "level": 2,
        "badge": "Sub-Bab 6.3 · Hak Asasi Manusia",
        "subtitle": "Sinkronisasi Hak vs Kewajiban Warga Negara (Pasal 23A Pajak, Pasal 27, Pasal 28J, Pasal 30 & Pasal 31)",
        "accent": "#065f46",
        "accent_soft": "#ecfdf5",
        "theme": "uud_ham_demokrasi",
        "intro": (
            "Hak dan kewajiban warga negara bagaikan dua sisi mata uang yang tidak terpisahkan. Menuntut hak tanpa menjalankan kewajiban "
            "berujung pada pelanggaran hukum, sedangkan menunaikan kewajiban tanpa jaminan hak mengarah pada penindasan."
        ),
        "table_title": "Pemetaan Pasal Hak vs Kewajiban Dasar Warga Negara dalam UUD 1945",
        "table_headers": ["Pasal UUD 1945", "Dimensi Kewajiban Warga", "Dimensi Hak Warga"],
        "table_rows": [
            ["Pasal 27 ayat (1)", "Wajib menjunjung hukum dan pemerintahan tanpa kecuali.", "Kesamaan kedudukan di dalam hukum & pemerintahan."],
            ["Pasal 27 ayat (3) & 30(1)", "Wajib ikut serta dalam upaya pembelaan & pertahanan negara.", "Mendapat perlindungan keamanan negara."],
            ["Pasal 31 ayat (1) & (2)", "Wajib mengikuti pendidikan dasar (pemerintah wajib membiayainya).", "Berhak mendapat pendidikan layak."],
            ["Pasal 23A", "Kewajiban membayar pajak & pungutan memaksa berdasar UU.", "Menikmati infrastruktur, kesehatan, & layanan publik dari pajak."],
        ],
        "traps": [
            "Mengira hak mendapat pendidikan hanya di Pasal 31 ayat (1); ayat (2)-nya menyatakan kewajiban mengikuti pendidikan dasar yang dibiayai pemerintah.",
        ],
        "cases": [
            {
                "judul": "Kasus HOTS: Kewajiban Warga Mematuhi Aturan Lalu Lintas & Pajak",
                "soal": "Seorang warga selalu menuntut perbaikan jalan raya dan trotoar yang nyaman di daerahnya, namun rutin menghindari pembayaran pajak kendaraan serta melanggar batas kecepatan. Tindakan warga tersebut mengabaikan amanat UUD 1945 tentang:",
                "langkah": [
                    "Hak atas fasilitas publik berjalan seimbang dengan kewajiban menjunjung hukum (Pasal 27 ayat 1) dan membayar pajak sesuai UU (Pasal 23A).",
                ],
                "jawaban": "Keseimbangan hak warga dengan kewajiban membayar pajak (Pasal 23A) dan menaati hukum (Pasal 27 ayat 1).",
            },
        ],
    },
]
