import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

function normKey(s) {
  return (s || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 80);
}

function isCleanQuestion(q) {
  const txt = (q.questionText || "").trim();
  if (txt.length < 18) return false;
  if (!q.correctOption || !"ABCDE".includes(q.correctOption)) return false;
  if (!q.explanation || q.explanation.trim().length < 20) return false;
  const opts = [q.optionA, q.optionB, q.optionC, q.optionD, q.optionE];
  if (opts.some((o) => !o || o.trim().length < 1)) return false;
  if (/[\ufffd]|-f-|\.{4,}\s*$|^\s*[+=×÷]/.test(txt)) return false;
  if (txt.includes("Berikut beberapa") || txt.includes("Tabel berikut merupakan")) {
    // avoid referencing missing images unless it's an image question
    if (!q.imageUrl) return false;
  }
  return true;
}

const FOKUS_BAB_SPECS = [
  {
    slug: "cpns-fokus-bab-twk-pancasila",
    title: "Simulasi CAT Fokus Bab TWK — Pancasila",
    description:
      "Latihan CAT terfokus khusus Bab Pancasila (pengertian, sejarah, kedudukan, sistem nilai, ideologi, dan pengamalan sila-sila Pancasila).",
    category: "TWK",
    subCategory: "Pancasila",
    moduleSlug: "twk-pancasila",
    targetCount: 20,
    durationMinutes: 20,
    pgTwk: 45,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-uud-1945",
    title: "Simulasi CAT Fokus Bab TWK — UUD 1945 & Konstitusi",
    description:
      "Latihan CAT terfokus khusus Bab UUD 1945 & Konstitusi (amandemen, lembaga negara, hak konstitusional, dan sejarah konstitusi Indonesia).",
    category: "TWK",
    subCategory: "Undang-Undang Dasar 1945 & Konstitusi",
    moduleSlug: "twk-uud-1945",
    targetCount: 20,
    durationMinutes: 20,
    pgTwk: 45,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-nkri",
    title: "Simulasi CAT Fokus Bab TWK — NKRI",
    description:
      "Latihan CAT terfokus khusus Bab Negara Kesatuan Republik Indonesia (sejarah kolonial, proklamasi, orde baru, reformasi, dan tata negara).",
    category: "TWK",
    subCategory: "Negara Kesatuan Republik Indonesia (NKRI)",
    moduleSlug: "twk-nkri",
    targetCount: 20,
    durationMinutes: 20,
    pgTwk: 45,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-bhinneka-tunggal-ika",
    title: "Simulasi CAT Fokus Bab TWK — Bhinneka Tunggal Ika",
    description:
      "Latihan CAT terfokus khusus Bab Bhinneka Tunggal Ika (keberagaman suku/budaya, toleransi, dan ancaman disintegrasi bangsa).",
    category: "TWK",
    subCategory: "Bhinneka Tunggal Ika",
    moduleSlug: "twk-bhinneka-tunggal-ika",
    targetCount: 20,
    durationMinutes: 20,
    pgTwk: 45,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-demokrasi",
    title: "Simulasi CAT Fokus Bab TWK — Demokrasi Indonesia",
    description:
      "Latihan CAT terfokus khusus Bab Demokrasi Indonesia (prinsip kedaulatan rakyat, pemilu, dan perkembangan demokrasi Pancasila).",
    category: "TWK",
    subCategory: "Demokrasi Indonesia",
    moduleSlug: "twk-demokrasi-indonesia",
    targetCount: 15,
    durationMinutes: 15,
    pgTwk: 35,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-ham",
    title: "Simulasi CAT Fokus Bab TWK — Hak Asasi Manusia (HAM)",
    description:
      "Latihan CAT terfokus khusus Bab Hak Asasi Manusia (instrumen HAM nasional/internasional, UU HAM, dan penegakan HAM di Indonesia).",
    category: "TWK",
    subCategory: "Hak Asasi Manusia (HAM)",
    moduleSlug: "twk-ham",
    targetCount: 15,
    durationMinutes: 15,
    pgTwk: 35,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-geopolitik",
    title: "Simulasi CAT Fokus Bab TWK — Geopolitik Indonesia",
    description:
      "Latihan CAT terfokus khusus Bab Geopolitik Indonesia (Wawasan Nusantara, batas wilayah, ZEE, dan ketahanan nasional).",
    category: "TWK",
    subCategory: "Geopolitik Indonesia",
    moduleSlug: "twk-geopolitik-indonesia",
    targetCount: 15,
    durationMinutes: 15,
    pgTwk: 35,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-sejarah",
    title: "Simulasi CAT Fokus Bab TWK — Peristiwa Sejarah",
    description:
      "Latihan CAT terfokus khusus Bab Peristiwa Sejarah Penting di Indonesia dan Dunia (pergerakan nasional hingga hubungan internasional).",
    category: "TWK",
    subCategory: "Peristiwa Sejarah Penting di Indonesia dan Dunia",
    moduleSlug: "twk-peristiwa-sejarah",
    targetCount: 20,
    durationMinutes: 20,
    pgTwk: 45,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-nasionalisme",
    title: "Simulasi CAT Fokus Bab TWK — Nasionalisme",
    description:
      "Latihan CAT terfokus khusus Bab Nasionalisme (semangat kebangsaan, sumpah pemuda, peran tokoh, dan implementasi rasa cinta tanah air).",
    category: "TWK",
    subCategory: "Nasionalisme",
    moduleSlug: "twk-nasionalisme",
    targetCount: 20,
    durationMinutes: 20,
    pgTwk: 45,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-integritas",
    title: "Simulasi CAT Fokus Bab TWK — Integritas Nasional",
    description:
      "Latihan CAT terfokus khusus Bab Integritas Nasional (nilai antikorupsi KPK, etika ASN, dan kejujuran dalam pelayanan publik).",
    category: "TWK",
    subCategory: "Integritas Nasional",
    moduleSlug: "twk-integritas-nasional",
    targetCount: 20,
    durationMinutes: 20,
    pgTwk: 45,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-bela-negara",
    title: "Simulasi CAT Fokus Bab TWK — Bela Negara",
    description:
      "Latihan CAT terfokus khusus Bab Bela Negara (ancaman militer/nirmiliter, Sishankamrata, dan wujud partisipasi warga negara).",
    category: "TWK",
    subCategory: "Bela Negara",
    moduleSlug: "twk-bela-negara",
    targetCount: 20,
    durationMinutes: 20,
    pgTwk: 45,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-twk-bahasa-indonesia",
    title: "Simulasi CAT Fokus Bab TWK — Bahasa Indonesia",
    description:
      "Latihan CAT terfokus khusus Bab Bahasa Indonesia (PUEBI/EYD, kalimat efektif, ide pokok paragraf, dan penalaran wacana baku).",
    category: "TWK",
    subCategory: "Bahasa Indonesia",
    moduleSlug: "twk-bahasa-indonesia",
    targetCount: 20,
    durationMinutes: 20,
    pgTwk: 45,
    pgTiu: 0,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-tiu-numerikal",
    title: "Simulasi CAT Fokus Bab TIU — Penalaran Numerikal & Deret",
    description:
      "Latihan CAT terfokus khusus Bab Penalaran Numerikal & Deret (deret angka, huruf, berhitung cepat, aljabar, geometri, dan soal cerita).",
    category: "TIU",
    subCategory: "Penalaran Numerikal & Deret",
    moduleSlug: "tiu-penalaran-numerikal",
    targetCount: 25,
    durationMinutes: 30,
    pgTwk: 0,
    pgTiu: 60,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-tiu-logis",
    title: "Simulasi CAT Fokus Bab TIU — Penalaran Logis",
    description:
      "Latihan CAT terfokus khusus Bab Penalaran Logis (silogisme, kuantor semua/sebagian, ekuivalensi implikasi, dan penarikan kesimpulan).",
    category: "TIU",
    subCategory: "Penalaran Logis (Logika Deduksi)",
    moduleSlug: "tiu-penalaran-logis",
    targetCount: 20,
    durationMinutes: 25,
    pgTwk: 0,
    pgTiu: 50,
    pgTkp: 0,
  },
  {
    slug: "cpns-fokus-bab-tiu-analitis",
    title: "Simulasi CAT Fokus Bab TIU — Penalaran Analitis",
    description:
      "Latihan CAT terfokus khusus Bab Penalaran Analitis (urutan kualitas/kuantitas, posisi duduk, jadwal, dan logika implikasi bersyarat).",
    category: "TIU",
    subCategory: "Penalaran Analitis (Logika Analisis)",
    moduleSlug: "tiu-penalaran-analitis",
    targetCount: 20,
    durationMinutes: 25,
    pgTwk: 0,
    pgTiu: 50,
    pgTkp: 0,
  },
];

