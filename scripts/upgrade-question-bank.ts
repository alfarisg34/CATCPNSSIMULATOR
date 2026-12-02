import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient, SkdCategory } from "@prisma/client";
import { TWK_QUESTIONS, SeedSimulationQuestion } from "../prisma/seed-data/questions-twk";
import { TIU_QUESTIONS } from "../prisma/seed-data/questions-tiu";
import { TKP_QUESTIONS } from "../prisma/seed-data/questions-tkp";
import { FIGURAL_IMAGE_QUESTIONS, SeedImageQuestion } from "../prisma/seed-data/questions-figural-images";
import { SEED_SIMULATIONS } from "../prisma/seed-data/simulations";

const prisma = new PrismaClient();
const LETTERS = ["A", "B", "C", "D", "E"] as const;
type Letter = (typeof LETTERS)[number];

// Deterministic PRNG (Mulberry32) so output is reproducible
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildBalancedTargets(count: number, seed: number): Letter[] {
  const rng = mulberry32(seed);
  const targets: Letter[] = [];
  for (let start = 0; start < count; start += 5) {
    const block: Letter[] = [...LETTERS];
    for (let i = block.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [block[i], block[j]] = [block[j], block[i]];
    }
    // Avoid consecutive duplicate across block boundary
    if (targets.length > 0 && block[0] === targets[targets.length - 1]) {
      const swapIdx = 1 + Math.floor(rng() * 4);
      [block[0], block[swapIdx]] = [block[swapIdx], block[0]];
    }
    const take = Math.min(5, count - start);
    targets.push(...block.slice(0, take));
  }
  return targets;
}

