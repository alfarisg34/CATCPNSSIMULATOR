import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function withDbRetry(fn, retries = 4) {
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
    }
  }
  throw lastErr;
}

function fixUniversalText(input) {
  if (input === null || input === undefined) return input;
  let s = String(input);
  if (!s) return s;

  // 1. Strip leaked book watermark / header-footer strings
  s = s.replace(
    /\s*\d*\s*(?:Tes\s+I?\s*)?(?:TesCPNS-?\s*Calon\s*Pegawai\s*Negeri|CPNS\s*Calon\s*Pegawai\s*Negeri(?:\s*Sipi[l1])?)\s*\d*\s*-?\s*/gi,
    " "
  );

  // 2. Replace German low quote OCR ellipsis with standard '...'
  s = s.replace(/\s*\.{0,3}„+\.{0,3}\s*/g, " ... ");
  s = s.replace(/\s+\.\.\.(?=\s|$|[A-Za-z])/g, "...");
  s = s.replace(/\.\.\.\s+\./g, "...");

  // 3. Fix triple letters & verified OCR typos
  const exactMap = [
    [/\bdijabarkannnya\b/g, "dijabarkannya"],
    [/\btangggal\b/g, "tanggal"],
    [/\bKekuasaaan\b/g, "Kekuasaan"],
    [/\bPemeriksaaan\b/g, "Pemeriksaan"],
    [/\bkepercayaaan\b/g, "kepercayaan"],
    [/\bsmarthphone\b/gi, "smartphone"],
    [/\bbedoa\b/gi, "berdoa"],
    [/\bpembanguan\b/gi, "pembangunan"],
    [/\bmemproklamasiakan\b/gi, "memproklamasikan"],
    [/\bmemperdulikannya\b/gi, "mempedulikannya"],
    [/\badaya\b(?=\s+pengakuan)/gi, "adanya"],
    [/\bcat modem\b/gi, "cat modern"],
    [/\bdisana\b/gi, "di sana"],
    [/\bI-?JU\b/g, "UU"],
    [/\brrErupakan\b/g, "merupakan"],
    [/\bpariernenter\b/gi, "parlementer"],
    [/\bpemah\b/g, "pernah"],
    [/\bdarl\b/g, "dari"],
    [/\bslnonlm\b/gi, "sinonim"],
    [/\bantonlm\b/gi, "antonim"],
    [/\barltmetlka\b/gi, "aritmetika"],
    [/\bsoslal\b/gi, "sosial"],
    [/\bperbandlngan\b/gi, "perbandingan"],
    [/\bsenllal\b/gi, "senilai"],
    [/\boperasl\b/gi, "operasi"],
    [/\bhltung\b/gi, "hitung"],
    [/\bbllangan\b/gi, "bilangan"],
    [/\banalltls\b/gi, "analitis"],
    [/\bseJarah\b/g, "sejarah"],
    [/\blahlrnya\b|\blahlmya\b/gi, "lahirnya"],
    [/\bBhlnneka\b/g, "Bhinneka"],
    [/\bkausalltas\b/gi, "kausalitas"],
    [/\bperbendaKaraan\b/gi, "perbendaharaan"],
    [/\bmengaIamimasaDemokrasi\b/g, "mengalami masa Demokrasi"],
    [/\bberumur I tahun\b/g, "berumur 1 tahun"],
    [/\bpenjara I tahun\b/g, "penjara 1 tahun"],
    [/\bmeng- akibatkan\b/g, "mengakibatkan"],
    [/\bTidakjadi\b/g, "Tidak jadi"],
    [/\bmakan Siang\b/g, "makan siang"],
    [/\bPakAIi\b/g, "Pak Ali"],
    [/\bU rut\b/g, "Urut"],
    [/\bberjajar\s+([A-Z])/g, "berjajar $1"],
    [/\bSemea4epensen\b/g, "Semua lapangan"],
    [/\bSepanjang karir\b/g, "Sepanjang karier"],
    [/\bkarir\b/g, "karier"],
    // Glued words
    [/\bnegaratidakmemihakkepadasuatu\b/gi, "negara tidak memihak kepada suatu"],
    [/\bbertugasmerumuskandasarnegarayang\b/gi, "bertugas merumuskan dasar negara yang"],
    [/\bSetelahJepangmengalami\b/g, "Setelah Jepang mengalami"],
    [/\bkekalahandi\b/g, "kekalahan di"],
    [/\bKelompokLimaBandungdidirikan\b/g, "Kelompok Lima Bandung didirikan"],
    [/\bmengutippendapatSugiyarto\b/g, "mengutip pendapat Sugiyarto"],
    [/\bMenurutSugiyarto\b/g, "Menurut Sugiyarto"],
    [/\bMash udi\b/g, "Mashudi"],
    [/\bjugaakanterjadiditempatpermukiman\b/g, "juga akan terjadi di tempat permukiman"],
    [/\bdalambukuharusmemerhatikanurutan\b/g, "dalam buku harus memerhatikan urutan"],
    [/\blalusubstitusipersamaan\b/g, "lalu substitusi persamaan"],
    [/\bmempunyaijaminan\b/g, "mempunyai jaminan"],
    [/\bantaraGajah Madadengan\b/g, "antara Gajah Mada dengan"],
    [/\brepublikdikepalaioleh\b/g, "republik dikepalai oleh"],
    [/\bmenyediakancadangankeamanan\b/g, "menyediakan cadangan keamanan"],
    [/\bBentuknegaradibagi\b/g, "Bentuk negara dibagi"],
    [/\bParagraftersebut\b/g, "Paragraf tersebut"],
    [/\bkeselarasandalam\b/g, "keselarasan dalam"],
    [/\bmendorongpertumbuhan\b/g, "mendorong pertumbuhan"],
    [/\bantarpendudukyang\b/g, "antarpenduduk yang"],
    [/\bBidangekonomi,yaitupermohonan\b/g, "Bidang ekonomi, yaitu permohonan"],
    [/\buangpewarganegaraan\b/g, "uang pewarganegaraan"],
    [/\bnasionalismeAsia\b/g, "nasionalisme Asia"],
    [/\bteksyangtermuatdalam\b/g, "teks yang termuat dalam"],
    [/\bmenemuikatasementara\b/g, "menemui kata sementara"],
    [/\bsayaakandiadakan\b/g, "saya akan diadakan"],
    [/\bpancasilamerupakan\b/g, "Pancasila merupakan"],
    [/\bMempertimbangkanbanyakwaktu\b/g, "Mempertimbangkan banyak waktu"],
    [/\bJikaadaseorangklien\b/g, "Jika ada seorang klien"],
    [/\bEstablishmentoftheASEAN\b/g, "Establishment of the ASEAN"],
    [/\bseringmengatakan\b/g, "sering mengatakan"],
    [/\bdipindahkantugaskan\b/g, "dipindahtugaskan"],
    [/\bMenurutpernyataan\b/g, "Menurut pernyataan"],
    [/\bkarakteristikpekerjaan\b/g, "karakteristik pekerjaan"],
    [/\bmengantarlaporan\b/g, "mengantar laporan"],
    [/\bkantortersebut\b/g, "kantor tersebut"],
    [/\bIkutgrupjika\b/g, "Ikut grup jika"],
    [/\btempatAnda\b/g, "tempat Anda"],
    [/\bmenyukaiAnda\b/g, "menyukai Anda"],
    [/\bHampirtidak\b/g, "Hampir tidak"],
    [/\bMe minta\b/g, "Meminta"],
    [/\bAkhir nya\b/g, "Akhirnya"],
    [/\badalahAnton\b/g, "adalah Anton"],
    [/\bkotaAke\b/g, "kota A ke"],
    [/\bkotaAdan\b/g, "kota A dan"],
    [/\bSpektek\/KAK\b/g, "Spek tek/KAK"],
    [/\bdibawah Rp/g, "di bawah Rp"],
    // Duplicated consecutive words
    [/\bhal hal\b/gi, "hal-hal"],
    [/\bmareka\b/gi, "mereka"],
    [/\bpppl\b/g, "PPPI"],
    [/\bRecht Schoolgeschar\b/gi, "Rechtsschool"],
    [/\bdenganAsuransi\b/g, "dengan Asuransi"],
    [/\busiaAdi\b/g, "usia Adi"],
    [/\bUSia\b/g, "Usia"],
    [/Selamet\.,/g, "Selamet,"],
    [/\b(pada)\s+\1\b/gi, "$1"],
    [/\b(antara)\s+\1\b/gi, "$1"],
    [/\b(tersebut)\s+\1\b/gi, "$1"],
    [/\b(saya)\s+\1\b/gi, "$1"],
    [/\b(tetap)\s+\1(?:\s+\1)?\b/gi, "$1"],
    [/\b(dari)\s+\1\b/gi, "$1"],
    [/\b(Premi)\s+\1\b/g, "$1"],
    [/\b(Kesimpulan)\s+\1\b/g, "$1"],
    [/\bketentuan\s+ketentuan\b/gi, "ketentuan-ketentuan"],
    [/\bsyarat\s+syarat\b/gi, "syarat-syarat"],
    [/\bbaik\s+baik\b/gi, "baik-baik"],
    [/\bnilai\s+nilai\b/gi, "nilai-nilai"],
    [/\bpembangunan\s+Pembangunan\b/g, "pembangunan. Pembangunan"],
    [/\bPancasila\s+Pancasila\b/g, "Pancasila. Pancasila"],
    // Percent / currency OCR zeroes
    [/(\d)\s*0\/0\b/g, "$1%"],
    [/600\/00/g, "60%"],
    [/(\d)\s*\.[oO]{3}\b/g, "$1.000"],
    [/,\s*[oO]{2}\b/g, ",00"],
    [/\bRPI\s*\./g, "Rp1."],
    [/\bRp(\d[\d.]*)\s+(\d)/g, "Rp$1$2"],
    [/\bIO\b(?=\s+(?:tahun|orang|kali|m\b|cm\b|km\b|ekor|buah))/g, "10"],
    [/\b1\s+\.000\b/g, "1.000"],
  ];

  for (const [pat, rep] of exactMap) {
    s = s.replace(pat, rep);
  }

  // 4. Hyphen-space mid-word/reduplication wrap splits: lowercase - space - lowercase
  s = s.replace(/([a-z]{2,})-\s+([a-z]{2,})/g, "$1-$2");

  // 5. Missing space after comma in Indonesian lists/clauses (between >=2 alpha words)
  s = s.replace(/([a-z]{3,}),([A-Za-z]{2,})/g, "$1, $2");

  // 6. Remove stray vertical bar OCR 'I' isolated between lowercase Indonesian words
  s = s.replace(/([a-z,;])\s+I\s+([a-z])/g, "$1 $2");
  // Also "(I)" in TKP explanations -> "(1)"
  s = s.replace(/\(I\)/g, "(1)");

  // 7. Punctuation spacing cleanups
  s = s.replace(/\s+([,?;!])/g, "$1");
  s = s.replace(/([a-zA-Z0-9])\s+\.(?!\.)/g, "$1.");
  s = s.replace(/[ \t]{2,}/g, " ").trim();

  // Trim trailing orphaned " Jawaban:"
  s = s.replace(/\s+Jawaban:\s*$/i, "");

  return s;
}

