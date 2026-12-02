import { SkdCategory } from "@prisma/client";

export interface SeedSimulationQuestion {
  category: SkdCategory;
  subtopic: string;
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

export const TWK_QUESTIONS: SeedSimulationQuestion[] = [
  {
    "category": "TWK",
    "subtopic": "Pilar Negara",
    "questionText": "Pembukaan UUD NRI Tahun 1945 alinea keempat memuat tujuan negara Indonesia, salah satunya adalah 'mencerdaskan kehidupan bangsa'. Implementasi paling relevan dari tujuan tersebut dalam tugas ASN bidang pendidikan atau layanan publik adalah...",
    "optionA": "Membatasi informasi kebijakan publik hanya untuk kalangan akademisi",
    "optionB": "Memprioritaskan pembangunan gedung mewah di ibu kota provinsi",
    "optionC": "Mewajibkan seluruh masyarakat mengikuti kursus berbayar di lembaga swasta",
    "optionD": "Memberikan beasiswa hanya kepada keluarga pejabat instansi pemerintah",
    "optionE": "Meningkatkan akses literasi, pelatihan kompetensi, dan edukasi layanan publik yang inklusif bagi seluruh lapisan masyarakat",
    "correctOption": "E",
    "explanation": "Mencerdaskan kehidupan bangsa menuntut pemerataan akses pendidikan, literasi, dan informasi publik yang inklusif bagi seluruh warga negara tanpa diskriminasi."
  },
  {
    "category": "TWK",
    "subtopic": "Pilar Negara",
    "questionText": "Berdasarkan Pasal 1 Ayat (1) UUD NRI Tahun 1945, Negara Indonesia ialah Negara Kesatuan yang berbentuk...",
    "optionA": "Federasi",
    "optionB": "Konfederasi",
    "optionC": "Monarki Konstitusional",
    "optionD": "Republik",
    "optionE": "Serikat",
    "correctOption": "D",
    "explanation": "Pasal 1 Ayat (1) UUD NRI Tahun 1945 menegaskan: 'Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik.' Negara kesatuan (unitary state) berarti kedaulatan berada di tangan pemerintah pusat dengan pembagian daerah otonom (bukan federasi/serikat), sedangkan bentuk republik berarti kepala negara dipilih secara demokratis (bukan monarki/turun-temurun)."
  },
  {
    "category": "TWK",
    "subtopic": "Nasionalisme",
    "questionText": "Ikrar Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki makna strategis dalam sejarah perjuangan bangsa Indonesia, yaitu...",
    "optionA": "Menetapkan UUD 1945 sebagai konstitusi resmi negara",
    "optionB": "Menegaskan persatuan bangsa Indonesia yang melampaui sekat kesukuan, kedaerahan, dan bahasa daerah",
    "optionC": "Membubarkan seluruh organisasi pemuda kedaerahan di Hindia Belanda",
    "optionD": "Mengakui bahwa perjuangan kemerdekaan harus dipimpin oleh satu partai politik",
    "optionE": "Menetapkan berdirinya tentara keamanan rakyat di seluruh daerah",
    "correctOption": "B",
    "explanation": "Sumpah Pemuda menyatukan tekad pemuda dari berbagai daerah untuk bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Bahasa Indonesia."
  },
  {
    "category": "TWK",
    "subtopic": "Integritas",
    "questionText": "Menurut UU No. 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi, pegawai negeri yang menerima gratifikasi wajib melaporkannya kepada KPK paling lambat...",
    "optionA": "30 hari kerja",
    "optionB": "14 hari kalender",
    "optionC": "7 hari kerja",
    "optionD": "60 hari kerja",
    "optionE": "90 hari kalender",
    "correctOption": "A",
    "explanation": "Pasal 12C Ayat (2) UU No. 20 Tahun 2001 menetapkan batas waktu pelaporan penerimaan gratifikasi kepada KPK paling lambat 30 hari kerja terhitung sejak tanggal gratifikasi diterima."
  },
  {
    "category": "TWK",
    "subtopic": "Bela Negara",
    "questionText": "Berikut ini yang merupakan wujud nyata sikap bela negara bagi seorang aparatur sipil negara di bidang ekonomi adalah...",
    "optionA": "Menolak kerja sama investasi asing secara mutlak tanpa terkecuali",
    "optionB": "Menyimpan seluruh dana instansi dalam mata uang asing",
    "optionC": "Menggunakan dan mempromosikan produk UMKM dalam negeri dalam pengadaan maupun konsumsi sehari-hari",
    "optionD": "Mengutamakan rekanan usaha milik keluarga sendiri dalam pengadaan barang",
    "optionE": "Membeli barang impor bermerek agar penampilan terlihat berwibawa saat melayani masyarakat",
    "correctOption": "C",
    "explanation": "Cinta tanah air dan bela negara di bidang ekonomi diwujudkan dengan mencintai serta menggunakan produk dalam negeri guna memperkuat kemandirian ekonomi nasional."
  },
  {
    "category": "TWK",
    "subtopic": "Pilar Negara",
    "questionText": "Pancasila sebagai sumber dari segala sumber hukum negara ditegaskan dalam...",
    "optionA": "Pasal 2 UU Nomor 12 Tahun 2011",
    "optionB": "Pasal 33 Ayat (3) UUD 1945",
    "optionC": "Pasal 27 Ayat (1) UUD 1945",
    "optionD": "Tap MPRS No. XXV/MPRS/1966",
    "optionE": "UU Nomor 5 Tahun 2014",
    "correctOption": "A",
    "explanation": "Pasal 2 UU Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan menyatakan bahwa Pancasila merupakan sumber segala sumber hukum negara."
  },
  {
    "category": "TWK",
    "subtopic": "Nasionalisme",
    "questionText": "Peristiwa Rengasdengklok pada 16 Agustus 1945 terjadi karena adanya perbedaan pandangan antara golongan muda dan golongan tua mengenai...",
    "optionA": "Susunan kabinet pemerintahan pertama RI",
    "optionB": "Waktu dan cara pelaksanaan proklamasi kemerdekaan Indonesia",
    "optionC": "Bentuk negara kesatuan atau serikat",
    "optionD": "Pemilihan lagu kebangsaan Indonesia Raya",
    "optionE": "Lokasi pembacaan teks proklamasi kemerdekaan",
    "correctOption": "B",
    "explanation": "Golongan muda mendesak agar proklamasi segera dilaksanakan tanpa campur tangan PPKI/Jepang, sedangkan golongan tua ingin memastikannya melalui rapat PPKI."
  },
  {
    "category": "TWK",
    "subtopic": "Integritas",
    "questionText": "Salah satu nilai integritas adalah sikap adil. Dalam konteks pelayanan administrasi kependudukan, perilaku yang mencerminkan sikap adil adalah...",
    "optionA": "Mendahulukan kerabat dekat yang sedang terburu-buru meskipun nomor antreannya di belakang",
    "optionB": "Mengutamakan pemohon yang memberikan uang terima kasih",
    "optionC": "Memberikan pelayanan sesuai nomor urut antrean dan standar prosedur tanpa memandang status sosial atau kedekatan",
    "optionD": "Mempersulit pemohon yang berasal dari luar daerah domisili",
    "optionE": "Memberikan layanan khusus kepada pemohon yang membawa surat pengantar pejabat",
    "correctOption": "C",
    "explanation": "Sikap adil dalam integritas ASN berarti memperlakukan setiap warga negara secara setara sesuai prosedur tanpa nepotisme atau diskriminasi."
  },
  {
    "category": "TWK",
    "subtopic": "Bahasa Indonesia",
    "questionText": "Penulisan gelar akademik dan nama orang yang benar sesuai EYD V adalah...",
    "optionA": "Dr, Budi Santoso, M.Pd.",
    "optionB": "Dr Budi Santoso, M.Pd",
    "optionC": "Dr. Budi Santoso, M.Pd",
    "optionD": "Dr. Budi Santoso, M.Pd.",
    "optionE": "Dr. Budi Santoso M.Pd.",
    "correctOption": "D",
    "explanation": "Gelar di belakang nama dipisahkan dengan tanda koma (,) dan setiap singkatan gelar diakhiri tanda titik (.). Jadi yang benar adalah 'Dr. Budi Santoso, M.Pd.'."
  },
  {
    "category": "TWK",
    "subtopic": "Pilar Negara",
    "questionText": "Dalam sistem ketatanegaraan Indonesia setelah amandemen UUD 1945, lembaga yang berwenang menguji undang-undang terhadap Undang-Undang Dasar adalah...",
    "optionA": "Komisi Yudisial",
    "optionB": "Dewan Perwakilan Rakyat",
    "optionC": "Majelis Permusyawaratan Rakyat",
    "optionD": "Mahkamah Agung",
    "optionE": "Mahkamah Konstitusi",
    "correctOption": "E",
    "explanation": "Berdasarkan Pasal 24C Ayat (1) UUD 1945, Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji undang-undang terhadap UUD."
  },
  {
    "category": "TWK",
    "subtopic": "Bela Negara",
    "questionText": "Ancaman non-militer yang dapat melemahkan ketahanan ideologi bangsa di era keterbukaan informasi adalah...",
    "optionA": "Pemberontakan bersenjata di perbatasan",
    "optionB": "Penyebaran paham radikalisme, intoleransi, dan disinformasi melalui media sosial",
    "optionC": "Pelanggaran batas wilayah laut oleh kapal asing",
    "optionD": "Agresi militer dari negara tetangga",
    "optionE": "Penyelundupan senjata api ilegal",
    "correctOption": "B",
    "explanation": "Radikalisme, intoleransi, dan hoaks/disinformasi merupakan ancaman non-militer berdimensi ideologi dan sosial budaya."
  },
  {
    "category": "TWK",
    "subtopic": "Bahasa Indonesia",
    "questionText": "Manakah kata di bawah ini yang merupakan bentuk baku sesuai Kamus Besar Bahasa Indonesia (KBBI)?",
    "optionA": "Apotek, Ijazah, Resiko",
    "optionB": "Apotek, Ijasah, Risiko",
    "optionC": "Apotik, Ijazah, Risiko",
    "optionD": "Apotik, Ijasah, Resiko",
    "optionE": "Apotek, Ijazah, Risiko",
    "correctOption": "E",
    "explanation": "Sesuai EYD V dan KBBI, bentuk kata baku yang tepat adalah 'apotek' (bukan apotik), 'ijazah' (bukan ijasah), dan 'risiko' (bukan resiko). Kesalahan umum terjadi karena pengaruh pelafalan tidak baku dalam percakapan sehari-hari."
  },
  {
    "category": "TWK",
    "subtopic": "Nasionalisme",
    "questionText": "Sikap menganggap suku atau budaya sendiri lebih unggul dan menilai budaya suku lain berdasarkan standar budayanya sendiri disebut...",
    "optionA": "Patriotisme",
    "optionB": "Nasionalisme",
    "optionC": "Multikulturalisme",
    "optionD": "Etnosentrisme",
    "optionE": "Pluralisme",
    "correctOption": "D",
    "explanation": "Etnosentrisme adalah kecenderungan menilai kebudayaan lain dengan ukuran dan nilai kebudayaan sendiri yang dapat memicu konflik horizontal."
  },
  {
    "category": "TWK",
    "subtopic": "Pilar Negara",
    "questionText": "Hubungan antara pemerintah pusat dan pemerintah daerah di Indonesia diselenggarakan berdasarkan asas desentralisasi, dekonsentrasi, dan tugas pembantuan. Hal ini diatur dalam UUD 1945 Pasal...",
    "optionA": "Pasal 18",
    "optionB": "Pasal 17",
    "optionC": "Pasal 22",
    "optionD": "Pasal 20",
    "optionE": "Pasal 19",
    "correctOption": "A",
    "explanation": "Pasal 18, 18A, dan 18B UUD NRI Tahun 1945 mengatur Pemerintahan Daerah dengan asas otonomi daerah: desentralisasi (penyerahan wewenang ke daerah otonom), dekonsentrasi (pelimpahan wewenang ke gubernur sebagai wakil pemerintah pusat), dan tugas pembantuan."
  },
  {
    "category": "TWK",
    "subtopic": "Integritas",
    "questionText": "Ketika menemukan selisih dana perjalanan dinas yang ternyata lebih besar dari biaya riil yang dikeluarkan, seorang ASN yang berintegritas wajib...",
    "optionA": "Menyimpan selisihnya sebagai bonus kerja lembur",
    "optionB": "Menggunakannya untuk membeli oleh-oleh bagi atasan",
    "optionC": "Mengembalikan kelebihan dana tersebut ke kas negara/bendahara instansi sesuai ketentuan pertanggungjawaban keuangan",
    "optionD": "Mencatatnya sebagai biaya tak terduga tanpa bukti kuitansi",
    "optionE": "Membagikannya kepada rekan satu tim perjalanan dinas",
    "correctOption": "C",
    "explanation": "Pertanggungjawaban keuangan negara menganut prinsip at-cost (sesuai pengeluaran riil). Kelebihan dana wajib dikembalikan ke kas negara."
  },
  {
    "category": "TWK",
    "subtopic": "Bahasa Indonesia",
    "questionText": "Kalimat berikut yang tidak mengandung pemborosan kata (pleonasme) adalah...",
    "optionA": "Semua peserta wajib menaati tata tertib yang berlaku.",
    "optionB": "Para bapak-bapak dimohon menempati kursi bagian depan.",
    "optionC": "Sejak dari pagi hari, peserta sudah memadati aula ujian.",
    "optionD": "Demi untuk menjaga ketertiban, peserta dilarang membawa ponsel.",
    "optionE": "Ia hanya bekerja seorang diri saja di ruang arsip.",
    "correctOption": "A",
    "explanation": "Pleonasme adalah pemakaian kata mubazir yang memiliki makna ganda/berulang. Contoh pleonasme pada pengecoh: 'sejak dari' (cukup sejak atau dari), 'demi untuk' (cukup demi atau untuk), 'para bapak-bapak' (jamak ganda; cukup para bapak atau bapak-bapak), dan 'seorang diri saja' (cukup seorang diri). Kalimat 'Semua peserta wajib menaati tata tertib yang berlaku' sudah efektif dan hemat kata."
  },
  {
    "category": "TWK",
    "subtopic": "Pilar Negara",
    "questionText": "Nilai-nilai Pancasila yang bersifat tetap, tidak berubah, dan menjadi sumber nilai bagi peraturan di bawahnya disebut...",
    "optionA": "Nilai empiris",
    "optionB": "Nilai normatif",
    "optionC": "Nilai dasar",
    "optionD": "Nilai praksis",
    "optionE": "Nilai instrumental",
    "correctOption": "C",
    "explanation": "Nilai dasar Pancasila (Ketuhanan, Kemanusiaan, Persatuan, Kerakyatan, Keadilan) bersifat universal dan tetap; dijabarkan lebih lanjut dalam nilai instrumental (UUD/UU) dan nilai praksis (perilaku sehari-hari)."
  },
  {
    "category": "TWK",
    "subtopic": "Bela Negara",
    "questionText": "Dalam UU Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, komponen cadangan (Komcad) dibentuk dari...",
    "optionA": "Pasukan perdamaian PBB dari luar negeri",
    "optionB": "Warga negara, sumber daya alam, sumber daya buatan, serta sarana dan prasarana nasional yang disiapkan untuk dikerahkan melalui mobilisasi",
    "optionC": "Hanya mahasiswa jurusan teknik dan kedokteran",
    "optionD": "TNI aktif dan Polri",
    "optionE": "Aparat keamanan swasta di perusahaan swasta",
    "correctOption": "B",
    "explanation": "Komponen Cadangan adalah sumber daya nasional yang telah disiapkan untuk dikerahkan melalui mobilisasi guna memperbesar dan memperkuat kekuatan dan kemampuan Komponen Utama (TNI)."
  },
  {
    "category": "TWK",
    "subtopic": "Nasionalisme",
    "questionText": "Pada masa penjajahan Jepang, organisasi yang dibentuk untuk mempersiapkan kemerdekaan Indonesia dan diketuai oleh dr. K.R.T. Radjiman Wedyodiningrat adalah...",
    "optionA": "PPKI",
    "optionB": "Putera",
    "optionC": "PETA",
    "optionD": "BPUPKI",
    "optionE": "Jawa Hokokai",
    "correctOption": "D",
    "explanation": "BPUPKI (Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia / Dokuritsu Junbi Cosakai) diketuai oleh dr. Radjiman Wedyodiningrat."
  },
  {
    "category": "TWK",
    "subtopic": "Integritas",
    "questionText": "Sebagai ASN, menjaga netralitas dalam Pemilihan Umum merupakan bentuk integritas dan kepatuhan terhadap UU ASN. Tindakan yang melanggar netralitas ASN adalah...",
    "optionA": "Menghadiri upacara bendera peringatan Hari Kemerdekaan di kantor",
    "optionB": "Menjaga ketertiban lingkungan tempat tinggal saat masa kampanye",
    "optionC": "Mengikuti sosialisasi tata cara pemilu dari KPU sebagai pemilih",
    "optionD": "Menggunakan hak pilih secara rahasia di bilik suara pada hari pemungutan suara",
    "optionE": "Menyukai (like) dan membagikan unggahan kampanye salah satu pasangan calon di media sosial resmi maupun pribadi",
    "correctOption": "E",
    "explanation": "ASN dilarang memberikan dukungan kepada peserta pemilu, termasuk melalui media sosial (like, comment, share unggahan kampanye)."
  },
  {
    "category": "TWK",
    "subtopic": "Bahasa Indonesia",
    "questionText": "Penggunaan tanda baca koma (,) yang tepat terdapat pada kalimat...",
    "optionA": "Meskipun hujan turun dengan lebat, peserta tetap hadir di lokasi ujian.",
    "optionB": "Karena terlambat datang ia tidak diperbolehkan mengikuti tes.",
    "optionC": "Saya ingin mengikuti tryout CAT namun, waktu pendaftaran sudah ditutup.",
    "optionD": "Mereka membeli buku tulis, pensil dan penghapus di koperasi.",
    "optionE": "Peserta yang membawa kartu ujian, dipersilakan masuk ke ruangan.",
    "correctOption": "A",
    "explanation": "Anak kalimat yang mendahului induk kalimat ('Meskipun hujan turun dengan lebat, ...') harus dipisahkan dengan tanda koma."
  },
  {
    "category": "TWK",
    "subtopic": "Pilar Negara",
    "questionText": "Bhinneka Tunggal Ika sebagai semboyan negara tercantum secara resmi dalam UUD 1945 pada...",
    "optionA": "Pasal 36C",
    "optionB": "Pasal 35",
    "optionC": "Pasal 36A",
    "optionD": "Pasal 36",
    "optionE": "Pasal 36B",
    "correctOption": "C",
    "explanation": "Pasal 36A UUD 1945 berbunyi: 'Lambang Negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika.'"
  },
  {
    "category": "TWK",
    "subtopic": "Nasionalisme",
    "questionText": "Deklarasi Djuanda pada tanggal 13 Desember 1957 memiliki arti sangat penting bagi kedaulatan NKRI karena...",
    "optionA": "Menetapkan batas wilayah darat Indonesia dengan Malaysia",
    "optionB": "Menegaskan bahwa laut di antara pulau-pulau Indonesia bukan pemisah, melainkan penghubung yang merupakan bagian integral wilayah kedaulatan NKRI (Wawasan Nusantara)",
    "optionC": "Menetapkan Jakarta sebagai ibu kota negara",
    "optionD": "Membentuk zona perdagangan bebas di Selat Malaka",
    "optionE": "Mengakhiri konfrontasi dengan Belanda di Irian Barat",
    "correctOption": "B",
    "explanation": "Deklarasi Djuanda melahirkan konsep Negara Kepulauan (Archipelagic State) yang menyatukan wilayah darat dan laut Indonesia sebagai satu kesatuan utuh."
  },
  {
    "category": "TWK",
    "subtopic": "Integritas",
    "questionText": "Jika seorang pegawai mengetahui adanya praktik pungutan liar (pungli) di unit kerjanya, sikap yang mencerminkan nilai keberanian dan integritas adalah...",
    "optionA": "Ikut meminta bagian agar tetap dianggap kompak oleh rekan kerja",
    "optionB": "Diam saja karena takut dimusuhi oleh rekan kerja di unit tersebut",
    "optionC": "Menyebarkan rumor tanpa bukti di kantin kantor",
    "optionD": "Menegur pelaku secara emosional di hadapan masyarakat yang sedang mengantre",
    "optionE": "Melaporkan dugaan pelanggaran tersebut melalui saluran pengaduan resmi/whistleblowing system instansi dengan bukti yang valid",
    "correctOption": "E",
    "explanation": "Keberanian dalam nilai antikorupsi diwujudkan dengan melaporkan penyimpangan melalui mekanisme resmi (WBS/Inspektorat/Saber Pungli) secara bertanggung jawab."
  },
  {
    "category": "TWK",
    "subtopic": "Bela Negara",
    "questionText": "Hari Bela Negara di Indonesia diperingati setiap tanggal 19 Desember untuk mengenang peristiwa sejarah...",
    "optionA": "Bandung Lautan Api",
    "optionB": "Pertempuran 10 November di Surabaya",
    "optionC": "Serangan Umum 1 Maret 1949 di Yogyakarta",
    "optionD": "Dibentuknya Pemerintahan Darurat Republik Indonesia (PDRI) di Bukittinggi tahun 1948",
    "optionE": "Proklamasi Kemerdekaan Indonesia",
    "correctOption": "D",
    "explanation": "Tanggal 19 Desember 1948 adalah hari dibentuknya PDRI oleh Mr. Sjafruddin Prawiranegara di Bukittinggi saat ibu kota Yogyakarta diduduki Belanda, membuktikan NKRI tetap ada."
  },
  {
    "category": "TWK",
    "subtopic": "Bahasa Indonesia",
    "questionText": "Cermati paragraf berikut: 'Transformasi digital di sektor pemerintahan bertujuan mempercepat layanan publik. Melalui sistem berbasis daring, masyarakat tidak perlu lagi mengantre berjam-jam di kantor dinas. Selain itu, transparansi anggaran juga semakin meningkat karena seluruh proses tercatat secara elektronik.' Ide pokok paragraf tersebut adalah...",
    "optionA": "Tujuan dan manfaat transformasi digital di sektor pemerintahan",
    "optionB": "Masyarakat tidak perlu mengantre di kantor dinas",
    "optionC": "Transparansi anggaran meningkat karena sistem elektronik",
    "optionD": "Kewajiban ASN menguasai teknologi informasi",
    "optionE": "Kendala penerapan sistem daring di daerah",
    "correctOption": "A",
    "explanation": "Paragraf bersifat deduktif; kalimat utamanya ada di awal mengenai tujuan transformasi digital pemerintahan, lalu dijelaskan manfaatnya pada kalimat-kalimat penjelas."
  },
  {
    "category": "TWK",
    "subtopic": "Pilar Negara",
    "questionText": "Hak Dewan Perwakilan Rakyat (DPR) untuk meminta keterangan kepada Pemerintah mengenai kebijakan pemerintah yang penting dan strategis serta berdampak luas pada kehidupan bermasyarakat dan bernegara disebut...",
    "optionA": "Hak Imunitas",
    "optionB": "Hak Menyatakan Pendapat",
    "optionC": "Hak Budget",
    "optionD": "Hak Interpelasi",
    "optionE": "Hak Angket",
    "correctOption": "D",
    "explanation": "Hak Interpelasi = hak meminta keterangan kepada pemerintah; Hak Angket = hak melakukan penyelidikan terhadap kebijakan pemerintah yang diduga bertentangan dengan UU."
  },
  {
    "category": "TWK",
    "subtopic": "Nasionalisme",
    "questionText": "Dalam menjaga persatuan bangsa di tengah perbedaan pendapat politik, sikap warga negara yang mencerminkan nasionalisme dewasa adalah...",
    "optionA": "Mengikuti kampanye hitam di media sosial",
    "optionB": "Memutus hubungan pertemanan dengan orang yang berbeda pilihan politik",
    "optionC": "Menghargai perbedaan pilihan secara demokratis tanpa menyebarkan fitnah atau ujaran kebencian",
    "optionD": "Golput sebagai bentuk ketidakpedulian terhadap masa depan bangsa",
    "optionE": "Memaksakan pilihan politik kepada anggota keluarga",
    "correctOption": "C",
    "explanation": "Nilai Demokrasi Pancasila (Sila ke-4) berpadu dengan Persatuan Indonesia (Sila ke-3) menuntut warga negara menghormati perbedaan pilihan politik secara dewasa dan demokratis tanpa menyebar fitnah atau ujaran kebencian yang memecah belah bangsa."
  },
  {
    "category": "TWK",
    "subtopic": "Integritas",
    "questionText": "Perbedaan mendasar antara suap dan gratifikasi menurut hukum tindak pidana korupsi di Indonesia adalah...",
    "optionA": "Suap hanya berbentuk barang, sedangkan gratifikasi selalu berupa uang tunai",
    "optionB": "Gratifikasi diperbolehkan oleh hukum selama nilainya di bawah Rp10 juta",
    "optionC": "Tidak ada perbedaan hukum antara suap dan gratifikasi",
    "optionD": "Suap hanya dilakukan oleh pihak swasta, sedangkan gratifikasi oleh ASN",
    "optionE": "Suap melibatkan kesepakatan (transaksional/meeting of mind) untuk memengaruhi keputusan, sedangkan gratifikasi bersifat pemberian sepihak yang berhubungan dengan jabatan",
    "correctOption": "E",
    "explanation": "Suap mensyaratkan adanya kesepakatan/transaksi antara pemberi dan penerima agar penerima berbuat atau tidak berbuat sesuatu. Gratifikasi adalah pemberian dalam arti luas tanpa kesepakatan awal namun terkait jabatan."
  },
  {
    "category": "TWK",
    "subtopic": "Pilar Negara",
    "questionText": "Pasal 28E Ayat (1) UUD NRI Tahun 1945 menjamin hak asasi warga negara dalam hal...",
    "optionA": "Hak ikut serta dalam pembelaan negara",
    "optionB": "Kebebasan memeluk agama dan beribadat menurut agamanya",
    "optionC": "Hak atas jaminan sosial dan kesehatan",
    "optionD": "Hak mendapatkan pendidikan dasar yang dibiayai negara",
    "optionE": "Hak memperoleh pekerjaan dan penghidupan yang layak",
    "correctOption": "B",
    "explanation": "Pasal 28E Ayat (1) UUD 1945 menjamin setiap orang bebas memeluk agama dan beribadat menurut agamanya, memilih pendidikan/pekerjaan, kewarganegaraan, dan tempat tinggal."
  }
];