// Specific explanation upgrades by substring/regex for Simulation & Curated Questions
const SIM_EXP_OVERRIDES: Array<{ match: RegExp; explanation: string }> = [
  {
    match: /Berdasarkan Pasal 1 Ayat \(1\) UUD NRI Tahun 1945/,
    explanation:
      "Pasal 1 Ayat (1) UUD NRI Tahun 1945 menegaskan: 'Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik.' Negara kesatuan (unitary state) berarti kedaulatan berada di tangan pemerintah pusat dengan pembagian daerah otonom (bukan federasi/serikat), sedangkan bentuk republik berarti kepala negara dipilih secara demokratis (bukan monarki/turun-temurun).",
  },
  {
    match: /Manakah kata di bawah ini yang merupakan bentuk baku/,
    explanation:
      "Sesuai EYD V dan KBBI, bentuk kata baku yang tepat adalah 'apotek' (bukan apotik), 'ijazah' (bukan ijasah), dan 'risiko' (bukan resiko). Kesalahan umum terjadi karena pengaruh pelafalan tidak baku dalam percakapan sehari-hari.",
  },
  {
    match: /Kalimat berikut yang tidak mengandung pemborosan kata \(pleonasme\)/,
    explanation:
      "Pleonasme adalah pemakaian kata mubazir yang memiliki makna ganda/berulang. Contoh pleonasme pada pengecoh: 'sejak dari' (cukup sejak atau dari), 'demi untuk' (cukup demi atau untuk), 'para bapak-bapak' (jamak ganda; cukup para bapak atau bapak-bapak), dan 'seorang diri saja' (cukup seorang diri). Kalimat 'Semua peserta wajib menaati tata tertib yang berlaku' sudah efektif dan hemat kata.",
  },
  {
    match: /Hubungan antara pemerintah pusat dan pemerintah daerah di Indonesia/,
    explanation:
      "Pasal 18, 18A, dan 18B UUD NRI Tahun 1945 mengatur Pemerintahan Daerah dengan asas otonomi daerah: desentralisasi (penyerahan wewenang ke daerah otonom), dekonsentrasi (pelimpahan wewenang ke gubernur sebagai wakil pemerintah pusat), dan tugas pembantuan.",
  },
  {
    match: /Dalam menjaga persatuan bangsa di tengah perbedaan pendapat politik/,
    explanation:
      "Nilai Demokrasi Pancasila (Sila ke-4) berpadu dengan Persatuan Indonesia (Sila ke-3) menuntut warga negara menghormati perbedaan pilihan politik secara dewasa dan demokratis tanpa menyebar fitnah atau ujaran kebencian yang memecah belah bangsa.",
  },
  {
    match: /ARSITEK : GEDUNG/,
    explanation:
      "Pola hubungan analogi ini adalah 'Profesi : Hasil Karya/Rancangan'. Seorang arsitek bertugas merancang dan menciptakan bangunan gedung, sebagaimana seorang komposer bertugas menciptakan simfoni atau karya musik.",
  },
  {
    match: /INSOMNIA : TIDUR/,
    explanation:
      "Pola hubungan analogi ini adalah 'Gangguan Kesehatan : Aktivitas/Fungsi yang Terganggu'. Insomnia adalah gangguan kesulitan tidur, sebagaimana anoreksia adalah gangguan kehilangan nafsu makan.",
  },
  {
    match: /KERING : LEMBAP = GELAP/,
    explanation:
      "Pola hubungan analogi ini merupakan antonim (kata berlawanan makna). Kering berlawanan kondisi dengan lembap, sebagaimana gelap berlawanan makna dengan terang.",
  },
  {
    match: /Jika nilai SKD memenuhi passing grade, maka peserta berpeluang/,
    explanation:
      "Gunakan hukum logika Modus Tollens: Premis 1 (p → q), Premis 2 (~q), maka kesimpulan sah adalah ~p. Di sini p = memenuhi passing grade dan q = berpeluang ikut SKB. Karena Budi tidak berpeluang ikut SKB (~q), kesimpulan sah adalah Budi tidak memenuhi passing grade SKD (~p).",
  },
  {
    match: /Ingkaran \(negasi\) yang tepat dari pernyataan 'Semua soal TIU mudah/,
    explanation:
      "Gunakan aturan negasi kuantor logika: ingkaran dari pernyataan universal 'Semua A adalah B' (∀x P(x)) adalah pernyataan eksistensial 'Ada/Beberapa A yang tidak B' (∃x ~P(x)). Jadi cukup ada minimal satu atau beberapa soal TIU yang tidak mudah dikerjakan untuk membantah pernyataan 'semua mudah'.",
  },
  {
    match: /Tentukan angka berikutnya: 4, 7, 12, 19, 28/,
    explanation:
      "Gunakan analisis barisan bertingkat: hitung selisih antar suku berurutan (+3, +5, +7, +9). Karena selisihnya membentuk barisan bilangan ganjil yang selalu bertambah +2, maka beda berikutnya adalah 9 + 2 = +11, sehingga 28 + 11 = 39.",
  },
  {
    match: /Tentukan angka berikutnya: 100, 95, 85, 70, 50/,
    explanation:
      "Identifikasi selisih antar suku berurutan: -5, -10, -15, -20. Polanya adalah pengurangan kelipatan 5 yang bertambah 5 di tiap langkah, sehingga pengurangan berikutnya adalah -25 dan hasilnya 50 - 25 = 25.",
  },
  {
    match: /Tentukan dua angka berikutnya: 5, 10, 8, 16, 14, 28/,
    explanation:
      "Deret ini menggunakan pola dua operasi berselang: (×2), (-2), (×2), (-2), (×2). Karena langkah terakhir ke 28 adalah (×2), maka dua operasi berikutnya adalah (-2) lalu (×2): 28 - 2 = 26, kemudian 26 × 2 = 52.",
  },
  {
    match: /deret Fibonacci modifikasi: 1, 1, 2, 3, 5, 8, 13, 21/,
    explanation:
      "Aturan deret Fibonacci menyatakan bahwa setiap suku ke-n merupakan hasil penjumlahan dua suku tepat sebelumnya (Uₙ = Uₙ₋₁ + Uₙ₋₂). Dengan demikian, suku setelah 21 adalah 13 + 21 = 34.",
  },
  {
    match: /Hasil dari 15% × 400 \+ 25% × 120/,
    explanation:
      "Konsep persentase menyatakan per seratus (p% = p/100). Ubah persen menjadi pecahan/desimal terlebih dahulu agar mudah dihitung: 15% × 400 = (15/100) × 400 = 60, dan 25% × 120 = (1/4) × 120 = 30. Jumlahkan keduanya: 60 + 30 = 90.",
  },
  {
    match: /Nilai dari 64\^\(2\/3\) \+ 27\^\(1\/3\)/,
    explanation:
      "Gunakan aturan pangkat pecahan a^(m/n) = (ⁿ√a)^m dan sifat eksponen (a^k)^(m/n) = a^(k·m/n). Ubah 64 = 4³ dan 27 = 3³ sehingga pangkat penyebut 3 saling menghilangkan: 64^(2/3) = (4³)^(2/3) = 4² = 16, dan 27^(1/3) = (3³)^(1/3) = 3¹ = 3. Totalnya 16 + 3 = 19.",
  },
  {
    match: /Nilai dari 85² - 15²/,
    explanation:
      "Gunakan identitas aljabar selisih dua kuadrat: a² - b² = (a + b)(a - b), sehingga tidak perlu menghitung kuadrat satu per satu. Substitusi a = 85 dan b = 15 menghasilkan (85 + 15)(85 - 15) = 100 × 70 = 7.000.",
  },
  {
    match: /Jika 3\/5 dari suatu bilangan adalah 45/,
    explanation:
      "Misalkan bilangan tersebut N, sehingga persamaannya (3/5) × N = 45. Untuk mencari N, kalikan 45 dengan kebalikan pecahan yaitu 5/3: N = 45 × (5/3) = 75. Selanjutnya hitung 2/3 dari N: (2/3) × 75 = 50.",
  },
  {
    match: /Hasil dari 0,375 × 64 \+ 0,125 × 32/,
    explanation:
      "Gunakan trik konversi desimal istimewa perdelapan menjadi pecahan biasa: 1/8 = 0,125 dan 3/8 = 0,375. Dengan substitusi pecahan, perhitungan menjadi jauh lebih cepat: (3/8 × 64) + (1/8 × 32) = (3 × 8) + (1 × 4) = 24 + 4 = 28.",
  },
  {
    match: /Sebuah mobil menempuh jarak kota A ke kota B sejauh 240 km/,
    explanation:
      "Gunakan rumus dasar kecepatan-jarak-waktu: t = s / v (waktu = jarak / kecepatan). Waktu tempuh berkendara = 240 km / 60 km/jam = 4 jam. Tambahkan waktu istirahat 30 menit menjadi 4 jam 30 menit, sehingga tiba pukul 07.30 + 04.30 = 12.00 WIB.",
  },
  {
    match: /Harga sebuah printer setelah mendapat diskon 20%/,
    explanation:
      "Rumus harga setelah diskon: Harga Bayar = (100% - %Diskon) × Harga Awal. Karena diskon 20%, harga Rp1.600.000 mewakili 80% (0,8) dari harga awal. Maka Harga Awal = 1.600.000 / 0,8 = Rp2.000.000.",
  },
  {
    match: /Pekerjaan mengetik arsip dapat diselesaikan oleh Ani sendiri dalam 6 jam/,
    explanation:
      "Gunakan rumus laju kerja gabungan (kecepatan berbanding terbalik dengan waktu): 1/t_total = 1/t₁ + 1/t₂. Dalam 1 jam, Ani menyelesaikan 1/6 bagian dan Budi 1/3 bagian. Maka 1/t = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2, sehingga t = 2 jam.",
  },
  {
    match: /Sebuah kotak berisi 4 bola merah dan 6 bola biru/,
    explanation:
      "Gunakan rumus peluang klasik P(A) = n(A) / n(S), dengan n(A) = banyaknya kejadian diharapkan (4 bola merah) dan n(S) = total ruang sampel (4 + 6 = 10 bola). Jadi P = 4 / 10 = 0,4.",
  },
  {
    match: /Sebuah panah menunjuk ke arah Timur \(90°\)/,
    explanation:
      "Gunakan konvensi arah mata angin 360° (Utara = 0°, Timur = 90°, Selatan = 180°, Barat = 270°; putar searah jarum jam = +, berlawanan = -). Posisi sudut akhir: 90° - 90° + 180° - 45° = 135°, yang tepat berada di antara Timur (90°) dan Selatan (180°), yaitu Tenggara.",
  },
  {
    match: /Perhatikan gambar persegi dan lingkaran di bawah ini/,
    explanation:
      "Gunakan rumus luas persegi L = s² untuk mencari panjang sisi: s = √64 = 8 cm. Karena lingkaran menyinggung keempat sisi persegi, diameter lingkaran sama dengan sisi persegi (d = 8 cm). Dengan rumus keliling lingkaran K = π × d, diperoleh K = 8π cm.",
  },
  {
    match: /Perhatikan gambar bangun ruang di bawah ini dan tentukan volume ruang yang tersisa/,
    explanation:
      "Gunakan rumus volume kubus V = s³ dan volume prisma segitiga V = Luas alas × tinggi = (1/2 × a × t_alas) × t_prisma. Volume 3 kubus kosong = 3 × 2³ = 24 cm³, sedangkan volume prisma B = (1/2 × 2 × 2) × 2 = 4 cm³. Jadi ruang tersisa = 24 - 4 = 20 cm³.",
  },
  {
    match: /Perhatikan gambar potongan-potongan bola di dalam kubus/,
    explanation:
      "Sebuah kubus memiliki tepat 8 titik sudut, dan tiap sudut kubus memotong ruang bola sebesar 1/8 bagian (karena 3 bidang sisi kubus berpotongan tegak lurus membentuk oktan ruang). Jika ke-8 potongan digabungkan: 8 × (1/8) = 1 bola utuh.",
  },
];