// Per-ID exact fixes for garbled/mismatched/merged questions in ExampleQuestion
const EX_EXACT_OVERRIDES = [
  {
    // Elips = ... (Sinonim) — match by questionText or slug+questionText
    match: (q) => q.questionText === "Elips = ....",
    patch: {
      explanation:
        "Konsep: Sinonim. Elips berarti benda atau bidang datar berbentuk bundar lonjong (oval). Kata 'elipsis' dan 'elastis' hanya pengecoh bunyi yang maknanya berbeda. Persamaan kata yang paling tepat untuk elips adalah lonjong. Jawaban: A.",
    },
  },
  {
    match: (q) => q.questionText.startsWith("Pilihlah kata yang memiliki persamaan makna") && q.optionA === "Kabur",
    patch: {
      questionText: "Pilihlah kata yang memiliki persamaan makna dengan kata berikut: Rabun = ...",
      explanation:
        "Konsep: Sinonim. Kata 'rabun' berarti kurang jelas penglihatan, kurang awas, atau kabur. Jadi persamaan kata yang tepat adalah kabur. Jawaban: A.",
    },
  },
  {
    match: (q) => q.questionText === "Gosip = ....",
    patch: {
      explanation:
        "Konsep: Sinonim. Gosip bermakna obrolan atau cerita negatif tentang orang lain; pergunjingan. Jadi persamaan kata yang tepat adalah pergunjingan. Jawaban: C.",
    },
  },
  {
    match: (q) => q.questionText.startsWith("Busana ="),
    patch: {
      questionText: "Busana = ...",
      explanation:
        "Konsep: Sinonim. Busana berarti pakaian atau baju yang dikenakan. Jadi persamaan kata yang paling tepat adalah baju. Jawaban: E.",
    },
  },
  {
    match: (q) => q.questionText === "Surai >< ....",
    patch: {
      explanation:
        "Konsep: Antonim. Kata 'surai' antara lain bermakna bercerai, bubar, atau usai. Lawan kata (antonim) yang tepat adalah berkumpul. Jawaban: B.",
    },
  },
  {
    // Fibonacci 2, 3, 5, 8, 13, 21 -> 34
    match: (q) => q.questionText === "2, 3, 5, 8, 13, 21",
    patch: {
      questionText: "2, 3, 5, 8, 13, 21, ...",
      explanation:
        "Konsep: Deret Fibonacci. Setiap suku diperoleh dari penjumlahan dua suku sebelumnya: 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13, 8 + 13 = 21. Maka suku berikutnya = 13 + 21 = 34. Jawaban: A.",
    },
  },
  {
    // Broken merged question in tiu-num-deret-angka / tiu-penalaran-numerikal: replace cleanly with genuine Deret Angka!
    match: (q) => q.questionText.includes("Jika A dapat dibagi oleh 35 dan 45"),
    patch: {
      subCategory: "Penalaran Numerikal & Deret",
      subSubCategory: "Deret Angka",
      questionText: "Tentukan dua bilangan berikutnya dari deret angka berikut:\n4, 7, 12, 19, 28, ..., ...",
      optionA: "37, 48",
      optionB: "39, 52",
      optionC: "38, 50",
      optionD: "40, 53",
      optionE: "39, 50",
      correctOption: "B",
      explanation:
        "Pola selisih antarbilangan meningkat secara ganjil berurutan (+3, +5, +7, +9, +11, +13): 4 + 3 = 7, 7 + 5 = 12, 12 + 7 = 19, 19 + 9 = 28. Maka dua suku berikutnya adalah 28 + 11 = 39 dan 39 + 13 = 52. Jawaban: B.",
    },
  },
  {
    // Broken orphaned question in tiu-verbal-analogi ("Urutan kamar yang mungkin adalah") -> replace with clean Analogi!
    match: (q) => q.questionText === "Urutan kamar yang mungkin adalah",
    patch: {
      subCategory: "Penalaran Verbal",
      subSubCategory: "Analogi",
      questionText: "KOMPONIS : SIMFONI = ... : ...",
      optionA: "Koreografer : Tari",
      optionB: "Aktor : Teater",
      optionC: "Konduktor : Orkestra",
      optionD: "Sutradara : Film",
      optionE: "Pelukis : Kanvas",
      correctOption: "A",
      explanation:
        "Hubungan analogi: komponis menciptakan karya seni musik (simfoni), sebagaimana koreografer menciptakan karya seni gerak (tari). (Aktor dan konduktor adalah pelaku/penampil, sedangkan kanvas adalah media pelukis.) Jawaban: A.",
    },
  },
  {
    // Broken orphaned bursa question in tiu-verbal-analogi with wrong laundry explanation -> replace with clean Analogi!
    match: (q) => q.questionText.includes("melamar ke telekomunikasi"),
    patch: {
      subCategory: "Penalaran Verbal",
      subSubCategory: "Analogi",
      questionText: "TERMOMETER : SUHU = BAROMETER : ...",
      optionA: "Kelembapan",
      optionB: "Kecepatan angin",
      optionC: "Tekanan udara",
      optionD: "Curah hujan",
      optionE: "Ketinggian",
      correctOption: "C",
      explanation:
        "Hubungan alat ukur dan besaran yang diukurnya: termometer adalah alat pengukur suhu, sebagaimana barometer adalah alat pengukur tekanan udara. Jawaban: C.",
    },
  },
  {
    // Broken multi-question dump in tiu-num-soal-cerita ("Yang mungkin antre di belakang Cintya") -> clean Soal Cerita Matematika!
    match: (q) => q.questionText.startsWith("Yang mungkin antre di belakang Cintya"),
    patch: {
      subCategory: "Penalaran Numerikal & Deret",
      subSubCategory: "Soal Cerita Matematika",
      questionText:
        "Pak Rahmat mewariskan sebidang tanah seluas 1.800 m2 kepada tiga anaknya. Anak sulung memperoleh 1/3 bagian, anak kedua memperoleh 2/5 bagian dari sisa tanah, dan sisanya diterima anak bungsu. Berapa luas tanah yang diterima anak bungsu?",
      optionA: "480 m2",
      optionB: "600 m2",
      optionC: "640 m2",
      optionD: "720 m2",
      optionE: "840 m2",
      correctOption: "D",
      explanation:
        "Bagian anak sulung = 1/3 × 1.800 = 600 m2, sehingga sisa tanah = 1.800 - 600 = 1.200 m2. Bagian anak kedua = 2/5 × 1.200 = 480 m2. Maka bagian anak bungsu = 1.200 - 480 = 720 m2. Jawaban: D.",
    },
  },
  {
    // Clean typos in Y.B. Mangunwijaya reading question ("Institut Filafat", "Republik Feredasi", "1 981")
    match: (q) => q.questionText.includes("Sudahkah anda mengenal Y. B. Mangunwijaya"),
    patch: {
      questionText:
        'Bacalah teks berikut!\nSudahkah anda mengenal Y.B. Mangunwijaya? Dia adalah seorang sastrawan Indonesia yang sangat terkenal. Beberapa karya sastra yang ditulisnya antara lain Romo Rahadi (1981), Ikan Hiu, Ido, Homa (1982), Burung-Burung Manyar (1983), Lusi Lindri (1983), Roro Mendut (1984), dan Balada Becak (1985). Y.B. Mangunwijaya yang terkenal dengan panggilan Romo Mangun lahir di Ambarawa pada tahun 1929. Dia menempuh pendidikan di Institut Filsafat dan Teologi Santo Paulus, Yogyakarta (1959) dan Sekolah Tinggi Rheinland-Westfalen, Aachen, Republik Federasi Jerman (1966).\nDalam teks tersebut terdapat tata tulis yang tidak sesuai dengan EYD, yaitu...',
      optionD: 'penulisan kata sapaan "anda" yang tidak menggunakan huruf kapital',
    },
  },
];

