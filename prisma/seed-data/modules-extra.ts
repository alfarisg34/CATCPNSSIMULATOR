import { SeedModule } from "./modules";

export const EXTRA_MODULES: SeedModule[] = [
  // ==================== TWK SUB-BAB LENGKAP ====================
  {
    slug: "twk-pancasila-mendalam",
    title: "Pancasila & Falsafah Ideologi",
    category: "TWK",
    description:
      "Sub-bab Pancasila: Sejarah perumusan, kedudukan sebagai dasar negara & ideologi terbuka, serta pengamalan butir-butir Sila 1 sampai Sila 5.",
    order: 15,
    content: `## 1. Sejarah Perumusan Pancasila
- **Sidang BPUPKI I (29 Mei – 1 Juni 1945)**: Penyampaian gagasan dasar negara oleh Mr. Mohammad Yamin, Prof. Dr. Soepomo, dan Ir. Soekarno (1 Juni 1945 diperingati sebagai **Hari Lahir Pancasila**).
- **Piagam Jakarta (22 Juni 1945)**: Dirumuskan oleh Panitia Sembilan.
- **Sidang PPKI (18 Agustus 1945)**: Pengesahan Pembukaan UUD 1945 yang memuat rumusan final Pancasila di alinea ke-4 (Hari Konstitusi).

## 2. Kedudukan & Fungsi Pancasila
- **Sebagai Dasar Negara (Philosophische Grondslag)**: Sumber dari segala sumber hukum negara (Pasal 2 UU No. 12/2011).
- **Sebagai Pandangan Hidup Bangsa (Weltanschauung)**: Pedoman sikap dan perilaku sehari-hari.
- **Sebagai Ideologi Terbuka**: Nilai dasarnya tetap, namun nilai instrumental dan praksisnya dapat berkembang sesuai dinamika zaman (dimensi **Realitas**, **Idealitas**, dan **Fleksibilitas**).

## 3. Pengamalan Butir-Butir Pancasila
1. **Ketuhanan Yang Maha Esa**: Percaya & takwa, toleransi antarumat beragama, tidak memaksakan agama.
2. **Kemanusiaan yang Adil dan Beradab**: Persamaan derajat, menjunjung HAM, gemar melakukan kegiatan kemanusiaan.
3. **Persatuan Indonesia**: Rela berkorban untuk bangsa, cinta tanah air, memajukan pergaulan demi persatuan.
4. **Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan**: Mengutamakan musyawarah mufakat, menghargai pendapat orang lain, melaksanakan hasil keputusan bersama.
5. **Keadilan Sosial bagi Seluruh Rakyat Indonesia**: Menghargai karya orang lain, tidak bergaya hidup mewah/boros, bekerja keras, bersikap adil.`,
    exampleQuestions: [
      {
        questionText:
          "Pancasila disebut sebagai ideologi terbuka karena memiliki tiga dimensi utama, yaitu dimensi realitas, idealitas, dan...",
        optionA: "Normativitas",
        optionB: "Fleksibilitas",
        optionC: "Konstitusionalitas",
        optionD: "Universalisme",
        optionE: "Pragmatisme",
        correctOption: "B",
        explanation:
          "Menurut Alfian, Pancasila sebagai ideologi terbuka memiliki tiga dimensi: Realitas (berakar pada nilai nyata masyarakat), Idealitas (memberi cita-cita/harapan), dan Fleksibilitas (mampu menyesuaikan perkembangan zaman tanpa kehilangan jati diri).",
      },
      {
        questionText:
          "Rumusan resmi Pancasila yang sah sebagai dasar negara tercantum dalam Pembukaan UUD 1945 alinea keempat dan disahkan oleh PPKI pada tanggal...",
        optionA: "1 Juni 1945",
        optionB: "22 Juni 1945",
        optionC: "17 Agustus 1945",
        optionD: "18 Agustus 1945",
        optionE: "10 November 1945",
        correctOption: "D",
        explanation:
          "1 Juni 1945 adalah pidato Soekarno (Hari Lahir Pancasila), 22 Juni 1945 adalah Piagam Jakarta, dan 18 Agustus 1945 adalah pengesahan UUD 1945 & Pancasila oleh PPKI.",
      },
    ],
  },
  {
    slug: "twk-amandemen-uud-1945",
    title: "Amandemen & UUD 1945",
    category: "TWK",
    description:
      "Sub-bab UUD 1945: Makna 4 alinea Pembukaan, pokok pikiran, perubahan Amandemen I–IV (1999–2002), serta tugas dan wewenang lembaga negara.",
    order: 16,
    content: `## 1. Pembukaan UUD 1945 (Tidak Dapat Diubah)
- **Alinea 1**: Dalil objektif (penjajahan tidak sesuai perikemanusiaan) & subjektif (aspirasi merdeka).
- **Alinea 2**: Perjuangan pergerakan kemerdekaan mengantarkan Indonesia menuju negara merdeka, bersatu, berdaulat, adil, dan makmur.
- **Alinea 3**: Motivasi spiritual (atas berkat rahmat Allah Yang Maha Kuasa).
- **Alinea 4**: Tujuan negara, bentuk negara Republik berkedaulatan rakyat, dan dasar negara Pancasila.

## 2. Sejarah Amandemen UUD 1945 (1999–2002)
- **Amandemen I (1999)**: Membatasi kekuasaan Presiden (maksimal 2 periode masa jabatan, Pasal 7) dan memperkuat fungsi legislatif DPR.
- **Amandemen II (2000)**: Otonomi daerah (Pasal 18), perluasan jaminan HAM (Pasal 28A–28J), wilayah negara, dan atribut negara (Pasal 36A–36C).
- **Amandemen III (2001)**: Kedaulatan rakyat dilaksanakan menurut UUD, pemilihan Presiden/Wapres langsung oleh rakyat, pembentukan **DPD**, **MK**, dan **KY**.
- **Amandemen IV (2002)**: Komposisi MPR (DPR + DPD), penghapusan DPA, anggaran pendidikan minimal 20% APBN/APBD (Pasal 31 Ayat 4), dan perekonomian nasional (Pasal 33–34).`,
    exampleQuestions: [
      {
        questionText:
          "Pembatasan masa jabatan Presiden dan Wakil Presiden maksimal dua periode (5 tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan) ditetapkan pada...",
        optionA: "Amandemen I Tahun 1999",
        optionB: "Amandemen II Tahun 2000",
        optionC: "Amandemen III Tahun 2001",
        optionD: "Amandemen IV Tahun 2002",
        optionE: "Dekrit Presiden 5 Juli 1959",
        correctOption: "A",
        explanation:
          "Pasal 7 UUD 1945 tentang pembatasan masa jabatan Presiden/Wapres merupakan salah satu poin utama Amandemen Pertama tahun 1999.",
      },
      {
        questionText:
          "Kewajiban negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD diatur dalam UUD 1945...",
        optionA: "Pasal 28C Ayat (1)",
        optionB: "Pasal 31 Ayat (4)",
        optionC: "Pasal 32 Ayat (1)",
        optionD: "Pasal 33 Ayat (3)",
        optionE: "Pasal 34 Ayat (2)",
        correctOption: "B",
        explanation:
          "Pasal 31 Ayat (4) hasil Amandemen IV UUD 1945 mewajibkan alokasi anggaran pendidikan minimal 20% dari APBN dan APBD.",
      },
    ],
  },
  {
    slug: "twk-bhinneka-tunggal-ika",
    title: "Bhinneka Tunggal Ika",
    category: "TWK",
    description:
      "Sub-bab Bhinneka Tunggal Ika: Makna filosofis, prinsip keberagaman, integrasi nasional, dan pencegahan konflik SARA.",
    order: 17,
    content: `## 1. Makna Bhinneka Tunggal Ika
- Berasal dari bahasa Jawa Kuno dalam **Kitab Sutasoma** karya **Mpu Tantular**: *"Bhinneka Tunggal Ika, Tan Hana Dharma Mangrwa"* (Berbeda-beda tetapi tetap satu jua, tidak ada pengabdian yang mendua).
- **Fungsi**: Menjadi perekat persatuan di tengah keberagaman suku (lebih dari 1.300 suku), bahasa daerah, agama, dan adat istiadat.

## 2. Prinsip-Prinsip Bhinneka Tunggal Ika
1. **Common Denominator**: Mencari titik temu persamaan di tengah perbedaan, bukan menyeragamkan perbedaan.
2. **Tidak Bersifat Sektarian & Eksklusif**: Tidak memandang kelompok sendiri paling benar.
3. **Inklusif & Akomodatif**: Saling menghargai dan hidup berdampingan secara damai.
4. **Digerakkan oleh Kasih Sayang & Toleransi**: Menghindari sikap primordialisme sempit, etnosentrisme, dan diskriminasi.`,
    exampleQuestions: [
      {
        questionText:
          "Prinsip Bhinneka Tunggal Ika bersifat inklusif, artinya...",
        optionA:
          "Mengharuskan seluruh budaya daerah dilebur menjadi satu budaya nasional yang seragam",
        optionB:
          "Terbuka terhadap perbedaan serta mengakui bahwa setiap kelompok merupakan bagian setara dari bangsa Indonesia",
        optionC:
          "Mengutamakan kepentingan kelompok mayoritas dalam setiap kebijakan publik",
        optionD:
          "Membatasi interaksi antarsuku agar tidak terjadi gesekan budaya",
        optionE:
          "Menganggap budaya lokal lebih tinggi daripada budaya nasional",
        correctOption: "B",
        explanation:
          "Sifat inklusif berarti terbuka, tidak eksklusif/sektarian, dan merangkul seluruh elemen bangsa secara setara.",
      },
    ],
  },
  {
    slug: "twk-nkri-tata-negara-pemda",
    title: "NKRI: Tata Negara, Pemda & Kebijakan",
    category: "TWK",
    description:
      "Sub-bab NKRI: Sistem Tata Negara Indonesia, Sistem Pemerintah Pusat & Daerah (Otonomi Daerah), serta Kebijakan Pemerintah.",
    order: 18,
    content: `## 1. Sistem Tata Negara Indonesia
- **Bentuk Negara**: Kesatuan (Unitaris).
- **Bentuk Pemerintahan**: Republik dengan sistem **Presidensial** (Presiden sebagai kepala negara sekaligus kepala pemerintahan).
- **Pembagian Kekuasaan (Trias Politica Modern)**:
  - **Eksekutif**: Presiden & Wakil Presiden dibantu Menteri.
  - **Legislatif**: MPR, DPR, dan DPD.
  - **Yudikatif**: Mahkamah Agung (MA), Mahkamah Konstitusi (MK), dan Komisi Yudisial (KY).
  - **Eksaminatif/Audit**: Badan Pemeriksa Keuangan (BPK).

## 2. Pemerintah Pusat & Pemerintah Daerah (UU No. 23 Tahun 2014)
- **Desentralisasi**: Penyerahan urusan pemerintahan oleh Pemerintah Pusat kepada daerah otonom.
- **Dekonsentrasi**: Pelimpahan sebagian urusan pemerintahan pusat kepada gubernur sebagai wakil pemerintah pusat.
- **Tugas Pembantuan**: Penugasan dari pemerintah pusat kepada daerah otonom untuk melaksanakan sebagian urusan pemerintahan.
- **6 Urusan Pemerintahan Absolut Pusat**: Politik luar negeri, pertahanan, keamanan, yustisi, moneter & fiskal nasional, serta agama.

## 3. Kebijakan Pemerintah & Reformasi Birokrasi
- **UU No. 20 Tahun 2023 tentang ASN**: Menegaskan nilai dasar ASN **BerAKHLAK** (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif).`,
    exampleQuestions: [
      {
        questionText:
          "Berikut ini yang termasuk urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat menurut UU No. 23 Tahun 2014 adalah...",
        optionA: "Pendidikan menengah dan kesehatan",
        optionB: "Pekerjaan umum dan penataan ruang",
        optionC: "Moneter dan fiskal nasional serta politik luar negeri",
        optionD: "Pariwisata dan ketenagakerjaan daerah",
        optionE: "Pengelolaan pasar tradisional dan persampahan",
        correctOption: "C",
        explanation:
          "6 urusan pemerintahan absolut pusat meliputi: politik luar negeri, pertahanan, keamanan, yustisi, moneter & fiskal nasional, dan agama.",
      },
      {
        questionText:
          "Core values (nilai dasar) ASN yang ditetapkan pemerintah dalam rangka transformasi SDM aparatur adalah BerAKHLAK, yang merupakan akronim dari...",
        optionA:
          "Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif",
        optionB:
          "Bersih, Adil, Kreatif, Handal, Loyal, Aktif, Konsisten",
        optionC:
          "Berani, Akuntabel, Komunikatif, Harmonis, Lugas, Adaptif, Kreatif",
        optionD:
          "Berintegritas, Amanah, Kompeten, Humanis, Loyal, Adil, Kolaboratif",
        optionE:
          "Berorientasi Hasil, Akurat, Kompetitif, Harmonis, Loyal, Adaptif, Kooperatif",
        correctOption: "A",
        explanation:
          "BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.",
      },
    ],
  },
  {
    slug: "twk-sejarah-perjuangan-bangsa",
    title: "NKRI: Sejarah Perjuangan Bangsa",
    category: "TWK",
    description:
      "Sub-bab Sejarah Indonesia: Pergerakan nasional, persiapan kemerdekaan, proklamasi, hingga diplomasi mempertahankan kedaulatan RI.",
    order: 19,
    content: `## 1. Masa Pergerakan Nasional (1908–1942)
- **Budi Utomo (20 Mei 1908)**: Organisasi modern pertama (Hari Kebangkitan Nasional).
- **Sarekat Islam (1911/1912)**: Dipimpin H.O.S. Tjokroaminoto, berbasis ekonomi kerakyatan dan keislaman.
- **Indische Partij (1912)**: Tiga Serangkai (Douwes Dekker, Tjipto Mangunkusumo, Suwardi Suryaningrat / Ki Hajar Dewantara).
- **Sumpah Pemuda (28 Oktober 1928)**: Kongres Pemuda II di Jakarta.

## 2. Perjuangan Mempertahankan Kemerdekaan (1945–1949)
- **Perundingan Linggarjati (1946–1947)**: Belanda mengakui RI secara de facto atas Jawa, Madura, dan Sumatra.
- **Perundingan Renville (1948)**: Wilayah RI semakin sempit akibat Garis Van Mook.
- **Konferensi Meja Bundar / KMB (Den Haag, 1949)**: Belanda mengakui kedaulatan Indonesia (RIS) pada 27 Desember 1949.`,
    exampleQuestions: [
      {
        questionText:
          "Tokoh Tiga Serangkai pendiri organisasi politik pertama di Hindia Belanda (Indische Partij) pada tahun 1912 adalah...",
        optionA:
          "Soekarno, Hatta, dan Sjahrir",
        optionB:
          "Douwes Dekker, dr. Tjipto Mangunkusumo, dan Suwardi Suryaningrat",
        optionC:
          "dr. Sutomo, dr. Wahidin Sudirohusodo, dan H.O.S. Tjokroaminoto",
        optionD:
          "Tan Malaka, Agus Salim, dan Mohammad Natsir",
        optionE:
          "Ki Hajar Dewantara, Ahmad Dahlan, dan Hasyim Asy'ari",
        correctOption: "B",
        explanation:
          "Tiga Serangkai pendiri Indische Partij adalah Ernest Douwes Dekker (Danudirdja Setiabudi), dr. Tjipto Mangunkusumo, dan Suwardi Suryaningrat (Ki Hajar Dewantara).",
      },
    ],
  },

  // ==================== TIU SUB-BAB & SUB-SUB-BAB LENGKAP ====================
  {
    slug: "tiu-analisa-verbal-lengkap",
    title: "Analisa Verbal: Sinonim, Antonim & Kata",
    category: "TIU",
    description:
      "Sub-bab Tes Analisa Verbal: Sinonim (persamaan kata), Antonim (lawan kata), Padanan Hubungan Kata, Pengelompokan Kata, dan Perbendaharaan Kata.",
    order: 20,
    content: `## 1. Sinonim (Persamaan Kata)
- Menguji penguasaan kosakata baku KBBI dan istilah serapan ilmiah/hukum/ekonomi.
- **Tips**: Perhatikan kelas kata (kata benda disinonimkan dengan kata benda, kata kerja dengan kata kerja) dan konteks makna asalnya.

## 2. Antonim (Lawan Kata)
- Menguji kemampuan menemukan kata yang maknanya berlawanan secara tepat.
- **Hati-hati jebakan**: Soal sering menyertakan sinonim di antara pilihan jawaban untuk mengecoh peserta yang terburu-buru!

## 3. Pengelompokan Kata (Klasifikasi)
- Diberikan 5 kata, cari **1 kata yang tidak termasuk dalam kelompok/kategori yang sama** dengan 4 kata lainnya.

## 4. Perbendaharaan Kata & Padanan Hubungan Kata
- Perbanyak membaca istilah serapan seperti *evokasi* (penggugah rasa), *insinuasi* (sindiran), *ambigu* (bermakna ganda), *eklektik* (memilih yang terbaik dari berbagai sumber), *skeptis* (ragu-ragu).`,
    exampleQuestions: [
      {
        questionText: "Sinonim yang paling tepat dari kata 'EVOKASI' adalah...",
        optionA: "Pengungsian",
        optionB: "Penggugah rasa",
        optionC: "Penilaian",
        optionD: "Perubahan",
        optionE: "Pengakuan",
        correctOption: "B",
        explanation:
          "Evokasi dalam KBBI berarti daya penggugah rasa (jangan tertukar dengan evakuasi yang berarti pengungsian).",
      },
      {
        questionText: "Antonim yang paling tepat dari kata 'PROMINEN' adalah...",
        optionA: "Terkemuka",
        optionB: "Biasa",
        optionC: "Unggul",
        optionD: "Menonjol",
        optionE: "Utama",
        correctOption: "B",
        explanation:
          "Prominen berarti terkemuka, menonjol, atau penting. Lawan katanya adalah biasa / tidak menonjol.",
      },
      {
        questionText:
          "Dari lima kata berikut, manakah yang TIDAK termasuk dalam kelompok yang sama?",
        optionA: "Granit",
        optionB: "Basalt",
        optionC: "Marmer",
        optionD: "Kuarsa",
        optionE: "Perunggu",
        correctOption: "E",
        explanation:
          "Granit, basalt, marmer, dan kuarsa adalah batuan/mineral alami, sedangkan perunggu adalah logam paduan buatan manusia (tembaga dan timah).",
      },
    ],
  },
  {
    slug: "tiu-berpikir-logis-analitis",
    title: "Berpikir Logis, Deduksi & Logika Cerita",
    category: "TIU",
    description:
      "Sub-bab Penalaran Logika Deduksi & Analisis: Logika Umum, Analisa Pernyataan & Kesimpulan, Kesimpulan Silogisme, dan Logika Cerita.",
    order: 21,
    content: `## 1. Logika Umum & Analisa Pernyataan
- Fokus hanya pada **informasi yang tertulis di premis**, jangan menggunakan asumsi pribadi dari luar teks.
- Jika premis berbunyi *"Jika A maka B"*, pernyataan yang **ekuivalen** adalah *"Jika tidak B maka tidak A"* (kontraposisi).

## 2. Kesimpulan Silogisme
- **Silogisme Kategorik**:
  - Semua M adalah P. Semua S adalah M. → Semua S adalah P.
  - Semua M adalah P. Sebagian S adalah M. → Sebagian S adalah P.
- **Aturan Emas**: Jika salah satu premis bernilai *sebagian/beberapa*, maka kesimpulan yang sah **tidak boleh** diawali kata *semua*.

## 3. Logika Cerita (Penalaran Analitis)
- Jenis soal: **Perbandingan nilai/umur**, **urutan antrean/juara**, **jadwal kegiatan**, dan **posisi duduk (lurus atau melingkar)**.
- Gunakan simbol matematika sederhana (`>`, `<`, `=`, `≠`) untuk mempercepat pemetaan syarat.`,
    exampleQuestions: [
      {
        questionText:
          "Pernyataan yang ekuivalen (setara) dengan 'Jika peserta mematuhi tata tertib, maka ujian berjalan lancar' adalah...",
        optionA:
          "Jika ujian berjalan lancar, maka peserta mematuhi tata tertib",
        optionB:
          "Jika peserta tidak mematuhi tata tertib, maka ujian tidak berjalan lancar",
        optionC:
          "Jika ujian tidak berjalan lancar, maka peserta tidak mematuhi tata tertib",
        optionD:
          "Peserta mematuhi tata tertib atau ujian tidak berjalan lancar",
        optionE:
          "Ujian berjalan lancar meskipun peserta tidak mematuhi tata tertib",
        correctOption: "C",
        explanation:
          "Implikasi (p → q) ekuivalen dengan kontraposisinya (~q → ~p): 'Jika ujian tidak berjalan lancar, maka peserta tidak mematuhi tata tertib.'",
      },
      {
        questionText:
          "Empat orang (Dina, Eka, Fira, Gita) duduk mengelilingi meja bundar. Dina duduk berhadapan dengan Fira. Eka duduk di sebelah kanan Dina. Di sebelah mana Gita duduk terhadap Fira?",
        optionA: "Berhadapan dengan Fira",
        optionB: "Di sebelah kanan Fira",
        optionC: "Di sebelah kiri Fira",
        optionD: "Di antara Dina dan Eka",
        optionE: "Tidak dapat ditentukan",
        correctOption: "B",
        explanation:
          "Pada meja bundar 4 kursi: jika Dina di Selatan, Fira di Utara (berhadapan). Kanan Dina (menghadap tengah meja) adalah Timur (Eka). Maka kursi tersisa adalah Barat (Gita). Bagi Fira (di Utara menghadap Selatan/tengah meja), Barat berada di sebelah kanan Fira!",
      },
    ],
  },

  // ==================== TKP SUB-BAB TAMBAHAN ====================
  {
    slug: "tkp-integritas-prestasi-adaptasi",
    title: "Integritas Diri, Prestasi & Kendali Diri",
    category: "TKP",
    description:
      "Sub-bab TKP: Integritas diri, semangat berprestasi, kemauan belajar berkelanjutan, dan kemampuan mengendalikan diri dalam tekanan kerja.",
    order: 22,
    content: `## Fokus Penilaian
- **Integritas Diri**: Konsisten memegang nilai kejujuran, disiplin, dan kode etik ASN dalam situasi apa pun.
- **Semangat Berprestasi & Belajar Berkelanjutan**: Tidak cepat puas dengan hasil standar, selalu mencari cara meningkatkan kualitas kerja dan kompetensi diri.
- **Kemampuan Mengendalikan Diri**: Tetap tenang, sabar, dan berpikir jernih saat menghadapi komplain warga, tekanan tenggat waktu, atau provokasi rekan kerja.`,
    exampleQuestions: [
      {
        questionText:
          "Atasan meminta Anda menyelesaikan laporan evaluasi mendadak padahal Anda sudah berencana menghadiri acara keluarga malam ini. Sikap Anda yang paling tepat adalah...",
        optionA:
          "Menolak tugas karena sudah jam pulang kantor",
        optionB:
          "Tetap tenang, memprioritaskan penyelesaian laporan mendadak secara optimal dan efisien, serta mengomunikasikan keterlambatan hadir kepada keluarga dengan baik",
        optionC:
          "Menerima tugas sambil menggerutu di depan atasan dan rekan kerja",
        optionD:
          "Mengerjakan laporan asal jadi agar bisa cepat pulang",
        optionE:
          "Menyerahkan tugas tersebut ke pegawai honorer tanpa izin atasan",
        optionScores: { A: 2, B: 5, C: 2, D: 2, E: 1 },
        explanation:
          "Opsi B (Skor 5) mencerminkan pengendalian diri, profesionalisme, dan tanggung jawab terhadap tugas mendesak.",
      },
    ],
  },
  {
    slug: "tkp-kreativitas-kepemimpinan",
    title: "Kreativitas, Inovasi & Mengoordinir Tim",
    category: "TKP",
    description:
      "Sub-bab TKP: Kreativitas dan inovasi dalam pemecahan masalah birokrasi serta kemampuan menggerakkan dan mengoordinir orang lain.",
    order: 23,
    content: `## Fokus Penilaian
- **Kreativitas & Inovasi**: Mampu melahirkan gagasan baru yang praktis, efisien, dan sesuai aturan untuk mempermudah pelayanan publik.
- **Menggerakkan & Mengoordinir Orang Lain**: Mampu membagi peran secara adil, memotivasi anggota tim, dan mengarahkan tim mencapai target bersama tanpa bersikap otoriter.`,
    exampleQuestions: [
      {
        questionText:
          "Anda ditunjuk menjadi koordinator tim yang anggotanya tampak kurang bersemangat karena target kerja dianggap terlalu berat. Langkah terbaik Anda adalah...",
        optionA:
          "Memarahi seluruh anggota tim dan mengancam akan melaporkannya ke pimpinan",
        optionB:
          "Mengajak tim berdiskusi untuk memecah target besar menjadi tahapan kecil yang realistis, membagi peran sesuai kekuatan masing-masing, dan memberi dukungan aktif",
        optionC:
          "Mengerjakan seluruh target sendirian tanpa melibatkan anggota tim",
        optionD:
          "Membiarkan saja jika target tidak tercapai",
        optionE:
          "Meminta pimpinan mengganti seluruh anggota tim",
        optionScores: { A: 2, B: 5, C: 3, D: 1, E: 2 },
        explanation:
          "Opsi B (Skor 5) menunjukkan kemampuan kepemimpinan, koordinasi tim yang efektif, dan pemecahan masalah secara kolaboratif.",
      },
    ],
  },
];