function enrichExplanation(q: {
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctOption?: string | null;
  explanation: string;
}): string {
  // 1. Check exact overrides first
  for (const ov of SIM_EXP_OVERRIDES) {
    if (ov.match.test(q.questionText)) {
      return ov.explanation;
    }
  }

  let exp = (q.explanation || "").trim();

  // 2. Enrich curriculum.json template patterns
  // Pattern A: a² - b² = ...
  const diffSqMatch = q.questionText.match(/Nilai dari (\d+)²\s*-\s*(\d+)²/);
  if (diffSqMatch && exp.startsWith("(")) {
    const a = Number(diffSqMatch[1]);
    const b = Number(diffSqMatch[2]);
    return `Gunakan identitas aljabar selisih dua kuadrat: a² - b² = (a + b)(a - b). Dengan mensubstitusi a = ${a} dan b = ${b}, diperoleh (${a} + ${b})(${a} - ${b}) = ${a + b} × ${a - b} = ${(a + b) * (a - b)}.`;
  }

  // Pattern B: P% × N
  const pctMatch = q.questionText.match(/Hasil dari (\d+)%\s*[×x]\s*(\d+)/);
  if (pctMatch && exp.length < 60) {
    const p = Number(pctMatch[1]);
    const n = Number(pctMatch[2]);
    return `Persen berarti per seratus (p% = p/100). Ubah ${p}% menjadi pecahan ${p}/100 lalu kalikan dengan ${n}: (${p}/100) × ${n} = ${(p * n) / 100}.`;
  }

  // Pattern C: 25% dari suatu bilangan adalah 45, maka 40%...
  if (/jika 25% dari suatu bilangan adalah 45, maka 40%/.test(q.questionText)) {
    return `Misalkan bilangan tersebut N. Karena 25% = 25/100 = 1/4, maka (1/4) × N = 45 sehingga N = 45 × 4 = 180. Setelah nilai N ditemukan, hitung 40% × 180 = (40/100) × 180 = 72.`;
  }

  // Pattern D: Barisan aritmetika
  const arithMatch = exp.match(/^Barisan aritmetika dengan beda \+(\d+), sehingga (\d+) \+ (\d+) = (\d+)\.?$/);
  if (arithMatch) {
    const [, diff, prev, , ans] = arithMatch;
    return `Pada barisan aritmetika, selisih atau beda (b = Uₙ - Uₙ₋₁) antar dua suku berurutan selalu tetap. Karena setiap suku bertambah b = +${diff}, maka suku berikutnya adalah ${prev} + ${diff} = ${ans}.`;
  }

  // Pattern E: Logic deduction template with hardcoded 'opsi A'
  if (/Penarikan kesimpulan deduktif yang sah sesuai kaidah .* terdapat pada opsi [A-E]\.?/i.test(exp)) {
    const correctText =
      q.correctOption === "A"
        ? q.optionA
        : q.correctOption === "B"
          ? q.optionB
          : q.correctOption === "C"
            ? q.optionC
            : q.correctOption === "D"
              ? q.optionD
              : q.optionE;
    return `Dalam silogisme deduktif, kesimpulan yang sah harus diturunkan mutlak dari premis (aturan: jika 'Semua A adalah B' dan 'Sebagian A adalah C', maka pasti 'Sebagian C adalah B'). Pengecoh lain keliru karena mengafirmasi konsekuen (membalik implikasi p → q menjadi q → p) atau menyamaratakan 'sebagian' menjadi 'semua'. Jadi kesimpulan sah adalah: "${correctText}".`;
  }

  // Pattern F: Analogy "Regulasi dibuat untuk menghasilkan kepatuhan..."
  if (exp === "Regulasi dibuat untuk menghasilkan kepatuhan, sebagaimana instruksi diberikan untuk menghasilkan pelaksanaan.") {
    return `Gunakan metode jembatan kalimat untuk mencari hubungan makna kata yang sejajar (Pola 'Alat/Aturan : Tujuan'). Regulasi diterbitkan untuk menciptakan kepatuhan, sebagaimana instruksi diberikan agar menghasilkan pelaksanaan.`;
  }

  // Pattern G: Odd one out "Demokrasi, Monarki, Republik..."
  if (exp === "Demokrasi, Monarki, Republik, dan Oligarki adalah bentuk pemerintahan/sistem kekuasaan, sedangkan Konstitusi adalah hukum dasar.") {
    return `Dalam tes pengelompokan kata (klasifikasi), cari kesamaan kategori dari empat kata dan temukan satu kata yang berbeda jenisnya. Demokrasi, Monarki, Republik, dan Oligarki adalah bentuk sistem pemerintahan/kekuasaan, sedangkan Konstitusi adalah undang-undang/hukum dasar negara.`;
  }

  // Pattern H: Short TWK templates (< 130 chars)
  if (exp.startsWith("Pada sub-bab ") && exp.length < 150) {
    return `${exp} Sebaliknya, tindakan mengutamakan kepentingan pribadi/golongan, menunda pelayanan, atau bersikap diskriminatif bertentangan dengan nilai dasar ASN BerAKHLAK dan kode etik birokrasi.`;
  }
  if (exp.startsWith("Pancasila dan UUD 1945 merupakan pedoman konstitusional utama") && exp.length < 130) {
    return `${exp} Setiap kebijakan dan perilaku penyelenggara negara wajib berlandaskan norma konstitusional tersebut, bukan atas dasar kepentingan sesaat, kesewenang-wenangan, atau fanatisme sempit.`;
  }
  if (exp.startsWith("Disinformasi, intoleransi, dan rendahnya kepatuhan hukum") && exp.length < 130) {
    return `${exp} Tantangan tersebut menggerus persatuan nasional dan kepercayaan publik sehingga harus dihadapi melalui literasi digital, penegakan hukum yang adil, serta penguatan wawasan kebangsaan.`;
  }
  if (exp.startsWith("Netralitas, integritas, dan pelayanan publik yang adil") && exp.length < 130) {
    return `${exp} Sikap profesional dan tidak memihak memastikan seluruh warga memperoleh layanan yang setara sesuai asas pemerintahan yang baik (good governance).`;
  }
  if (exp.startsWith("Keseimbangan hak dan kewajiban dalam bingkai NKRI") && exp.length < 130) {
    return `${exp} Warga negara dan ASN tidak hanya menuntut pemenuhan hak, tetapi juga wajib mendahulukan tanggung jawab hukum, etika sosial, dan keutuhan NKRI.`;
  }

  // Pattern I: TKP short explanations -> ensure clear rationale
  if (/^Opsi [A-E] \((?:Skor )?5\) /.test(exp) && exp.length < 115) {
    const core = exp.replace(/^Opsi [A-E] \((?:Skor )?5\)\s*/, "");
    const cleanCore = core.charAt(0).toUpperCase() + core.slice(1);
    return `${exp.replace(/\.$/, "")}, serta menjadi langkah paling solutif, proaktif, dan sesuai kode etik ASN BerAKHLAK dibanding opsi lain yang bersifat pasif, menghindar, atau melanggar prosedur.`;
  }

  return exp;
}