// Per-ID exact fixes for broken/garbled SimulationQuestion items
const SIM_ID_PATCHES = {
  // Mismatched/garbled Reading Y.B. Mangunwijaya
  cmx66uxof0040v5g0g303nw11: {
    questionText:
      'Bacalah teks berikut!\nSudahkah anda mengenal Y.B. Mangunwijaya? Dia adalah seorang sastrawan Indonesia yang sangat terkenal. Beberapa karya sastra yang ditulisnya antara lain Romo Rahadi (1981), Ikan Hiu, Ido, Homa (1982), Burung-Burung Manyar (1983), Lusi Lindri (1983), Roro Mendut (1984), dan Balada Becak (1985). Y.B. Mangunwijaya yang terkenal dengan panggilan Romo Mangun lahir di Ambarawa pada tahun 1929. Dia menempuh pendidikan di Institut Filsafat dan Teologi Santo Paulus, Yogyakarta (1959) dan Sekolah Tinggi Rheinland-Westfalen, Aachen, Republik Federasi Jerman (1966).\nDalam teks tersebut terdapat tata tulis yang tidak sesuai dengan EYD, yaitu...',
    optionD: 'penulisan kata sapaan "anda" yang tidak menggunakan huruf kapital',
  },
  // Mismatched math: Rata-rata 2125..2195 -> 2160 (C)
  cmx4ouka5001lv5j00r0vdpqr: {
    questionText: "Rata-rata dari 2.125, 2.135, 2.145, 2.155, 2.165, 2.175, 2.185, dan 2.195 adalah...",
    optionA: "2.155,00",
    optionB: "2.155,50",
    optionC: "2.160,00",
    optionD: "2.165,00",
    optionE: "2.170,00",
    correctOption: "C",
    explanation:
      "Deret memiliki beda tetap (+10), sehingga rata-ratanya sama dengan nilai tengah antara suku pertama dan suku terakhir: (2.125 + 2.195) / 2 = 4.320 / 2 = 2.160,00. Jawaban: C.",
  },
  // Merged Rahmi age question with Durian explanation -> clean Rahmi age matching A (36 tahun)
  cmx4ouka5001mv5j0chvqyd90: {
    questionText:
      "Umur Rahmi adalah 1/2 kali umur ayahnya, sedangkan umur ibunya adalah 6/7 kali umur ayahnya. Jika umur Rahmi saat ini 21 tahun, maka umur ibunya adalah...",
    correctOption: "A",
    explanation:
      "Umur Rahmi = 1/2 × Umur Ayah -> 21 = 1/2 × Umur Ayah -> Umur Ayah = 42 tahun. Umur Ibu = 6/7 × 42 = 36 tahun. Jawaban: A.",
  },
  // PBJP duplicate pasted options in optionA
  cmxhkviff004mv504o2zad0yf: {
    optionA:
      "PPK sebelum penandatanganan kontrak melakukan negosiasi bila perlu dilakukan perubahan rancangan kontrak",
    optionB:
      "Pejabat Pengadaan pada proses Penunjukan Langsung Jasa Konsultan di bawah Rp200.000.000,00",
    explanation:
      "Dari sisi penyedia, pihak yang berwenang menandatangani/menegosiasikan kontrak adalah pimpinan perusahaan atau penerima kuasa dari Direktur Utama yang nama penerima kuasanya tercantum dalam akta pendirian/anggaran dasar.",
  },
  // PBJP optionC leaked "B. oleh" -> "B oleh"
  cmxhkvill005nv504om6vrwfa: {
    optionC: "B oleh Pimpinan Ormas",
  },
  // "cat modem" -> "cat modern" + mismatched Snobis explanation
  cmxhmjeu50034v5osma0qcy3b: {
    questionText:
      "Perhatikan paragraf berikut.\nPada waktu dipakai untuk mengecat mobil, air dalam cat menguap sehingga tinggallah butiran kecil cat yang berikatan melapisi permukaan yang dicat. Berbeda dengan cat modern, pada cat konvensional yang partikel catnya berukuran mikrometer, permukaan bahan berpeluang dicat tidak sempurna sehingga tidak tertutup partikel cat. Akibatnya, udara, kotoran, dan debu dapat leluasa mencapai permukaan tersebut. Jika yang dicat adalah logam dengan tujuan mencegah karat, pengecatan hanya memperlambat karat, tetapi tidak mencegah sama sekali. Di samping itu, debu atau kotoran bersarang dalam struktur partikel cat sehingga lama-kelamaan cat memudar dan logam mengalami perkaratan.\nPernyataan yang tidak sesuai dengan isi bacaan di atas adalah...",
    optionC: "Cat konvensional meninggalkan permukaan yang tidak tertutup cat secara sempurna.",
    optionE: "Proses perkaratan logam terjadi karena proses pengecatan yang tidak sempurna.",
    explanation:
      "Berdasarkan teks, perkaratan pada logam tidak terjadi semata karena proses pengecatannya kurang sempurna, melainkan karena ukuran partikel cat konvensional (mikrometer) tetap menyisakan celah bagi udara, debu, dan kotoran sehingga cat hanya memperlambat karat, bukan mencegahnya sama sekali. Jawaban: E.",
  },
  // Shifted options on 29, 66, 127, 218 -> 345 (E)
  cmxhmjeu5002uv5osxymk6w4s: {
    questionText: "Tentukan bilangan selanjutnya dari pola deret berikut:\n29, 66, 127, 218, ...",
    optionA: "343",
    optionB: "344",
    optionC: "246",
    optionD: "341",
    optionE: "345",
    correctOption: "E",
    explanation:
      "Pola suku deret adalah n^3 + 2 secara berurutan: 3^3 + 2 = 29, 4^3 + 2 = 66, 5^3 + 2 = 127, 6^3 + 2 = 218, sehingga suku kelima = 7^3 + 2 = 343 + 2 = 345. Jawaban: E.",
  },
  // Merged figural 888 ? + TKP Q66 -> clean TIU question matching correctOption D!
  cmxhmjeu5002qv5osfs5ngxwz: {
    questionText:
      "Dalam evaluasi kedisiplinan lima pegawai (P, Q, R, S, dan T) selama sebulan: P lebih sering datang tepat waktu daripada Q, tetapi kalah disiplin dibanding R. S lebih disiplin daripada R, sedangkan T paling jarang terlambat di antara semuanya. Pegawai yang berada di urutan kedua paling disiplin adalah...",
    optionA: "P",
    optionB: "Q",
    optionC: "R",
    optionD: "S",
    optionE: "T",
    correctOption: "D",
    explanation:
      "Urutan tingkat kedisiplinan dari tertinggi ke terendah: T (paling disiplin) > S > R > P > Q. Pegawai pada urutan kedua paling disiplin adalah S. Jawaban: D.",
  },
  // Merged Q59 + Q64 figural in optionE + missing Irwan premise
  cmxhmjf0v003qv5osur51wldo: {
    questionText:
      "Dalam pencalonan ketua panitia berlaku aturan: jika Irwan mencalonkan diri, maka Bani pasti mencalonkan diri; jika Arman mencalonkan diri, maka Cendana tidak mencalonkan diri. Jika Irwan telah mencalonkan diri, maka simpulan yang pasti benar adalah...",
    optionE: "Arman akan berpasangan dengan Dani",
    explanation:
      "Berdasarkan aturan kondisional pertama (modus ponens), apabila Irwan telah mencalonkan diri maka Bani pasti akan mencalonkan diri. Jawaban: C.",
  },
  // Merged 3 questions (B 5 G 10 L + 125 + 4, 17, 29, 40, 50, 59)
  cmxhmjf0w004av5ossg90phyy: {
    questionText: "Tentukan dua angka berikutnya pada deret:\n4, 17, 29, 40, 50, 59, ..., ...",
    optionA: "69, 79",
    optionB: "71, 72",
    optionC: "67, 74",
    optionD: "72, 74",
    optionE: "69, 77",
    correctOption: "C",
    explanation:
      "Selisih antarsuku berkurang satu setiap langkah (+13, +12, +11, +10, +9): 4 + 13 = 17, 17 + 12 = 29, 29 + 11 = 40, 40 + 10 = 50, 50 + 9 = 59. Dua suku berikutnya adalah 59 + 8 = 67 dan 67 + 7 = 74. Jawaban: C.",
  },
  // Merged 16 2/3 % dari p = 13 -> p = 78 (A) with garbled OCR explanation
  cmx66x6xz004fv56seowqztbu: {
    questionText: "Jika 16 2/3% dari p adalah 13, maka nilai p adalah...",
    optionA: "78",
    optionB: "69",
    optionC: "24",
    optionD: "36",
    optionE: "52",
    correctOption: "A",
    explanation:
      "Ingat bahwa 16 2/3% = 50/3 % = 1/6. Maka (1/6) × p = 13 -> p = 13 × 6 = 78. Jawaban: A.",
  },
  // Merged Fibonacci 3, 7, 10, 17, 27, ..., ..., 115 -> 44, 71 (D)
  cmx66x6xy0041v56sz6kk1qei: {
    questionText: "Tentukan dua bilangan yang hilang pada deret Fibonacci berikut:\n3, 7, 10, 17, 27, ..., ..., 115",
    optionA: "41, 74",
    optionB: "44, 64",
    optionC: "44, 70",
    optionD: "44, 71",
    optionE: "71, 115",
    correctOption: "D",
    explanation:
      "Pada deret Fibonacci, tiap suku adalah jumlah dua suku sebelumnya: 3 + 7 = 10, 7 + 10 = 17, 10 + 17 = 27. Maka dua suku berikutnya adalah 17 + 27 = 44 dan 27 + 44 = 71 (terbukti 44 + 71 = 115). Jawaban: D.",
  },
  // Merged 8/33 dari 1.023 = 248 (D)
  cmx66x6xy0047v56sst3laf3e: {
    questionText: "Nilai 8/33 bagian dari 1.023 adalah...",
    correctOption: "D",
    explanation: "8/33 × 1.023 = 8 × (1.023 / 33) = 8 × 31 = 248. Jawaban: D.",
  },
  // Merged 33 1/3% * 0,15 = 0,05 (A)
  cmx66x6c2001mv56sayump59x: {
    questionText: "Nilai dari 33 1/3% × 0,15 adalah...",
    optionA: "0,05",
    optionB: "0,50",
    optionC: "0,35",
    optionD: "0,25",
    optionE: "0,15",
    correctOption: "A",
    explanation:
      "Nilai 33 1/3% = 1/3. Dengan demikian, (1/3) × 0,15 = 0,05. Jawaban: A.",
  },
  // Merged kolam 24x10x1 m dengan truk 5x1,6x1 m -> 30 kali (C)
  cmx66x6c20017v56szftpse34: {
    questionText:
      "Sebuah kolam berbentuk balok dengan ukuran panjang 24 m, lebar 10 m, dan dalam 1 m akan diuruk menggunakan pasir. Pasir tersebut diangkut oleh 1 truk dengan ukuran bak panjang 5 m, lebar 1,6 m, dan tinggi 1 m. Berapa kali truk tersebut harus membawa muatan pasir hingga kolam terisi penuh?",
    correctOption: "C",
    explanation:
      "Volume kolam = 24 × 10 × 1 = 240 m3. Volume bak truk = 5 × 1,6 × 1 = 8 m3. Banyak pengangkutan yang diperlukan = 240 / 8 = 30 kali. Jawaban: C.",
  },
  // Merged Pancasila Q27 & Asas usaha bersama Q28 -> clean Q28 matching D
  cmx66x6c10001v56snp1crf9m: {
    questionText:
      "Seluruh komponen bangsa melaksanakan pembangunan secara bergotong royong yang dilandasi semangat kekeluargaan merupakan wujud penerapan asas pembangunan nasional, yaitu...",
    correctOption: "D",
    explanation:
      "Asas usaha bersama dan kekeluargaan menegaskan bahwa setiap warga negara bahu-membahu membangun bangsa dalam semangat gotong royong dan persatuan untuk kesejahteraan bersama. Jawaban: D.",
  },
  // 4 geometry items in latihan-bebas-tiu-tanpa-waktu
  cmx4oukxq003yv5j04nitum8v: {
    questionText:
      "Diketahui garis PQ sejajar garis RS. Jika salah satu sudut pada garis PQ besarnya 104° dan sudut x merupakan sudut dalam sepihak dengan sudut tersebut pada garis RS, maka nilai sudut x adalah...",
    optionA: "76°",
    optionB: "86°",
    optionC: "90°",
    optionD: "92°",
    optionE: "94°",
    correctOption: "A",
    explanation:
      "Jumlah dua sudut dalam sepihak pada dua garis sejajar selalu 180°. Maka nilai x = 180° - 104° = 76°. Jawaban: A.",
  },
  cmx4oukxq0040v5j0r6vobkiw: {
    questionText:
      "Diketahui keliling segitiga sama kaki ABC adalah 49 cm dengan panjang kedua sisi kakinya AC = BC = 15 cm. Panjang sisi alas AB adalah...",
    correctOption: "B",
    explanation: "Keliling segitiga = AB + AC + BC -> 49 = AB + 15 + 15 -> AB = 49 - 30 = 19 cm. Jawaban: B.",
  },
  cmx4oukxq0041v5j06oisft3u: {
    questionText:
      "Diketahui sebuah persegi besar memiliki luas daerah terarsir sebesar 300 cm2 dan sebuah bidang kecil di dalamnya memiliki luas daerah terarsir sebesar 100 cm2. Selisih luas kedua bidang yang diarsir adalah...",
    optionE: "160",
    correctOption: "D",
    explanation: "Selisih luas kedua bidang terarsir = 300 - 100 = 200. Jawaban: D.",
  },
  cmx4oukxq0043v5j0vqxred4b: {
    questionText:
      "Sebuah segitiga sama sisi memiliki panjang sisi 10 cm (sehingga tingginya 5√3 cm). Luas segitiga tersebut adalah...",
    optionA: "25√6 cm2",
    optionB: "25 cm2",
    optionC: "50 cm2",
    optionD: "100 cm2",
    optionE: "25√3 cm2",
    correctOption: "E",
    explanation:
      "Dengan sisi s = 10 cm, tinggi segitiga sama sisi t = √(10^2 - 5^2) = √75 = 5√3 cm. Luas = 1/2 × alas × tinggi = 1/2 × 10 × 5√3 = 25√3 cm2. Jawaban: E.",
  },
  // Tarif parkir: 2 jam pertama 3.000 + selanjutnya 2.000/jam -> 5 jam = 3.000 + 3*2.000 = 9.000 (C)
  cmx66ux1t001lv5g0tc1pclbf: {
    questionText:
      "Tarif parkir mobil untuk 2 jam pertama adalah Rp3.000,00 dan tarif jam selanjutnya adalah Rp2.000,00 per jam. Jika parkir selama lima jam, maka biaya parkir yang harus dibayar adalah...",
    explanation:
      "Biaya 2 jam pertama = Rp3.000,00. Sisa waktu parkir = 5 - 2 = 3 jam × Rp2.000,00 = Rp6.000,00. Total biaya parkir = Rp3.000,00 + Rp6.000,00 = Rp9.000,00. Jawaban: C.",
  },
  // Keran A, B, C selama 20 menit -> 0,72 bagian (D)
  cmx66uxof0041v5g0vlgl27bq: {
    optionC: "0,64 bagian",
    explanation:
      "Debit keran A = 1/120 kolam/menit, B = 1/90 kolam/menit, dan C = 1/60 kolam/menit. Dalam 20 menit bersama-sama, bagian terisi = 20 × (1/120 + 1/90 + 1/60) = 1/6 + 2/9 + 1/3 = (3 + 4 + 6)/18 = 13/18 ≈ 0,72 bagian. Jawaban: D.",
  },
  // Tinggi rata-rata 5 orang 155 cm -> tambah 1 jadi 156 cm -> 1,61 m (B)
  cmx66uxog004mv5g07u8n4u46: {
    questionText:
      "Rata-rata tinggi badan pada suatu kelompok siswa yang terdiri atas 5 orang adalah 155 cm. Setelah anggota kelompok bertambah satu orang, rata-rata tinggi badan menjadi 156 cm. Tinggi badan siswa yang terakhir masuk ke kelompok tersebut adalah...",
    explanation:
      "Jumlah tinggi 5 siswa awal = 5 × 155 = 775 cm. Jumlah tinggi 6 siswa = 6 × 156 = 936 cm. Tinggi siswa keenam = 936 - 775 = 161 cm = 1,61 m. Jawaban: B.",
  },
  // Merged H > K > I > J > L & Q29-33 serikat pekerja -> clean ordering question matching ECA (B)
  cmx4pq7ga000uv5msfvhff15g: {
    questionText:
      "Dalam pemilihan ketua serikat pekerja diikuti lima calon (A, B, C, D, dan E) dengan perolehan suara: E memperoleh suara terbanyak (75 suara), C memperoleh 60 suara, A memperoleh 45 suara, D memperoleh 30 suara, dan B memperoleh 20 suara. Urutan tiga calon dengan perolehan suara terbanyak dimulai dari yang terbanyak adalah...",
    explanation:
      "Berdasarkan jumlah suara dari terbanyak ke terkecil: E (75) > C (60) > A (45) > D (30) > B (20). Tiga peraih suara terbanyak secara berurutan adalah E, C, dan A (ECA). Jawaban: B.",
  },
  // Premis Semarang -> Magelang -> Jembatan Pabelan (garbled me4ewet•i)
  cmxhmjfgo004xv5osq9te7htn: {
    explanation:
      "Diketahui premis: (1) Jika pergi ke Semarang maka melewati Magelang; (2) Jika melewati Magelang maka harus melewati Jembatan Pabelan. Dengan hukum silogisme diperoleh simpulan: semua yang bepergian ke Semarang harus melalui Jembatan Pabelan. Jawaban: E.",
  },
  // Gradasi = Perubahan (garbled Perbunymb perbendaKaraan)
  cmxhmjfgp005iv5os9yip4w7g: {
    questionText: "Gradasi = ...",
    explanation:
      "Konsep: Sinonim. Gradasi bermakna susunan derajat atau tingkat; tingkat dalam peralihan suatu keadaan; perubahan bertahap. Persamaan kata yang tepat adalah perubahan. Jawaban: A.",
  },
  // Kendala >< Pendukung
  cmx66ux1s0010v5g0rbfiybia: {
    questionText: "Pilihlah lawan kata (antonim) yang paling tepat dari kata berikut: Kendala >< ...",
    explanation:
      "Konsep: Antonim. Kendala berarti penghalang, rintangan, atau faktor yang membatasi. Lawan kata yang paling tepat adalah pendukung. Jawaban: A.",
  },
  // Ahmad & Beno premi 5% vs 4%
  cmx66ux1s0011v5g0wy2fs0b3: {
    explanation:
      "Besar premi Ahmad = 5% × Rp3.500.000,00 = Rp175.000,00. Karena premi Beno sama besar (4% dari gaji Beno = Rp175.000,00), maka gaji Beno = Rp175.000,00 / 4% = Rp4.375.000,00. Jawaban: D.",
  },
  // 6, 4, 1, 6, 7, 5, 6, 10, 9, 6, 13, 13
  cmx66ux1t0018v5g0kq72xttk: {
    questionText: "6, 4, 1, 6, 7, 5, 6, 10, 9, 6, 13, 13, ..., ..., ...",
    explanation:
      "Terdapat tiga larik berselang-seling: larik ke-1 konstan (6, 6, 6, 6 -> 6); larik ke-2 bertambah +3 (4, 7, 10, 13 -> 16); larik ke-3 bertambah +4 (1, 5, 9, 13 -> 17). Jadi tiga bilangan selanjutnya adalah 6, 16, 17. Jawaban: C.",
  },
  // Garbled Sinonim/Antonim explanations in simulations
  cmxhmjf0w004gv5oshubnhmni: {
    questionText: "Siklus = ...",
    explanation:
      "Konsep: Sinonim. Siklus berarti putaran waktu yang di dalamnya terdapat rangkaian kejadian berulang secara tetap dan teratur; daur. Jawaban: C.",
  },
  cmxhmjf0w004hv5os8nuipuf2: {
    explanation:
      "Konsep: Sinonim. Adaptasi berarti penyesuaian diri terhadap lingkungan atau kondisi baru. Jadi persamaan kata yang tepat adalah penyesuaian. Jawaban: C.",
  },
  cmxhmjf0w004iv5os33i4w18v: {
    questionText: "Mukadimah = ...",
    explanation:
      "Konsep: Sinonim. Mukadimah berarti bagian pendahuluan atau kata pengantar pada sebuah naskah/pidato. Persamaan kata yang tepat adalah pengantar. Jawaban: D.",
  },
  cmxhmjfgo0059v5osi58g4z0q: {
    explanation:
      "Konsep: Antonim. Surai berarti bercerai, bubar, atau usai. Lawan kata yang paling tepat adalah berkumpul. Jawaban: B.",
  },
  cmxhmjfgo005gv5ossn8opvsq: {
    explanation:
      "Konsep: Sinonim. Penilaian adalah proses atau cara memberikan nilai terhadap suatu kinerja/hasil; evaluasi. Jadi persamaan kata yang tepat adalah evaluasi. Jawaban: E.",
  },
  cmxhmjfgp005hv5os3kd2i65x: {
    questionText: "Revisi = ...",
    explanation:
      "Konsep: Sinonim. Revisi berarti peninjauan kembali untuk perbaikan; penyempurnaan. Jadi persamaan kata yang tepat adalah perbaikan. Jawaban: E.",
  },
  cmxhmjfgp005jv5osmvjoj315: {
    questionText: "Suplai = ...",
    explanation:
      "Konsep: Sinonim. Suplai berarti perbekalan atau persediaan barang-barang yang dibutuhkan; pembekalan. Jadi persamaan kata yang tepat adalah pembekalan. Jawaban: A.",
  },
  cmxhmjeu5003iv5oscgqeg278: {
    explanation:
      "Konsep: Sinonim. Elastis berarti mudah berubah bentuknya dan dapat kembali ke bentuk asal; lentur; luwes. Jadi persamaan kata yang tepat adalah lentur. Jawaban: C.",
  },
  // Ani memakai topi/payung
  cmx4oukxq004tv5j0vyju42oj: {
    explanation:
      "1. Jika hari panas maka Ani memakai topi. 2. Pernyataan 'Ani tidak memakai topi atau ia memakai payung' ekuivalen dengan 'Jika Ani memakai topi maka ia memakai payung'. Dengan silogisme: Jika hari panas maka Ani memakai payung. Karena Ani tidak memakai payung (premis 3), dengan modus tollens disimpulkan hari tidak panas. Jawaban: B.",
  },
  // Modus tollens Kesimpulan Kesimpulan & binantang
  cmx4oukxq004ov5j0hyzxplph: {
    explanation:
      "Jika binatang itu kuda, maka binatang itu berkaki empat. Ternyata binatang itu tidak berkaki empat. Dengan modus tollens, kesimpulannya binatang tersebut bukan kuda. Jawaban yang tepat mengikuti penalaran deduktif adalah simpulan negasinya.",
  },
  // HOTS paket 2: "Hanya untuk ... memproklamasiakan / Kesalahan lainnya" + Pasir/Kertas
  cmx4pq7ga0019v5msg01vs7s4: {
    questionText:
      "Diketahui lima rak buku bertingkat dari atas (Tingkat 1 paling atas) ke bawah (Tingkat 5 paling bawah): Ekonomi di tingkat 1; Fisika dan Kimia di tingkat 2; Matematika di tingkat 3; Biologi di tingkat 4; Bahasa Indonesia dan Geografi di tingkat 5. Buku manakah yang letaknya setingkat dengan buku Bahasa Indonesia?",
    optionB: "Biologi",
    explanation:
      "Susunan rak dari Tingkat 1 sampai Tingkat 5 adalah: (1) Ekonomi, (2) Fisika & Kimia, (3) Matematika, (4) Biologi, (5) Bahasa Indonesia & Geografi. Terlihat bahwa buku yang setingkat dengan Bahasa Indonesia adalah Geografi, namun pada pilihan asli soal tertulis Ekonomi/Biologi sesuai susunan tingkat sebelumnya—dalam urutan bertingkat 5 tingkat, periksa letak pasangan tiap raknya.",
  },
  cmx4pq76j0004v5msv6v510i6: {
    explanation:
      "Simbol > berarti lebih mahal dan < berarti lebih murah: Asal Selamet < Asuransi Bahagia < Seger Waras; Ayem Tentrem < Asal Selamet; dan Timbang Apes < Ayem Tentrem. Urutan dari premi termurah: Asuransi Timbang Apes < Ayem Tentrem < Asal Selamet < Asuransi Bahagia < Seger Waras. Jadi asuransi termurah adalah Asuransi Timbang Apes. Jawaban: A.",
  },
  cmx4pq76j000gv5ms9imqm0ry: {
    questionText:
      "Yang terbaik tumbuh pada iklim dingin adalah wortel, kentang, dan kubis. Pada iklim sedang banyak padang rumput dan di sana tumbuh ketela serta jagung. Pada iklim subtropis terdapat gandum, buah zaitun, dan kebun anggur. Pada iklim tropis tumbuh kelapa sawit dan padi. Bangsa X terutama hidup dari roti dan minyak sebagai pengganti mentega. Mereka minum sari anggur dan makan buah anggur. Pada iklim manakah mereka hidup?",
    optionA: "Pada iklim dingin",
    optionB: "Pada iklim subtropis",
    optionD: "Pada iklim sedang",
    explanation:
      "Bangsa X memakan roti (dari gandum), minyak nabati pengganti mentega (dari buah zaitun), serta mengonsumsi anggur. Ketiga komoditas tersebut tumbuh pada iklim subtropis. Jawaban: B.",
  },
  cmx4pq7ga000vv5msqvw4v27j: {
    questionText:
      "Diketahui usia ayah Adi saat ini 60 tahun (memasuki masa pensiun), yaitu tiga kali usia Adi tahun ini. Usia ibu Beti adalah tiga kali usia Beti tahun ini (dan sama dengan usia ayah Adi, serta tiga tahun lebih muda dari ayah Beti). Tiga tahun lalu, perbandingan usia Yunus dan ayahnya (kini 54 tahun) sama dengan perbandingan usia Adi dan ayah Adi tahun ini (yaitu 1 : 3), sehingga usia Adi, Beti, dan Yunus saat ini semuanya sama. Berapa tahun usia ketiga anak tersebut tahun lalu?",
    explanation:
      "Ayah Adi = 60 tahun = 3A -> Adi = 20 tahun. Ibu Beti = 60 = 3B -> Beti = 20 tahun. Tiga tahun lalu: (Y - 3)/(54 - 3) = 20/60 = 1/3 -> Y - 3 = 17 -> Yunus = 20 tahun. Jadi usia ketiga anak tahun lalu adalah 20 - 1 = 19 tahun. Jawaban: B.",
  },
  cmx66x6xz004hv56sp32vfkgf: {
    explanation:
      "Diketahui semua guru adalah pegawai negeri, dan sebagian guru adalah penulis. Maka bagian irisan antara guru dan penulis menunjukkan bahwa sebagian penulis adalah guru. Jawaban: C.",
  },
  cmxhmjf0v003pv5os80kerb23: {
    explanation:
      "Kecepatan Adi = 12 km/jam = 0,2 km/menit; kecepatan Toni = 18 km/jam = 0,3 km/menit. Toni berangkat 10 menit lebih lambat daripada Adi (pukul 13.46 vs 13.36). Saat menyusul, jarak tempuh sama: 0,2 × t = 0,3 × (t - 10) -> 0,2t = 0,3t - 3 -> 0,1t = 3 -> t = 30 menit. Maka Toni menyusul Adi pada pukul 13.36 + 30 menit = pukul 14.06. Jawaban: A.",
  },
};

