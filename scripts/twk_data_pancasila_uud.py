# -*- coding: utf-8 -*-
"""Data lengkap Modul TWK Bab 1 (Pancasila: 9 modul) dan Bab 2 (UUD 1945 & Konstitusi: 6 modul)."""

PANCASILA_UUD_MODULES = [
    {
        "slug": "twk-pancasila",
        "title": "Pancasila",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 1 TWK (Pilar Negara)",
        "subtitle": "Dasar Negara, Ideologi Terbuka, 45 Butir Pengamalan & Sumber Hukum Tertinggi dalam KepmenPANRB No. 674/2026",
        "accent": "#991b1b",
        "accent_soft": "#fef2f2",
        "theme": "pancasila_bti",
        "diagram_key": "pancasila_pyramid",
        "intro": (
            "<strong>Pancasila</strong> merupakan Pilar Negara pertama sekaligus fondasi moral dan hukum Republik Indonesia. "
            "Pada SKD CPNS 2026 (30 soal TWK, PG Umum ≥ 65), soal Pancasila tidak lagi sekadar menghafal butir sila atau tanggal lahir, "
            "melainkan berbentuk <strong>penalaran kasus (HOTS)</strong> untuk menguji ketepatan membedakan implementasi tiap sila, sifat ideologi terbuka "
            "(Nilai Dasar–Instrumental–Praksis), dan kesatuan organik hierarkis Pancasila."
        ),
        "sections": [
            (
                "Peta 8 Sub-Bab Pendalaman Pancasila",
                [
                    ("1. Pengertian Pancasila", "Etimologi kitab Sutasoma & Negarakertagama serta 3 fungsi utama (Dasar Negara, Pandangan Hidup, Pemersatu)."),
                    ("2. Sejarah Lahirnya Pancasila", "Sidang BPUPKI I (Yamin, Soepomo, Soekarno 1 Juni), Piagam Jakarta 22 Juni, & Pengesahan PPKI 18 Agustus 1945."),
                    ("3. Rumusan & Susunan Pancasila", "Sifat organis, hierarkis-piramidal, dan saling mengkualifikasi antarsila."),
                    ("4. Sistem Nilai Pancasila", "Kausa materialis, formalis, efisien, finalis serta nilai dasar-vital-kerohanian Notonagoro."),
                    ("5. Pancasila sebagai Ideologi Nasional", "Ideologi terbuka vs tertutup, serta dimensi Realitas, Idealitas, dan Fleksibilitas."),
                    ("6. Makna Sila & 45 Butir Pengamalan", "Membedakan dilema pengamalan Sila 1 sampai Sila 5 (Keadilan Sosial vs Kemanusiaan)."),
                    ("7. Kedudukan & Ketatanegaraan RI", "Sumber dari segala sumber hukum negara (UU 12/2011 jo. UU 13/2022) & Perjanjian Luhur."),
                    ("8. Paradigma Pembangunan", "Pancasila sebagai orientasi pembangunan politik, ekonomi kerakyatan, sosial, hukum, & iptek."),
                ],
            )
        ],
        "traps": [
            "Tertukar antara Sila ke-2 (hubungan kemanusiaan/empati personal & hak setara) dengan Sila ke-5 (keadilan struktural, fasilitas publik, etos kerja, hemat, tidak boros).",
            "Mengira nilai instrumental bersifat abadi — padahal yang abadi adalah Nilai Dasar (5 sila), sedangkan UUD/UU/Perda (Nilai Instrumental) dapat disesuaikan zaman.",
        ],
        "cases": [
            {
                "judul": "Studi Kasus HOTS — Membedakan Sila 2 dan Sila 5 pada Kebijakan Publik",
                "soal": "Sebuah pemerintah daerah memangkas anggaran seremonial mewah agar dapat membangun akses jalan desa terpencil serta program beasiswa anak buruh. Tindakan kebijakan publik ini paling tepat mencerminkan pengamalan:",
                "langkah": [
                    "Identifikasi fokus utama kasus: pemerataan hasil pembangunan, keadilan sosial bagi kelompok rentan, serta menghindari gaya hidup boros/mewah pada fasilitas umum.",
                    "Kesadaran membantu sesama secara individual termasuk Sila 2, tetapi kebijakan struktural pemerataan kesejahteraan & hidup hemat merupakan inti Sila 5 (butir menjauhi sikap pemerasan/boros serta mewujudkan keadilan sosial).",
                ],
                "jawaban": "Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia)",
            },
        ],
    },
    {
        "slug": "twk-pancasila-pengertian",
        "title": "Pengertian Pancasila",
        "level": 2,
        "badge": "Sub-Bab 1.1 · Pancasila",
        "subtitle": "Etimologi Panca-Sila (Sutasoma & Negarakertagama), Makna Dasar Negara vs Pandangan Hidup Bangsa",
        "accent": "#991b1b",
        "accent_soft": "#fef2f2",
        "theme": "pancasila_bti",
        "intro": (
            "Secara etimologis dari bahasa Sanskerta, <em>panca</em> berarti lima dan <em>syila</em> (huruf i pendek: batu sendi/dasar) atau "
            "<em>syiila</em> (huruf i panjang: peraturan tingkah laku yang baik/senonoh). Istilah Pancasila mula-mula terekam dalam kitab "
            "<strong>Negarakertagama</strong> karya Mpu Prapanca dan kitab <strong>Sutasoma</strong> karya Mpu Tantular pada masa Majapahit "
            "(dikenal sebagai ajaran moral <em>Pancasila Krama</em>: 5 pantangan moral)."
        ),
        "table_title": "Perbedaan Konsep Pengertian & Fungsi Dasar Pancasila",
        "table_headers": ["Dimensi Konsep", "Makna Utama", "Contoh Penerapan Soal TWK"],
        "table_rows": [
            ["Dasar Negara (Philosofische Grondslag)", "Fondasi berdirinya negara & dasar penyelenggaraan hukum/pemerintahan.", "Setiap UU dan kebijakan ASN wajib selaras dengan nilai kelima sila."],
            ["Pandangan Hidup (Weltanschauung)", "Kristalisasi nilai luhur budaya Nusantara sebagai penuntun perilaku keseharian.", "Warga menjaga kerukunan bertetangga dan bermusyawarah tanpa menunggu instruksi hukum."],
            ["Pancasila Krama (Sutasoma)", "5 pantangan moral: dilarang membunuh, mencuri, berjiwa dengki, berbohong, mabuk.", "Soal sejarah asal-usul istilah Pancasila sebelum 1 Juni 1945."],
        ],
        "traps": [
            "Menyamakan fungsi Dasar Negara (dimensi ketatanegaraan/yuridis) dengan Pandangan Hidup (dimensi pedoman perilaku harian warga).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Membedakan Dasar Negara vs Pandangan Hidup",
                "soal": "Mahkamah Konstitusi membatalkan pasal dalam suatu undang-undang karena dinilai melanggar prinsip ketuhanan dan keadilan sosial. Kasus tersebut menunjukkan fungsi Pancasila sebagai:",
                "langkah": [
                    "Peristiwa berupa uji konstitusionalitas produk hukum negara (UU) bukan sekadar perilaku pribadi.",
                    "Penggunaan nilai Pancasila sebagai batu uji peraturan perundang-undangan merupakan wujud Pancasila sebagai Dasar Negara.",
                ],
                "jawaban": "Dasar Negara (Philosofische Grondslag)",
            },
        ],
    },
    {
        "slug": "twk-pancasila-sejarah",
        "title": "Sejarah Lahirnya Pancasila",
        "level": 2,
        "badge": "Sub-Bab 1.2 · Pancasila",
        "subtitle": "Kronologi Sidang BPUPKI I (29 Mei–1 Juni 1945), Panitia Sembilan & Piagam Jakarta (22 Juni), hingga Pengesahan PPKI (18 Agustus 1945)",
        "accent": "#991b1b",
        "accent_soft": "#fef2f2",
        "theme": "pancasila_bti",
        "intro": (
            "Sejarah perumusan Pancasila merupakan proses musyawarah kenegaraan yang mengutamakan persatuan di atas ego kelompok. "
            "Dalam sidang BPUPKI I (<em>Dokuritsu Junbi Cosakai</em>, diketuai dr. K.R.T. Radjiman Wedyodiningrat), tiga tokoh utama "
            "mengajukan usulan dasar negara, lalu dirumuskan dalam <strong>Piagam Jakarta</strong> (22 Juni 1945), dan disahkan final oleh "
            "<strong>PPKI</strong> pada 18 Agustus 1945 demi menjaga keutuhan wilayah Indonesia bagian timur."
        ),
        "table_title": "Kronologi & Perbandingan Usulan Dasar Negara 1945",
        "table_headers": ["Tanggal & Forum", "Tokoh / Badan", "Isi Pokok / Perubahan Penting"],
        "table_rows": [
            ["29 Mei 1945 (BPUPKI I)", "Mr. Muh. Yamin", "Mengajukan 5 asas lisan & tertulis: Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, Kesejahteraan Rakyat."],
            ["31 Mei 1945 (BPUPKI I)", "Prof. Dr. Soepomo", "Teori Negara Integralistik (persatuan pemimpin & rakyat): Persatuan, Kekeluargaan, Keseimbangan Lahir Batin, Musyawarah, Keadilan Rakyat."],
            ["1 Juni 1945 (BPUPKI I)", "Ir. Soekarno", "Menyebut istilah 'Pancasila': Kebangsaan Indonesia, Internasionalisme, Mufakat/Demokrasi, Kesejahteraan Sosial, Ketuhanan Yang Berkebudayaan (Hari Lahir Pancasila)."],
            ["22 Juni 1945", "Panitia Sembilan", "Piagam Jakarta (Jakarta Charter): Sila 1 memuat '...dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya'."],
            ["18 Ags 1945 (PPKI)", "Moh. Hatta & Tokoh Islam", "Atas usul wakil Indonesia Timur lewat Hatta, 7 kata pada Sila 1 diubah menjadi 'Ketuhanan Yang Maha Esa' demi persatuan nasional."],
        ],
        "traps": [
            "Tertukar tanggal Hari Lahir Pancasila (1 Juni 1945 — pidato Soekarno) dengan Hari Pengesahan UUD & Pancasila sah (18 Agustus 1945) serta Hari Kesaktian Pancasila (1 Oktober).",
        ],
        "cases": [
            {
                "judul": "Kasus HOTS: Nilai Keteladanan Pendiri Bangsa pada 18 Agustus 1945",
                "soal": "Penghapusan tujuh kata dalam Piagam Jakarta oleh tokoh-tokoh nasionalis Islam seperti Ki Bagus Hadikusumo dan KH Wahid Hasyim atas fasilitasi Moh. Hatta mengajarkan teladan kebangsaan berupa:",
                "langkah": [
                    "Mengidentifikasi nilai moral peristiwa: kesediaan melepas ego golongan demi mencegah perpecahan Indonesia bagian timur.",
                    "Nilai utamanya adalah toleransi, musyawarah mufakat, serta mendahulukan persatuan dan keutuhan NKRI.",
                ],
                "jawaban": "Kerelaan mengutamakan persatuan dan kesatuan bangsa di atas kepentingan golongan.",
            },
        ],
    },
    {
        "slug": "twk-pancasila-rumusan",
        "title": "Rumusan Kesatuan, Bentuk & Susunan Pancasila",
        "level": 2,
        "badge": "Sub-Bab 1.3 · Pancasila",
        "subtitle": "Sifat Kesatuan Majemuk Tunggal, Hubungan Organis, Hierarkis-Piramidal & Saling Mengkualifikasi",
        "accent": "#991b1b",
        "accent_soft": "#fef2f2",
        "theme": "pancasila_bti",
        "diagram_key": "pancasila_pyramid",
        "intro": (
            "Menurut ajaran filsafat Notonagoro, lima sila Pancasila bukan sekadar lima pasal terpisah yang boleh diambil sebagian, melainkan suatu "
            "<strong>kesatuan majemuk tunggal yang bersifat organis</strong>. Artinya, setiap sila saling menjiwai dari atas ke bawah (<em>meliputi</em>) "
            "dan dijiwai dari bawah ke atas (<em>dijiwai</em>)."
        ),
        "sections": [
            (
                "3 Sifat Susunan Pancasila",
                [
                    ("1. Kesatuan Majemuk Tunggal (Organis)", "Terdiri dari 5 sila berbeda namun membentuk satu keutuhan sistem; meniadakan satu sila berarti merusak keseluruhan Pancasila."),
                    ("2. Hierarkis Berbentuk Piramida", "Sila 1 (Ketuhanan) terluas menjadi jiwa seluruh sila di bawahnya; Sila 5 (Keadilan Sosial) menjadi puncak tujuan yang dijiwai Sila 1–4."),
                    ("3. Saling Mengisi & Mengkualifikasi", "Setiap sila mengandung keempat sila lainnya (misal: Persatuan Indonesia yang berketuhanan, berkemanusiaan, berkerakyatan, dan berkeadilan)."),
                ],
            )
        ],
        "traps": [
            "Menganggap hierarki piramidal berarti Sila 5 tidak penting; padahal posisi tersempit berarti paling konkret/khusus dan menjadi tujuan akhir yang dijiwai 4 sila di atasnya.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Menerjemahkan Saling Mengkualifikasi dalam Kebijakan Ekonomi",
                "soal": "Koperasi Indonesia menjalankan kegiatan ekonomi berkeadilan (Sila 5) melalui Rapat Anggota Tahunan secara musyawarah (Sila 4) demi mengangkat harkat anggota tanpa diskriminasi (Sila 2). Fenomena ini membuktikan susunan Pancasila bersifat:",
                "langkah": [
                    "Perhatikan bahwa dalam satu kegiatan Sila 5, terkandung nilai Sila 4 dan Sila 2 sekaligus.",
                    "Hal tersebut merupakan ciri khas sila-sila Pancasila yang saling mengisi/mengkualifikasi secara organis.",
                ],
                "jawaban": "Satu kesatuan organis yang saling mengisi dan mengkualifikasi.",
            },
        ],
    },
    {
        "slug": "twk-pancasila-sistem-nilai",
        "title": "Sistem Nilai yang Terdapat dalam Pancasila",
        "level": 2,
        "badge": "Sub-Bab 1.4 · Pancasila",
        "subtitle": "Teori 4 Kausa (Aristoteles–Notonagoro) dan Klasifikasi Nilai Material, Vital & Kerohanian",
        "accent": "#991b1b",
        "accent_soft": "#fef2f2",
        "theme": "pancasila_bti",
        "intro": (
            "Pancasila berakar pada sistem nilai objektif dan subjektif bangsa Indonesia. Dalam analisis kefilsafatan Prof. Notonagoro, lahirnya "
            "Pancasila dijelaskan melalui <strong>empat kausa (sebab)</strong> dan tiga kategori nilai (material, vital, serta kerohanian)."
        ),
        "table_title": "4 Kausa Pancasila & 3 Jenis Nilai Menurut Notonagoro",
        "table_headers": ["Konsep", "Penjelasan Ringkas", "Unsur Spesifik"],
        "table_rows": [
            ["Causa Materialis (Asal Bahan)", "Nilai Pancasila berasal dari adat istiadat, budaya & agama bangsa Indonesia sendiri.", "Gotong royong, religiusitas, musyawarah desa."],
            ["Causa Formalis (Asal Bentuk)", "Proses perumusan bentuk teks Pancasila oleh BPUPKI–Panitia Sembilan.", "Soekarno, Moh. Hatta, Panitia 9."],
            ["Causa Efisien (Asal Karya)", "Pengesahan Pancasila dari rancangan menjadi dasar negara sah oleh PPKI.", "Sidang PPKI tanggal 18 Agustus 1945."],
            ["Causa Finalis (Tujuan)", "Tujuan Pancasila dibentuk sebagai dasar penyelenggaraan negara merdeka.", "Indonesia merdeka, bersatu, adil & makmur."],
            ["Nilai Kerohanian (4 Sub)", "Kebenaran (rasio), Keindahan (rasa), Kebaikan/Moral (kehendak), Religius (mutlak).", "Sila 1–5 memadukan keseluruhan nilai rohani."],
        ],
        "traps": [
            "Tertukar antara Causa Formalis (siapa yang merumuskan bentuknya: Soekarno/BPUPKI) dengan Causa Efisien (badan yang mengesahkan mengikat secara hukum: PPKI 18 Ags 1945).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Mengidentifikasi Causa Materialis dalam Budaya Lokal",
                "soal": "Tradisi rembuk desa dan gotong royong membangun rumah warga sudah hidup di Nusantara ratusan tahun sebelum 1945, lalu dikristalkan ke dalam Sila ke-4 dan Sila ke-3. Dalam teori kausa Notonagoro, budaya lokal tersebut merupakan:",
                "langkah": [
                    "Asal mula bahan (nilai-nilai yang digali dari bumi Nusantara) disebut Causa Materialis.",
                ],
                "jawaban": "Causa Materialis",
            },
        ],
    },
    {
        "slug": "twk-pancasila-ideologi",
        "title": "Pancasila sebagai Ideologi Nasional / Negara",
        "level": 2,
        "badge": "Sub-Bab 1.5 · Pancasila",
        "subtitle": "Karakteristik Ideologi Terbuka, 3 Dimensi Ideologi (Realitas, Idealitas, Fleksibilitas) & Batas Keterbukaan",
        "accent": "#991b1b",
        "accent_soft": "#fef2f2",
        "theme": "pancasila_bti",
        "intro": (
            "Pancasila adalah <strong>ideologi terbuka</strong> yang mampu berinteraksi dengan perkembangan zaman, ilmu pengetahuan, dan teknologi "
            "tanpa kehilangan jati diri dasarnya. Berbeda dengan ideologi tertutup (seperti komunisme/fasisme yang doktriner dan dipaksakan penguasa), "
            "keterbukaan Pancasila ditopang oleh nilai-nilai yang hidup di masyarakat."
        ),
        "table_title": "3 Dimensi Ideologi Terbuka & Batas Keterbukaannya",
        "table_headers": ["Dimensi", "Makna Utama", "Contoh Implementasi Modern"],
        "table_rows": [
            ["Dimensi Realitas", "Nilai Pancasila benar-benar hidup & berakar dari realitas budaya bangsa sendiri.", "Pelaksanaan musyawarah desa/warga tetap relevan hingga era digital."],
            ["Dimensi Idealitas", "Mengandung cita-cita luhur yang memberi harapan akan masa depan adil makmur.", "Cita-cita Alinea IV Pembukaan UUD 1945 mencerdaskan kehidupan bangsa."],
            ["Dimensi Fleksibilitas", "Luas & dinamis membuka penafsiran baru sesuai tantangan zaman melalui Nilai Instrumental.", "Regulasi keamanan siber & perlindungan data pribadi selaras nilai kemanusiaan."],
        ],
        "traps": [
            "Mengira ideologi terbuka berarti kelima sila dasar dapat diubah atau ditukar sesuai tren global. Batas keterbukaan Pancasila tetap menjaga persatuan, larangan paham ateisme/komunisme-Marxisme-Leninisme (TAP MPRS XXV/1966), serta penolakan ekstremisme.",
        ],
        "cases": [
            {
                "judul": "Kasus HOTS: Uji Dimensi Ideologi pada Transformasi Digital",
                "soal": "Pemerintah menerbitkan regulasi baru mengenai transaksi ekonomi digital berbasis UMKM dan perlindungan data warga agar teknologi tidak merusak keadilan sosial. Kemampuan ideologi menjawab tantangan era digital tersebut menunjukkan dimensi:",
                "langkah": [
                    "Adaptasi regulasi (nilai instrumental) terhadap perubahan zaman/teknologi tanpa mengganti nilai dasar sila merupakan esensi Dimensi Fleksibilitas (Pengembangan).",
                ],
                "jawaban": "Dimensi Fleksibilitas (Pengembangan)",
            },
        ],
    },
    {
        "slug": "twk-pancasila-makna-sila",
        "title": "Makna Sila-Sila Pancasila & Arti Pentingnya dalam NKRI",
        "level": 2,
        "badge": "Sub-Bab 1.6 · Pancasila",
        "subtitle": "Pemetaan Lengkap 45 Butir Pengamalan Pancasila (TAP MPR No. I/MPR/2003) & Resolusi Dilema Antar-Sila",
        "accent": "#991b1b",
        "accent_soft": "#fef2f2",
        "theme": "pancasila_bti",
        "intro": (
            "Pemahaman mendalam <strong>45 butir pengamalan Pancasila</strong> (TAP MPR No. I/MPR/2003) menjadi kunci mutlak menjawab soal studi kasus TWK. "
            "Banyak peserta gugur karena mengecohkan kata kunci <em>toleransi agama</em> (Sila 1), <em>kesetaraan martabat manusia</em> (Sila 2), "
            "<em>cinta tanah air</em> (Sila 3), <em>menghargai keputusan rapat</em> (Sila 4), dan <em>hak milik/etos kerja/keadilan sosial</em> (Sila 5)."
        ),
        "table_title": "Matriks Kata Kunci 5 Sila & Lambangnya untuk Menjawab Soal Kasus",
        "table_headers": ["Sila & Lambang", "Fokus Inti (TAP MPR I/2003)", "Kata Kunci Jebakan & Pembeda"],
        "table_rows": [
            ["1. Bintang Emas", "Iman & takwa, kebebasan memeluk agama, toleransi antarumat beragama (tidak memaksa agama).", "Sila 1 khusus urusan keyakinan/ibadah; jika toleransi suku/bahasa → Sila 3."],
            ["2. Rantai Emas", "Persamaan derajat tanpa diskriminasi suku/status, empati kemanusiaan, membela kebenaran.", "Bantu korban bencana atau bela orang tertindas secara langsung = Sila 2."],
            ["3. Pohon Beringin", "Persatuan & kesatuan, rela berkorban untuk bangsa, bangga berbahasa & produk Indonesia.", "Rela mendahulukan kepentingan bangsa, menolak separatisme/SARA = Sila 3."],
            ["4. Kepala Banteng", "Musyawarah mufakat, tidak memaksakan kehendak, lapang dada menerima hasil voting/rapat.", "Jika sudah kalah suara namun tetap melaksanakan keputusan rapat dengan ikhlas = Sila 4."],
            ["5. Padi & Kapas", "Gotong royong kekeluargaan, menghormati hak milik orang, hemat (tidak pamer/boros), kerja keras.", "Tidak menyalahgunakan aset kantor/pajak & menjaga keseimbangan hak-kewajiban publik = Sila 5."],
        ],
        "traps": [
            "Menganggap kegiatan donor darah atau santunan kemanusiaan ke luar negeri adalah Sila 3; padahal solidaritas lintas bangsa atas dasar martabat manusia adalah Sila 2 (Internasionalisme).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Membedakan Sila 3 vs Sila 4 dalam Dinamika Rapat Tim",
                "soal": "Usulan Dini ditolak oleh mayoritas anggota rapat desa karena dinilai kurang relevan. Meski kecewa, Dini tetap ikut bekerja menyukseskan keputusan mayoritas dengan penuh tanggung jawab. Sikap Dini mengamalkan:",
                "langkah": [
                    "Fokus utama kasus berada dalam konteks forum musyawarah/rapat dan kepatuhan pada hasil keputusan bersama.",
                    "Butir TAP MPR I/2003 untuk Sila ke-4 secara spesifik menyatakan 'menerima dan melaksanakan hasil keputusan musyawarah dengan iktikad baik dan rasa tanggung jawab'.",
                ],
                "jawaban": "Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)",
            },
        ],
    },
    {
        "slug": "twk-pancasila-kedudukan",
        "title": "Kedudukan, Fungsi & Peran dalam Ketatanegaraan RI",
        "level": 2,
        "badge": "Sub-Bab 1.7 · Pancasila",
        "subtitle": "Pancasila sebagai Sumber Segala Sumber Hukum (UU 12/2011 jo. UU 13/2022), Staatsfundamentalnorm & Perjanjian Luhur",
        "accent": "#991b1b",
        "accent_soft": "#fef2f2",
        "theme": "pancasila_bti",
        "intro": (
            "Dalam hukum tata negara Indonesia, Pancasila berkedudukan sebagai <strong>Sumber dari Segala Sumber Hukum Negara</strong> (Pasal 2 UU No. 12 Tahun 2011 "
            "jo. UU No. 13 Tahun 2022). Bersama Pembukaan UUD 1945 Alinea IV, Pancasila menempati posisi <em>Staatsfundamentalnorm</em> (pokok kaidah negara "
            "yang fundamental) sehingga secara hukum tidak dapat diubah oleh lembaga mana pun, termasuk MPR hasil pemilu."
        ),
        "sections": [
            (
                "Fungsi Ketatanegaraan Pancasila yang Kerap Diujikan",
                [
                    ("1. Sumber Segala Sumber Hukum", "Menjadi tolok ukur materiil seluruh peraturan dari UUD 1945 hingga Perda Kab/Kota."),
                    ("2. Perjanjian Luhur Bangsa", "Kesepakatan final para pendiri bangsa (PPKI sebagai representasi seluruh rakyat Indonesia) pada 18 Agustus 1945."),
                    ("3. Kepribadian & Cita-Cita Bangsa", "Memberi corak pembeda jati diri Indonesia dari bangsa lain serta arah hukum nasional."),
                    ("4. Paradigma Pembentuk Peraturan", "Asas pembentukan peraturan baik wajib mengabdi pada keadilan sosial & kemanusiaan."),
                ],
            )
        ],
        "traps": [
            "Mengira Pancasila termasuk urutan nomor 1 dalam daftar Pasal 7 UU 12/2011 — dalam Pasal 7 urutan nomor 1 adalah UUD NRI 1945, sedangkan Pancasila berada DI ATAS tata urutan tersebut sebagai sumber segala sumber hukum (Pasal 2).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Urutan Perundang-Undangan vs Kedudukan Pancasila",
                "soal": "Sebuah Rancangan Peraturan Daerah (Perda) terbukti isinya bertentangan dengan nilai persatuan dalam Pancasila, meski secara prosedural disetujui DPRD. Berdasarkan Pasal 2 UU No. 12/2011, posisi Pancasila terhadap Perda tersebut ialah:",
                "langkah": [
                    "Pancasila adalah sumber segala sumber hukum negara sehingga materi muatan peraturan mana pun (termasuk Perda) dilarang bertentangan dengannya.",
                ],
                "jawaban": "Pancasila sebagai sumber dari segala sumber hukum negara (tolok ukur materiil wajib Perda).",
            },
        ],
    },
    {
        "slug": "twk-pancasila-paradigma",
        "title": "Pancasila sebagai Paradigma Pembangunan",
        "level": 2,
        "badge": "Sub-Bab 1.8 · Pancasila",
        "subtitle": "Pembangunan Ekonomi Kerakyatan (Pasal 33), Politik Etis, Hukum Berkeadilan & IPTEK Berbasis Moral",
        "accent": "#991b1b",
        "accent_soft": "#fef2f2",
        "theme": "pancasila_bti",
        "intro": (
            "Pancasila sebagai <strong>paradigma pembangunan</strong> berarti seluruh pembangunan nasional — mulai dari pertumbuhan ekonomi, "
            "sistem demokrasi politik, penegakan hukum, hingga adopsi kecerdasan buatan (AI) dan bioteknologi — harus menempatkan manusia Indonesia "
            "seutuhnya sebagai subjek yang bermartabat, bukan sekadar mengejar angka PDB sambil mengabaikan kelestarian alam dan pemerataan."
        ),
        "table_title": "Implementasi Pancasila sebagai Paradigma pada 4 Bidang",
        "table_headers": ["Bidang Pembangunan", "Kompas Pancasila", "Contoh Pelanggaran Paradigma"],
        "table_rows": [
            ["Ekonomi (Pasal 33)", "Demokrasi ekonomi kekeluargaan: cabang penting dikuasai negara, dukung UMKM & koperasi.", "Monopoli kartel swasta yang mematikan usaha rakyat kecil."],
            ["IPTEK & AI", "Pengembangan sains & AI wajib menghormati martabat manusia (Sila 2) & nilai ketuhanan (Sila 1).", "Pemanfaatan rekayasa data/teknologi untuk penipuan atau kerusakan lingkungan."],
            ["Politik & Birokrasi", "Demokrasi berkedaulatan rakyat berbasis moral & hikmat kebijaksanaan (Sila 4).", "Politik uang, oligarki, dan penyalahgunaan wewenang ASN."],
            ["Hukum & HAM", "Hukum melindungi segenap bangsa secara adil tanpa pandang bulu (tajam ke bawah dicegah).", "Hukum tumpul ke atas atau penelantaran keadilan substantif."],
        ],
        "traps": [
            "Menganggap pembangunan infrastruktur fisik murni sudah cukup memenuhi paradigma Pancasila walau mengorbankan hak masyarakat adat secara semena-mena.",
        ],
        "cases": [
            {
                "judul": "Kasus HOTS: Pancasila sebagai Paradigma Pengembangan IPTEK",
                "soal": "Penggunaan teknologi otomatisasi dan kecerdasan buatan di layanan publik bertujuan mempercepat pelayanan sekaligus membuka pelatihan ulang (reskilling) bagi pegawai agar tidak terlantar hak hidupnya. Langkah ini mencerminkan Pancasila sebagai:",
                "langkah": [
                    "Teknologi dikembangkan bukan untuk menyingkirkan martabat manusia, melainkan terarah pada nilai kemanusiaan dan keadilan sosial.",
                ],
                "jawaban": "Paradigma pembangunan IPTEK yang humanis dan berkeadilan sosial.",
            },
        ],
    },
    {
        "slug": "twk-uud-1945",
        "title": "Undang-Undang Dasar 1945 & Konstitusi",
        "level": 1,
        "badge": "Modul Induk Level 1 · Bab 2 TWK (Pilar Negara)",
        "subtitle": "Konstitusi RI, Pembukaan UUD 1945, 4 Kali Amandemen (1999–2002) & Kewenangan Lembaga Tinggi Negara",
        "accent": "#1e3a8a",
        "accent_soft": "#eff6ff",
        "theme": "uud_ham_demokrasi",
        "diagram_key": "uud_timeline",
        "intro": (
            "<strong>UUD NRI Tahun 1945</strong> adalah hukum dasar tertulis tertinggi Republik Indonesia. Dalam SKD CPNS 2026, topik UUD 1945 "
            "berfokus pada <em>pembagian kekuasaan lembaga negara pasca-amandemen I–IV</em> (Presiden, MPR, DPR, DPD, MA, MK, KY, BPK), "
            "<em>hakikat pokok pikiran Pembukaan UUD 1945</em>, serta <em>dinamika 5 periode konstitusi</em> yang pernah berlaku di Indonesia."
        ),
        "sections": [
            (
                "Peta 5 Sub-Bab UUD 1945 & Konstitusi",
                [
                    ("1. Pengertian, Ciri & Konvensi Konstitusi", "Hukum dasar tertulis (UUD) vs tidak tertulis (Konvensi seperti Pidato Presiden 16 Agustus)."),
                    ("2. Sejarah 5 Periode Konstitusi & Amandemen I–IV", "UUD 1945 I → RIS 1949 → UUDS 1950 → Dekrit 1959 → Perubahan I–IV (1999–2002)."),
                    ("3. UUD 1945 & Hubungannya dengan Pancasila", "Pembukaan UUD Alinea IV memuat Pancasila sebagai norma dasar yang menjiwai batang tubuh."),
                    ("4. Kedudukan Pembukaan UUD 1945", "4 Pokok Pikiran Pembukaan & sifat kokoh/abadi (tidak dapat diubah secara hukum formal oleh MPR)."),
                    ("5. Pengertian & Unsur Terbentuknya Negara", "Unsur konstitutif (rakyat, wilayah, pemerintah berdaulat) + unsur deklaratif (pengakuan negara lain)."),
                ],
            )
        ],
        "traps": [
            "Mengira pengakuan dari negara lain adalah unsur konstitutif wajib berdirinya negara; padahal pengakuan adalah unsur deklaratif, sedangkan yang konstitutif adalah rakyat, wilayah, dan pemerintah berdaulat.",
            "Tertukar kewenangan Grasi/Rehabilitasi (Presiden memperhatikan MA) dengan Amnesti/Abolisi (Presiden memperhatikan DPR) pada Pasal 14 UUD 1945.",
        ],
        "cases": [
            {
                "judul": "Studi Kasus HOTS — Kewenangan MK vs MA & Hak Prerogatif Pasal 14",
                "soal": "Presiden berencana memberikan amnesti kepada sejumlah warga binaan terkait kasus politik di daerah tertentu. Sesuai Pasal 14 ayat (2) UUD NRI 1945, pertimbangan lembaga negara mana yang wajib diperhatikan Presiden?",
                "langkah": [
                    "Ingat rumus cepat Pasal 14 UUD 1945: Grasi & Rehabilitasi (urusan yudisial personal → MA), sedangkan Amnesti & Abolisi (urusan massal/politik & penuntutan → DPR).",
                ],
                "jawaban": "Dewan Perwakilan Rakyat (DPR) sesuai Pasal 14 ayat (2) UUD 1945.",
            },
        ],
    },
    {
        "slug": "twk-uud-pengertian-konstitusi",
        "title": "Pengertian Konstitusi, Ciri-Ciri, Klasifikasi, Daya Ikat & Konvensi",
        "level": 2,
        "badge": "Sub-Bab 2.1 · UUD 1945 & Konstitusi",
        "subtitle": "Konstitusi Tertulis vs Tidak Tertulis (Konvensi), Konstitusi Kaku (Rigid) vs Luwes (Fleksibel) & Supremasi Hukum",
        "accent": "#1e3a8a",
        "accent_soft": "#eff6ff",
        "theme": "uud_ham_demokrasi",
        "intro": (
            "Istilah <strong>konstitusi</strong> (Prancis: <em>constituer</em>, membentuk) lebih luas daripada sekadar Undang-Undang Dasar. "
            "Konstitusi mencakup keseluruhan hukum dasar tertulis (UUD) dan hukum dasar tidak tertulis yang tumbuh dalam praktik kenegaraan "
            "bernama <strong>Konvensi Ketatanegaraan</strong>."
        ),
        "table_title": "Klasifikasi & Sifat Konstitusi Menurut Ilmu Hukum Tata Negara",
        "table_headers": ["Klasifikasi", "Pengertian", "Status UUD NRI 1945"],
        "table_rows": [
            ["Tertulis vs Tidak Tertulis", "Tertulis dituangkan dalam naskah resmi (UUD); tidak tertulis berupa konvensi.", "UUD 1945 tertulis; Pidato Presiden 16 Agustus di DPR adalah konvensi."],
            ["Rigid (Kaku) vs Fleksibel", "Rigid butuh prosedur khusus/supermayoritas untuk ubah (Pasal 37); Fleksibel seperti ubah UU biasa.", "UUD 1945 bersifat RIGID karena butuh syarat ketat Pasal 37 UUD 1945."],
            ["Sifat Supel & Singkat", "Memuat aturan pokok sehingga tidak cepat usang; aturan rinci diserahkan ke UU.", "Terdiri atas Pembukaan + 21 Bab, 73 Pasal (plus aturan peralihan/tambahan)."],
        ],
        "traps": [
            "Mengira konvensi tidak boleh ada di Indonesia — padahal selama tidak bertentangan dengan UUD 1945, konvensi sah sebagai pelengkap praktik ketatanegaraan.",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Mengenali Contoh Konvensi Ketatanegaraan Indonesia",
                "soal": "Setiap tanggal 16 Agustus, Presiden menyampaikan pidato kenegaraan di hadapan Sidang Tahunan DPR/MPR meskipun perintah tanggal 16 Agustus tidak tertulis eksplisit dalam pasal UUD 1945. Praktik ini disebut:",
                "langkah": [
                    "Kebiasaan ketatanegaraan yang berlangsung berulang, diterima luas, dan tidak bertentangan dengan UUD tertulis disebut Konvensi.",
                ],
                "jawaban": "Konvensi Ketatanegaraan (hukum dasar tidak tertulis).",
            },
        ],
    },
    {
        "slug": "twk-uud-sejarah-konstitusi",
        "title": "Sejarah UUD 1945 & Konstitusi yang Pernah Berlaku di Indonesia",
        "level": 2,
        "badge": "Sub-Bab 2.2 · UUD 1945 & Konstitusi",
        "subtitle": "Perbandingan Lengkap 5 Periode Konstitusi RI (1945, RIS 1949, UUDS 1950, Orde Lama/Baru, & Amandemen I–IV 1999–2002)",
        "accent": "#1e3a8a",
        "accent_soft": "#eff6ff",
        "theme": "uud_ham_demokrasi",
        "diagram_key": "uud_timeline",
        "intro": (
            "Sejak Proklamasi 1945, Indonesia telah melewati <strong>lima periode pemberlakuan konstitusi</strong> akibat dinamika politik "
            "dan desakan diplomasi KMB 1949. Menguasai tabel perbandingan 5 era ini dan hasil 4 kali Amandemen (1999–2002) mencegah peserta "
            "terjebak soal bentuk negara, sistem pemerintahan, maupun pergeseran lembaga tinggi."
        ),
        "table_title": "Perbandingan 5 Periode Konstitusi RI & Hasil Utama Amandemen I–IV",
        "table_headers": ["Periode & Konstitusi", "Bentuk Negara & Sistem Pemerintahan", "Poin Penting / Perubahan Utama"],
        "table_rows": [
            ["18 Ags 1945 – 27 Des 1949 (UUD 1945 I)", "Kesatuan · Presidensial (bergeser jadi Parlementer via Maklumat 14 Nov 1945).", "MPR lembaga tertinggi; KNIP berfungsi sebagai legislatif sementara."],
            ["27 Des 1949 – 17 Ags 1950 (Konstitusi RIS)", "Serikat (Federal) · Parlementer Semu (Soekarno Presiden, Hatta Perdana Menteri).", "Akibat KMB dengan Belanda; terdiri dari 16 negara bagian."],
            ["17 Ags 1950 – 5 Jul 1959 (UUDS 1950)", "Kesatuan · Parlementer penuh (kabinet dipimpin PM berganti-ganti).", "Pemilu pertama 1955 memilih DPR & Dewan Konstituante."],
            ["5 Jul 1959 – 19 Okt 1999 (Dekrit Presiden)", "Kesatuan · Presidensial (UUD 1945 kembali berlaku murni/konsekuen).", "Dekrit: Bubarkan Konstituante, kembali ke UUD 1945, bentuk MPRS & DPAS."],
            ["1999–2002 – Kini (Amandemen I, II, III, IV)", "Kesatuan · Presidensial Murni & Check-and-Balances (MPR bukan tertinggi lagi).", "Pembatasan presiden max 2 periode (Ps.7), Pilpres langsung, lahir DPD/MK/KY, DPA dihapus, anggaran pendidikan minimal 20%."],
        ],
        "traps": [
            "Mengira sistem pemerintahan saat awal UUD 1945 (1945–1949) murni presidensial terus; nyatanya lewat Maklumat Wakil Presiden No. X dan Maklumat Pemerintah 14 November 1945 terjadi pergeseran praktik ke kabinet parlementer (Sutan Sjahrir sebagai PM).",
            "Mengira DPA masih ada atau MPR masih menjadi lembaga tertinggi negara — pasca Amandemen I–IV, DPA dihapus dan semua lembaga tinggi sejajar (check and balances).",
        ],
        "cases": [
            {
                "judul": "Kasus HOTS: Menguji Pemahaman Perubahan Sistem Ketatanegaraan Pasca-Amandemen",
                "soal": "Sebelum Amandemen UUD 1945, Presiden bertanggung jawab kepada MPR sebagai mandataris karena MPR adalah lembaga tertinggi negara. Perubahan mendasar pasca-Amandemen III dan IV yang menggantikan mekanisme tersebut adalah:",
                "langkah": [
                    "MPR tidak lagi berstatus lembaga tertinggi negara, tidak lagi menyusun GBHN, dan tidak lagi memilih Presiden/Wakil Presiden.",
                    "Presiden & Wapres dipilih langsung oleh rakyat (Pasal 6A) sehingga Presiden sejajar dengan MPR/DPR.",
                ],
                "jawaban": "Kedudukan MPR sejajar dengan Presiden dan Presiden dipilih langsung oleh rakyat (Pasal 6A).",
            },
        ],
    },
    {
        "slug": "twk-uud-hubungan-dasar",
        "title": "UUD 1945 sebagai Konstitusi NKRI & Hubungannya dengan Dasar Negara",
        "level": 2,
        "badge": "Sub-Bab 2.3 · UUD 1945 & Konstitusi",
        "subtitle": "Relasi Kausal-Organis antara Pancasila (Dasar Negara) dan Batang Tubuh (Pasal-Pasal UUD NRI 1945)",
        "accent": "#1e3a8a",
        "accent_soft": "#eff6ff",
        "theme": "uud_ham_demokrasi",
        "intro": (
            "<strong>Pancasila dan UUD NRI 1945</strong> memiliki hubungan material dan fungsional yang tak terpisahkan. Pancasila berfungsi sebagai "
            "<em>pokok kaidah negara fundamental</em> (cita hukum), sedangkan pasal-pasal dalam UUD 1945 berfungsi mengoperasionalkan cita hukum "
            "tersebut menjadi norma konstitusional yang mengikat seluruh warga dan penyelenggara negara."
        ),
        "table_title": "Penjabaran Langsung 5 Sila Pancasila ke dalam Pasal-Pasal UUD NRI 1945",
        "table_headers": ["Sila Pancasila", "Pasal Kunci dalam UUD NRI 1945", "Muatan Konstitusional"],
        "table_rows": [
            ["Sila 1 (Ketuhanan)", "Pasal 29 ayat (1) & (2), Pasal 28E ayat (1)", "Negara berdasar Ketuhanan YME; kemerdekaan tiap penduduk memeluk agama & beribadat."],
            ["Sila 2 (Kemanusiaan)", "Pasal 27 ayat (1), Pasal 28A–28J", "Kedudukan sama di hadapan hukum serta jaminan hak asasi manusia universal."],
            ["Sila 3 (Persatuan)", "Pasal 1 ayat (1), Pasal 35, 36, 36A, 36B", "Negara kesatuan, Bendera Merah Putih, Bahasa Indonesia, Garuda Pancasila, Indonesia Raya."],
            ["Sila 4 (Kerakyatan)", "Pasal 1 ayat (2), Pasal 2–3, Pasal 19–22E", "Kedaulatan berada di tangan rakyat dilaksanakan menurut UUD melalui Pemilu LUBER JURDIL."],
            ["Sila 5 (Keadilan Sosial)", "Pasal 27(2), 31, 33, 34", "Hak pekerjaan layak, pendidikan min. 20% APBN/D, ekonomi kekeluargaan, fakir miskin dipelihara negara."],
        ],
        "traps": [
            "Tertukar pasal atribut negara: Bendera (Pasal 35), Bahasa (Pasal 36), Lambang Negara Garuda & Semboyan Bhinneka Tunggal Ika (Pasal 36A), Lagu Kebangsaan Indonesia Raya (Pasal 36B).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Menentukan Rujukan Pasal Konstitusi untuk Kebijakan Anggaran Pendidikan",
                "soal": "Kementerian Keuangan wajib memastikan alokasi anggaran pendidikan minimal 20% dari APBN sebagai bentuk pengamalan nilai keadilan sosial. Kewajiban konstitusional tersebut diamanatkan secara tegas dalam:",
                "langkah": [
                    "Alokasi minimal 20% anggaran pendidikan diatur dalam Pasal 31 ayat (4) UUD NRI 1945.",
                ],
                "jawaban": "Pasal 31 ayat (4) UUD NRI Tahun 1945.",
            },
        ],
    },
    {
        "slug": "twk-uud-pembukaan",
        "title": "Kedudukan Pembukaan UUD 1945 yang Kokoh, Kuat, dan Abadi",
        "level": 2,
        "badge": "Sub-Bab 2.4 · UUD 1945 & Konstitusi",
        "subtitle": "Makna Alinea I–IV Pembukaan UUD 1945, 4 Pokok Pikiran Pembukaan & Kesepakatan Dasar MPR Tidak Mengubah Pembukaan",
        "accent": "#1e3a8a",
        "accent_soft": "#eff6ff",
        "theme": "uud_ham_demokrasi",
        "intro": (
            "Pembukaan UUD 1945 mengandung makna historis, filosofis, dan yuridis tertinggi sebagai <em>Staatsfundamentalnorm</em>. "
            "Dalam keempat kali Amandemen UUD 1945 (1999–2002), salah satu dari <strong>5 Kesepakatan Dasar MPR</strong> ialah: "
            "<strong>tidak mengubah Pembukaan UUD 1945</strong> karena mengubah Pembukaan berarti membubarkan negara proklamasi 17 Agustus 1945."
        ),
        "table_title": "Bedah Lengkap 4 Alinea & 4 Pokok Pikiran Pembukaan UUD 1945",
        "table_headers": ["Alinea / Pokok Pikiran", "Substansi Dalil", "Padanan Nilai Pancasila"],
        "table_rows": [
            ["Alinea I (Dalil Objektif & Subjektif)", "Penjajahan tidak sesuai perikemanusiaan & perikeadilan; keteguhan bangsa melawan kolonialisme.", "Landasan politik luar negeri bebas aktif anti-penjajahan."],
            ["Alinea II (Cita-Cita Negara)", "Perjuangan menuju pintu gerbang kemerdekaan Indonesia yang merdeka, bersatu, berdaulat, adil, dan makmur.", "Momentum keberhasilan perjuangan bukan akhir, melainkan awal pembangunan."],
            ["Alinea III (Motivasi Spiritual)", "'Atas berkat rahmat Allah Yang Maha Kuasa' — pengakuan kemerdekaan bukan hadiah sekutu & bukan semata usaha fisik.", "Keseimbangan motivasi spiritual religius & moral luhur."],
            ["Alinea IV (4 Tujuan + Dasar Negara)", "Melindungi segenap bangsa, memajukan kesra, mencerdaskan bangsa, ketertiban dunia; + Rumusan 5 Sila Pancasila.", "Memuat 4 tujuan negara, bentuk republik, kedaulatan rakyat, & Pancasila."],
            ["Pokok Pikiran 1 s.d. 4", "1: Persatuan (Sila 3); 2: Keadilan Sosial (Sila 5); 3: Kedaulatan Rakyat (Sila 4); 4: Ketuhanan & Kemanusiaan (Sila 1–2).", "Perhatian: Pokok Pikiran 1 = Sila 3, bukan Sila 1!"],
        ],
        "traps": [
            "JEBAKAN KLASIK BKN: Urutan Pokok Pikiran Pembukaan UUD 1945 TIDAK sama dengan urutan nomor sila! Pokok Pikiran I = Persatuan (Sila 3), II = Keadilan Sosial (Sila 5), III = Kedaulatan Rakyat (Sila 4), IV = Ketuhanan berdasar Kemanusiaan (Sila 1 & 2).",
        ],
        "cases": [
            {
                "judul": "Kasus HOTS: Menguji Urutan Pokok Pikiran Pembukaan UUD 1945",
                "soal": "Negara berkewajiban mewujudkan pemerataan pembangunan dan jaminan sosial bagi seluruh rakyat tanpa terkecuali. Dalam Pembukaan UUD NRI Tahun 1945, amanat ini merupakan cerminan dari Pokok Pikiran ke-:",
                "langkah": [
                    "Ingat urutan Pokok Pikiran Pembukaan UUD 1945: (1) Persatuan, (2) Keadilan Sosial, (3) Kedaulatan Rakyat, (4) Ketuhanan & Kemanusiaan.",
                    "Keadilan sosial merupakan Pokok Pikiran Kedua.",
                ],
                "jawaban": "Pokok Pikiran Kedua (Keadilan Sosial)",
            },
        ],
    },
    {
        "slug": "twk-uud-unsur-negara",
        "title": "Pengertian & Unsur Terbentuknya Negara",
        "level": 2,
        "badge": "Sub-Bab 2.5 · UUD 1945 & Konstitusi",
        "subtitle": "Konvensi Montevideo 1933: Unsur Konstitutif (Rakyat, Wilayah, Pemerintah Berdaulat) vs Unsur Deklaratif (Pengakuan de facto & de jure)",
        "accent": "#1e3a8a",
        "accent_soft": "#eff6ff",
        "theme": "uud_ham_demokrasi",
        "intro": (
            "Menurut Konvensi Montevideo (1933) dan teori ilmu negara, berdirinya sebuah negara mensyaratkan terpenuhinya <strong>unsur konstitutif</strong> "
            "(mutlak harus ada saat negara berdiri) dan didukung oleh <strong>unsur deklaratif</strong> (pengakuan internasional untuk berinteraksi diplomatik)."
        ),
        "table_title": "Perbandingan Unsur Konstitutif vs Deklaratif Berdirinya Negara",
        "table_headers": ["Jenis Unsur", "Komponen", "Catatan Penting Hukum Internasional"],
        "table_rows": [
            ["Konstitutif 1: Rakyat / Penduduk", "Keseluruhan penghuni tetap di wilayah negara (Warga Negara & Orang Asing).", "Tanpa rakyat, tidak ada negara (berbeda dengan 'bangsa' yang terikat budaya)."],
            ["Konstitutif 2: Wilayah Tertentu", "Darat, laut (teritorial/ZEE), udara, serta daerah ekstrateritorial (KBRI).", "Batas wilayah jelas sesuai hukum internasional."],
            ["Konstitutif 3: Pemerintah Berdaulat", "Pemerintahan sah dengan kedaulatan ke dalam (mengatur) & ke luar (mandiri).", "Sifat kedaulatan (Jean Bodin): Asli, Permanen, Tunggal, Tidak Terbatas."],
            ["Deklaratif: Pengakuan Negara Lain", "De facto (kenyataan faktual ada negara) & De jure (sah resmi diplomatik/hukum).", "Mesir negara pertama mengakui de facto & de jure kemerdekaan RI (1946–1947)."],
        ],
        "traps": [
            "Tertukar antara Rakyat (semua orang yang menetap di wilayah RI) dengan Warga Negara (hanya orang yang menurut UU diakui sebagai warga negara resmi RI).",
        ],
        "cases": [
            {
                "judul": "Kasus 1: Membedakan Pengakuan De Facto vs De Jure Negara Lain",
                "soal": "Pada awal kemerdekaan RI, suatu negara sahabat telah menjalin hubungan dagang secara nyata dengan pemerintah RI sebelum meresmikan perjanjian pembukaan kedutaan besar. Pengakuan awal tersebut tergolong pengakuan:",
                "langkah": [
                    "Pengakuan atas kenyataan faktual berdirinya pemerintahan yang efektif disebut de facto; pengakuan resmi berdasar hukum internasional melalui perjanjian diplomatik disebut de jure.",
                ],
                "jawaban": "Pengakuan secara de facto (unsur deklaratif)",
            },
        ],
    },
]