function shuffleQuestionOptions<
  T extends {
    questionText: string;
    imageUrl?: string | null;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    optionE: string;
    correctOption?: string | null;
    optionScores?: Record<string, number> | unknown;
    explanation: string;
  }
>(q: T, targetKey: Letter, rng: () => number): T {
  // Never shuffle questions with an image (baked-in labels A-E)
  if (q.imageUrl) {
    return q;
  }

  const oldOptions: Record<Letter, string> = {
    A: q.optionA,
    B: q.optionB,
    C: q.optionC,
    D: q.optionD,
    E: q.optionE,
  };

  // Identify the "best" source letter (correctOption or max TKP score letter)
  let bestOldKey: Letter = "A";
  const scores = (q.optionScores ?? null) as Record<string, number> | null;
  if (q.correctOption && LETTERS.includes(q.correctOption as Letter)) {
    bestOldKey = q.correctOption as Letter;
  } else if (scores) {
    let maxScore = -1;
    for (const L of LETTERS) {
      if ((scores[L] ?? 0) > maxScore) {
        maxScore = scores[L] ?? 0;
        bestOldKey = L;
      }
    }
  }

  // Build permutation: bestOldKey -> targetKey; remaining 4 old keys shuffled into remaining 4 new keys
  const remainingOld = LETTERS.filter((l) => l !== bestOldKey);
  const remainingNew = LETTERS.filter((l) => l !== targetKey);
  for (let i = remainingOld.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [remainingOld[i], remainingOld[j]] = [remainingOld[j], remainingOld[i]];
  }

  const newToOld: Record<Letter, Letter> = {
    A: "A",
    B: "B",
    C: "C",
    D: "D",
    E: "E",
  };
  newToOld[targetKey] = bestOldKey;
  for (let i = 0; i < remainingNew.length; i++) {
    newToOld[remainingNew[i]] = remainingOld[i];
  }

  const next: T = {
    ...q,
    optionA: oldOptions[newToOld.A],
    optionB: oldOptions[newToOld.B],
    optionC: oldOptions[newToOld.C],
    optionD: oldOptions[newToOld.D],
    optionE: oldOptions[newToOld.E],
  };

  if (q.correctOption) {
    next.correctOption = targetKey;
  }
  if (scores) {
    const newScores: Record<string, number> = {};
    for (const newL of LETTERS) {
      newScores[newL] = scores[newToOld[newL]];
    }
    next.optionScores = newScores;
  }

  // Sync any "Opsi X (5)" or "Opsi X (Skor 5)" mention in explanation to the new targetKey
  next.explanation = q.explanation
    .replace(/\bOpsi\s+[A-E]\s*\(5\)/g, `Opsi ${targetKey} (5)`)
    .replace(/\bOpsi\s+[A-E]\s*\(Skor 5\)/g, `Opsi ${targetKey} (Skor 5)`);

  return next;
}

