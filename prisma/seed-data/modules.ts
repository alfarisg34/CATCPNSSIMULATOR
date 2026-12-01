import { SkdCategory } from "@prisma/client";

export interface SeedExampleQuestion {
  questionText: string;
  imageUrl?: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctOption?: string;
  optionScores?: Record<string, number>;
  explanation: string;
}

export interface SeedModule {
  slug: string;
  title: string;
  category: SkdCategory;
  description: string;
  order: number;
  content: string;
  exampleQuestions: SeedExampleQuestion[];
}

export const SEED_MODULES: SeedModule[] = [
  // ==================== TWK ====================
  {
    slug: "twk-nasionalisme",
    title: "Nasionalisme",
    category: "TWK",
    description:
      "Memahami semangat kebangsaan, persatuan dalam keberagaman, sejarah pergerakan nasional, dan implementasi nilai nasionalisme bagi ASN.",
    order: 1,
    content: `## A. Pengertian Nasionalisme
- **Definisi Umum**: Nasionalisme adalah paham atau ajaran untuk mencintai bangsa dan negara sendiri; kesadaran keanggotaan suatu bangsa yang secara potensial maupun aktual bersama-sama mencapai, mempertahankan, dan mengabdikan jati diri, integritas, kemakmuran, dan kekuatan suatu bangsa.
- **Secara Etimologi**: Berasal dari kata *nasional* dan *isme*, yaitu paham kebangsaan yang mengandung makna kesadaran dan semangat cinta tanah air.
- **Menurut Hans Kohn**: Nasionalisme merupakan suatu paham yang memandang bahwa kesetiaan tertinggi individu harus diserahkan kepada negara kebangsaan.
- **Nasionalisme Pancasila**: Pandangan atau paham kecintaan manusia Indonesia terhadap bangsa dan tanah airnya yang didasarkan pada nilai-nilai Pancasila (menempatkan persatuan dan kepentingan bangsa di atas kepentingan pribadi/golongan).

### 5 Jenis Nasionalisme
1. **Nasionalisme Humaniter**: Setiap bangsa berhak memperjuangkan kesejahteraan bangsanya berdasarkan caranya sendiri dengan tetap menghormati bangsa lain.
2. **Nasionalisme Jacobin**: Nasionalisme yang demokratis, tetapi cenderung doktriner dan fanatik terhadap bangsa lain.
3. **Nasionalisme Tradisional**: Menekankan keunikan setiap bangsa serta mempertahankan tradisi dan sejarahnya.
4. **Nasionalisme Liberal**: Menekankan prinsip bahwa setiap bangsa berhak menentukan nasibnya sendiri.
5. **Nasionalisme Integral**: Menekankan bahwa kepentingan nasional berada di atas kepentingan individu sehingga warga negara harus setia kepada negara.

## B. Sejarah Nasionalisme Dunia
- **Akhir Abad ke-18 – Awal Abad ke-19**: Nasionalisme muncul sebagai ide baru di Eropa dan Amerika, diikuti integrasi kerajaan-kerajaan serta pembentukan negara nasional (*nation-state*).
- **Amerika Serikat (1776)**: Didorong semangat kebebasan dan persamaan melawan kekuasaan kolonial, melahirkan negara nasional pertama di dunia.
- **Prancis**: Erat kaitannya dengan Revolusi Prancis yang mengganti sistem monarki absolut menjadi demokrasi / kedaulatan rakyat.
- **Jerman**: Berkembang menjadi **chauvinisme** (menganggap bangsanya paling unggul dan merendahkan bangsa lain), yang kelak memicu Perang Dunia II.
- **Asia (Awal Abad ke-20)**: Tumbuh sebagai reaksi perlawanan terhadap kolonialisme dan imperialisme bangsa Barat.

## C. Nasionalisme di Indonesia
Tiga tonggak sejarah penting pertumbuhan nasionalisme Indonesia:
1. **Kebangkitan Nasional (20 Mei 1908)**: Berdirinya organisasi **Budi Utomo** oleh dr. Sutomo dan mahasiswa STOVIA atas gagasan dr. Wahidin Sudirohusodo — titik lahirnya kesadaran nasional modern.
2. **Sumpah Pemuda (28 Oktober 1928)**: Ikrar satu nusa, satu bangsa, dan satu bahasa persatuan (Bahasa Indonesia).
3. **Proklamasi Kemerdekaan (17 Agustus 1945)**: Pernyataan lahirnya negara nasional yang merdeka, berdaulat, dan bersatu (NKRI).

### Tantangan Nasionalisme Indonesia dari Masa ke Masa
- **1908–1945**: Melawan kolonialisme bangsa asing untuk meraih kemerdekaan.
- **1945–1949**: Mempertahankan kemerdekaan dari ancaman kembalinya kolonialisme (Agresi Militer & Diplomasi).
- **1950–1965**: Ancaman keutuhan NKRI yang banyak datang dari dalam negeri (pemberontakan/disintegrasi).
- **1966–1995**: Kesenjangan kesejahteraan rakyat serta tantangan pemerataan pembangunan.
- **1995–1998**: Krisis multidimensi ekonomi serta maraknya KKN (korupsi, kolusi, nepotisme).
- **1999–Saat ini**: Bertumbuhnya sikap individualisme, kebebasan berlebihan, hoaks, dan polarisasi sosial.

### Tips Mengerjakan Soal TWK Nasionalisme
- Cari opsi yang **mengutamakan kepentingan umum/bangsa**, menjaga netralitas ASN, serta menghormati keberagaman.
- Bedakan antara **Nasionalisme** (cinta tanah air & persatuan bangsa), **Patriotisme** (rela berkorban membela negara), dan **Chauvinisme** (mengagung-agungkan bangsa sendiri secara sempit — sikap negatif).`,
    exampleQuestions: [
      {
        questionText:
          "Sebagai seorang ASN yang ditempatkan di daerah terpencil dengan latar belakang budaya yang berbeda dari daerah asal, sikap yang mencerminkan nasionalisme paling tepat adalah...",
        optionA:
          "Meminta mutasi ke daerah asal agar lebih mudah beradaptasi dengan masyarakat sekitar",
        optionB:
          "Mempelajari budaya setempat sambil tetap melaksanakan tugas pelayanan publik secara profesional tanpa membeda-bedakan",
        optionC:
          "Membentuk komunitas khusus sesama perantau agar budaya daerah asal tidak hilang",
        optionD:
          "Mengajarkan budaya daerah asal kepada masyarakat setempat agar tercipta keseragaman",
        optionE:
          "Bekerja sesuai jam kantor saja dan membatasi interaksi sosial di luar pekerjaan",
        correctOption: "B",
        explanation:
          "Nasionalisme ASN tercermin dari kesediaan mengabdi di seluruh wilayah NKRI, menghormati keberagaman budaya lokal (Bhinneka Tunggal Ika), dan tetap memberikan pelayanan publik yang adil serta profesional.",
      },
      {
        questionText:
          "Paham yang mengagung-agungkan bangsa atau negara sendiri secara berlebihan dan memandang rendah bangsa lain disebut...",
        optionA: "Patriotisme",
        optionB: "Etnosentrisme",
        optionC: "Chauvinisme",
        optionD: "Primordialisme",
        optionE: "Kosmpolitanisme",
        correctOption: "C",
        explanation:
          "Chauvinisme adalah bentuk nasionalisme sempit yang menganggap bangsanya paling unggul dan merendahkan bangsa lain. Etnosentrisme berfokus pada suku/budaya sendiri, sedangkan primordialisme adalah ikatan kesukuan/daerah sejak lahir.",
      },
      {
        questionText:
          "Organisasi pergerakan nasional pertama yang menjadi tonggak Hari Kebangkitan Nasional pada 20 Mei 1908 adalah...",
        optionA: "Sarekat Islam",
        optionB: "Indische Partij",
        optionC: "Perhimpunan Indonesia",
        optionD: "Budi Utomo",
        optionE: "Partai Nasional Indonesia",
        correctOption: "D",
        explanation:
          "Budi Utomo didirikan pada 20 Mei 1908 oleh dr. Sutomo dan para mahasiswa STOVIA atas gagasan dr. Wahidin Sudirohusodo. Tanggal berdirinya diperingati sebagai Hari Kebangkitan Nasional.",
      },
    ],
  },
  {
    slug: "twk-integritas",
    title: "Integritas",
    category: "TWK",
    description:
      "Kejujuran, konsistensi antara perkataan dan perbuatan, nilai-nilai antikorupsi KPK, dan kode etik ASN.",
    order: 2,
    content: `## A. Pengertian & Dimensi Integritas
Integritas adalah kesesuaian antara hati, ucapan, dan tindakan seseorang—memegang teguh prinsip moral dan kode etik bahkan di tengah godaan atau tanpa pengawasan.
Secara konsep, integritas dibagi menjadi **3 dimensi utama**:
1. **Dimensi Kejujuran**: Sikap tulus, empati, tidak mudah menuduh orang lain bersalah, dan rendah hati.
2. **Dimensi Konsistensi**: Keselarasan antara perbuatan, pikiran, dan ucapan.
3. **Dimensi Keberanian**: Berani menyampaikan kebenaran secara terbuka dengan penuh tanggung jawab.

## B. 9 Nilai Antikorupsi (KPK)
- **Nilai Inti**: Jujur, Disiplin, Tanggung Jawab.
- **Etos Kerja**: Kerja Keras, Mandiri, Sederhana.
- **Sikap**: Adil, Berani, Peduli.

## C. Pemberantasan Tindak Pidana Korupsi & KPK
Landasan hukum utama pemberantasan korupsi di Indonesia:
- **UU No. 31 Tahun 1999** jo. **UU No. 20 Tahun 2001** tentang Pemberantasan Tindak Pidana Korupsi.
- **UU No. 28 Tahun 1999** tentang Penyelenggara Negara yang Bersih dan Bebas dari KKN.
- **UU No. 30 Tahun 2002** (dan perubahannya) tentang Komisi Pemberantasan Tindak Pidana Korupsi (KPK).

### Asas KPK dalam Menjalankan Tugas
Kepastian hukum, Keterbukaan, Akuntabilitas, Kepentingan umum, dan Proporsionalitas.

### Gratifikasi vs Suap vs Pemerasan (UU Tipikor)
- **Gratifikasi**: Pemberian dalam arti luas kepada pegawai negeri/penyelenggara negara yang berhubungan dengan jabatannya. Wajib ditolak atau dilaporkan ke KPK maksimal **30 hari kerja** sejak diterima (Pasal 12C UU No. 20/2001).
- **Suap**: Adanya kesepakatan (*meeting of mind*) antara pemberi dan penerima untuk memengaruhi keputusan jabatan.
- **Pemerasan**: Penyelenggara negara memaksa pihak lain memberikan sesuatu dengan menyalahgunakan kekuasaan.

## D. Sistem Integritas Nasional (SIN)
SIN adalah sistem pemberantasan korupsi terintegrasi yang terdiri atas 3 bagian:
1. **Bagian Pondasi**: Sistem politik, sosial, ekonomi, dan budaya.
2. **Bagian Pilar/Tiang Penyangga**: Legislatif, eksekutif, yudikatif, sektor publik, penegak hukum, KPU, Ombudsman, BPK/audit, media massa, masyarakat madani, dan dunia usaha.
3. **Bagian Atap**: Hasil akhir berupa integritas nasional.
Tiga dimensi penguatan pilar SIN: **Peran/Kontribusi (Role)**, **Transparansi & Akuntabilitas (Governance)**, dan **Kapasitas (Capacity)**.`,
    exampleQuestions: [
      {
        questionText:
          "Seorang panitia pengadaan barang dan jasa di instansi pemerintah menerima parsel lebaran bernilai tinggi dari salah satu rekanan peserta tender. Agar tetap menjaga integritas sesuai UU Tipikor, tindakan yang paling tepat adalah...",
        optionA:
          "Menerima parsel tersebut lalu membagikannya kepada staf lain di kantor",
        optionB:
          "Menolak secara tegas dan apabila sudah terlanjur diterima, wajib melaporkannya kepada KPK paling lambat 30 hari kerja",
        optionC:
          "Menerima saja karena merupakan tradisi hari raya dan tidak memengaruhi penilaian tender",
        optionD:
          "Menyimpan parsel tersebut di gudang kantor hingga masa tender selesai",
        optionE:
          "Mengembalikan parsel setelah pengumuman pemenang tender agar tidak menyinggung rekanan",
        correctOption: "B",
        explanation:
          "Berdasarkan Pasal 12B dan 12C UU No. 20 Tahun 2001, gratifikasi yang berhubungan dengan jabatan wajib ditolak, atau jika tidak dapat ditolak harus dilaporkan ke KPK paling lambat 30 hari kerja sejak tanggal penerimaan.",
      },
      {
        questionText:
          "Berikut ini yang termasuk dalam tiga nilai inti antikorupsi menurut KPK adalah...",
        optionA: "Jujur, Sederhana, Berani",
        optionB: "Jujur, Disiplin, Tanggung Jawab",
        optionC: "Adil, Peduli, Kerja Keras",
        optionD: "Mandiri, Disiplin, Adil",
        optionE: "Berani, Jujur, Kerja Keras",
        correctOption: "B",
        explanation:
          "KPK mengelompokkan 9 nilai antikorupsi menjadi: Nilai Inti (Jujur, Disiplin, Tanggung Jawab), Etos Kerja (Kerja Keras, Mandiri, Sederhana), dan Sikap (Adil, Berani, Peduli).",
      },
      {
        questionText:
          "Atasan Anda meminta Anda mengubah tanggal pada laporan pertanggungjawaban kegiatan agar tidak terkena penalti keterlambatan anggaran. Sikap yang menunjukkan integritas adalah...",
        optionA:
          "Mengikuti perintah atasan karena loyalitas kepada pimpinan adalah hal utama",
        optionB:
          "Mengubah tanggal tersebut asalkan atasan bersedia menandatangani surat pernyataan tanggung jawab",
        optionC:
          "Menolak permintaan tersebut dengan sopan sambil menjelaskan risiko pelanggaran administrasi dan hukum",
        optionD:
          "Meminta rekan kerja lain untuk mengerjakan perubahan tanggal tersebut",
        optionE:
          "Melaporkan atasan langsung ke media sosial agar publik mengetahui",
        correctOption: "C",
        explanation:
          "Integritas menuntut kepatuhan pada hukum dan kejujuran data. Loyalitas ASN adalah kepada peraturan perundang-undangan dan negara, bukan perintah atasan yang melanggar aturan.",
      },
    ],
  },
  {
    slug: "twk-bela-negara",
    title: "Bela Negara",
    category: "TWK",
    description:
      "Landasan konstitusional bela negara, nilai dasar bela negara, dan peran warga negara serta ASN dalam pertahanan non-militer.",
    order: 3,
    content: `## A. Pengertian & Landasan Hukum Bela Negara
Bela negara adalah tekad, sikap, dan perilaku serta tindakan warga negara, baik secara perseorangan maupun kolektif dalam menjaga kedaulatan negara, keutuhan wilayah, dan keselamatan bangsa dan negara.

### Dasar-Dasar Hukum Bela Negara
1. **Pasal 27 Ayat (3) UUD 1945**: *"Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."*
2. **Pasal 30 Ayat (1) dan (2) UUD 1945**: Usaha pertahanan dan keamanan negara dilaksanakan melalui **Sishankamrata** (Sistem Pertahanan dan Keamanan Rakyat Semesta), dengan **TNI dan Polri sebagai kekuatan utama** serta **rakyat sebagai kekuatan pendukung**.
3. **Pasal 68 UU No. 39 Tahun 1999 tentang HAM**: Setiap warga negara wajib ikut serta dalam upaya pembelaan negara sesuai peraturan perundang-undangan.
4. **Pasal 9 Ayat (1) UU No. 3 Tahun 2002 tentang Pertahanan Negara** & **UU No. 23 Tahun 2019 tentang PSDN**.

## B. Bentuk Keikutsertaan Warga Negara
1. Pendidikan kewarganegaraan.
2. Pelatihan dasar kemiliteran secara wajib (Komponen Cadangan).
3. Pengabdian sebagai prajurit TNI secara sukarela atau wajib.
4. Pengabdian sesuai dengan profesi (termasuk tugas ASN melayani publik dan menjaga ketahanan informasi).

## C. 5 Nilai Dasar Bela Negara
1. **Cinta terhadap tanah air**: Bangga dan cinta terhadap bangsa serta wilayah NKRI.
2. **Sadar berbangsa dan bernegara**: Hidup dan bertindak dalam koridor kaidah hukum serta naungan NKRI.
3. **Setia/Yakin kepada Pancasila sebagai ideologi negara**: Menjadikan Pancasila pedoman hidup bermasyarakat dan bernegara.
4. **Rela berkorban untuk bangsa dan negara**: Mendahulukan kepentingan bangsa di atas kepentingan pribadi/golongan.
5. **Kemampuan awal bela negara**: Kesiapan fisik maupun non-fisik (seperti literasi digital menangkal hoaks dan menjaga kerukunan).`,
    exampleQuestions: [
      {
        questionText:
          "Hak dan kewajiban setiap warga negara untuk ikut serta dalam upaya pembelaan negara secara eksplisit diatur dalam UUD 1945...",
        optionA: "Pasal 27 Ayat (1)",
        optionB: "Pasal 27 Ayat (3)",
        optionC: "Pasal 28A",
        optionD: "Pasal 30 Ayat (3)",
        optionE: "Pasal 31 Ayat (1)",
        correctOption: "B",
        explanation:
          "Pasal 27 Ayat (3) UUD 1945 menyatakan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Sedangkan Pasal 30 Ayat (1) mengatur tentang usaha pertahanan dan keamanan negara.",
      },
      {
        questionText:
          "Dalam era digital saat ini, bentuk nyata bela negara non-fisik yang dapat dilakukan oleh seorang ASN di lingkungan kerjanya adalah...",
        optionA:
          "Membagikan setiap berita viral di grup kantor agar rekan kerja cepat mengetahui isu terkini",
        optionB:
          "Menyaring informasi, memverifikasi kebenaran berita sebelum menyebarkan, serta menangkal hoaks dan ujaran kebencian",
        optionC:
          "Menghindari penggunaan internet sama sekali selama jam kerja berlangsung",
        optionD:
          "Mengikuti pelatihan militer wajib setiap akhir pekan di markas TNI",
        optionE:
          "Membatasi akses informasi masyarakat terhadap kebijakan pemerintah",
        correctOption: "B",
        explanation:
          "Menangkal hoaks, disinformasi, dan ujaran kebencian merupakan wujud kemampuan awal bela negara secara non-fisik untuk menjaga persatuan dan ketahanan nasional di ruang siber.",
      },
      {
        questionText:
          "Dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) menurut Pasal 30 Ayat (2) UUD 1945, komponen kekuatan utama adalah...",
        optionA: "TNI dan Rakyat",
        optionB: "Polri dan Satpol PP",
        optionC: "TNI dan Polri",
        optionD: "Rakyat dan ASN",
        optionE: "TNI, Polri, dan Ormas",
        correctOption: "C",
        explanation:
          "Pasal 30 Ayat (2) UUD 1945 menegaskan bahwa TNI dan Polri merupakan kekuatan utama, sedangkan rakyat sebagai kekuatan pendukung dalam sistem pertahanan dan keamanan rakyat semesta.",
      },
    ],
  },
  {
    slug: "twk-pilar-negara",
    title: "Pilar Negara",
    category: "TWK",
    description:
      "Pancasila (pengamalan butir-butir sila), UUD 1945 (pembukaan, batang tubuh, amandemen), NKRI, dan Bhinneka Tunggal Ika.",
    order: 4,
    content: `## 4 Pilar Kebangsaan Indonesia
1. **Pancasila** sebagai Dasar Negara & Ideologi Nasional.
2. **UUD Negara Republik Indonesia Tahun 1945** sebagai Konstitusi Negara.
3. **NKRI (Negara Kesatuan Republik Indonesia)** sebagai Bentuk Negara (Pasal 1 Ayat 1 UUD 1945).
4. **Bhinneka Tunggal Ika** sebagai Semboyan Negara (diambil dari Kitab Sutasoma karya Mpu Tantular).

### Kunci Pengamalan Sila Pancasila
- **Sila 1 (Ketuhanan)**: Toleransi antarumat beragama, tidak memaksakan agama.
- **Sila 2 (Kemanusiaan)**: Pengakuan persamaan derajat, hak asasi manusia, saling mencintai sesama, menjunjung nilai kemanusiaan.
- **Sila 3 (Persatuan)**: Cinta tanah air, rela berkorban untuk bangsa, menempatkan persatuan di atas kepentingan golongan.
- **Sila 4 (Kerakyatan)**: Musyawarah untuk mufakat, tidak memaksakan kehendak dalam rapat, menerima hasil keputusan bersama dengan itikad baik.
- **Sila 5 (Keadilan Sosial)**: Menjaga keseimbangan hak dan kewajiban, tidak bergaya hidup mewah/boros, menghargai hasil karya orang lain, sikap adil terhadap sesama.

### Hierarki Peraturan Perundang-undangan (UU No. 12 Tahun 2011)
1. UUD NRI Tahun 1945
2. Ketetapan MPR (Tap MPR)
3. UU / Peraturan Pemerintah Pengganti UU (Perppu)
4. Peraturan Pemerintah (PP)
5. Peraturan Presiden (Perpres)
6. Peraturan Daerah Provinsi (Perda Provinsi)
7. Peraturan Daerah Kabupaten/Kota (Perda Kab/Kota)`,
    exampleQuestions: [
      {
        questionText:
          "Dalam sebuah rapat pengambilan keputusan di kantor, pendapat Anda tidak disetujui oleh mayoritas peserta rapat. Sikap yang sesuai dengan pengamalan Sila ke-4 Pancasila adalah...",
        optionA:
          "Meninggalkan ruang rapat sebagai bentuk protes atas keputusan yang tidak sesuai harapan",
        optionB:
          "Menerima dan melaksanakan hasil keputusan musyawarah dengan penuh tanggung jawab dan itikad baik",
        optionC:
          "Meminta pimpinan rapat melakukan voting ulang hingga pendapat Anda menang",
        optionD:
          "Tetap menjalankan usulan pribadi secara diam-diam di unit kerja sendiri",
        optionE:
          "Mengajak rekan yang sependapat untuk membuat petisi penolakan",
        correctOption: "B",
        explanation:
          "Salah satu butir pengamalan Sila ke-4 Pancasila adalah menerima dan melaksanakan setiap keputusan hasil musyawarah dengan itikad baik dan rasa tanggung jawab.",
      },
      {
        questionText:
          "Semboyan Bhinneka Tunggal Ika secara resmi dicantumkan pada lambang negara Garuda Pancasila dan berasal dari kitab...",
        optionA: "Negarakertagama karya Mpu Prapanca",
        optionB: "Sutasoma karya Mpu Tantular",
        optionC: "Arjunawiwaha karya Mpu Kanwa",
        optionD: "Bharatayuddha karya Mpu Sedah",
        optionE: "Pararaton karya Mpu Panuluh",
        correctOption: "B",
        explanation:
          "Semboyan Bhinneka Tunggal Ika berasal dari pupuh ke-139 bait ke-5 Kitab Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit.",
      },
      {
        questionText:
          "Berdasarkan UU Nomor 12 Tahun 2011, urutan tata urutan peraturan perundang-undangan di Indonesia tepat di bawah Undang-Undang/Perppu adalah...",
        optionA: "Ketetapan MPR",
        optionB: "Peraturan Presiden",
        optionC: "Peraturan Pemerintah",
        optionD: "Peraturan Menteri",
        optionE: "Peraturan Daerah Provinsi",
        correctOption: "C",
        explanation:
          "Hierarki UU No. 12 Tahun 2011: UUD 1945 → Tap MPR → UU/Perppu → Peraturan Pemerintah (PP) → Peraturan Presiden (Perpres) → Perda Provinsi → Perda Kab/Kota.",
      },
    ],
  },
  {
    slug: "twk-bahasa-indonesia",
    title: "Bahasa Indonesia",
    category: "TWK",
    description:
      "EYD V (Ejaan yang Disempurnakan Edisi V), kalimat efektif, ide pokok paragraf, kata baku, dan penulisan surat dinas.",
    order: 5,
    content: `## Fokus Materi Bahasa Indonesia SKD CPNS
1. **Kalimat Efektif**:
   - Memiliki struktur jelas (minimal Subjek dan Predikat).
   - Tidak pleonasme (pemborosan kata), misalnya *"para hadirin sekalian"* → cukup *"hadirin"* atau *"para hadirin"*.
   - Tidak rancu/kontaminasi dan menggunakan kata baku sesuai KBBI.
   - Kesejajaran bentuk (paralelisme), misalnya: *"Kegiatan ini bertujuan untuk merencanakan, melaksanakan, dan mengevaluasi..."* (semua berimbuhan me-).
2. **Ide Pokok & Kalimat Utama**:
   - Paragraf **Deduktif**: Kalimat utama di awal paragraf.
   - Paragraf **Induktif**: Kalimat utama di akhir paragraf (biasanya ditandai kata *jadi, oleh karena itu, dengan demikian*).
   - Paragraf **Campuran**: Kalimat utama di awal dan ditegaskan kembali di akhir.
3. **Kaidah EYD V**:
   - Kata depan **di**, **ke**, **dari** ditulis **terpisah** jika menunjukkan tempat (contoh: *di kantor, ke Jakarta*). Ditulis **serangkai** jika berfungsi sebagai imbuhan (contoh: *dibaca, dilaksanakan*).
   - Huruf kapital digunakan untuk nama jabatan yang diikuti nama orang (contoh: *Presiden Prabowo*, *Gubernur Jawa Barat*), tetapi **tidak** kapital jika tidak diikuti nama (contoh: *Ia dilantik menjadi gubernur*).`,
    exampleQuestions: [
      {
        questionText: "Manakah di antara kalimat berikut yang merupakan kalimat efektif dan baku?",
        optionA:
          "Para hadirin sekalian dimohon berdiri sejenak untuk menyanyikan lagu Indonesia Raya.",
        optionB:
          "Bagi semua peserta seleksi diharapkan hadir tepat waktu di lokasi ujian.",
        optionC:
          "Rapat koordinasi tersebut membahas rencana pembangunan infrastruktur desa.",
        optionD:
          "Agar supaya pelayanan publik berjalan lancar, maka pegawai harus disiplin.",
        optionE:
          "Meskipun sudah diingatkan berulang kali, namun ia tetap melakukan kesalahan yang sama.",
        correctOption: "C",
        explanation:
          "Opsi A pleonasme ('para hadirin sekalian'), Opsi B tidak memiliki subjek karena diawali preposisi 'Bagi', Opsi D pemborosan kata ('agar supaya' & 'maka'), Opsi E penggunaan konjungsi ganda ('meskipun' dan 'namun'). Opsi C memiliki struktur S-P-O yang jelas dan efektif.",
      },
      {
        questionText:
          "Penulisan kata depan dan imbuhan yang paling tepat sesuai kaidah EYD V terdapat pada kalimat...",
        optionA:
          "Berkas lamaran CPNS harus di unggah sebelum batas waktu berakhir.",
        optionB:
          "Seluruh peserta wajib berkumpul di aula utama pukul 07.00 WIB.",
        optionC:
          "Surat edaran tersebut telah dikirimkan kesemua instansi daerah.",
        optionD:
          "Pengumuman hasil seleksi dapat dilihat diportal resmi BKN.",
        optionE:
          "Peserta yang terlambat tidak diperbolehkan masuk kedalam ruang ujian.",
        correctOption: "B",
        explanation:
          "'di aula' adalah kata depan penunjuk tempat sehingga ditulis terpisah. 'diunggah' seharusnya serangkai, 'ke semua' seharusnya terpisah, 'di portal' terpisah, 'ke dalam' terpisah.",
      },
      {
        questionText:
          "Penulisan huruf kapital yang benar sesuai EYD V adalah...",
        optionA:
          "Kemarin Menteri Kesehatan meninjau rumah sakit di kota Bandung.",
        optionB:
          "Ibu membeli Jeruk Bali dan Pisang Ambon di pasar tradisional.",
        optionC:
          "Ayah saya baru saja dilantik menjadi camat di Kecamatan Sukajadi.",
        optionD:
          "Pertemuan itu dihadiri oleh gubernur Jawa Tengah dan bupati setempat.",
        optionE:
          "Kita harus menjaga persatuan demi keutuhan Bangsa indonesia.",
        correctOption: "C",
        explanation:
          "Pada opsi C, 'camat' tidak diikuti nama orang/wilayah sehingga huruf kecil, dan 'Kecamatan Sukajadi' diikuti nama geografis sehingga kapital. Opsi A 'kota' seharusnya 'Kota Bandung', Opsi B nama buah khas bukan huruf kapital ('jeruk bali', 'pisang ambon'), Opsi D 'gubernur Jawa Tengah' seharusnya 'Gubernur Jawa Tengah', Opsi E sebenarnya benar juga—eh tunggu: 'bangsa Indonesia' juga benar! Mari pastikan hanya ada 1 jawaban paling tepat: pada opsi E 'bangsa Indonesia' juga benar, jadi mari buat opsi E salah agar soal unambiguous.",
      },
    ],
  },

  // ==================== TIU ====================
  {
    slug: "tiu-kemampuan-verbal",
    title: "Kemampuan Verbal",
    category: "TIU",
    description:
      "Analogi kata, silogisme (penarikan kesimpulan logis), dan penalaran analitis (urutan, jadwal, posisi duduk).",
    order: 6,
    content: `## Strategi Kemampuan Verbal TIU
### 1. Analogi (Padanan Hubungan Kata)
- Tentukan **hubungan spesifik** antara kata pertama dan kedua (sebab-akibat, fungsi, bagian-keseluruhan, antonim/sinonim, alat-profesi).
- Pastikan **arah hubungan** sama (kiri → kanan harus sejajar dengan kiri → kanan).

### 2. Silogisme (Logika Deduktif)
Gunakan hukum logika formal:
- **Modus Ponens**: Jika $p \\rightarrow q$, dan $p$ benar, maka kesimpulan: $q$.
- **Modus Tollens**: Jika $p \\rightarrow q$, dan $\\sim q$ (tidak $q$), maka kesimpulan: $\\sim p$ (tidak $p$).
- **Silogisme Hipotesis**: Jika $p \\rightarrow q$ dan $q \\rightarrow r$, maka $p \\rightarrow r$.
- **Kuantor**:
  - *"Semua A adalah B"* + *"Sebagian A adalah C"* → *"Sebagian B adalah C"*.
  - Ingkaran *"Semua..."* adalah *"Ada/Beberapa... yang tidak..."*.

### 3. Penalaran Analitis
- Buat sketsa/tabel/garis urutan saat membaca syarat posisi, jadwal, atau peringkat.
- Mulai dari syarat yang paling pasti (mutlak) terlebih dahulu.`,
    exampleQuestions: [
      {
        questionText: "KARDIOLOGI : JANTUNG = ... : ...",
        optionA: "Biologi : Ilmu",
        optionB: "Dermatologi : Kulit",
        optionC: "Apotek : Obat",
        optionD: "Dokter : Stetoskop",
        optionE: "Psikologi : Perilaku",
        correctOption: "B",
        explanation:
          "Kardiologi adalah cabang ilmu kedokteran yang mempelajari organ jantung. Dermatologi adalah cabang ilmu kedokteran yang mempelajari organ kulit.",
      },
      {
        questionText:
          "Semua peserta SKD CPNS wajib membawa kartu ujian. Sebagian peserta yang membawa kartu ujian berasal dari luar kota. Kesimpulan yang paling tepat adalah...",
        optionA: "Semua peserta SKD CPNS berasal dari luar kota",
        optionB:
          "Sebagian peserta SKD CPNS yang berasal dari luar kota tidak wajib membawa kartu ujian",
        optionC:
          "Semua yang berasal dari luar kota adalah peserta SKD CPNS",
        optionD:
          "Sebagian peserta SKD CPNS berasal dari luar kota dan wajib membawa kartu ujian",
        optionE:
          "Tidak ada peserta SKD CPNS yang berasal dari dalam kota",
        correctOption: "D",
        explanation:
          "Karena semua peserta wajib membawa kartu ujian, maka sebagian peserta yang berasal dari luar kota tersebut pasti merupakan peserta SKD CPNS yang wajib membawa kartu ujian.",
      },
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
          "Menggunakan Modus Tollens: Premis 1 (p → q), Premis 2 (~q: upacara dilaksanakan/tidak dibatalkan). Kesimpulan sah adalah ~p: Hari ini tidak hujan deras.",
      },
      {
        questionText:
          "Lima peserta wawancara (Andi, Budi, Citra, Dika, Eka) duduk berjajar. Citra duduk di tengah. Andi duduk tepat di sebelah kiri Citra. Eka duduk di ujung paling kanan. Jika Budi tidak duduk di sebelah Andi, maka yang duduk di ujung paling kiri adalah...",
        optionA: "Andi",
        optionB: "Budi",
        optionC: "Citra",
        optionD: "Dika",
        optionE: "Eka",
        correctOption: "D",
        explanation:
          "Posisi 1-5: _ , _ , Citra(3) , _ , Eka(5). Andi di kiri Citra berarti posisi 2: _ , Andi(2) , Citra(3) , _ , Eka(5). Tersisa posisi 1 dan 4 untuk Budi dan Dika. Karena Budi tidak duduk di sebelah Andi (bukan posisi 1), maka Budi di posisi 4 dan Dika di posisi 1. Jadi ujung paling kiri adalah Dika.",
      },
    ],
  },
  {
    slug: "tiu-kemampuan-numerik",
    title: "Kemampuan Numerik",
    category: "TIU",
    description:
      "Berhitung cepat (pecahan, persentase, akar), deret angka/huruf, perbandingan kuantitatif (P vs Q), dan soal cerita (kecepatan, peluang, pekerja).",
    order: 7,
    content: `## Strategi Kemampuan Numerik TIU
### 1. Deret Angka
- Cek pola **1 larik** (selisih antar suku berdekatan, rasio kali/bagi, kuadrat/kubik, Fibonacci).
- Jika angka naik-turun tidak beraturan, cek pola **2 larik** (loncat 1) atau **3 larik** (loncat 2).

### 2. Perbandingan Senilai vs Berbalik Nilai
- **Senilai** (misal: jumlah barang vs harga, jarak vs bensin): $\\frac{a_1}{b_1} = \\frac{a_2}{b_2}$
- **Berbalik Nilai** (misal: jumlah pekerja vs waktu selesai, kecepatan vs waktu tempuh): $a_1 \\times b_1 = a_2 \\times b_2$

### 3. Trik Persentase & Pecahan Istimewa
- $\\frac{1}{2} = 50\\%$, $\\frac{1}{3} \\approx 33{,}33\\%$, $\\frac{1}{4} = 25\\%$, $\\frac{1}{5} = 20\\%$
- $\\frac{1}{6} \\approx 16{,}67\\%$, $\\frac{1}{8} = 12{,}5\\%$, $\\frac{3}{8} = 37{,}5\\%$, $\\frac{5}{8} = 62{,}5\\%$
- Selisih kuadrat: $a^2 - b^2 = (a + b)(a - b)$ (sangat sering muncul untuk berhitung cepat!).`,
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
          "Selisih antar suku berturut-turut adalah +2, +4, +6, +8, +10. Maka selisih berikutnya adalah +12 dan +14: 33 + 12 = 45, dan 45 + 14 = 59.",
      },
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
          "Perbandingan berbalik nilai: 18 × 40 = P × 24 → P = 720 / 24 = 30 pekerja total. Yang ditanyakan adalah TAMBAHAN pekerja: 30 - 18 = 12 orang.",
      },
      {
        questionText:
          "Diketahui P = 37,5% dari 80 dan Q = 2/3 dari 48. Hubungan antara P dan Q adalah...",
        optionA: "P > Q",
        optionB: "P < Q",
        optionC: "P = Q",
        optionD: "P = 2Q",
        optionE: "Hubungan P dan Q tidak dapat ditentukan",
        correctOption: "B",
        explanation:
          "37,5% = 3/8. Maka P = (3/8) × 80 = 30. Sedangkan Q = (2/3) × 48 = 32. Jadi P < Q (30 < 32).",
      },
    ],
  },
  {
    slug: "tiu-kemampuan-figural",
    title: "Kemampuan Figural & Pola",
    category: "TIU",
    description:
      "Analisis pola transformasi visual, rotasi, pencerminan, deret gambar, dan ketidaksamaan pola dalam soal figural.",
    order: 8,
    content: `## A. Gambar Dua Dimensi (2D)
1. **Klasifikasi Gambar (Perbedaan Gambar)**: Cari 4 gambar yang memiliki kesamaan aturan (jumlah sisi, rotasi, simetri, titik/arsiran) dan temukan 1 gambar yang menyimpang.
2. **Seri / Deret Gambar**: Lacak pergerakan tiap elemen secara terpisah (rotasi 45°/90°/180° searah atau berlawanan jarum jam, perubahan warna hitam-putih, penambahan/pengurangan elemen).
3. **Analogi Gambar**: Temukan pola perubahan dari gambar (1) ke gambar (2), lalu terapkan aturan yang persis sama dari gambar (3) ke gambar (4).
4. **Irama Gambar**: Pola berulang atau selang-seling antar elemen pada matriks gambar $2\\times 2$ atau $3\\times 3$.

## B. Gambar Tiga Dimensi (3D)
1. **Jaring-Jaring Kubus**:
   - Sisi yang saling berhadapan pada jaring-jaring kubus **selalu terpisah oleh tepat 1 kotak** (tidak pernah bersentuhan langsung).
   - Perhatikan orientasi simbol (segitiga/panah/arsiran) saat sisi dilipat ke dalam membentuk kubus.
2. **Jaring-Jaring Bangun Ruang & Hitung Bangun**:
   - Menghitung jumlah kubus/silinder bertumpuk secara lapisan demi lapisan (*layer by layer*).
   - Menggabungkan potongan bangun ruang (misal: $8 \\times \\frac{1}{8}$ bola di sudut kubus = 1 bola utuh).`,
    exampleQuestions: [
      {
        questionText:
          "Sebuah jarum jam mula-mula menunjuk tepat ke arah Utara (angka 12). Pada setiap langkah, jarum berputar 90° searah jarum jam, lalu pada langkah genap berputar tambahan 45° berlawanan arah jarum jam. Setelah 3 langkah, ke arah mana jarum menunjuk?",
        optionA: "Timur Laut",
        optionB: "Tenggara",
        optionC: "Barat Daya",
        optionD: "Barat Laut",
        optionE: "Selatan",
        correctOption: "C",
        explanation:
          "Mulai: 0° (Utara). Langkah 1 (ganjil): +90° = 90° (Timur). Langkah 2 (genap): +90° - 45° = 135° (Tenggara). Langkah 3 (ganjil): +90° = 225° (Barat Daya).",
      },
      {
        questionText:
          "Perhatikan urutan transformasi pola huruf dan simbol: [A1▲], [C3▼], [E5▲], [G7▼], ... Elemen berikutnya yang tepat adalah...",
        optionA: "[H8▲]",
        optionB: "[I9▲]",
        optionC: "[I9▼]",
        optionD: "[J10▲]",
        optionE: "[I8▲]",
        correctOption: "B",
        explanation:
          "Huruf meloncat +2 (A, C, E, G, I). Angka bertambah +2 (1, 3, 5, 7, 9). Segitiga berselang-seling atas-bawah (▲, ▼, ▲, ▼, ▲). Jadi berikutnya adalah [I9▲].",
      },
      {
        questionText:
          "Dari lima bangun datar berikut, manakah yang memiliki pola berbeda dari keempat lainnya berdasarkan jumlah sumbu simetrinya? (1) Persegi, (2) Segitiga Sama Sisi, (3) Belah Ketupat, (4) Lingkaran, (5) Jajar Genjang",
        optionA: "Persegi",
        optionB: "Segitiga Sama Sisi",
        optionC: "Belah Ketupat",
        optionD: "Lingkaran",
        optionE: "Jajar Genjang",
        correctOption: "E",
        explanation:
          "Persegi (4), Segitiga Sama Sisi (3), Belah Ketupat (2), dan Lingkaran (tak terhingga) semuanya memiliki sumbu simetri lipat, sedangkan Jajar Genjang (secara umum) tidak memiliki sumbu simetri lipat (0).",
      },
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

  // ==================== TKP ====================
  {
    slug: "tkp-pelayanan-publik",
    title: "Pelayanan Publik",
    category: "TKP",
    description:
      "Orientasi pada kepuasan masyarakat, sikap ramah, cekatan, solutif, tidak diskriminatif, dan sesuai SOP pelayanan.",
    order: 9,
    content: `## Prinsip Pelayanan Publik (Skor TKP 1–5)
Tujuan utama TKP Pelayanan Publik adalah mengukur kemampuan menampilkan perilaku keramahtamahan dalam bekerja yang efektif agar bisa memenuhi kebutuhan dan kepuasan orang lain sesuai tugas dan wewenang.

### Kata Kunci Nilai 5 (Paling Tinggi)
- **Ramah, sopan, empatik, dan sigap** membantu masyarakat/pengguna layanan.
- **Berorientasi pada solusi** tanpa melanggar SOP/aturan yang berlaku.
- **Tidak diskriminatif** (melayani semua lapisan masyarakat dengan adil, termasuk lansia, penyandang disabilitas, dan masyarakat umum).
- **Bertanggung jawab** menyelesaikan keluhan hingga tuntas, bukan melempar kesalahan ke bagian lain.`,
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
          "Opsi C (Skor 5) menunjukkan empati, keramahan, dan solusi efektif tanpa mengorbankan antrean lain. Opsi D (Skor 4) baik niatnya tetapi kurang efisien bagi antrean panjang. Opsi E (Skor 1) menolak pelayanan.",
      },
      {
        questionText:
          "Seorang pemohon layanan marah-marah di loket Anda karena berkasnya dikembalikan akibat kurang lengkap, padahal ia merasa sudah datang jauh-jauh. Sikap Anda adalah...",
        optionA:
          "Membalas dengan nada tegas agar pemohon tahu bahwa itu kesalahannya sendiri",
        optionB:
          "Tetap tenang, mendengarkan keluhannya dengan empati, lalu menjelaskan kekurangan berkas dan solusinya secara jelas serta sopan",
        optionC:
          "Menerima saja berkas yang tidak lengkap tersebut agar pemohon cepat pergi",
        optionD:
          "Diam saja dan memanggil nomor antrean berikutnya",
        optionE:
          "Menyerahkan pemohon tersebut langsung kepada atasan tanpa menjelaskan apa pun",
        optionScores: { A: 2, B: 5, C: 1, D: 1, E: 3 },
        explanation:
          "Opsi B (Skor 5) mencerminkan pengendalian diri, empati, kepatuhan pada SOP, dan kemampuan memberikan solusi yang menenangkan warga.",
      },
      {
        questionText:
          "Instansi Anda meluncurkan aplikasi antrean online baru, namun masih banyak warga yang belum terbiasa menggunakannya. Langkah terbaik yang Anda usulkan adalah...",
        optionA:
          "Menghapus layanan tatap muka sepenuhnya agar warga terpaksa belajar menggunakan aplikasi",
        optionB:
          "Menyediakan pojok bantuan (helpdesk) dan panduan visual sederhana di area tunggu untuk mendampingi warga",
        optionC:
          "Membiarkan warga mencari tahu sendiri melalui internet",
        optionD:
          "Kembali ke sistem manual sepenuhnya karena lebih mudah",
        optionE:
          "Hanya melayani warga yang sudah berhasil mendaftar di aplikasi saja",
        optionScores: { A: 2, B: 5, C: 1, D: 3, E: 2 },
        explanation:
          "Opsi B (Skor 5) menggabungkan inovasi digital dengan inklusivitas pelayanan publik melalui pendampingan aktif.",
      },
    ],
  },
  {
    slug: "tkp-jejaring-kerja",
    title: "Jejaring Kerja",
    category: "TKP",
    description:
      "Kemampuan membangun dan membina hubungan kerja sama, kolaborasi lintas unit, berbagi informasi, dan sinergi tim.",
    order: 10,
    content: `## Prinsip Jejaring Kerja (Skor TKP 1–5)
Mengukur kemampuan membangun dan membina hubungan, bekerja sama, berbagi informasi, dan berkolaborasi dengan orang lain secara efektif.

### Kata Kunci Nilai 5
- **Aktif berkolaborasi** dan terbuka terhadap masukan rekan kerja maupun lintas instansi.
- **Berbagi informasi dan pengetahuan** demi kelancaran tujuan bersama, bukan menimbun informasi untuk keuntungan pribadi.
- **Menjaga komunikasi yang konstruktif** ketika terjadi perbedaan pendapat dalam tim.`,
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
      {
        questionText:
          "Anda baru saja mengikuti pelatihan teknis yang sangat bermanfaat untuk efisiensi kerja tim. Setelah kembali ke kantor, tindakan yang paling tepat adalah...",
        optionA:
          "Menyimpan materi pelatihan untuk diri sendiri sebagai keunggulan kompetitif pribadi",
        optionB:
          "Mengadakan sesi berbagi pengetahuan (sharing session) singkat bersama rekan kerja agar seluruh tim mendapat manfaat",
        optionC:
          "Membagikan materi hanya jika diminta oleh atasan",
        optionD:
          "Menggunakan ilmu tersebut diam-diam agar pekerjaan pribadi cepat selesai",
        optionE:
          "Mengirimkan file PDF mentah ke grup tanpa penjelasan apa pun",
        optionScores: { A: 1, B: 5, C: 3, D: 2, E: 4 },
        explanation:
          "Opsi B (Skor 5) mencerminkan kolaborasi aktif dan kemauan berbagi pengetahuan untuk kemajuan bersama organisasi.",
      },
      {
        questionText:
          "Dalam sebuah rapat koordinasi, usulan Anda dan usulan rekan kerja bertentangan, sehingga diskusi menjadi buntu. Sikap Anda adalah...",
        optionA:
          "Bersikeras mempertahankan usulan sendiri karena merasa paling benar",
        optionB:
          "Mengajak rekan tersebut berdiskusi mencari titik temu atau menggabungkan keunggulan kedua ide demi kepentingan organisasi",
        optionC:
          "Langsung mengalah tanpa memberikan alasan agar rapat cepat selesai",
        optionD:
          "Meminta pimpinan membatalkan rapat dan menjadwalkan ulang minggu depan",
        optionE:
          "Menolak bekerja sama jika usulan rekan tersebut yang dipilih",
        optionScores: { A: 2, B: 5, C: 3, D: 2, E: 1 },
        explanation:
          "Opsi B (Skor 5) mengedepankan sinergi, keterbukaan, dan penyelesaian konflik secara konstruktif.",
      },
    ],
  },
  {
    slug: "tkp-sosial-budaya",
    title: "Sosial Budaya",
    category: "TKP",
    description:
      "Kemampuan beradaptasi dan bekerja efektif dalam masyarakat majemuk yang terdiri atas beragam agama, suku, budaya, dan adat istiadat.",
    order: 11,
    content: `## Prinsip Sosial Budaya (Skor TKP 1–5)
Mengukur kemampuan beradaptasi dan bekerja secara efektif dalam masyarakat majemuk.

### Kata Kunci Nilai 5
- **Menghormati adat, tradisi, dan keyakinan** orang lain tanpa mengorbankan profesionalisme kerja.
- **Mudah beradaptasi** di lingkungan baru.
- **Menjadi penengah yang bijak** ketika muncul gesekan sosial atau kesalahpahaman budaya.`,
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
          "Opsi B (Skor 5) menunjukkan kecerdasan sosial-budaya dan kemampuan beradaptasi terhadap perbedaan karakter komunikasi daerah.",
      },
      {
        questionText:
          "Di lingkungan kantor Anda, terdapat rekan kerja yang sedang menjalankan ibadah puasa atau perayaan hari besar keagamaan yang berbeda dengan Anda. Sikap yang paling tepat adalah...",
        optionA:
          "Tidak peduli karena urusan agama adalah urusan pribadi masing-masing",
        optionB:
          "Menghormati, menjaga ketenangan, dan mendukung penyesuaian kerja tim yang wajar tanpa mengurangi kinerja",
        optionC:
          "Meminta rekan tersebut tetap mengikuti jam makan siang bersama seperti biasa",
        optionD:
          "Menganggap perbedaan tersebut menghambat produktivitas tim",
        optionE:
          "Membatasi interaksi kerja selama masa perayaan keagamaan berlangsung",
        optionScores: { A: 3, B: 5, C: 1, D: 1, E: 2 },
        explanation:
          "Opsi B (Skor 5) menunjukkan toleransi aktif sekaligus menjaga keharmonisan dan produktivitas lingkungan kerja.",
      },
      {
        questionText:
          "Saat bertugas melayani masyarakat di daerah adat, terdapat kegiatan tradisi lokal yang berlangsung di dekat kantor dan menimbulkan sedikit keramaian. Sikap Anda adalah...",
        optionA:
          "Meminta aparat membubarkan acara tradisi tersebut karena mengganggu jam kantor",
        optionB:
          "Menghormati pelaksanaan tradisi tersebut sambil berkoordinasi dengan panitia agar akses pelayanan publik tetap berjalan lancar",
        optionC:
          "Menutup kantor lebih awal tanpa izin pimpinan",
        optionD:
          "Mengeluh di media sosial tentang kegiatan warga setempat",
        optionE:
          "Membiarkan pelayanan berhenti total sampai acara selesai",
        optionScores: { A: 1, B: 5, C: 1, D: 1, E: 2 },
        explanation:
          "Opsi B (Skor 5) menyeimbangkan penghormatan terhadap kearifan lokal dengan tanggung jawab menjaga keberlangsungan pelayanan publik.",
      },
    ],
  },
  {
    slug: "tkp-tik",
    title: "Teknologi Informasi & Komunikasi",
    category: "TKP",
    description:
      "Pemanfaatan teknologi informasi secara efektif, aman, adaptif terhadap transformasi digital pemerintahan (SPBE), dan etika bermedia digital.",
    order: 12,
    content: `## Prinsip TIK dalam TKP (Skor TKP 1–5)
Mengukur kemampuan memanfaatkan teknologi informasi secara efektif untuk meningkatkan kinerja serta menjaga keamanan data instansi.

### Kata Kunci Nilai 5
- **Antusias belajar dan menguasai sistem/aplikasi baru** meskipun awalnya belum familiar.
- **Menjaga keamanan data dan informasi rahasia instansi** (tidak sembarang klik tautan mencurigakan, tidak memakai Wi-Fi publik tanpa pengamanan untuk data sensitif).
- **Memanfaatkan teknologi untuk mempercepat & mempermudah kerja tim.**`,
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
          "Opsi B (Skor 5) menunjukkan adaptabilitas terhadap teknologi sekaligus kepedulian memberdayakan tim agar transformasi digital berhasil.",
      },
      {
        questionText:
          "Anda menerima email yang mengatasnamakan admin kepegawaian dan meminta Anda mengisi username serta password akun ASN melalui tautan eksternal yang tidak biasa. Sikap Anda adalah...",
        optionA:
          "Segera mengisi data tersebut agar akun kepegawaian tidak diblokir",
        optionB:
          "Meneruskan email tersebut ke seluruh grup kantor agar rekan lain ikut mengisi",
        optionC:
          "Tidak mengklik tautan, memverifikasi keaslian informasi langsung ke bagian IT/kepegawaian resmi, dan melaporkan potensi phishing",
        optionD:
          "Mengabaikan saja tanpa memberi tahu tim IT meskipun email itu dikirim ke banyak pegawai",
        optionE:
          "Mencoba login menggunakan password palsu untuk mengetes situs tersebut",
        optionScores: { A: 1, B: 1, C: 5, D: 3, E: 2 },
        explanation:
          "Opsi C (Skor 5) mencerminkan kesadaran keamanan siber (cybersecurity awareness) dan tanggung jawab melindungi sistem instansi dari serangan phishing.",
      },
      {
        questionText:
          "Dalam menyusun laporan data ribuan baris dari berbagai unit, cara kerja paling efektif yang mencerminkan penguasaan TIK adalah...",
        optionA:
          "Merekap seluruh data secara manual satu per satu agar merasa lebih yakin",
        optionB:
          "Memanfaatkan formula spreadsheet, validasi data, atau fitur kolaborasi cloud agar akurat, cepat, dan mudah diaudit",
        optionC:
          "Meminta staf magang mengetik ulang seluruh data secara manual",
        optionD:
          "Mengurangi jumlah data yang dilaporkan agar prosesnya lebih cepat",
        optionE:
          "Menyimpan data di perangkat pribadi tanpa backup di server kantor",
        optionScores: { A: 2, B: 5, C: 2, D: 1, E: 1 },
        explanation:
          "Opsi B (Skor 5) memanfaatkan perangkat lunak secara optimal untuk meningkatkan akurasi, efisiensi, dan kolaborasi.",
      },
    ],
  },
  {
    slug: "tkp-profesionalisme",
    title: "Profesionalisme",
    category: "TKP",
    description:
      "Melaksanakan tugas dan fungsi sesuai tuntutan jabatan, menjaga kualitas kerja, ketepatan waktu, dan kemandirian profesional.",
    order: 13,
    content: `## Prinsip Profesionalisme (Skor TKP 1–5)
Mengukur kemampuan melaksanakan tugas dan fungsi sesuai dengan tuntutan jabatan secara tuntas, bertanggung jawab, dan berintegritas.

### Kata Kunci Nilai 5
- **Fokus pada kualitas hasil dan ketepatan waktu** (tidak menunda-nunda pekerjaan).
- **Memisahkan urusan pribadi dan kepentingan dinas.**
- **Mengakui kesalahan dan segera memperbaikinya** jika terjadi kekeliruan dalam pekerjaan.`,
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
      {
        questionText:
          "Di tengah jam kerja kantor yang padat, seorang teman lama mengajak Anda bertemu di kafe dekat kantor untuk membicarakan bisnis sampingannya. Sikap Anda adalah...",
        optionA:
          "Langsung keluar kantor diam-diam selama 1 jam karena merasa pekerjaan bisa dikerjakan besok",
        optionB:
          "Menolak pertemuan di jam kerja secara sopan dan menjadwalkannya di luar jam kerja atau saat akhir pekan",
        optionC:
          "Mengajaknya masuk ke ruang kerja Anda dan mengobrol bisnis di meja kerja",
        optionD:
          "Meminta izin sakit kepada atasan agar bisa bertemu teman tersebut",
        optionE:
          "Menemui teman tersebut sebentar tanpa memberi tahu siapa pun",
        optionScores: { A: 1, B: 5, C: 2, D: 1, E: 2 },
        explanation:
          "Opsi B (Skor 5) menjaga disiplin jam kerja dan memisahkan urusan pribadi dari tanggung jawab kedinasan.",
      },
      {
        questionText:
          "Anda mendapatkan tugas baru yang belum pernah Anda kerjakan sebelumnya sementara atasan sedang dinas luar kota. Sikap Anda adalah...",
        optionA:
          "Menunggu atasan kembali dari dinas luar sebelum mulai membaca berkas tugas",
        optionB:
          "Mempelajari pedoman/SOP yang ada, mencari referensi dari rekan berpengalaman, dan berinisiatif menyelesaikannya sesuai standar",
        optionC:
          "Meminta tugas tersebut dialihkan ke pegawai lain yang lebih senior",
        optionD:
          "Mengerjakannya asal-asalan yang penting selesai sebelum tenggat waktu",
        optionE:
          "Mengeluh karena merasa tugas tersebut di luar kebiasaan Anda",
        optionScores: { A: 2, B: 5, C: 2, D: 3, E: 1 },
        explanation:
          "Opsi B (Skor 5) menunjukkan inisiatif, kemandirian, dan etos kerja profesional.",
      },
    ],
  },
  {
    slug: "tkp-anti-radikalisme",
    title: "Anti-Radikalisme",
    category: "TKP",
    description:
      "Sikap tegas menolak paham radikal, intoleransi, ekstremisme kekerasan, dan komitmen menjaga keutuhan ideologi Pancasila serta NKRI.",
    order: 14,
    content: `## Prinsip Anti-Radikalisme (Skor TKP 1–5)
Mengukur pengetahuan dan sikap terhadap anti-radikalisme, kecenderungan bersikap dan bertindak saat menanggapi stimulus dengan situasi tertentu yang berkaitan dengan intoleransi atau upaya mengganti ideologi negara.

### Kata Kunci Nilai 5
- **Menolak tegas paham radikal/ekstrem/intoleran** namun tetap mengedepankan pendekatan persuasif, edukatif, dan sesuai prosedur hukum/instansi.
- **Berpegang teguh pada Pancasila, UUD 1945, dan NKRI.**
- **Tidak menyebarkan atau membenarkan ujaran kebencian maupun kekerasan atas nama kelompok/agama apa pun.**`,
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
      {
        questionText:
          "Dalam sebuah diskusi komunitas, seseorang berpendapat bahwa kekerasan dapat dibenarkan demi memperjuangkan keyakinan kelompoknya. Sikap Anda adalah...",
        optionA:
          "Diam saja untuk menghindari perdebatan",
        optionB:
          "Menyatakan ketidaksetujuan secara tegas namun santun bahwa kekerasan melanggar hukum, nilai kemanusiaan, dan merusak persatuan bangsa",
        optionC:
          "Setuju sebagian selama tujuannya dianggap baik",
        optionD:
          "Membalas dengan ancaman agar orang tersebut takut",
        optionE:
          "Meninggalkan ruangan sambil menyebarkan gosip tentang orang tersebut",
        optionScores: { A: 2, B: 5, C: 1, D: 1, E: 2 },
        explanation:
          "Opsi B (Skor 5) menolak ekstremisme kekerasan secara tegas dengan argumen konstitusional dan kemanusiaan yang santun.",
      },
      {
        questionText:
          "Sebagai ASN, apabila Anda diajak bergabung ke dalam kelompok tertutup yang melarang anggotanya menghormati bendera Merah Putih, sikap Anda adalah...",
        optionA:
          "Bergabung saja untuk menjaga hubungan pertemanan asalkan tidak aktif",
        optionB:
          "Menolak dengan tegas karena bertentangan dengan sumpah/janji ASN dan kesetiaan pada NKRI serta Pancasila",
        optionC:
          "Mempertimbangkan tawaran tersebut jika dijanjikan keuntungan materi",
        optionD:
          "Mengikuti kegiatannya sesekali untuk sekadar tahu",
        optionE:
          "Mengajak rekan kerja lain ikut bergabung agar ramai",
        optionScores: { A: 2, B: 5, C: 1, D: 1, E: 1 },
        explanation:
          "Opsi B (Skor 5) menunjukkan kesetiaan mutlak terhadap Pancasila, UUD 1945, dan NKRI sebagai ASN.",
      },
    ],
  },
];