const PBJP_BACKFILL = [
  { slug: "pbjp-paket-modul-1-scm", subCategory: "Manajemen Rantai Pasok" },
  { slug: "pbjp-pusatdiklat-mrp", subCategory: "Manajemen Rantai Pasok" },
  { slug: "pbjp-paket-modul-2-pengantar", subCategory: "Pengantar PBJP" },
  { slug: "pbjp-rekap-tes-modul-2-pengantar-15-soal", subCategory: "Pengantar PBJP" },
  { slug: "pbjp-cheatsheet-modul-2-batas-persen-nominal-30-soal", subCategory: "Pengantar PBJP" },
  { slug: "pbjp-pusatdiklat-pengantar", subCategory: "Pengantar PBJP" },
  { slug: "pbjp-paket-modul-3-perencanaan", subCategory: "Perencanaan PBJP" },
  { slug: "pbjp-pusatdiklat-perencanaan", subCategory: "Perencanaan PBJP" },
  { slug: "pbjp-paket-modul-4-pemilihan", subCategory: "Pemilihan Penyedia" },
  { slug: "pbjp-pusatdiklat-pemilihan", subCategory: "Pemilihan Penyedia" },
  { slug: "pbjp-paket-modul-5-kontrak", subCategory: "Pengelolaan Kontrak" },
  { slug: "pbjp-pusatdiklat-kontrak", subCategory: "Pengelolaan Kontrak" },
  { slug: "pbjp-paket-modul-6-swakelola", subCategory: "Swakelola" },
  { slug: "pbjp-pusatdiklat-swakelola", subCategory: "Swakelola" },
];

