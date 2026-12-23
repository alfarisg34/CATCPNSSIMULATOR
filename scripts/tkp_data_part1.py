# -*- coding: utf-8 -*-
"""Data narasi, studi kasus HOTS, dan pemetaan visual Modul TKP (Level 1, Level 2, dan Level 3 bagian 1)."""

LEVEL3_ASPECTS_PART1 = [
    {
        "slug": "tkp-aspek-pelayanan-publik",
        "title": "Pelayanan Publik",
        "pilar": "Pilar 1 KepmenPANRB No. 674/2026",
        "berakhlak": "Berorientasi Pelayanan",
        "accent": "#0f766e",
        "accent_soft": "#f0fdfa",
        "image_key": "pelayanan",
        "definisi": (
            "Pelayanan Publik mengukur kemampuan calon ASN menampilkan perilaku keramahtamahan, "
            "kecekatan, transparansi, dan solutivitas dalam bekerja agar mampu memenuhi kebutuhan "
            "serta kepuasan masyarakat sesuai tugas, wewenang, dan standar operasional (SOP) tanpa diskriminasi."
        ),
        "landasan": (
            "Merujuk Lampiran I KepmenPANRB No. 674 Tahun 2026 serta UU No. 25 Tahun 2009 tentang Pelayanan Publik "
            "dan nilai Berorientasi Pelayanan dalam UU No. 20 Tahun 2023 (ASN). Pelayanan prima wajib bersifat "
            "adil, akuntabel, mudah diakses bagi kelompok rentan/disabilitas, dan bebas pungutan liar."
        ),
        "spektrum": [
            ("Skor 1", "Apatis / Menolak", "Mengusir, marah, atau meminta uang/imbalan di luar aturan."),
            ("Skor 2", "Kaku / Ketus", "Menyuruh warga pulang atau membiarkan menunggu tanpa penjelasan."),
            ("Skor 3", "Normatif Pasif", "Menunjuk SOP secara kaku atau melempar tugas ke petugas lain."),
            ("Skor 4", "Ramah Terbatas", "Melayani baik sesuai SOP tetapi butuh eskalasi atau belum tuntas."),
            ("Skor 5", "Prima & Solutif", "Ramah, cekatan, taat SOP, memberi solusi aman, atau berempati penuh."),
        ],
        "indikator": [
            ("Empati & Keramahtamahan", "Menyapa, mendengar aktif keluhan warga, dan menjaga nada suara santun meski antrean padat."),
            ("Anti-Diskriminasi & Aksesibel", "Mendahulukan layanan bagi lansia, ibu hamil, atau disabilitas sesuai prioritas resmi tanpa tebang pilih."),
            ("Kepatuhan Prosedur & Transparansi", "Menolak suap/jalan pintas ilegal, sekaligus memberi jalur solusi resmi yang jelas kepada pemohon."),
            ("Tuntas & Proaktif", "Tidak sekadar menjawab 'tidak bisa', melainkan mengarahkan dokumen apa yang kurang atau kanal layanan alternatif."),
        ],
        "jebakan": [
            "Melanggar hukum/SOP atas nama 'membantu warga' (misal menyerahkan obat keras tanpa resep atau meloloskan berkas fiktif).",
            "Menutup loket tepat waktu saat masih ada warga lansia di antrean tanpa mekanisme penyelesaian atau penjelasan ramah.",
            "Bersikap defensif ketika warga mengkritik lambatnya layanan.",
        ],
        "kasus": [
            {
                "judul": "Kasus HOTS 1 — Tekanan Layanan & Pelanggaran Prosedur Medis",
                "soal": (
                    "Anda bertugas sebagai petugas farmasi RSUD. Seorang pasien memaksa membeli obat keras "
                    "yang wajib resep dokter karena mengaku resepnya hilang, bahkan menyelipkan uang tip agar Anda memprosesnya. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Menolak tegas pemberian uang dan permintaan obat tanpa resep, menjelaskan risiko keselamatannya secara santun, serta mengarahkan pasien ke poli/UGD untuk memperoleh resep dokter resmi.", 5, "Menggabungkan integritas (tolak suap & taat SOP keselamatan), empati komunikasi, dan solusi nyata menuju poli/UGD."),
                    ("B", "Menolak permintaan tersebut sesuai SOP farmasi dan menyarankan pasien kembali ke dokter pemeriksa untuk meminta salinan resep.", 4, "Benar secara prosedur dan penolakan, namun penjelasan risiko serta fasilitasi akses poli/UGD masih minimal."),
                    ("C", "Meminta kepala instalasi farmasi berbicara langsung dengan pasien agar tidak terjadi keributan di loket.", 3, "Aman secara hierarki tetapi kurang mandiri untuk masalah yang masih berada dalam wewenang petugas loket."),
                    ("D", "Menegur pasien dengan nada tinggi karena mencoba menyuap petugas rumah sakit.", 2, "Benar menolak suap, namun respons emosional dan tidak solutif merusak citra keramahan pelayanan publik."),
                    ("E", "Memberikan setengah dosis obat saja tanpa mengambil uang tip sebagai bentuk kemanusiaan.", 1, "Melanggar SOP keselamatan pasien dan aturan hukum farmasi meskipun tanpa menerima imbalan."),
                ],
            },
            {
                "judul": "Kasus HOTS 2 — Antrean Padat Menjelang Jam Istirahat",
                "soal": (
                    "Lima menit sebelum jam istirahat siang, masih ada seorang warga lansia dari kecamatan terpencil "
                    "yang menunggu verifikasi berkas administrasi kependudukan. Rekan loket sebelah sudah bersiap menutup komputer. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Meminta izin menunda istirahat sebentar untuk menuntaskan verifikasi berkas lansia tersebut dengan ramah hingga selesai.", 5, "Prioritas pelayanan prima kepada kelompok rentan yang menempuh jarak jauh dengan pengorbanan kecil yang sangat berdampak."),
                    ("B", "Memeriksa kelengkapan berkasnya terlebih dahulu agar setelah jam istirahat berkas langsung diproses prioritas.", 4, "Peduli dan membantu memitigasi waktu tunggu, meski lansia tetap harus menunggu lebih lama."),
                    ("C", "Menjelaskan bahwa loket segera istirahat dan mempersilakan antre lagi pukul 13.00 dengan sopan.", 3, "Sopan mengikuti jadwal, namun kaku terhadap situasi warga lansia dari daerah terpencil."),
                    ("D", "Menyerahkan berkas ke petugas keamanan agar dititipkan untuk diproses sore hari.", 2, "Melempar tanggung jawab layanan administratif ke pihak yang tidak berwenang."),
                    ("E", "Menutup tirai loket tepat waktu sesuai aturan jam kerja tanpa memberi informasi.", 1, "Apatis dan mengabaikan etika pelayanan publik."),
                ],
            },
        ],
    },
    {
        "slug": "tkp-aspek-sosial-budaya",
        "title": "Sosial Budaya",
        "pilar": "Pilar 3 KepmenPANRB No. 674/2026",
        "berakhlak": "Harmonis",
        "accent": "#059669",
        "accent_soft": "#ecfdf5",
        "image_key": "kebinekaan",
        "definisi": (
            "Sosial Budaya menilai kemampuan ASN beradaptasi, berinteraksi, dan bekerja secara efektif di tengah "
            "masyarakat serta rekan kerja yang majemuk (beragam suku, agama, bahasa, adat, status sosial, dan latar belakang)."
        ),
        "landasan": (
            "Mengacu Lampiran I KepmenPANRB No. 674 Tahun 2026 dan Nilai Dasar ASN Harmonis (UU No. 20/2023): "
            "menghargai setiap orang apa pun latar belakangnya, suka menolong orang lain, serta membangun lingkungan kerja yang kondusif."
        ),
        "spektrum": [
            ("Skor 1", "Eksklusif / Diskriminatif", "Memilih bergaul hanya dengan kelompok sendiri atau merendahkan adat lain."),
            ("Skor 2", "Menghindar / Canggung", "Menjaga jarak dari rekan/warga berbeda budaya tanpa berupaya memahami."),
            ("Skor 3", "Toleran Pasif", "Tidak mengganggu tradisi lain tetapi belum aktif membangun kebersamaan."),
            ("Skor 4", "Inklusif Kooperatif", "Menghormati perbedaan dan bekerja sama baik meski di lingkungan baru."),
            ("Skor 5", "Harmonis & Merangkul", "Proaktif mempelajari budaya lokal, merangkul keragaman, dan menjembatani harmoni."),
        ],
        "indikator": [
            ("Kepekaan Lintas Budaya", "Aktif mempelajari norma, bahasa, dan etiket masyarakat setempat saat ditempatkan di daerah baru."),
            ("Komunikasi Inklusif", "Menggunakan bahasa Indonesia yang jelas saat rapat resmi agar tidak ada rekan dari daerah lain yang terisolasi."),
            ("Keadilan Tanpa Stereotip", "Menilai kinerja dan melayani warga semata berdasarkan kebutuhan dan aturan, bukan prasangka ras/agama/asal daerah."),
            ("Mediasi Sosial Konstruktif", "Menghadirkan dialog kekeluargaan bila terjadi gesekan budaya atau perbedaan kebiasaan di kantor."),
        ],
        "jebakan": [
            "Menganggap kebiasaan daerah asal sendiri paling benar atau menertawakan logat/adat rekan baru.",
            "Membentuk kelompok eksklusif berbasis kesamaan daerah di lingkungan kerja sehingga mengucilkan pegawai lain.",
            "Mengalah sampai mengorbankan norma hukum atau etika kantor demi 'menghormati adat'.",
        ],
        "kasus": [
            {
                "judul": "Kasus HOTS 1 — Penempatan CPNS di Daerah Adat Baru",
                "soal": (
                    "Anda baru lulus CPNS dan ditempatkan di kabupaten yang mayoritas warganya menggunakan bahasa daerah "
                    "dan memiliki tradisi upacara adat bulanan yang memengaruhi jadwal kegiatan desa. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Aktif mempelajari kosakata dasar bahasa setempat, menghormati tradisi lokal, serta menyelaraskan jadwal sosialisasi program agar diterima warga.", 5, "Menunjukkan adaptasi sosial budaya tertinggi: empatik, proaktif belajar budaya lokal, sekaligus menjamin kinerja program instansi."),
                    ("B", "Menjaga sikap ramah dan mengikuti acara adat bila diundang oleh pimpinan unit kerja.", 4, "Sopan dan kooperatif, namun inisiatif proaktif membangun kedekatan budaya masih pasif."),
                    ("C", "Tetap bekerja sesuai jadwal kantor pusat sambil tidak mencampuri urusan adat warga setempat.", 3, "Profesional namun kaku secara kultural sehingga berisiko lambat diterima masyarakat."),
                    ("D", "Meminta warga selalu menggunakan bahasa formal Indonesia saat berinteraksi di luar forum resmi.", 2, "Kurang luwes menghadapi kondisi masyarakat majemuk di daerah."),
                    ("E", "Mengajukan pindah mutasi karena merasa kesulitan berkomunikasi dengan masyarakat lokal.", 1, "Menghindari tantangan adaptasi sosial budaya dan rendah komitmen pengabdian."),
                ],
            },
            {
                "judul": "Kasus HOTS 2 — Penggunaan Bahasa Daerah dalam Rapat Tim Multikultural",
                "soal": (
                    "Saat rapat tim penyusunan anggaran, beberapa rekan senior asyik berdiskusi menggunakan bahasa daerah mereka, "
                    "sementara dua pegawai baru dari luar provinsi tampak kebingungan dan terdiam. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Mengingatkan secara santun dan akrab agar diskusi rapat menggunakan bahasa Indonesia supaya seluruh anggota tim dapat memahami dan berkontribusi.", 5, "Menjaga inklusivitas dan harmoni tim tanpa menyinggung rekan senior."),
                    ("B", "Menerjemahkan poin penting diskusi ke bahasa Indonesia di papan tulis atau ringkasan rapat agar pegawai baru ikut paham.", 4, "Sangat membantu, meski lebih efektif bila komunikasi tim langsung disepakati memakai bahasa pemersatu."),
                    ("C", "Menjelaskan ulang hasil rapat secara pribadi kepada dua pegawai baru setelah rapat selesai.", 3, "Peduli, namun pegawai baru tetap kehilangan hak berpartisipasi selama rapat berlangsung."),
                    ("D", "Diam saja karena segan menegur rekan senior di forum rapat.", 2, "Membiarkan kondisi tidak inklusif berlarut-larut."),
                    ("E", "Ikut bercanda dengan bahasa daerah tersebut agar suasana tetap cair.", 1, "Memperkuat eksklusivitas dan mengabaikan rekan lain."),
                ],
            },
        ],
    },
    {
        "slug": "tkp-aspek-tik",
        "title": "Teknologi Informasi dan Komunikasi (TIK)",
        "pilar": "Pilar 4 KepmenPANRB No. 674/2026 (Adaptasi TIK)",
        "berakhlak": "Adaptif & Kompeten",
        "accent": "#0284c7",
        "accent_soft": "#f0f9ff",
        "image_key": "tik",
        "definisi": (
            "Adaptasi terhadap Perkembangan TIK menilai kesiapan ASN mempelajari, mengadopsi, dan memanfaatkan "
            "sistem digital, otomasi layanan, serta keamanan siber secara produktif dan etis untuk meningkatkan kualitas kerja."
        ),
        "landasan": (
            "KepmenPANRB No. 674/2026 menamai pilar ini 'Adaptasi Terhadap Perkembangan TIK', selaras dengan agenda "
            "SPBE (Sistem Pemerintahan Berbasis Elektronik) dan Core Values Adaptif & Kompeten dalam UU ASN No. 20/2023."
        ),
        "spektrum": [
            ("Skor 1", "Menolak Digitalisasi", "Enggan memakai aplikasi baru dan tetap bersikeras memakai cara manual."),
            ("Skor 2", "Mengeluh / Lalai Keamanan", "Membuka tautan mencurigakan, berbagi password, atau pasif menunggu orang lain."),
            ("Skor 3", "Pengguna Pasif", "Memakai sistem baru sekadar sebatas perintah minimum tanpa pendalaman."),
            ("Skor 4", "Cepat Belajar Mandiri", "Mengikuti pelatihan aplikasi baru dan memakainya dengan lancar di unit kerja."),
            ("Skor 5", "Penggerak & Aman Siber", "Cepat menguasai, mengoptimalkan efisiensi tim, serta menjaga keamanan data/etika digital."),
        ],
        "indikator": [
            ("Keterbukaan pada Sistem Baru (SPBE)", "Antusias mencoba aplikasi e-office, tanda tangan elektronik, atau dashboard layanan baru meski awalnya terasa rumit."),
            ("Pendampingan Rekan Senior/Tim", "Mengajari rekan yang kesulitan bermigrasi dari sistem kertas ke sistem digital secara sabar."),
            ("Keamanan Data & Etika Siber", "Menjaga kerahasiaan akun, melakukan backup data berkala, dan memverifikasi tautan/dokumen sebelum mengklik atau menyebarkan."),
            ("Pemanfaatan Media Sosial Bijak", "Tidak mengunggah data rahasia dinas, ujaran kebencian, atau keluhan internal instansi ke media sosial."),
        ],
        "jebakan": [
            "Menyerahkan pekerjaan berbasis aplikasi sepenuhnya kepada staf muda/honorer karena merasa tidak mahir TIK.",
            "Menyebarkan file internal berisi NIK/data warga melalui grup publik atau menyimpan password di tempat terbuka.",
            "Bereaksi emosional saat terjadi gangguan teknis (misal komputer mati karena kabel tersenggol) alih-alih menyelamatkan/memulihkan pekerjaan secara tenang.",
        ],
        "kasus": [
            {
                "judul": "Kasus HOTS 1 — Migrasi Aplikasi E-Arsip Baru yang Dikeluhkan Tim",
                "soal": (
                    "Instansi Anda mewajibkan peralihan pelaporan bulanan dari dokumen cetak ke aplikasi dashboard terpadu. "
                    "Sebagian besar rekan di divisi Anda merasa aplikasi baru tersebut rumit dan lebih lambat di awal. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Mempelajari panduan aplikasi hingga mahir, menggunakannya untuk laporan divisi, serta membuat panduan ringkas atau mendampingi rekan yang kesulitan.", 5, "Menunjukkan adaptasi TIK terbaik: menguasai teknologi secara mandiri sekaligus membantu akselerasi adopsi tim."),
                    ("B", "Mengikuti pelatihan yang disediakan kantor dan mulai beralih menggunakan aplikasi baru tersebut secara bertahap.", 4, "Adaptif dan patuh kebijakan, namun belum berperan mendorong kemudahan bagi tim."),
                    ("C", "Menggunakan aplikasi baru hanya saat diminta atasan, sementara draf kerja tetap dibuat manual.", 3, "Setengah hati beradaptasi sehingga menimbulkan kerja ganda."),
                    ("D", "Meminta staf IT menginputkan seluruh data divisi agar pekerjaan tidak terlambat.", 2, "Bergantung pada pihak lain dan gagal membangun literasi digital pribadi."),
                    ("E", "Mengusulkan penundaan penerapan sistem digital sampai seluruh pegawai merasa nyaman.", 1, "Menghambat transformasi digital dan efisiensi pelayanan publik."),
                ],
            },
            {
                "judul": "Kasus HOTS 2 — Keamanan Data & Pesan Phishing Mengatasnamakan Pimpinan",
                "soal": (
                    "Anda menerima pesan WhatsApp dari nomor tak dikenal berfoto profil Kepala Dinas yang meminta pengiriman "
                    "rekap data kepegawaian beserta tautan formulir verifikasi akun e-kinerja dalam 15 menit. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Tidak mengeklik tautan maupun mengirim data, memverifikasi langsung ke saluran resmi/ajudannya, dan mengingatkan grup unit kerja agar waspada phishing.", 5, "Menerapkan prinsip kehati-hatian keamanan informasi, verifikasi prosedural, serta proteksi kolektif organisasi."),
                    ("B", "Mengabaikan pesan tersebut dan mengonfirmasi ke bagian kepegawaian apakah ada permintaan resmi.", 4, "Aman dan terverifikasi, meski belum mengedukasi/mengingatkan rekan lain terhadap modus serupa."),
                    ("C", "Memblokir nomor tersebut langsung tanpa menanyakan ke siapa pun.", 3, "Melindungi diri sendiri, namun risiko rekan lain tertipu masih tetap ada."),
                    ("D", "Mengirim sebagian data umum dulu sambil menunggu balasan konfirmasi pimpinan.", 2, "Tetap berisiko membocorkan informasi internal kepada penipu."),
                    ("E", "Segera mengisi formulir dan mengirim data karena takut ditegur terlambat oleh pimpinan.", 1, "Lalai keamanan siber dan berpotensi menyebabkan kebocoran data instansi."),
                ],
            },
        ],
    },
    {
        "slug": "tkp-aspek-profesionalisme",
        "title": "Profesionalisme",
        "pilar": "Pilar 5 KepmenPANRB No. 674/2026",
        "berakhlak": "Kompeten & Akuntabel",
        "accent": "#1e40af",
        "accent_soft": "#eff6ff",
        "image_key": "strategi",
        "definisi": (
            "Profesionalisme menilai kemampuan ASN melaksanakan tugas, fungsi, dan tanggung jawab jabatannya secara "
            "berkompeten, disiplin, objektif, patuh SOP, serta konsisten memprioritaskan kepentingan dinas di atas urusan pribadi."
        ),
        "landasan": (
            "Sesuai Lampiran I KepmenPANRB No. 674 Tahun 2026 serta nilai Akuntabel dan Kompeten (UU No. 20/2023): "
            "melaksanakan tugas dengan kualitas terbaik, cermat, jujur, disiplin, dan bertanggung jawab penuh atas hasil kerja."
        ),
        "spektrum": [
            ("Skor 1", "Lalai / Mangkir", "Meninggalkan kewajiban kantor, memanipulasi laporan, atau mengabaikan mutu."),
            ("Skor 2", "Asal Selesai", "Bekerja sekadar menggugurkan kewajiban atau menyalahkan faktor eksternal."),
            ("Skor 3", "Patuh Standar Dasar", "Menjalankan tugas rutin sesuai perintah tetapi enggan mengambil tanggung jawab lebih."),
            ("Skor 4", "Bertanggung Jawab", "Menyelesaikan pekerjaan tepat waktu dan tetap menjaga mutu meski sibuk."),
            ("Skor 5", "Teladan Berintegritas", "Menjaga mutu tertinggi, jujur mengakui & memperbaiki kelalaian, dan siap evaluasi."),
        ],
        "indikator": [
            ("Prioritas Kepentingan Kedinasan", "Menyelesaikan agenda tugas mendesak/negara secara tuntas sebelum urusan pribadi bila terjadi benturan jadwal wajar."),
            ("Kualitas, Akurasi & Akuntabilitas", "Memeriksa ulang data/dokumen sebelum diserahkan dan berani bertanggung jawab bila ditemukan kekeliruan."),
            ("Kerendahan Hati Pasca-Pujian/Selesai Tugas", "Tidak cepat berpuas diri saat tugas selesai lebih cepat; memanfaatkannya untuk evaluasi mutu dan koordinasi tugas berikutnya."),
            ("Objektivitas Profesional", "Menjaga batas profesional antara hubungan keluarga/pertemanan dan keputusan kerja dinas."),
        ],
        "jebakan": [
            "Menuntut pujian atau ingin diumumkan prestasinya ke publik/atasan ketika berhasil menyelesaikan tugas sebelum tenggat.",
            "Menutup-nutupi kesalahan input data agar tidak ditegur pimpinan.",
            "Mengabaikan kualitas pekerjaan dengan alasan fasilitas kantor terbatas atau beban kerja tinggi.",
        ],
        "kasus": [
            {
                "judul": "Kasus HOTS 1 — Kesalahan Data pada Laporan yang Sudah Terlanjur Dikirim",
                "soal": (
                    "Satu jam setelah Anda mengirim laporan realisasi anggaran ke pimpinan untuk bahan rapat esok pagi, "
                    "Anda menyadari terdapat salah satu tabel angka yang keliru input akibat ketidaktelitian. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Segera mengoreksi data, menyampaikan laporan revisi secara jujur kepada pimpinan disertai penjelasan bagian yang diperbaiki, dan melakukan pengecekan ganda.", 5, "Menunjukkan akuntabilitas, kejujuran profesional, dan solusi korektif sebelum rapat berlangsung."),
                    ("B", "Memperbaiki tabel tersebut malam itu juga lalu menyerahkannya keesokan pagi sebelum rapat dimulai.", 4, "Bertanggung jawab memperbaiki, namun keterlambatan pemberitahuan berisiko membuat pimpinan membaca draf lama lebih dulu."),
                    ("C", "Mengabari rekan satu tim untuk menyiapkan angka yang benar jika nanti ditanya saat rapat.", 3, "Bersifat defensif dan tidak proaktif meluruskan dokumen resmi."),
                    ("D", "Menunggu pimpinan menemukan kekeliruan terlebih dahulu agar tidak dianggap ceroboh.", 2, "Menghindari tanggung jawab dan membahayakan akurasi keputusan rapat."),
                    ("E", "Membiarkannya saja karena selisih angka dianggap tidak terlalu memengaruhi kesimpulan umum.", 1, "Melanggar prinsip akuntabilitas dan integritas data ASN."),
                ],
            },
            {
                "judul": "Kasus HOTS 2 — Tugas Selesai Lebih Cepat Sebelum Tenggat Waktu",
                "soal": (
                    "Tugas analisis data triwulanan berhasil Anda selesaikan dua hari lebih cepat dari tenggat dan mendapat apresiasi pimpinan. Sikap Anda selanjutnya..."
                ),
                "opsi": [
                    ("A", "Melakukan peninjauan ulang kelengkapan detail tugas, lalu berkonsultasi dengan atasan mengenai prioritas pekerjaan berikutnya yang bisa dibantu.", 5, "Profesional, rendah hati, menjaga mutu akhir, serta inisiatif produktif bagi organisasi."),
                    ("B", "Mengucapkan terima kasih lalu mulai merapikan arsip dokumen kerja divisi sambil menunggu penugasan baru.", 4, "Positif dan produktif, meski belum proaktif berkoordinasi mengenai agenda prioritas pimpinan."),
                    ("C", "Bersyukur dan memanfaatkan waktu tersisa untuk beristirahat sejenak agar siap tugas berikutnya.", 3, "Wajar secara manusiawi namun kurang inisiatif kerja."),
                    ("D", "Menceritakan keberhasilan tersebut kepada rekan seruangan agar mereka termotivasi bekerja cepat.", 2, "Berpotensi terkesan membanggakan diri."),
                    ("E", "Meminta pimpinan mengumumkan hasil kerja Anda di forum resmi agar menjadi catatan kinerja.", 1, "Berorientasi pengakuan pribadi berlebihan dan tidak rendah hati."),
                ],
            },
        ],
    },
    {
        "slug": "tkp-aspek-jejaring-kerja",
        "title": "Jejaring Kerja",
        "pilar": "Pilar 2 KepmenPANRB No. 674/2026",
        "berakhlak": "Kolaboratif",
        "accent": "#2563eb",
        "accent_soft": "#eff6ff",
        "image_key": "tik",
        "definisi": (
            "Jejaring Kerja menilai kemampuan calon ASN dalam membangun, membina, dan memelihara relasi kerja sama "
            "yang produktif, berbagi informasi secara terbuka, serta berkolaborasi lintas unit maupun lintas instansi."
        ),
        "landasan": (
            "Mengacu Lampiran I KepmenPANRB No. 674/2026 dan Nilai Dasar ASN Kolaboratif (UU No. 20/2023): "
            "memberi kesempatan berbagai pihak berkontribusi, terbuka bekerja sama menghasilkan nilai tambah, dan menggerakkan pemanfaatan sumber daya bersama."
        ),
        "spektrum": [
            ("Skor 1", "Silo / Ego Sektoral", "Menutup akses data dari divisi/instansi lain atau bekerja terisolasi."),
            ("Skor 2", "Transaksional Sempit", "Hanya berkoordinasi dengan pihak yang dekat secara pribadi atau menguntungkan."),
            ("Skor 3", "Koordinasi Formal", "Menjawab koordinasi jika diminta resmi tanpa membangun relasi berkelanjutan."),
            ("Skor 4", "Aktif Bersinergi", "Menjaga komunikasi rutin lintas divisi dan bersedia membantu mitra kerja."),
            ("Skor 5", "Kolaborator Strategis", "Menghilangkan ego sektoral, menyelaraskan tujuan lintas sektor, dan memelihara kepercayaan jangka panjang."),
        ],
        "indikator": [
            ("Komunikasi Dua Arah & Berbagi Informasi", "Memastikan mitra/lintas instansi memperoleh informasi terbaru secara jelas dan tepat waktu."),
            ("Menghapus Ego Sektoral", "Mengutamakan hasil pelayanan lintas sektor daripada klaim keberhasilan unit sendiri."),
            ("Keberlanjutan Relasi", "Menindaklanjuti rapat atau perjanjian kerja sama dengan koordinasi nyata, bukan berhenti pada seremoni."),
            ("Asertivitas Profesional", "Berani menyelaraskan ekspektasi atau menolak permintaan di luar koridor aturan secara santun tanpa merusak hubungan baik."),
        ],
        "jebakan": [
            "Menolak permintaan kerja sama lintas bagian karena merasa bukan tanggung jawab tupoksi semata tanpa memberi alternatif koordinasi.",
            "Menyimpan pengetahuan/kontak penting untuk diri sendiri agar terlihat paling dibutuhkan.",
            "Mengiyakan semua permintaan di luar kapasitas kerja (tidak asertif) hingga akhirnya komitmen berantakan.",
        ],
        "kasus": [
            {
                "judul": "Kasus HOTS 1 — Ego Sektoral Antarbidang Menghambat Proyek Layanan",
                "soal": (
                    "Program digitalisasi perizinan terpadu terhambat karena bidang Anda dan bidang perizinan saling menunggu "
                    "data teknis serta menganggap bagian lain yang seharusnya lebih dulu bertindak. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Menginisiasi pertemuan koordinasi informal maupun resmi kedua bidang untuk menyepakati pembagian alur data dan jadwal kerja bersama.", 5, "Menerapkan inti Jejaring Kerja: memutus ego sektoral, membangun jembatan komunikasi, dan mendorong kolaborasi konkret."),
                    ("B", "Melaporkan kendala koordinasi kepada pimpinan unit agar segera diturunkan instruksi pembagian tugas tertulis.", 4, "Solutif secara struktural, namun menunggu arahan atas tanpa inisiatif komunikasi horizontal."),
                    ("C", "Mengirimkan data yang sudah tersedia di bidang Anda sambil menunggu bidang sebelah menindaklanjuti.", 3, "Sudah mulai bergerak, tetapi tanpa sinkronisasi jadwal risiko hambatan berulang tetap tinggi."),
                    ("D", "Mengerjakan bagian yang berkaitan dengan bidang Anda saja agar tidak menyalahi kewenangan.", 2, "Memperkuat sekat sektoral dan memperlambat proyek bersama."),
                    ("E", "Menunggu bidang perizinan menghubungi terlebih dahulu karena merekalah pemilik layanan utama.", 1, "Pasif dan menunjukkan ego sektoral tinggi."),
                ],
            },
            {
                "judul": "Kasus HOTS 2 — Menjaga Hubungan Baik saat Diminta Membantu di Luar Kapasitas",
                "soal": (
                    "Seorang mitra dari instansi lain meminta Anda mempercepat penyusunan draf analisis hari ini juga, "
                    "padahal Anda sedang menangani audit internal berbatas waktu sore nanti. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Menjelaskan kondisi jadwal audit dengan santun, menyepakati waktu penyelesaian realistis besok pagi, dan langsung mengirim dokumen referensi awal yang ia butuhkan.", 5, "Komunikatif, asertif menjaga kualitas amanah utama, sekaligus tetap suportif memelihara jejaring kemitraan."),
                    ("B", "Menyampaikan maaf bahwa hari ini fokus audit dan berjanji akan mengerjakan permintaannya keesokan hari.", 4, "Jujur dan sopan, namun belum memberi bantuan awal yang meringankan mitra."),
                    ("C", "Menerima permintaan tersebut meski sadar salah satu pekerjaan kemungkinan tidak selesai optimal.", 3, "Kurang asertif dalam mengelola prioritas sehingga berisiko menurunkan mutu kerja."),
                    ("D", "Mengarahkan mitra tersebut menghubungi staf lain tanpa menjelaskan situasinya lebih dulu.", 2, "Terlalu singkat dan berkesan melempar mitra tanpa pendampingan."),
                    ("E", "Menolak langsung dengan alasan di luar tugas pokok Anda.", 1, "Kaku dan merusak relasi kolaboratif antarinstansi."),
                ],
            },
        ],
    },
    {
        "slug": "tkp-aspek-integritas-diri",
        "title": "Integritas Diri",
        "pilar": "Sub-Aspek Pendalaman (Terkait Pilar 5 Profesionalisme)",
        "berakhlak": "Akuntabel & Loyal",
        "accent": "#b45309",
        "accent_soft": "#fffbeb",
        "image_key": "kebinekaan",
        "definisi": (
            "Integritas Diri mengukur keselarasan antara hati, ucapan, dan tindakan nyata seorang ASN terhadap "
            "nilai moral, kode etik profesi, aturan hukum, kejujuran, serta keberanian menolak segala bentuk korupsi, kolusi, nepotisme, dan gratifikasi."
        ),
        "landasan": (
            "Dalam UU No. 20/2023 tentang ASN, nilai Akuntabel menegaskan ASN wajib melaksanakan tugas dengan jujur, "
            "bertanggung jawab, cermat, disiplin, berintegritas tinggi, serta tidak menyalahgunakan kewenangan jabatan."
        ),
        "spektrum": [
            ("Skor 1", "Kompromi / Curang", "Menerima gratifikasi, memalsukan absen/SPJ, atau memanfaatkan wewenang."),
            ("Skor 2", "Ikut Arus Salah", "Ikut-ikutan pulang cepat atau membiarkan kecurangan karena 'semua juga begitu'."),
            ("Skor 3", "Jujur untuk Diri Sendiri", "Tidak ikut curang, tetapi membiarkan pelanggaran terjadi di depan mata."),
            ("Skor 4", "Tegas Menolak & Lapor", "Menolak gratifikasi/kecurangan pribadi dan mengingatkan pihak terkait secara baik."),
            ("Skor 5", "Penjaga Etika & Sistem", "Tegas menolak, berani melaporkan lewat mekanisme resmi, dan tetap konsisten saat tanpa pengawasan."),
        ],
        "indikator": [
            ("Konsistensi Tanpa Pengawasan", "Tetap masuk dan pulang tepat waktu serta menyelesaikan tugas penuh meski atasan sedang dinas luar."),
            ("Anti-Gratifikasi & Anti-Suap", "Menolak pemberian hadiah/uang terkait jabatan secara sopan namun tegas, serta melaporkannya bila sulit ditolak langsung (mekanisme KPK/UPG)."),
            ("Keberanian Moral (Whistleblowing Etis)", "Tidak mendiamkan kecurangan terhadap pihak lemah atau penyimpangan anggaran; menegur secara santun/prosedural."),
            ("Loyalitas pada Aturan, Bukan Kompromi Kelompok", "Tidak menukar integritas demi 'solidaritas semu' rekan kerja yang melanggar tata tertib."),
        ],
        "jebakan": [
            "Ikut melanggar aturan (misal titip absen atau pulang 1 jam lebih awal) dengan alasan solidaritas/kesetiakawanan.",
            "Membiarkan kecurangan terhadap orang lain (misal kasir mencurangi pembeli tunanetra) karena menganggap bukan urusan kita.",
            "Menerima parsel/uang dari vendor dengan niat 'tidak enak kalau menolak' lalu menganggap tidak memengaruhi keputusan.",
        ],
        "kasus": [
            {
                "judul": "Kasus HOTS 1 — Solidaritas Semu Pulang Lebih Awal Saat Atasan Dinas",
                "soal": (
                    "Pimpinan unit sedang tugas luar kota selama tiga hari. Beberapa rekan mengajak Anda pulang satu jam "
                    "lebih awal dari ketentuan jam kerja karena pekerjaan harian dirasa sudah selesai. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Menolak ajakan tersebut secara halus, tetap bekerja sesuai jam kerja hingga selesai, dan memanfaatkan waktu tersisa untuk merapikan rencana kerja esok hari.", 5, "Konsisten menjaga disiplin waktu meski tanpa pengawasan serta tetap menjaga hubungan baik dengan rekan."),
                    ("B", "Menyampaikan bahwa Anda memilih pulang sesuai jadwal resmi kantor karena masih ada berkas yang perlu dicek.", 4, "Benar dalam prinsip disiplin, meski sikap teladan positifnya masih terbatas pada diri sendiri."),
                    ("C", "Pulang tepat waktu namun merasa tidak enak hati karena dikira kurang kompak.", 3, "Patuh aturan tetapi integritas belum diiringi keyakinan moral yang kokoh."),
                    ("D", "Ikut pulang lebih awal satu kali saja agar tidak dianggap kaku oleh tim.", 2, "Mengorbankan kepatuhan aturan demi konformitas kelompok."),
                    ("E", "Ikut pulang lebih awal setiap hari selama pimpinan tidak berada di kantor.", 1, "Pelanggaran integritas dan kedisiplinan kerja ASN."),
                ],
            },
            {
                "judul": "Kasus HOTS 2 — Tawaran Terima Kasih Vendor Usai Proyek Pengadaan",
                "soal": (
                    "Setelah proses verifikasi kontrak pengadaan selesai objektif dan akuntabel, perwakilan penyedia barang/jasa "
                    "menemui Anda secara pribadi untuk memberikan amplop ucapan terima kasih atas kelancaran administrasi. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Menolak secara santun sambil menjelaskan bahwa hal tersebut merupakan bagian tugas ASN yang dilarang menerima gratifikasi, lalu melaporkan upaya pemberian ke atasan/UPG.", 5, "Menegakkan integritas anti-gratifikasi secara tegas, sopan, edukatif, dan sesuai prosedur pelaporan."),
                    ("B", "Menolak langsung pemberian tersebut dengan sopan karena menyadari hal itu bertentangan dengan kode etik pegawai.", 4, "Integritas pribadi kuat, namun pelaporan pencatatan ke UPG/atasan sebagai pencegahan sistemik belum dilakukan."),
                    ("C", "Meminta vendor memberikannya kepada kas sosial kantor saja agar tidak menyinggung perasaan.", 3, "Tetap termasuk gratifikasi yang dilarang walaupun dialihkan ke kas sosial."),
                    ("D", "Menerima sambil memastikan nilai pemberiannya kecil dan proyek sudah selesai.", 2, "Gratifikasi terkait jabatan tetap melanggar aturan meski proyek telah usai."),
                    ("E", "Menerima sebagai rezeki karena merasa telah bekerja keras lembur untuk proyek tersebut.", 1, "Pelanggaran integritas dan indikasi praktik koruptif."),
                ],
            },
        ],
    },
    {
        "slug": "tkp-aspek-semangat-berprestasi",
        "title": "Semangat Berprestasi",
        "pilar": "Sub-Aspek Pendalaman (Terkait Pilar 5 Profesionalisme)",
        "berakhlak": "Kompeten",
        "accent": "#0369a1",
        "accent_soft": "#f0f9ff",
        "image_key": "strategi",
        "definisi": (
            "Semangat Berprestasi mengukur dorongan internal (motivasi berprestasi) calon ASN untuk senantiasa "
            "menetapkan standar kinerja tinggi, melampaui target minimal, pantang menyerah saat gagal, dan konsisten meningkatkan kualitas diri."
        ),
        "landasan": (
            "Selaras dengan Nilai Dasar ASN Kompeten (UU No. 20/2023): meningkatkan kompetensi diri untuk menjawab "
            "tantangan yang selalu berubah dan melaksanakan tugas dengan kualitas terbaik."
        ),
        "spektrum": [
            ("Skor 1", "Puas Diri / Menyerah", "Berhenti berusaha saat gagal, bekerja asal-asalan, atau mencari jalan curang."),
            ("Skor 2", "Bekerja Sekadar Standar", "Hanya mengejar target minimum asal tidak mendapat sanksi atasan."),
            ("Skor 3", "Antusias Saat Kondusif", "Bersemangat jika diberi insentif atau tugas mudah, namun surut saat jenuh."),
            ("Skor 4", "Gigih & Terarah", "Evaluasi diri saat gagal dan terus memperbaiki pencapaian target kerja."),
            ("Skor 5", "Unggul & Menginspirasi", "Berorientasi kualitas terbaik, menjadikan kegagalan batu loncatan, dan melampaui standar dengan etis."),
        ],
        "indikator": [
            ("Orientasi Kualitas di Atas Target Minimum", "Berusaha menghasilkan karya/layanan di atas rata-rata standar tanpa mengabaikan etika dan kolaborasi."),
            ("Ketangguhan Menghadapi Kegagalan", "Mengevaluasi penyebab kekalahan/kegagalan lalu menyusun strategi perbaikan untuk kesempatan berikutnya."),
            ("Mengatasi Kebosanan Kerja Rutin", "Menciptakan perbaikan metode atau target pengembangan pribadi agar tetap produktif meski pekerjaan terasa berulang."),
            ("Etos Kerja Sehat & Kolaboratif", "Meraih prestasi melalui kompetensi dan kerja keras, bukan menyingkirkan atau menjatuhkan rekan lain."),
        ],
        "jebakan": [
            "Menganggap 'yang penting selesai / standar saja' agar tidak lelah atau menganggap kegagalan sebagai akhir segalanya.",
            "Berambisi berprestasi dengan cara tidak sehat (menyikut rekan kerja atau mengabaikan kesehatan & kolaborasi tim secara ekstrem).",
            "Langsung keluar atau meminta pindah saat menghadapi pekerjaan yang terasa rutin dan membosankan.",
        ],
        "kasus": [
            {
                "judul": "Kasus HOTS 1 — Inovasi Unit Kerja Gagal Meraih Penghargaan Instansi",
                "soal": (
                    "Tim Anda telah berbulan-bulan merancang program percepatan layanan, namun dalam penilaian inovasi tahunan tingkat kementerian "
                    "usulan tim Anda belum lolos tiga besar. Sebagian anggota tim mulai patah semangat. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Mengajak tim membedah catatan masukan juri secara objektif, menyempurnakan implementasi program di lapangan, dan kembali bersiap pada periode berikutnya.", 5, "Menunjukkan ketangguhan berprestasi, fokus pada dampak nyata perbaikan layanan, dan mampu memotivasi tim."),
                    ("B", "Melakukan evaluasi pribadi bagian presentasi yang kurang dan berkomitmen berusaha lebih keras tahun depan.", 4, "Semangat bangkit sudah baik, namun masih individual dan belum menggerakkan perbaikan tim."),
                    ("C", "Menerima hasil penilaian dengan lapang dada karena menang dan kalah adalah hal wajar.", 3, "Sikap emosional baik, tetapi belum tampak dorongan evaluasi serta peningkatan kualitas."),
                    ("D", "Beristirahat dulu dari proyek inovasi dan kembali menjalankan rutinitas standar harian.", 2, "Surut semangat setelah menghadapi kegagalan pertama."),
                    ("E", "Merasa kecewa karena menilai juri kurang memahami kondisi kerja nyata di unit Anda.", 1, "Menyalahkan pihak luar tanpa refleksi untuk peningkatan prestasi."),
                ],
            },
            {
                "judul": "Kasus HOTS 2 — Tugas Administrasi Rutin yang Terasa Monoton",
                "soal": (
                    "Selama setahun terakhir, tugas utama Anda adalah memverifikasi ratusan berkas permohonan serupa setiap minggu "
                    "sehingga mulai muncul rasa jenuh. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Menyusun templat pengecekan yang lebih cepat dan akurat untuk meningkatkan kualitas hasil, sekaligus mengambil inisiatif mempelajari aspek analisis lanjutan.", 5, "Mengubah rutinitas menjadi peluang peningkatan standar mutu, efisiensi, dan pengembangan kapabilitas."),
                    ("B", "Menjaga konsistensi ketelitian kerja sambil mengikuti kursus daring peningkatan kompetensi setelah jam kerja.", 4, "Baik menjaga mutu dan pengembangan diri, meski belum melakukan inovasi pada proses kerja harian."),
                    ("C", "Tetap menyelesaikan target harian sesuai ketentuan agar tidak menumpuk di akhir bulan.", 3, "Bertanggung jawab standar namun belum menunjukkan dorongan unggul."),
                    ("D", "Bekerja santai di sela waktu karena sudah hafal seluruh alur verifikasi.", 2, "Berisiko menurunkan akurasi akibat rasa jenuh."),
                    ("E", "Meminta atasan memindahkan Anda ke bagian lain yang pekerjaannya lebih bergengsi.", 1, "Menghindari konsistensi tanggung jawab dan kurang tekun."),
                ],
            },
        ],
    },
    {
        "slug": "tkp-aspek-kreativitas-inovasi",
        "title": "Kreativitas dan Inovasi",
        "pilar": "Sub-Aspek Pendalaman (Terkait Pilar 4 Adaptasi TIK & Pelayanan)",
        "berakhlak": "Adaptif",
        "accent": "#0d9488",
        "accent_soft": "#f0fdfa",
        "image_key": "tik",
        "definisi": (
            "Kreativitas dan Inovasi mengukur kemampuan ASN menghasilkan gagasan baru, cara kerja efektif, atau "
            "terobosan solutif yang bernilai guna dan tetap berada dalam koridor peraturan untuk mengatasi kebuntuan masalah birokrasi."
        ),
        "landasan": (
            "Selaras dengan Nilai Dasar ASN Adaptif (UU No. 20/2023): terus berinovasi dan mengembangkan kreativitas, "
            "serta bertindak proaktif menghadapi perubahan tanpa melanggar aturan perundang-undangan."
        ),
        "spektrum": [
            ("Skor 1", "Konvensional Kaku", "Menolak segala ide baru dan menganggap cara lama tidak boleh diubah."),
            ("Skor 2", "Asal Beda Tanpa Arah", "Membuat gagasan unik tetapi sulit diterapkan atau melanggar regulasi."),
            ("Skor 3", "Pengikut Ide Orang", "Mendukung inovasi baru bila sudah disahkan pimpinan dan terbukti berjalan."),
            ("Skor 4", "Inisiatif Terbatas", "Mengusulkan perbaikan kecil pada lingkup tugas pribadi."),
            ("Skor 5", "Inovator Terukur & Sah", "Menciptakan terobosan efektif-efisien, mengujinya, dan menyelaraskannya dengan SOP resmi."),
        ],
        "indikator": [
            ("Solusi Baru untuk Masalah Nyata", "Ide kreatif lahir untuk memangkas antrean, menghemat anggaran, atau mempercepat laporan tanpa mengurangi akurasi."),
            ("Terukur & Dapat Diterapkan (Feasible)", "Inovasi disertai langkah operasional jelas, bukan sekadar angan-angan abstrak."),
            ("Tetap Patuh Koridor Hukum", "Pembaruan prosedur dilakukan melalui pengusulan resmi atau pilot project yang sah, bukan melabrak SOP sepihak."),
            ("Terbuka pada Kritik & Uji Coba", "Bersedia menyempurnakan ide berdasarkan masukan rekan kerja dan pimpinan."),
        ],
        "jebakan": [
            "Menganggap inovasi berarti mengubah segala aturan secara sepihak tanpa persetujuan pimpinan.",
            "Memilih cara kerja yang hanya 'aman dan sama seperti kebanyakan orang' ketika proses lama terbukti lambat.",
            "Sekadar menyalin ide mentah-mentah tanpa menyesuaikan kebutuhan nyata unit kerja.",
        ],
        "kasus": [
            {
                "judul": "Kasus HOTS 1 — Anggaran Terbatas namun Layanan Publik Harus Tetap Optimal",
                "soal": (
                    "Kebijakan efisiensi anggaran membuat alokasi cetak brosur panduan layanan dan perjalanan dinas sosialisasi dipangkas 60%. "
                    "Target jangkauan informasi ke masyarakat tahun ini tetap sama. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Merancang panduan infografis digital interaktif berbiaya rendah dengan QR code dan video singkat di kanal resmi instansi, lalu mengusulkannya ke pimpinan.", 5, "Terobosan kreatif yang realistis, hemat biaya, adaptif teknologi, dan tepat sasaran menjaga target layanan."),
                    ("B", "Memanfaatkan media sosial resmi kantor untuk menyebarkan ringkasan informasi layanan secara bertahap.", 4, "Langkah kreatif baik, namun jangkauan terintegrasi via QR code di loket dan materi visual belum dirancang lengkap."),
                    ("C", "Menghemat brosur cetak yang tersisa dengan hanya memberikannya kepada pemohon yang bertanya.", 3, "Efisien secara anggaran namun menurunkan jangkauan informasi publik."),
                    ("D", "Mengusulkan penurunan target jangkauan sosialisasi menyesuaikan sisa anggaran yang tersedia.", 2, "Menurunkan standar target organisasi alih-alih mencari solusi kreatif."),
                    ("E", "Menjalankan sosialisasi seadanya sampai anggaran habis karena keterbatasan bukan kesalahan tim.", 1, "Pasif dan minim inovasi pemecahan masalah."),
                ],
            },
            {
                "judul": "Kasus HOTS 2 — Penolakan Rekan atas Usulan Alur Kerja Baru",
                "soal": (
                    "Anda mengusulkan otomatisasi rekap jadwal menggunakan spreadsheet bersama agar tidak lagi mengirim puluhan file email tiap minggu, "
                    "namun dua rekan senior ragu karena khawatir berantakan. Sikap Anda..."
                ),
                "opsi": [
                    ("A", "Menyiapkan simulasi uji coba skala kecil lengkap dengan proteksi kolom agar tidak mudah terhapus, lalu mempresentasikannya bersama rekan senior.", 5, "Kreatif sekaligus komunikatif: menjawab kekhawatiran teknis dengan bukti nyata dan kolaboratif."),
                    ("B", "Membuat panduan langkah demi langkah cara penggunaan spreadsheet agar rekan senior lebih yakin mencobanya.", 4, "Inisiatif bagus, meski demo uji coba terproteksi lebih efektif meredakan keraguan."),
                    ("C", "Menggunakannya untuk pekerjaan sendiri terlebih dahulu sambil berharap rekan lain tertarik.", 3, "Kurang terkoordinasi untuk standar tim."),
                    ("D", "Meminta atasan mewajibkan sistem baru tersebut agar rekan senior mau mengikuti.", 2, "Terlalu memaksa tanpa pendekatan persuasi dan bukti keamanan alur."),
                    ("E", "Mengurungkan niat tersebut dan kembali ke cara kirim email lama agar tidak berkonflik.", 1, "Mudah menyerah mempertahankan gagasan perbaikan kerja."),
                ],
            },
        ],
    },
]
