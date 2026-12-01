import { SeedModule } from "./modules";

export const UNIFIED_TIU_TKP_MODULES: SeedModule[] = [
  // ==================== TIU (7 MODUL TERPADU) ====================
  {
    slug: "tiu-analisa-verbal",
    title: "Analisa Verbal (Sinonim, Antonim, Analogi & Klasifikasi Kata)",
    category: "TIU",
    description:
      "Materi terpadu verbal dari seluruh buku: Sinonim (persamaan kata), Antonim (lawan kata), Padanan Hubungan Kata (Analogi), Pengelompokan Kata, dan Perbendaharaan Kata.",
    order: 12,
    content: `## A. Sinonim (Persamaan Kata)
- Menguji penguasaan kosakata baku KBBI dan istilah serapan (hukum, ekonomi, sains, sastra).
- **Tips Cepat**:
  1. Perhatikan **kelas kata** (kata benda disinonimkan dengan kata benda, kata kerja dengan kata kerja, kata sifat dengan kata sifat).
  2. Jika muncul kata serapan asing (*evokasi, eklektik, insinuasi, konvensi*), cari akar kata atau konteks penggunaannya.
  3. Contoh kosakata sering keluar: *Evokasi* = penggugah rasa; *Eklektik* = memilih yang terbaik dari berbagai sumber; *Insinuasi* = sindiran/tuduhan terselubung; *Skeptis* = ragu-ragu; *Absurd* = mustahil/tidak masuk akal.

## B. Antonim (Lawan Kata)
- Menguji ketepatan menemukan kata yang maknanya berlawanan secara mutlak.
- **Jebakan Umum**: Opsi jawaban hampir selalu menyertakan **sinonim** dari kata soal untuk mengecoh peserta yang terburu-buru.
- Contoh penting: *Prominen* >< biasa/rendah; *Progresif* >< regresif; *Sporadis* >< rutin/sering; *Nisbi (relatif)* >< mutlak; *Elastis* >< kaku.

## C. Padanan Hubungan Kata (Analogi)
- Menemukan kesamaan hubungan logis antara dua pasang kata ($A : B = C : D$).
- **Jenis Hubungan**: Sebab-akibat (*panas : memuai*), fungsi/alat (*mikroskop : bakteri*), profesi-karya (*arsitek : gedung*), bagian-keseluruhan (*halaman : buku*), ukuran/intensitas (*gerimis : badai*), antonim/sinonim.
- **Aturan Emas**: Arah hubungan ruas kiri **harus sama persis** dengan ruas kanan (jika kiri *Alat : Objek*, kanan tidak boleh *Objek : Alat*).

## D. Pengelompokan Kata (Klasifikasi)
- Diberikan 5 kata; pilih **1 kata yang tidak termasuk dalam kelompok/kategori yang sama** dengan 4 kata lainnya (misal: 4 batuan alam vs 1 logam paduan buatan; atau 4 mamalia vs 1 reptil).`,
    exampleQuestions: [
      {
        questionText: "ARSITEK : GEDUNG = ... : ...",
        optionA: "Komposer : Simfoni",
        optionB: "Dokter : Pasien",
        optionC: "Guru : Sekolah",
        optionD: "Polisi : Lalu Lintas",
        optionE: "Hakim : Pengadilan",
        correctOption: "A",
        explanation:
          "Arsitek merancang/menciptakan gedung, sebagaimana komposer menciptakan simfoni/karya musik.",
      },
      {
        questionText: "Sinonim yang paling tepat dari kata 'EVOKASI' adalah...",
        optionA: "Pengungsian",
        optionB: "Penggugah rasa",
        optionC: "Penilaian",
        optionD: "Perubahan",
        optionE: "Pengakuan",
        correctOption: "B",
        explanation:
          "Evokasi berarti daya penggugah rasa (berbeda dengan evakuasi yang berarti pengungsian).",
      },
    ],
  },
  {
    slug: "tiu-pemahaman-bacaan",
    title: "Pemahaman Bacaan (Paragraf, Fakta-Opini & Simpulan)",
    category: "TIU",
    description:
      "Teknik membaca cepat teks panjang: menentukan gagasan utama/ide pokok, membedakan fakta dan opini, serta menarik ringkasan dan kesimpulan bacaan.",
    order: 13,
    content: `## A. Struktur Paragraf & Ide Pokok
- **Paragraf Deduktif**: Kalimat utama di awal paragraf (umum → khusus).
- **Paragraf Induktif**: Kalimat utama di akhir paragraf (khusus → umum; ditandai konjungsi *jadi, maka, oleh karena itu, dengan demikian*).
- **Paragraf Campuran**: Kalimat utama di awal dan ditegaskan kembali di akhir.
- **Trik Cepat**: Baca pertanyaan terlebih dahulu sebelum membaca teks panjang, lalu pindai kalimat pertama dan terakhir setiap paragraf.

## B. Membedakan Fakta dan Opini
- **Fakta**: Pernyataan objektif yang dapat dibuktikan kebenarannya (memuat angka, tanggal, lokasi, peristiwa historis yang terjadi).
- **Opini**: Pendapat, saran, prediksi, atau penilaian subjektif (sering memakai kata *sebaiknya, seharusnya, diperkirakan, paling, sangat, menurut*).

## C. Ringkasan dan Kesimpulan Bacaan
- **Ringkasan** mempertahankan inti gagasan sesuai urutan teks asli tanpa menambah opini baru.
- **Kesimpulan** yang tepat mencakup keseluruhan isi paragraf secara logis dan tidak menyempit hanya pada satu detail contoh.`,
    exampleQuestions: [
      {
        questionText:
          "Manakah di antara kalimat berikut yang merupakan kalimat FAKTA?",
        optionA:
          "Sistem CAT CPNS merupakan metode seleksi terbaik sepanjang sejarah Indonesia.",
        optionB:
          "Pelaksanaan seleksi CPNS berbasis CAT mulai diterapkan secara nasional sejak tahun 2013.",
        optionC:
          "Sebagian besar peserta merasa soal TIU tahun ini jauh lebih sulit.",
        optionD:
          "Pemerintah seharusnya menambah kuota formasi CPNS di daerah terpencil.",
        optionE:
          "Persiapan belajar sejak dini diperkirakan dapat meningkatkan peluang lulus.",
        correctOption: "B",
        explanation:
          "Opsi B menyatakan peristiwa historis yang objektif dan dapat diverifikasi (tahun 2013).",
      },
    ],
  },
  {
    slug: "tiu-hitung-cepat",
    title: "Berhitung Cepat (Bilangan, Pangkat, Pecahan, Persen & Aljabar)",
    category: "TIU",
    description:
      "Teknik hitung cepat: sifat operasi bilangan bulat, pemangkatan & akar, pecahan & persentase istimewa, faktorisasi aljabar, serta persamaan dan pertidaksamaan.",
    order: 14,
    content: `## A. Operasi Bilangan Bulat & Sifat Pemangkatan
- **Urutan Operasi (KABATAKU)**: Kurung → Pangkat/Akar → Kali/Bagi (dari kiri) → Tambah/Kurang (dari kiri).
- **Sifat Pangkat**: $a^m \\times a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^{m/n} = \\sqrt[n]{a^m}$.

## B. Pecahan & Persentase Istimewa (Wajib Hafal)
- $\\frac{1}{2} = 50\\% = 0{,}50$ | $\\frac{1}{3} \\approx 33{,}33\\%$ | $\\frac{2}{3} \\approx 66{,}67\\%$
- $\\frac{1}{4} = 25\\% = 0{,}25$ | $\\frac{3}{4} = 75\\% = 0{,}75$ | $\\frac{1}{5} = 20\\% = 0{,}20$
- $\\frac{1}{6} \\approx 16{,}67\\%$ | $\\frac{1}{8} = 12{,}5\\% = 0{,}125$ | $\\frac{3}{8} = 37{,}5\\%$ | $\\frac{5}{8} = 62{,}5\\%$ | $\\frac{7}{8} = 87{,}5\\%$
- **Trik Persen**: $a\\% \\text{ dari } b = b\\% \\text{ dari } a$ (contoh: $16\\% \\text{ dari } 25 = 25\\% \\text{ dari } 16 = 4$).

## C. Faktorisasi Aljabar & Pertidaksamaan
- **Selisih Kuadrat**: $a^2 - b^2 = (a + b)(a - b)$ (sangat sering muncul untuk hitungan cepat seperti $125^2 - 115^2$).
- **Kuadrat Jumlah/Selisih**: $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$.
- **Pertidaksamaan**: Jika kedua ruas dikali atau dibagi bilangan **negatif**, tanda pertidaksamaan **berbalik arah** ($<$ menjadi $>$).`,
    exampleQuestions: [
      {
        questionText: "Nilai dari 125² - 115² adalah...",
        optionA: "1.200",
        optionB: "2.400",
        optionC: "2.250",
        optionD: "1.400",
        optionE: "2.600",
        correctOption: "B",
        explanation:
          "Gunakan rumus a² - b² = (a + b)(a - b) = (125 + 115)(125 - 115) = 240 × 10 = 2.400.",
      },
    ],
  },
  {
    slug: "tiu-deret-angka-huruf",
    title: "Seri / Deret Angka dan Huruf",
    category: "TIU",
    description:
      "Pola barisan aritmetika, geometri, bertingkat, Fibonacci, pola loncat 2–3 larik, serta teknik pemisalan angka untuk deret huruf.",
    order: 15,
    content: `## A. Jenis-Jenis Pola Deret Angka
1. **Barisan Aritmetika**: Selisih (beda) antar suku tetap ($+b$ atau $-b$).
2. **Barisan Geometri**: Rasio pengali/pembagi antar suku tetap ($\\times r$ atau $: r$).
3. **Barisan Bertingkat**: Selisih antar suku membentuk pola baru (misal: $+2, +4, +6, +8, \\dots$ atau kuadrat/kubik).
4. **Deret Fibonacci**: Suku berikutnya adalah jumlah dua suku sebelumnya ($1, 1, 2, 3, 5, 8, 13, \\dots$).
5. **Pola Multi-Larik (Loncat 1 atau Loncat 2)**: Jika angka naik-turun tidak beraturan, pisahkan suku ganjil dan suku genap, atau kelompokkan per 3 angka.

## B. Strategi Deret Huruf
- Ubah huruf menjadi posisi angka ($A=1, B=2, C=3, \\dots, Z=26$) atau gunakan patokan huruf kelipatan 5: **E(5) – J(10) – O(15) – T(20) – Y(25)**.
- Perhatikan juga pola huruf berpasangan atau urutan mundur.`,
    exampleQuestions: [
      {
        questionText: "Tentukan dua angka berikutnya pada deret: 3, 5, 9, 15, 23, 33, ...",
        optionA: "43, 55",
        optionB: "45, 59",
        optionC: "44, 57",
        optionD: "45, 57",
        optionE: "46, 60",
        correctOption: "B",
        explanation:
          "Selisih antar suku berturut-turut adalah +2, +4, +6, +8, +10. Berikutnya +12 (33+12=45) dan +14 (45+14=59).",
      },
    ],
  },
  {
    slug: "tiu-aljabar-cerita-geometri",
    title: "Soal Cerita, Perbandingan, Statistika, Himpunan & Geometri",
    category: "TIU",
    description:
      "Materi terpadu matematika terapan: aritmetika sosial (untung/rugi/diskon/bunga), perbandingan senilai & berbalik nilai, kecepatan, statistika, himpunan, peluang, dan geometri.",
    order: 16,
    content: `## A. Aritmetika Sosial & Perbandingan
- **Perbandingan Senilai** (barang vs harga, jarak vs bensin): $\\frac{a_1}{b_1} = \\frac{a_2}{b_2}$.
- **Perbandingan Berbalik Nilai** (pekerja vs waktu, kecepatan vs waktu): $a_1 \\times b_1 = a_2 \\times b_2$.
- **Kerja Bersama**: $\\frac{1}{t_{\\text{total}}} = \\frac{1}{t_1} + \\frac{1}{t_2}$.
- **Diskon Bertingkat ($d_1\\%$ lalu $d_2\\%$)**: Harga akhir $= (1 - d_1)(1 - d_2) \\times \\text{Harga Awal}$.
- **Kecepatan, Jarak, Waktu (JOKOWI)**: $J = K \\times W$.

## B. Statistika, Himpunan & Peluang
- **Rata-Rata Gabungan**: $\\bar{x}_{\\text{gab}} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$.
- **Himpunan (2 Kelompok)**: $S = n(A) + n(B) - n(A \\cap B) + \\text{Tidak Keduanya}$.
- **Peluang**: $P(A) = \\frac{n(A)}{n(S)}$ ($0 \\le P(A) \\le 1$).

## C. Matematika Geometri (Bangun Datar, Ruang & Sudut)
- **Sudut**: Berpenyiku ($90^\\circ$), Berpelurus ($180^\\circ$), Jumlah sudut segitiga ($180^\\circ$), Jumlah sudut segi-$n$ ($(n-2)\\times 180^\\circ$).
- **Tripel Pythagoras**: $(3,4,5)$, $(5,12,13)$, $(7,24,25)$, $(8,15,17)$ dan kelipatannya.
- **Bangun Ruang**: Volume Kubus $s^3$, Balok $p \\cdot l \\cdot t$, Tabung $\\pi r^2 t$, Kerucut $\\frac{1}{3}\\pi r^2 t$, Bola $\\frac{4}{3}\\pi r^3$.`,
    exampleQuestions: [
      {
        questionText:
          "Suatu proyek pembangunan gedung dapat diselesaikan oleh 18 pekerja dalam waktu 40 hari. Jika proyek tersebut harus selesai dalam waktu 24 hari, berapa banyak tambahan pekerja yang dibutuhkan?",
        optionA: "10 orang",
        optionB: "12 orang",
        optionC: "15 orang",
        optionD: "24 orang",
        optionE: "30 orang",
        correctOption: "B",
        explanation:
          "Perbandingan berbalik nilai: 18 × 40 = P × 24 → P = 30 pekerja total. Tambahan pekerja = 30 - 18 = 12 orang.",
      },
    ],
  },
  {
    slug: "tiu-logika-analitis",
    title: "Penalaran Logis (Silogisme) & Penalaran Analitis",
    category: "TIU",
    description:
      "Logika matematika & deduksi (Modus Ponens, Modus Tollens, Silogisme, Kontraposisi, Kuantor & Negasi) serta penalaran analitis (urutan kualitas/kuantitas, jadwal, posisi duduk).",
    order: 17,
    content: `## A. Penalaran Logis (Logika Deduksi & Silogisme)
1. **Modus Ponens**: Jika $p \\rightarrow q$, dan $p$ benar → kesimpulan: $q$.
2. **Modus Tollens**: Jika $p \\rightarrow q$, dan $\\sim q$ benar → kesimpulan: $\\sim p$.
3. **Silogisme Hipotesis**: Jika $p \\rightarrow q$ dan $q \\rightarrow r$ → kesimpulan: $p \\rightarrow r$.
4. **Kontraposisi (Ekuivalensi)**: Pernyataan $p \\rightarrow q$ selalu setara dengan $\\sim q \\rightarrow \\sim p$.
5. **Kuantor & Negasi**:
   - Ingkaran *"Semua A adalah B"* adalah *"Ada/Beberapa A yang tidak B"*.
   - Jika salah satu premis berkuantor *sebagian/beberapa*, kesimpulan tidak boleh diawali kata *semua*.

## B. Penalaran Analitis
- **Urutan Kualitas / Kuantitas**: Gunakan tanda pertidaksamaan ($>$, $<$, $=$) untuk memetakan peringkat nilai, tinggi badan, atau kecepatan lari.
- **Kombinatorik & Jadwal**: Buat tabel/kotak hari atau posisi, isi syarat yang **mutlak/pasti** terlebih dahulu sebelum syarat bersyarat (*jika... maka...*).
- **Posisi Duduk Melingkar**: Perhatikan arah hadap (umumnya menghadap pusat meja) untuk menentukan kiri dan kanan secara tepat.`,
    exampleQuestions: [
      {
        questionText:
          "Jika hari ini hujan deras, maka kegiatan upacara bendera dibatalkan. Hari ini kegiatan upacara bendera dilaksanakan. Kesimpulan yang sah adalah...",
        optionA: "Hari ini hujan deras",
        optionB: "Hari ini hujan rintik-rintik",
        optionC: "Hari ini tidak hujan deras",
        optionD: "Upacara bendera tetap dilaksanakan meskipun hujan deras",
        optionE: "Tidak dapat ditarik kesimpulan",
        correctOption: "C",
        explanation:
          "Modus Tollens: p → q dan ~q (tidak dibatalkan) menghasilkan kesimpulan sah ~p (Hari ini tidak hujan deras).",
      },
    ],
  },
  {
    slug: "tiu-kemampuan-figural",
    title: "Kemampuan Tes Figural (Gambar 2D & Bangun Ruang 3D)",
    category: "TIU",
    description:
      "Materi lengkap figural: Gambar Dua Dimensi (Klasifikasi, Seri/Deret, Analogi, Irama Gambar) dan Gambar Tiga Dimensi (Jaring-Jaring Kubus, Jaring-Jaring Bangun Ruang & Geometri Visual).",
    order: 18,
    content: `## A. Gambar Dua Dimensi (2D)
1. **Klasifikasi Gambar (Perbedaan Gambar)**: Cari 4 gambar yang memiliki kesamaan aturan (jumlah sisi, rotasi, simetri, titik/arsiran) dan temukan 1 gambar yang menyimpang.
2. **Seri / Deret Gambar**: Lacak pergerakan tiap elemen secara terpisah (rotasi 45°/90°/180° searah atau berlawanan jarum jam, perubahan warna hitam-putih, penambahan/pengurangan elemen).
3. **Analogi Gambar**: Temukan pola perubahan dari gambar (1) ke gambar (2), lalu terapkan aturan yang persis sama dari gambar (3) ke gambar (4).
4. **Irama Gambar**: Pola berulang atau selang-seling antar elemen pada matriks gambar.

## B. Gambar Tiga Dimensi (3D)
1. **Jaring-Jaring Kubus**:
   - Sisi yang saling berhadapan pada jaring-jaring kubus **selalu terpisah oleh tepat 1 kotak** (tidak pernah bersentuhan langsung).
   - Perhatikan orientasi simbol (segitiga/panah/arsiran) saat sisi dilipat membentuk kubus.
2. **Jaring-Jaring Bangun Ruang & Hitung Bangun**:
   - Menghitung jumlah kubus/silinder bertumpuk secara lapisan demi lapisan (*layer by layer*).
   - Menggabungkan potongan bangun ruang (misal: $8 \\times \\frac{1}{8}$ bola di sudut kubus = 1 bola utuh).`,
    exampleQuestions: [
      {
        questionText:
          "Pilihlah gambar (A), (B), (C), (D), atau (E) untuk melanjutkan pola deret gambar berikut!",
        imageUrl: "/soal-images/figural/fig_04.png",
        optionA: "Gambar A",
        optionB: "Gambar B",
        optionC: "Gambar C",
        optionD: "Gambar D",
        optionE: "Gambar E",
        correctOption: "E",
        explanation:
          "Segitiga berkurang satu per satu secara berurutan, sedangkan titik hitam bertambah searah jarum jam.",
      },
      {
        questionText:
          "Pilihlah gambar (A), (B), (C), (D), atau (E) untuk mengisi kotak tanda tanya (?)!",
        imageUrl: "/soal-images/figural/fig_12.png",
        optionA: "Gambar A",
        optionB: "Gambar B",
        optionC: "Gambar C",
        optionD: "Gambar D",
        optionE: "Gambar E",
        correctOption: "B",
        explanation:
          "Simbol keseluruhan berputar 90° searah jarum jam disertai penambahan kotak hitam di sudut secara berurutan.",
      },
      {
        questionText:
          "Perhatikan gambar bangun ruang di bawah ini dan tentukan volume ruang yang tersisa!",
        imageUrl: "/soal-images/figural/fig_49.png",
        optionA: "22 cm³",
        optionB: "20 cm³",
        optionC: "18 cm³",
        optionD: "16 cm³",
        optionE: "14 cm³",
        correctOption: "B",
        explanation:
          "Volume 3 kubus kosong = 3 × 2³ = 24 cm³. Volume prisma B = (1/2 × 2 × 2) × 2 = 4 cm³. Jadi volume ruang tersisa = 24 - 4 = 20 cm³.",
      },
    ],
  },

  // ==================== TKP (6 MODUL TERPADU) ====================
  {
    slug: "tkp-pelayanan-publik",
    title: "Pelayanan Publik & Orientasi kepada Orang Lain",
    category: "TKP",
    description:
      "Strategi TKP Pelayanan Publik (bobot 1–5): sikap ramah, cekatan, solutif, inklusif bagi lansia/disabilitas, bebas pungli, dan taat SOP.",
    order: 19,
    content: `## A. Pengetahuan & Strategi TKP Pelayanan Publik
Soal TKP tidak memiliki jawaban salah mutlak; setiap opsi (A–E) bernilai **1 sampai 5** (kosong = 0). Untuk meraih skor maksimal (**≥ 166 dari 45 soal**), pilihlah perilaku ASN ideal yang paling konstruktif dan realistis.

## B. Indikator Perilaku Bernilai 5
1. **Ramah, Empatik & Solutif**: Mendengarkan keluhan masyarakat dengan tenang, menjelaskan persyaratan dengan bahasa sederhana, dan memberikan solusi tanpa melanggar SOP.
2. **Inklusif & Adil (Non-Diskriminatif)**: Melayani semua warga sesuai urutan antrean tanpa memandang status sosial, hubungan keluarga, atau latar belakang; memprioritaskan pendampingan wajar bagi lansia dan penyandang disabilitas.
3. **Bersih dari Pungli & Gratifikasi**: Menolak segala bentuk imbalan/uang terima kasih dengan santun.`,
    exampleQuestions: [
      {
        questionText:
          "Saat Anda sedang melayani antrean loket yang cukup panjang, seorang warga lanjut usia datang dan tampak kebingungan mengisi formulir pendaftaran manual. Sikap Anda yang paling tepat adalah...",
        optionA:
          "Menyuruh warga tersebut meminta bantuan satpam di pintu masuk agar antrean tidak terganggu",
        optionB:
          "Meminta warga tersebut membaca papan petunjuk yang sudah dipasang di dinding ruang tunggu",
        optionC:
          "Menyapa dengan ramah, menjelaskan cara pengisian dengan bahasa yang mudah dipahami, atau mengarahkan ke petugas pendamping khusus lansia/disabilitas agar tetap terlayani baik",
        optionD:
          "Menghentikan seluruh antrean selama 15 menit untuk mengisikan formulirnya sendiri dari awal sampai akhir",
        optionE:
          "Meminta warga tersebut pulang terlebih dahulu dan membawa anggota keluarga yang lebih muda",
        optionScores: { A: 3, B: 2, C: 5, D: 4, E: 1 },
        explanation:
          "Opsi C (Skor 5) menunjukkan empati, keramahan, dan solusi efektif tanpa mengorbankan antrean lain.",
      },
    ],
  },
  {
    slug: "tkp-jejaring-kerja",
    title: "Jejaring Kerja, Kerja Sama Tim & Mengoordinir Orang Lain",
    category: "TKP",
    description:
      "Membangun relasi kerja lintas unit, menghilangkan ego sektoral, berbagi pengetahuan, serta kemampuan menggerakkan dan mengoordinir tim.",
    order: 20,
    content: `## A. Esensi Jejaring Kerja & Kolaborasi
Mengukur kemampuan membangun dan membina hubungan kerja yang positif, berbagi informasi, serta bersinergi lintas divisi/instansi untuk mencapai target organisasi.

## B. Indikator Perilaku Bernilai 5
1. **Aktif Berkolaborasi**: Terbuka menerima masukan, tidak ego sektoral, dan siap membantu rekan yang kewalahan tanpa mengambil alih secara sepihak.
2. **Berbagi Pengetahuan (*Knowledge Sharing*)**: Membagikan ilmu hasil pelatihan atau informasi kerja kepada tim agar seluruh unit meningkat kompetensinya.
3. **Menggerakkan & Mengoordinir Tim**: Memecah target besar menjadi tahapan jelas, membagi peran sesuai kekuatan anggota, dan memotivasi tim dengan komunikasi persuasif.`,
    exampleQuestions: [
      {
        questionText:
          "Anda ditugaskan dalam tim lintas divisi untuk menyusun laporan tahunan. Salah satu rekan dari divisi lain tampak kesulitan memenuhi tenggat waktu karena beban kerjanya menumpuk. Sikap Anda adalah...",
        optionA:
          "Melaporkan keterlambatannya kepada pimpinan agar tidak memengaruhi penilaian kinerja Anda",
        optionB:
          "Membiarkannya menyelesaikan sendiri karena itu merupakan tanggung jawab divisinya",
        optionC:
          "Menawarkan bantuan koordinasi atau berbagi strategi pengerjaan agar target tim tercapai tepat waktu",
        optionD:
          "Mengambil alih seluruh pekerjaannya tanpa berdiskusi terlebih dahulu",
        optionE:
          "Mengeluh kepada rekan satu divisi tentang lambatnya kinerja divisi lain",
        optionScores: { A: 2, B: 2, C: 5, D: 4, E: 1 },
        explanation:
          "Opsi C (Skor 5) menunjukkan semangat kolaborasi, komunikasi terbuka, dan tanggung jawab bersama terhadap keberhasilan tim.",
      },
    ],
  },
  {
    slug: "tkp-sosial-budaya",
    title: "Sosial Budaya & Kemampuan Beradaptasi",
    category: "TKP",
    description:
      "Beradaptasi dan bekerja efektif di tengah masyarakat majemuk, menghormati adat/tradisi lokal, serta menjadi penengah konflik budaya secara bijak.",
    order: 21,
    content: `## A. Esensi Sosial Budaya & Adaptasi
Mengukur kemampuan beradaptasi dan bekerja efektif di tengah masyarakat Indonesia yang beragam suku, agama, bahasa daerah, dan adat istiadat.

## B. Indikator Perilaku Bernilai 5
1. **Cepat Beradaptasi**: Memahami kebiasaan dan norma lokal saat ditempatkan di daerah baru tanpa merasa paling benar.
2. **Toleransi Aktif**: Menghormati pelaksanaan ibadah, hari besar keagamaan, dan tradisi warga setempat sambil tetap menjaga kelancaran tugas kedinasan.
3. **Penengah Bijak**: Netral dan persuasif ketika terjadi kesalahpahaman budaya di lingkungan kerja atau masyarakat.`,
    exampleQuestions: [
      {
        questionText:
          "Anda dipindahtugaskan ke daerah yang mayoritas penduduknya memiliki kebiasaan berbicara dengan intonasi keras, berbeda dengan budaya asal Anda yang lembut. Sikap Anda adalah...",
        optionA:
          "Merasa tersinggung setiap kali diajak berbicara oleh warga setempat",
        optionB:
          "Memahami bahwa itu adalah karakter budaya setempat dan tetap berkomunikasi dengan ramah serta menghormati mereka",
        optionC:
          "Meminta warga setempat mengubah cara bicaranya saat berhadapan dengan Anda",
        optionD:
          "Mengurangi komunikasi dengan warga dan hanya berinteraksi lewat pesan teks",
        optionE:
          "Mengajukan surat keberatan dan minta dipindahkan ke daerah lain",
        optionScores: { A: 1, B: 5, C: 2, D: 3, E: 1 },
        explanation:
          "Opsi B (Skor 5) menunjukkan kecerdasan sosial-budaya dan kemampuan beradaptasi.",
      },
    ],
  },
  {
    slug: "tkp-tik-inovasi",
    title: "TIK (Teknologi Informasi) serta Kreativitas & Inovasi",
    category: "TKP",
    description:
      "Adaptasi transformasi digital pemerintahan (SPBE/e-office/TTE), keamanan siber & perlindungan data instansi, serta kreativitas melahirkan inovasi kerja.",
    order: 22,
    content: `## A. Penguasaan TIK & Keamanan Siber ASN
- **Adaptif Teknologi**: Antusias mempelajari aplikasi baru (*e-office*, tanda tangan elektronik, kolaborasi *cloud*) dan membantu rekan senior yang kesulitan.
- **Keamanan Informasi**: Mengunci layar komputer saat meninggalkan meja, tidak mengakses data sensitif di Wi-Fi publik tanpa VPN, dan waspada terhadap tautan *phishing*.

## B. Kreativitas & Inovasi
- Mengajukan gagasan baru yang **praktis, hemat biaya, taat regulasi, dan langsung mempermudah layanan masyarakat** (misal: QR Code antrean/persyaratan layanan, otomasi rekap spreadsheet).`,
    exampleQuestions: [
      {
        questionText:
          "Kantor Anda menerapkan sistem persuratan elektronik (e-office) baru menggantikan sistem kertas. Banyak rekan senior merasa kesulitan mengoperasikannya. Sikap Anda adalah...",
        optionA:
          "Menggunakan sistem baru untuk diri sendiri saja dan membiarkan rekan lain belajar masing-masing",
        optionB:
          "Mempelajari sistem baru dengan cepat lalu berinisiatif membantu dan membimbing rekan kerja yang kesulitan",
        optionC:
          "Mengusulkan agar kantor kembali menggunakan sistem kertas karena lebih familiar",
        optionD:
          "Menunggu pelatihan resmi dari pusat meskipun memakan waktu berbulan-bulan",
        optionE:
          "Mengerjakan surat milik rekan senior secara diam-diam tanpa mengajari mereka",
        optionScores: { A: 3, B: 5, C: 1, D: 2, E: 4 },
        explanation:
          "Opsi B (Skor 5) menunjukkan adaptabilitas terhadap teknologi sekaligus kepedulian memberdayakan tim.",
      },
    ],
  },
  {
    slug: "tkp-profesionalisme",
    title: "Profesionalisme, Integritas Diri, Prestasi & Kendali Diri",
    category: "TKP",
    description:
      "Bekerja mandiri & tuntas, menjaga kualitas & ketepatan waktu, semangat berprestasi, belajar berkelanjutan, serta mengendalikan diri di bawah tekanan.",
    order: 23,
    content: `## A. Pilar Profesionalisme ASN
1. **Bekerja Mandiri & Tuntas**: Menyelesaikan tugas sesuai standar tanpa menunda-nunda, termasuk mempelajari SOP ketika menghadapi tugas baru.
2. **Integritas & Akuntabilitas**: Memisahkan urusan pribadi dari jam dinas, tidak menyalahgunakan aset kantor, berani mengakui kekeliruan dan segera memperbaikinya.
3. **Semangat Berprestasi & Belajar Berkelanjutan**: Tidak cepat puas, terus memperbarui kompetensi dan membaca regulasi terbaru.
4. **Pengendalian Diri**: Tetap tenang dan profesional ketika menerima kritik tajam atau tugas mendadak di luar rencana.`,
    exampleQuestions: [
      {
        questionText:
          "Menjelang batas akhir pengumpulan laporan penting, Anda menyadari terdapat kekeliruan angka pada tabel yang Anda buat. Tindakan yang paling profesional adalah...",
        optionA:
          "Tetap menyerahkan laporan tersebut karena waktu sudah mepet dan berharap tidak diperiksa detail",
        optionB:
          "Segera memperbaiki kekeliruan data tersebut dengan teliti dan menginformasikan pembaruan secara transparan kepada atasan",
        optionC:
          "Menyalahkan bagian pengumpul data awal atas kesalahan angka tersebut",
        optionD:
          "Menghapus tabel tersebut dari laporan agar tidak terlihat salah",
        optionE:
          "Meminta izin cuti mendadak agar tidak harus mempresentasikan laporan",
        optionScores: { A: 1, B: 5, C: 1, D: 1, E: 1 },
        explanation:
          "Opsi B (Skor 5) mencerminkan tanggung jawab profesional, kejujuran, dan komitmen terhadap akurasi hasil kerja.",
      },
    ],
  },
  {
    slug: "tkp-anti-radikalisme",
    title: "Anti-Radikalisme & Kesetiaan pada Pancasila",
    category: "TKP",
    description:
      "Sikap tegas menolak paham radikal, intoleransi, ekstremisme kekerasan, serta langkah preventif dan prosedural ASN menjaga keutuhan NKRI.",
    order: 24,
    content: `## A. Esensi Anti-Radikalisme
Mengukur keteguhan sikap ASN terhadap ideologi Pancasila, UUD 1945, dan NKRI dalam merespons situasi yang mengandung unsur intoleransi, ujaran kebencian, atau ajakan mengganti ideologi negara.

## B. Indikator Perilaku Bernilai 5
1. **Tegas Menolak**: Tidak ikut-ikutan, tidak menyumbang, dan tidak bergabung dengan kelompok yang menolak Pancasila atau bendera Merah Putih.
2. **Edukasi Persuasif & Dialogis**: Menjelaskan nilai kebangsaan secara santun dan argumentatif, bukan dengan memaki atau main hakim sendiri.
3. **Prosedural & Taat Hukum**: Melaporkan indikasi penyebaran paham radikal/ekstremis melalui mekanisme pembinaan kepegawaian resmi atau aparat berwenang.`,
    exampleQuestions: [
      {
        questionText:
          "Anda menemukan seorang rekan kerja di lingkungan kantor sering membagikan tautan artikel yang merendahkan kelompok tertentu dan mengajak mengganti dasar negara Pancasila. Sikap yang paling tepat adalah...",
        optionA:
          "Ikut membagikan tautan tersebut agar orang lain menilai sendiri kebenarannya",
        optionB:
          "Menghindari rekan tersebut sepenuhnya dan membiarkannya terus menyebarkan paham itu",
        optionC:
          "Menasihati secara persuasif tentang komitmen ASN terhadap Pancasila serta melaporkannya melalui mekanisme pembinaan resmi kepegawaian jika terus berlanjut",
        optionD:
          "Memaki-maki rekan tersebut di grup kantor agar merasa malu",
        optionE:
          "Menghapus kontaknya tanpa melakukan tindakan pencegahan apa pun",
        optionScores: { A: 1, B: 2, C: 5, D: 2, E: 3 },
        explanation:
          "Opsi C (Skor 5) menunjukkan sikap tegas menolak radikalisme, menjaga komitmen ASN pada Pancasila, dan menempuh jalur edukatif serta prosedural.",
      },
    ],
  },
];