async function main() {
  const bank = JSON.parse(
    fs.readFileSync(path.resolve("src/lib/pdf-question-bank.json"), "utf8")
  );

  // Build clean pool per subCategory + keep a set of questions used across our new focused packages
  const usedInFocused = new Set();

  for (const spec of FOKUS_BAB_SPECS) {
    const existingSim = await prisma.simulation.findUnique({
      where: { slug: spec.slug },
      include: { _count: { select: { questions: true } } },
    });
    if (existingSim && existingSim._count.questions >= spec.targetCount) {
      console.log(`Skip already seeded: ${spec.slug} (${existingSim._count.questions}q)`);
      continue;
    }

    const pool = bank.filter(
      (q) =>
        q.category === spec.category &&
        q.subCategory === spec.subCategory &&
        isCleanQuestion(q)
    );

    const picked = [];
    const localSeen = new Set();
    for (const q of pool) {
      const k = normKey(q.questionText);
      if (localSeen.has(k) || usedInFocused.has(k)) continue;
      localSeen.add(k);
      usedInFocused.add(k);
      picked.push({
        category: q.category,
        subCategory: spec.subCategory,
        subSubCategory: q.subSubCategory ?? null,
        questionText: q.questionText,
        imageUrl: null,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        optionE: q.optionE,
        correctOption: q.correctOption,
        optionScores: null,
        explanation: q.explanation,
      });
      if (picked.length >= spec.targetCount) break;
    }

    // If bank had < targetCount (e.g. Demokrasi/Geopolitik have 13 clean bank items), top up from parent+child ExampleQuestions of that module cleanly
    if (picked.length < spec.targetCount) {
      const modQuestions = await prisma.exampleQuestion.findMany({
        where: {
          module: {
            OR: [{ slug: spec.moduleSlug }, { parent: { slug: spec.moduleSlug } }],
          },
        },
        orderBy: { order: "asc" },
      });
      for (const mq of modQuestions) {
        const k = normKey(mq.questionText);
        if (localSeen.has(k)) continue;
        if (!mq.correctOption || !mq.explanation) continue;
        localSeen.add(k);
        picked.push({
          category: spec.category,
          subCategory: spec.subCategory,
          subSubCategory: mq.subSubCategory ?? null,
          questionText: mq.questionText,
          imageUrl: mq.imageUrl ?? null,
          optionA: mq.optionA,
          optionB: mq.optionB,
          optionC: mq.optionC,
          optionD: mq.optionD,
          optionE: mq.optionE,
          correctOption: mq.correctOption,
          optionScores: null,
          explanation: mq.explanation,
        });
        if (picked.length >= spec.targetCount) break;
      }
    }

    if (picked.length < 10) {
      throw new Error(`Not enough clean questions for ${spec.slug}: got ${picked.length}`);
    }

    const sim = await prisma.simulation.upsert({
      where: { slug: spec.slug },
      update: {
        title: `${spec.title} (${picked.length} Soal)`,
        description: spec.description,
        program: "CPNS",
        durationMinutes: spec.durationMinutes,
        isPublished: true,
        isOfficialFormat: false,
        passingGradeTwk: spec.pgTwk,
        passingGradeTiu: spec.pgTiu,
        passingGradeTkp: spec.pgTkp,
        passingGradeTotal: null,
      },
      create: {
        slug: spec.slug,
        title: `${spec.title} (${picked.length} Soal)`,
        description: spec.description,
        program: "CPNS",
        durationMinutes: spec.durationMinutes,
        isPublished: true,
        isOfficialFormat: false,
        passingGradeTwk: spec.pgTwk,
        passingGradeTiu: spec.pgTiu,
        passingGradeTkp: spec.pgTkp,
        passingGradeTotal: null,
      },
    });

    await prisma.$transaction(async (tx) => {
      await tx.simulationQuestion.deleteMany({ where: { simulationId: sim.id } });
      await tx.simulationQuestion.createMany({
        data: picked.map((q, idx) => ({
          simulationId: sim.id,
          category: q.category,
          subCategory: q.subCategory,
          subSubCategory: q.subSubCategory,
          questionText: q.questionText,
          imageUrl: q.imageUrl,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
          optionE: q.optionE,
          correctOption: q.correctOption,
          explanation: q.explanation,
          order: idx + 1,
        })),
      });
    });

    console.log(`Seeded ${spec.slug} -> ${picked.length} questions`);
  }

  // Backfill subCategory on focused PBJP simulation packages where currently null
  let backfilled = 0;
  for (const pb of PBJP_BACKFILL) {
    const res = await prisma.simulationQuestion.updateMany({
      where: {
        simulation: { slug: pb.slug },
        subCategory: null,
      },
      data: { subCategory: pb.subCategory },
    });
    backfilled += res.count;
  }

  const totalSims = await prisma.simulation.count();
  console.log(`PBJP backfilled questions: ${backfilled}. Total simulations in DB: ${totalSims}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