function processQuestionList<
  T extends {
    questionText: string;
    imageUrl?: string | null;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    optionE: string;
    correctOption?: string | null;
    optionScores?: Record<string, number> | unknown;
    explanation: string;
  }
>(list: T[], seed: number): T[] {
  const rng = mulberry32(seed);
  const nonImageIndices = list
    .map((q, idx) => (!q.imageUrl ? idx : -1))
    .filter((idx) => idx >= 0);
  const targets = buildBalancedTargets(nonImageIndices.length, seed + 17);

  let tPtr = 0;
  return list.map((q) => {
    const enriched = {
      ...q,
      explanation: enrichExplanation(q),
    };
    if (enriched.imageUrl) return enriched;
    const targetKey = targets[tPtr++];
    return shuffleQuestionOptions(enriched, targetKey, rng);
  });
}

function formatSeedFile(
  importLine: string,
  exportName: string,
  typeName: string,
  items: SeedSimulationQuestion[]
): string {
  return `${importLine}\n\nexport const ${exportName}: ${typeName}[] = ${JSON.stringify(
    items,
    null,
    2
  )};\n`;
}

async function main() {
  // 1. Upgrade TWK, TIU, TKP simulation banks & figural image explanations
  const newTwk = processQuestionList(TWK_QUESTIONS, 202601);
  const newTiu = processQuestionList(TIU_QUESTIONS, 202602);
  const newTkp = processQuestionList(TKP_QUESTIONS, 202603);
  const newFigural = FIGURAL_IMAGE_QUESTIONS.map((q) => ({
    ...q,
    explanation: enrichExplanation(q),
  })) as SeedImageQuestion[];

  fs.writeFileSync(
    path.join(process.cwd(), "prisma/seed-data/questions-twk.ts"),
    `import { SkdCategory } from "@prisma/client";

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

export const TWK_QUESTIONS: SeedSimulationQuestion[] = ${JSON.stringify(newTwk, null, 2)};\n`,
    "utf8"
  );

  fs.writeFileSync(
    path.join(process.cwd(), "prisma/seed-data/questions-tiu.ts"),
    formatSeedFile(
      'import { SeedSimulationQuestion } from "./questions-twk";',
      "TIU_QUESTIONS",
      "SeedSimulationQuestion",
      newTiu
    ),
    "utf8"
  );

  fs.writeFileSync(
    path.join(process.cwd(), "prisma/seed-data/questions-tkp.ts"),
    formatSeedFile(
      'import { SeedSimulationQuestion } from "./questions-twk";',
      "TKP_QUESTIONS",
      "SeedSimulationQuestion",
      newTkp
    ),
    "utf8"
  );

  fs.writeFileSync(
    path.join(process.cwd(), "prisma/seed-data/questions-figural-images.ts"),
    `import { SeedSimulationQuestion } from "./questions-twk";

export interface SeedImageQuestion extends SeedSimulationQuestion {
  imageUrl: string;
}

export const FIGURAL_IMAGE_QUESTIONS: SeedImageQuestion[] = ${JSON.stringify(newFigural, null, 2)};\n`,
    "utf8"
  );

  // Print distribution stats for Simulation banks
  const countKeys = (arr: SeedSimulationQuestion[]) => {
    const d: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    for (const q of arr) {
      if (q.correctOption) d[q.correctOption]++;
      else if (q.optionScores) {
        const best = LETTERS.find((l) => q.optionScores![l] === 5);
        if (best) d[best]++;
      }
    }
    return d;
  };
  console.log("TWK_QUESTIONS key dist:", countKeys(newTwk));
  console.log("TIU_QUESTIONS key dist:", countKeys(newTiu));
  console.log("TKP_QUESTIONS score-5 dist:", countKeys(newTkp));

  // 2. Upgrade curriculum.json
  const curPath = path.join(process.cwd(), "prisma/seed-data/curriculum.json");
  const curriculum = JSON.parse(fs.readFileSync(curPath, "utf8")) as Array<{
    slug: string;
    title: string;
    category: SkdCategory;
    exampleQuestions: Array<{
      questionText: string;
      imageUrl?: string | null;
      optionA: string;
      optionB: string;
      optionC: string;
      optionD: string;
      optionE: string;
      correctOption?: string | null;
      optionScores?: Record<string, number> | null;
      explanation: string;
      order: number;
    }>;
  }>;

  const exKeyDist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  const tkpKeyDist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };

  for (let mIdx = 0; mIdx < curriculum.length; mIdx++) {
    const mod = curriculum[mIdx];
    mod.exampleQuestions = processQuestionList(
      mod.exampleQuestions,
      300000 + mIdx * 97
    );
    for (const q of mod.exampleQuestions) {
      if (mod.category !== "TKP" && q.correctOption) {
        exKeyDist[q.correctOption]++;
      } else if (mod.category === "TKP" && q.optionScores) {
        const best = LETTERS.find((l) => q.optionScores![l] === 5);
        if (best) tkpKeyDist[best]++;
      }
    }
  }

  fs.writeFileSync(curPath, JSON.stringify(curriculum, null, 2), "utf8");
  console.log("ExampleQuestion non-TKP key dist:", exKeyDist);
  console.log("ExampleQuestion TKP score-5 dist:", tkpKeyDist);

  // 3. Sync ExampleQuestion in Neon DB using fast jsonb_to_recordset (by moduleId + 1-based order)
  console.log("Syncing ExampleQuestions to Neon DB...");
  const dbModules = await prisma.module.findMany({ select: { id: true, slug: true } });
  const slugToId = new Map(dbModules.map((m) => [m.slug, m.id]));

  const exRows: Array<{
    moduleId: string;
    order: number;
    questionText: string;
    imageUrl: string | null;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    optionE: string;
    correctOption: string | null;
    optionScores: Record<string, number> | null;
    explanation: string;
  }> = [];

  for (const mod of curriculum) {
    const modId = slugToId.get(mod.slug);
    if (!modId) continue;
    mod.exampleQuestions.forEach((q, idx) => {
      exRows.push({
        moduleId: modId,
        order: idx + 1,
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
      });
    });
  }

  for (let i = 0; i < exRows.length; i += 500) {
    const chunk = exRows.slice(i, i + 500);
    await prisma.$executeRawUnsafe(
      `UPDATE "ExampleQuestion" AS eq
       SET "questionText" = v."questionText",
           "imageUrl" = v."imageUrl",
           "optionA" = v."optionA",
           "optionB" = v."optionB",
           "optionC" = v."optionC",
           "optionD" = v."optionD",
           "optionE" = v."optionE",
           "correctOption" = v."correctOption",
           "optionScores" = v."optionScores",
           "explanation" = v."explanation"
       FROM jsonb_to_recordset($1::jsonb) AS v(
         "moduleId" text,
         "order" int,
         "questionText" text,
         "imageUrl" text,
         "optionA" text,
         "optionB" text,
         "optionC" text,
         "optionD" text,
         "optionE" text,
         "correctOption" text,
         "optionScores" jsonb,
         "explanation" text
       )
       WHERE eq."moduleId" = v."moduleId" AND eq."order" = v."order"`,
      JSON.stringify(chunk)
    );
  }
  console.log("Synced ExampleQuestions count:", exRows.length);

  // 4. Sync SimulationQuestions in Neon DB (mapping directly from updated arrays)
  console.log("Syncing SimulationQuestions to Neon DB...");
  const simMap: Record<string, SeedSimulationQuestion[]> = {
    "simulasi-cat-skd-resmi-paket-1": [...newTwk, ...newTiu, ...newTkp],
    "simulasi-cat-mini-twk-kebangsaan": [...newTwk],
    "simulasi-cat-mini-tiu-intelegensia": [...newTiu],
    "simulasi-cat-mini-tkp-karakteristik": [...newTkp],
    "simulasi-cat-campuran-hots-30": [
      ...newTwk.slice(0, 10),
      ...newTiu.slice(10, 20),
      ...newTkp.slice(0, 10),
    ],
    "simulasi-cat-evaluasi-kilat-15": [
      ...newTwk.slice(20, 25),
      ...newTiu.slice(25, 30),
      ...newTkp.slice(30, 35),
    ],
    "latihan-bebas-skd-lengkap-tanpa-waktu": [...newTwk, ...newTiu, ...newTkp],
    "latihan-bebas-twk-tanpa-waktu": [...newTwk],
    "latihan-bebas-tiu-tanpa-waktu": [...newTiu],
    "latihan-bebas-tkp-tanpa-waktu": [...newTkp],
    "latihan-bebas-campuran-hots-tanpa-waktu": [
      ...newTwk.slice(10, 20),
      ...newTiu.slice(15, 25),
      ...newTkp.slice(15, 25),
    ],
    "simulasi-cat-figural-gambar-25m": [...newFigural],
    "latihan-bebas-figural-gambar-tanpa-waktu": [...newFigural],
  };

  const dbSims = await prisma.simulation.findMany({ select: { id: true, slug: true } });
  let simUpdated = 0;
  for (const sim of dbSims) {
    const qList = simMap[sim.slug];
    if (!qList) continue;
    await prisma.$transaction(
      qList.map((q, idx) =>
        prisma.simulationQuestion.updateMany({
          where: { simulationId: sim.id, order: idx + 1 },
          data: {
            optionA: q.optionA,
            optionB: q.optionB,
            optionC: q.optionC,
            optionD: q.optionD,
            optionE: q.optionE,
            correctOption: q.correctOption ?? null,
            optionScores: q.optionScores ?? undefined,
            explanation: q.explanation,
          },
        })
      )
    );
    simUpdated += qList.length;
  }
  console.log("Synced SimulationQuestions count:", simUpdated);
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
