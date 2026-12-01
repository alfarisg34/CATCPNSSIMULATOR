import { SeedSimulationQuestion } from "./questions-twk";

export const TIU_QUESTIONS: SeedSimulationQuestion[] = [
  // Verbal - Analogi
  {
    category: "TIU",
    subtopic: "Verbal - Analogi",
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
    category: "TIU",
    subtopic: "Verbal - Analogi",
    questionText: "TELESKOP : BINTANG = MIKROSKOP : ...",
    optionA: "Laboratorium",
    optionB: "Lensa",
    optionC: "Bakteri",
    optionD: "Ilmuwan",
    optionE: "Cahaya",
    correctOption: "C",
    explanation:
      "Teleskop digunakan untuk mengamati objek jauh seperti bintang; mikroskop digunakan untuk mengamati objek mikroskopis seperti bakteri.",
  },
  {
    category: "TIU",
    subtopic: "Verbal - Analogi",
    questionText: "INSOMNIA : TIDUR = ANOREKSIA : ...",
    optionA: "Makan",
    optionB: "Minum",
    optionC: "Berjalan",
    optionD: "Bernapas",
    optionE: "Berbicara",
    correctOption: "A",
    explanation:
      "Insomnia adalah gangguan sulit tidur; anoreksia adalah gangguan kehilangan nafsu makan.",
  },
  {
    category: "TIU",
    subtopic: "Verbal - Analogi",
    questionText: "KERING : LEMBAP = GELAP : ...",
    optionA: "Malam",
    optionB: "Hitam",
    optionC: "Terang",
    optionD: "Lampu",
    optionE: "Bayangan",
    correctOption: "C",
    explanation:
      "Kering berlawanan dengan lembap (antonim); gelap berlawanan dengan terang.",
  },
  {
    category: "TIU",
    subtopic: "Verbal - Silogisme",
    questionText:
      "Semua pegawai di instansi X menguasai aplikasi perkantoran. Sebagian pegawai di instansi X adalah lulusan teknik informatika. Kesimpulan yang paling tepat adalah...",
    optionA:
      "Semua lulusan teknik informatika menguasai aplikasi perkantoran",
    optionB:
      "Sebagian pegawai di instansi X yang menguasai aplikasi perkantoran adalah lulusan teknik informatika",
    optionC:
      "Pegawai instansi X yang bukan lulusan teknik informatika tidak menguasai aplikasi perkantoran",
    optionD:
      "Semua pegawai instansi X adalah lulusan teknik informatika",
    optionE:
      "Tidak ada lulusan teknik informatika yang bekerja di instansi X",
    correctOption: "B",
    explanation:
      "Karena semua pegawai instansi X menguasai aplikasi perkantoran, maka sebagian pegawai yang merupakan lulusan teknik informatika tersebut pasti juga menguasai aplikasi perkantoran.",
  },
  {
    category: "TIU",
    subtopic: "Verbal - Silogisme",
    questionText:
      "Jika nilai SKD memenuhi passing grade, maka peserta berpeluang mengikuti SKB. Budi tidak berpeluang mengikuti SKB. Kesimpulan yang sah adalah...",
    optionA: "Budi lulus passing grade SKD",
    optionB: "Budi tidak memenuhi passing grade SKD",
    optionC: "Budi terlambat mengikuti ujian SKB",
    optionD: "Budi mengikuti tes SKB susulan",
    optionE: "Tidak dapat ditarik kesimpulan",
    correctOption: "B",
    explanation:
      "Modus Tollens: Jika p maka q; ternyata ~q; maka kesimpulan sah adalah ~p (Budi tidak memenuhi passing grade SKD).",
  },
  {
    category: "TIU",
    subtopic: "Verbal - Silogisme",
    questionText:
      "Ingkaran (negasi) yang tepat dari pernyataan 'Semua soal TIU mudah dikerjakan' adalah...",
    optionA: "Semua soal TIU sulit dikerjakan",
    optionB: "Tidak ada soal TIU yang mudah dikerjakan",
    optionC: "Beberapa soal TIU tidak mudah dikerjakan",
    optionD: "Semua soal selain TIU mudah dikerjakan",
    optionE: "Beberapa soal TIU mudah dikerjakan",
    correctOption: "C",
    explanation:
      "Negasi dari kuantor universal 'Semua A adalah B' adalah kuantor eksistensial 'Ada/Beberapa A yang tidak B'.",
  },
  {
    category: "TIU",
    subtopic: "Verbal - Silogisme",
    questionText:
      "Jika Rina rajin belajar, maka ia lulus ujian CPNS. Jika Rina lulus ujian CPNS, maka ia ditempatkan di kementerian. Ternyata Rina tidak ditempatkan di kementerian. Kesimpulan yang benar adalah...",
    optionA: "Rina rajin belajar",
    optionB: "Rina lulus ujian CPNS tetapi mengundurkan diri",
    optionC: "Rina tidak rajin belajar",
    optionD: "Rina ditempatkan di pemerintah daerah",
    optionE: "Rina tidak mengikuti ujian CPNS",
    correctOption: "C",
    explanation:
      "Silogisme hipotesis: p → q dan q → r, maka p → r. Karena ~r (tidak ditempatkan di kementerian), dengan Modus Tollens disimpulkan ~p (Rina tidak rajin belajar).",
  },
  {
    category: "TIU",
    subtopic: "Verbal - Analitis",
    questionText:
      "Dalam lomba lari, Fajar finis di depan Galih, tetapi di belakang Hendra. Iwan finis tepat di depan Hendra. Joko finis di antara Fajar dan Galih. Urutan pelari dari yang paling depan adalah...",
    optionA: "Hendra, Iwan, Fajar, Joko, Galih",
    optionB: "Iwan, Hendra, Fajar, Joko, Galih",
    optionC: "Iwan, Hendra, Joko, Fajar, Galih",
    optionD: "Hendra, Fajar, Iwan, Joko, Galih",
    optionE: "Iwan, Fajar, Hendra, Joko, Galih",
    correctOption: "B",
    explanation:
      "Hendra > Fajar > Galih; Iwan > Hendra; Fajar > Joko > Galih. Urutan lengkap dari depan: Iwan, Hendra, Fajar, Joko, Galih.",
  },
  {
    category: "TIU",
    subtopic: "Verbal - Analitis",
    questionText:
      "Jadwal piket ruang arsip Senin sampai Jumat diisi oleh lima pegawai berbeda: Ani, Bima, Cici, Dani, dan Eka. Ani piket pada hari Rabu. Bima piket tepat sebelum hari Ani. Dani tidak mau piket pada hari Senin atau Jumat. Jika Eka piket pada hari Senin, siapa yang piket pada hari Jumat?",
    optionA: "Ani",
    optionB: "Bima",
    optionC: "Cici",
    optionD: "Dani",
    optionE: "Eka",
    correctOption: "C",
    explanation:
      "Senin: Eka. Selasa: Bima (sebelum Rabu). Rabu: Ani. Tersisa Kamis dan Jumat untuk Cici dan Dani. Karena Dani tidak mau Senin/Jumat, maka Dani pada hari Kamis, sehingga hari Jumat diisi oleh Cici.",
  },
  // Numerik - Deret
  {
    category: "TIU",
    subtopic: "Numerik - Deret",
    questionText: "Tentukan angka berikutnya: 4, 7, 12, 19, 28, ...",
    optionA: "37",
    optionB: "38",
    optionC: "39",
    optionD: "40",
    optionE: "41",
    correctOption: "C",
    explanation:
      "Pola selisih bilangan ganjil berurutan: +3, +5, +7, +9, berikutnya +11. Jadi 28 + 11 = 39.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Deret",
    questionText: "Tentukan dua angka berikutnya: 2, 6, 12, 20, 30, 42, ..., ...",
    optionA: "54, 68",
    optionB: "56, 72",
    optionC: "55, 70",
    optionD: "56, 70",
    optionE: "58, 74",
    correctOption: "B",
    explanation:
      "Pola selisih: +4, +6, +8, +10, +12, maka berikutnya +14 dan +16. 42 + 14 = 56; 56 + 16 = 72.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Deret",
    questionText: "Tentukan angka berikutnya: 100, 95, 85, 70, 50, ...",
    optionA: "25",
    optionB: "30",
    optionC: "35",
    optionD: "20",
    optionE: "15",
    correctOption: "A",
    explanation:
      "Pola pengurangan kelipatan 5: -5, -10, -15, -20, berikutnya -25. Jadi 50 - 25 = 25.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Deret",
    questionText: "Tentukan dua angka berikutnya: 5, 10, 8, 16, 14, 28, ..., ...",
    optionA: "24, 48",
    optionB: "26, 52",
    optionC: "26, 50",
    optionD: "30, 60",
    optionE: "25, 50",
    correctOption: "B",
    explanation:
      "Pola berselang: ×2, -2, ×2, -2, ×2, maka berikutnya -2 dan ×2. 28 - 2 = 26; 26 × 2 = 52.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Deret",
    questionText: "Tentukan angka berikutnya pada deret Fibonacci modifikasi: 1, 1, 2, 3, 5, 8, 13, 21, ...",
    optionA: "29",
    optionB: "31",
    optionC: "34",
    optionD: "35",
    optionE: "36",
    correctOption: "C",
    explanation:
      "Setiap suku merupakan penjumlahan dua suku sebelumnya: 13 + 21 = 34.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Deret",
    questionText: "Tentukan huruf berikutnya pada deret: A, D, G, J, M, ...",
    optionA: "N",
    optionB: "O",
    optionC: "P",
    optionD: "Q",
    optionE: "R",
    correctOption: "C",
    explanation:
      "Posisi alfabet meloncat +3 setiap langkah: A(1), D(4), G(7), J(10), M(13), berikutnya 13+3 = 16 yaitu P.",
  },
  // Numerik - Berhitung Cepat
  {
    category: "TIU",
    subtopic: "Numerik - Berhitung",
    questionText: "Hasil dari 15% × 400 + 25% × 120 adalah...",
    optionA: "80",
    optionB: "85",
    optionC: "90",
    optionD: "95",
    optionE: "100",
    correctOption: "C",
    explanation:
      "(0,15 × 400) + (0,25 × 120) = 60 + 30 = 90.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Berhitung",
    questionText: "Nilai dari 64^(2/3) + 27^(1/3) adalah...",
    optionA: "15",
    optionB: "17",
    optionC: "19",
    optionD: "21",
    optionE: "23",
    correctOption: "C",
    explanation:
      "64^(2/3) = (4³)^(2/3) = 4² = 16. 27^(1/3) = (3³)^(1/3) = 3. Jadi 16 + 3 = 19.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Berhitung",
    questionText: "Nilai dari 85² - 15² adalah...",
    optionA: "6.500",
    optionB: "7.000",
    optionC: "7.200",
    optionD: "7.500",
    optionE: "8.000",
    correctOption: "B",
    explanation:
      "85² - 15² = (85 + 15)(85 - 15) = 100 × 70 = 7.000.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Berhitung",
    questionText: "Jika 3/5 dari suatu bilangan adalah 45, maka 2/3 dari bilangan tersebut adalah...",
    optionA: "45",
    optionB: "48",
    optionC: "50",
    optionD: "54",
    optionE: "60",
    correctOption: "C",
    explanation:
      "Bilangan N = 45 × (5/3) = 75. Maka 2/3 × 75 = 50.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Berhitung",
    questionText: "Hasil dari 0,375 × 64 + 0,125 × 32 adalah...",
    optionA: "24",
    optionB: "26",
    optionC: "28",
    optionD: "30",
    optionE: "32",
    correctOption: "C",
    explanation:
      "0,375 = 3/8 dan 0,125 = 1/8. Maka (3/8 × 64) + (1/8 × 32) = 24 + 4 = 28.",
  },
  // Numerik - Perbandingan Kuantitatif
  {
    category: "TIU",
    subtopic: "Numerik - Perbandingan",
    questionText:
      "Diketahui x = 1/4 + 1/5 dan y = 0,45. Hubungan yang tepat antara x dan y adalah...",
    optionA: "x > y",
    optionB: "x < y",
    optionC: "x = y",
    optionD: "x = 2y",
    optionE: "Tidak dapat ditentukan",
    correctOption: "C",
    explanation:
      "1/4 = 0,25 dan 1/5 = 0,20. Jadi x = 0,25 + 0,20 = 0,45. Karena y = 0,45, maka x = y.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Perbandingan",
    questionText:
      "Jika P = luas persegi dengan keliling 36 cm, dan Q = luas persegi panjang berukuran 10 cm × 8 cm, maka...",
    optionA: "P > Q",
    optionB: "P < Q",
    optionC: "P = Q",
    optionD: "P = Q + 5",
    optionE: "Tidak dapat ditentukan",
    correctOption: "A",
    explanation:
      "Keliling persegi = 36 cm → sisi = 9 cm → P = 9 × 9 = 81 cm². Q = 10 × 8 = 80 cm². Maka P > Q.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Perbandingan",
    questionText:
      "Diketahui x dan y adalah bilangan bulat positif dengan x > 3 dan y < 2. Jika P = x + y dan Q = x - y, maka...",
    optionA: "P > Q",
    optionB: "P < Q",
    optionC: "P = Q",
    optionD: "2P = Q",
    optionE: "Hubungan P dan Q tidak dapat ditentukan",
    correctOption: "A",
    explanation:
      "Karena y bilangan bulat positif dan y < 2, maka satu-satunya nilai y adalah 1. Sehingga P = x + 1 dan Q = x - 1, jelas P > Q.",
  },
  // Numerik - Soal Cerita
  {
    category: "TIU",
    subtopic: "Numerik - Soal Cerita",
    questionText:
      "Sebuah mobil menempuh jarak kota A ke kota B sejauh 240 km dengan kecepatan rata-rata 60 km/jam. Jika mobil berangkat pukul 07.30 WIB dan beristirahat selama 30 menit di perjalanan, pukul berapa mobil tiba di kota B?",
    optionA: "11.00 WIB",
    optionB: "11.30 WIB",
    optionC: "12.00 WIB",
    optionD: "12.30 WIB",
    optionE: "13.00 WIB",
    correctOption: "C",
    explanation:
      "Waktu tempuh = 240 / 60 = 4 jam. Ditambah istirahat 30 menit = 4 jam 30 menit. 07.30 + 04.30 = 12.00 WIB.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Soal Cerita",
    questionText:
      "Harga sebuah printer setelah mendapat diskon 20% adalah Rp1.600.000. Berapakah harga awal printer sebelum diskon?",
    optionA: "Rp1.800.000",
    optionB: "Rp1.920.000",
    optionC: "Rp2.000.000",
    optionD: "Rp2.100.000",
    optionE: "Rp2.200.000",
    correctOption: "C",
    explanation:
      "80% × Harga Awal = 1.600.000 → Harga Awal = 1.600.000 / 0,8 = Rp2.000.000.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Soal Cerita",
    questionText:
      "Rata-rata nilai tryout 10 peserta adalah 360. Jika ada 2 peserta tambahan bergabung dengan nilai rata-rata 420, berapakah rata-rata nilai keseluruhan 12 peserta sekarang?",
    optionA: "365",
    optionB: "370",
    optionC: "375",
    optionD: "380",
    optionE: "390",
    correctOption: "B",
    explanation:
      "Total nilai 10 peserta = 10 × 360 = 3.600. Total nilai 2 peserta = 2 × 420 = 840. Total 12 peserta = 4.440. Rata-rata = 4.440 / 12 = 370.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Soal Cerita",
    questionText:
      "Perbandingan uang Andi dan Budi adalah 3 : 5. Jika selisih uang mereka adalah Rp140.000, berapakah jumlah uang mereka berdua?",
    optionA: "Rp420.000",
    optionB: "Rp480.000",
    optionC: "Rp520.000",
    optionD: "Rp560.000",
    optionE: "Rp600.000",
    correctOption: "D",
    explanation:
      "Selisih rasio = 5 - 3 = 2 bagian = Rp140.000 → 1 bagian = Rp70.000. Jumlah rasio = 3 + 5 = 8 bagian → 8 × Rp70.000 = Rp560.000.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Soal Cerita",
    questionText:
      "Pekerjaan mengetik arsip dapat diselesaikan oleh Ani sendiri dalam 6 jam, sedangkan oleh Budi sendiri dalam 3 jam. Jika mereka bekerja bersama-sama, berapa lama pekerjaan tersebut selesai?",
    optionA: "1,5 jam",
    optionB: "2 jam",
    optionC: "2,5 jam",
    optionD: "3 jam",
    optionE: "4,5 jam",
    correctOption: "B",
    explanation:
      "1/t = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 → t = 2 jam.",
  },
  {
    category: "TIU",
    subtopic: "Numerik - Soal Cerita",
    questionText:
      "Sebuah kotak berisi 4 bola merah dan 6 bola biru. Jika diambil 1 bola secara acak, peluang terambilnya bola merah adalah...",
    optionA: "0,2",
    optionB: "0,3",
    optionC: "0,4",
    optionD: "0,5",
    optionE: "0,6",
    correctOption: "C",
    explanation:
      "Total bola = 4 + 6 = 10. Peluang bola merah = 4 / 10 = 0,4.",
  },
  // Figural & Penalaran Pola
  {
    category: "TIU",
    subtopic: "Figural - Pola Rotasi",
    questionText:
      "Sebuah panah menunjuk ke arah Timur (90°). Panah tersebut diputar 90° berlawanan arah jarum jam, kemudian diputar 180° searah jarum jam, dan terakhir diputar 45° berlawanan arah jarum jam. Ke arah mana panah menunjuk sekarang?",
    optionA: "Timur Laut",
    optionB: "Tenggara",
    optionC: "Barat Daya",
    optionD: "Barat Laut",
    optionE: "Selatan",
    correctOption: "B",
    explanation:
      "Mulai 90° (Timur). -90° = 0° (Utara). +180° = 180° (Selatan). -45° = 135° (Tenggara).",
  },
  {
    category: "TIU",
    subtopic: "Figural - Serial Pola",
    questionText:
      "Perhatikan pola kode: [B2●], [D4○], [F6●], [H8○], ... Elemen berikutnya adalah...",
    optionA: "[I9●]",
    optionB: "[J10●]",
    optionC: "[J10○]",
    optionD: "[K10●]",
    optionE: "[J12●]",
    correctOption: "B",
    explanation:
      "Huruf naik +2 (B, D, F, H, J). Angka naik +2 (2, 4, 6, 8, 10). Simbol bergantian penuh-kosong (●, ○, ●, ○, ●). Jadi [J10●].",
  },
  {
    category: "TIU",
    subtopic: "Figural - Ketidaksamaan",
    questionText:
      "Di antara lima bangun ruang berikut, manakah yang berbeda berdasarkan bentuk alas/sisinya?",
    optionA: "Kubus",
    optionB: "Balok",
    optionC: "Prisma Segi Empat",
    optionD: "Limas Segi Empat",
    optionE: "Tabung",
    correctOption: "E",
    explanation:
      "Kubus, balok, prisma segi empat, dan limas segi empat merupakan bangun ruang sisi datar (polihedron), sedangkan tabung adalah bangun ruang sisi lengkung.",
  },
  {
    category: "TIU",
    subtopic: "Figural - Analogi Pola",
    questionText:
      "Jika kata 'CPNS' dicerminkan secara vertikal pada cermin datar di sebelah kanan tulisan, urutan huruf dari kiri ke kanan pada bayangan adalah...",
    optionA: "CPNS",
    optionB: "SNPC (dengan huruf terbalik kiri-kanan)",
    optionC: "CNPS",
    optionD: "SPNC",
    optionE: "PNCS",
    correctOption: "B",
    explanation:
      "Pencerminan vertikal di sisi kanan membalik urutan dari kanan ke kiri (S-N-P-C) sekaligus membalik orientasi horizontal tiap huruf.",
  },
  {
    category: "TIU",
    subtopic: "Figural - Pola Bilangan",
    questionText:
      "Perhatikan pola angka dalam tanda kurung: 4 (20) 5; 6 (42) 7; 8 (...) 9. Angka yang tepat untuk mengisi titik-titik adalah...",
    optionA: "64",
    optionB: "70",
    optionC: "72",
    optionD: "81",
    optionE: "17",
    correctOption: "C",
    explanation:
      "Angka di dalam kurung adalah hasil perkalian angka kiri dan kanan: 4×5=20, 6×7=42, maka 8×9=72.",
  },
];