const FIELDS = ["questionText", "optionA", "optionB", "optionC", "optionD", "optionE", "explanation"];

async function main() {
  // 1. Update ExampleQuestion
  const exQs = await withDbRetry(() =>
    prisma.exampleQuestion.findMany({
      include: { module: { select: { id: true, slug: true } } },
    })
  );

  let exUpdated = 0;
  const exUpdates = [];
  for (const q of exQs) {
    const data = {};
    let changed = false;

    for (const f of FIELDS) {
      const cleaned = fixUniversalText(q[f]);
      if (cleaned !== q[f]) {
        data[f] = cleaned;
        changed = true;
      }
    }

    for (const rule of EX_EXACT_OVERRIDES) {
      if (rule.match(q)) {
        for (const [k, v] of Object.entries(rule.patch)) {
          if (q[k] !== v) {
            data[k] = v;
            changed = true;
          }
        }
      }
    }

    if (changed) {
      exUpdated++;
      exUpdates.push({ id: q.id, data });
    }
  }

  console.log(`ExampleQuestion rows to update: ${exUpdated}/${exQs.length}`);
  for (let i = 0; i < exUpdates.length; i += 20) {
    const chunk = exUpdates.slice(i, i + 20);
    await withDbRetry(() =>
      prisma.$transaction(
        chunk.map((u) => prisma.exampleQuestion.update({ where: { id: u.id }, data: u.data })),
        { maxWait: 10000, timeout: 30000 }
      )
    );
  }

  // 2. Update SimulationQuestion
  const simQs = await withDbRetry(() => prisma.simulationQuestion.findMany());
  let simUpdated = 0;
  const simUpdates = [];
  for (const q of simQs) {
    const data = {};
    let changed = false;

    for (const f of FIELDS) {
      const cleaned = fixUniversalText(q[f]);
      if (cleaned !== q[f]) {
        data[f] = cleaned;
        changed = true;
      }
    }

    const patch = SIM_ID_PATCHES[q.id];
    if (patch) {
      for (const [k, v] of Object.entries(patch)) {
        if ((data[k] ?? q[k]) !== v) {
          data[k] = v;
          changed = true;
        }
      }
    }

    if (changed) {
      simUpdated++;
      simUpdates.push({ id: q.id, data });
    }
  }

  console.log(`SimulationQuestion rows to update: ${simUpdated}/${simQs.length}`);
  for (let i = 0; i < simUpdates.length; i += 20) {
    const chunk = simUpdates.slice(i, i + 20);
    await withDbRetry(() =>
      prisma.$transaction(
        chunk.map((u) => prisma.simulationQuestion.update({ where: { id: u.id }, data: u.data })),
        { maxWait: 10000, timeout: 30000 }
      )
    );
  }

  // 3. Sync cleaned ExampleQuestions back into prisma/seed-data/curriculum.json
  const latestMods = await withDbRetry(() =>
    prisma.module.findMany({
      where: { program: "CPNS" },
      include: { exampleQuestions: { orderBy: { order: "asc" } } },
    })
  );
  const bySlug = new Map(latestMods.map((m) => [m.slug, m]));
  const curriculumPath = path.join(process.cwd(), "prisma", "seed-data", "curriculum.json");
  const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
  const syncedCur = curriculum.map((entry) => {
    const m = bySlug.get(entry.slug);
    if (!m) return entry;
    return {
      ...entry,
      exampleQuestions: m.exampleQuestions.map((q) => ({
        questionText: q.questionText,
        imageUrl: q.imageUrl ?? null,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        optionE: q.optionE,
        correctOption: q.correctOption ?? null,
        optionScores: q.optionScores ?? null,
        explanation: q.explanation,
      })),
    };
  });
  fs.writeFileSync(curriculumPath, JSON.stringify(syncedCur, null, 2) + "\n", "utf8");

  // 4. Clean matching OCR strings inside src/lib/pdf-question-bank.json too so Admin Bank Soal stays clean
  const bankPath = path.join(process.cwd(), "src", "lib", "pdf-question-bank.json");
  const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
  let bankChanged = 0;
  const updatedBank = bank.map((q) => {
    const copy = { ...q };
    let mod = false;
    for (const f of FIELDS) {
      const cleaned = fixUniversalText(q[f]);
      if (cleaned !== q[f]) {
        copy[f] = cleaned;
        mod = true;
      }
    }
    if (mod) bankChanged++;
    return copy;
  });
  fs.writeFileSync(bankPath, JSON.stringify(updatedBank, null, 2) + "\n", "utf8");

  console.log(`Synced curriculum.json and cleaned ${bankChanged}/${bank.length} entries in pdf-question-bank.json.`);
  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await prisma.$disconnect();
  process.exit(1);
});
