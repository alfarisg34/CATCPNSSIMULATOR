import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

function loadData(rel) {
  return JSON.parse(fs.readFileSync(path.resolve(rel), "utf8"));
}

async function upsertSimulation(spec, questions) {
  const sim = await prisma.simulation.upsert({
    where: { slug: spec.slug },
    update: {
      title: spec.title,
      description: spec.description,
      program: "CPNS",
      durationMinutes: spec.durationMinutes,
      isPublished: true,
      isOfficialFormat: false,
      passingGradeTwk: 0,
      passingGradeTiu: spec.pgTiu,
      passingGradeTkp: 0,
      passingGradeTotal: null,
    },
    create: {
      slug: spec.slug,
      title: spec.title,
      description: spec.description,
      program: "CPNS",
      durationMinutes: spec.durationMinutes,
      isPublished: true,
      isOfficialFormat: false,
      passingGradeTwk: 0,
      passingGradeTiu: spec.pgTiu,
      passingGradeTkp: 0,
      passingGradeTotal: null,
    },
  });

  await prisma.$transaction(async (tx) => {
    await tx.simulationQuestion.deleteMany({ where: { simulationId: sim.id } });
    await tx.simulationQuestion.createMany({
      data: questions.map((q, idx) => ({
        simulationId: sim.id,
        category: "TIU",
        subCategory: q.subCategory,
        subSubCategory: q.subSubCategory,
        questionText: q.questionText,
        imageUrl: q.imageUrl ?? null,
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

  return sim;
}

async function main() {
  const da = loadData("prisma/seed-data/curated-sim-deret-aritmatika.json");
  const ks = loadData("prisma/seed-data/curated-sim-kesetaraan-operasi.json");
  const pb = loadData("prisma/seed-data/curated-sim-pembagian-setara.json");

  const specs = [
    {
      spec: {
        slug: "cpns-fokus-tiu-deret-aritmatika-1",
        title: "Simulasi CAT Fokus — Deret Aritmatika Model Tabel (Paket 1 — 15 Soal)",
        description:
          "Latihan CAT 15 soal model tabel (Suku ke- | Nilai): menentukan nilai suku ke-n, selisih dua suku besar, serta mencari nomor indeks suku dengan trik rasio ΔU/Δn.",
        durationMinutes: 15,
        pgTiu: 35,
      },
      questions: da.paket1,
    },
    {
      spec: {
        slug: "cpns-fokus-tiu-deret-aritmatika-2",
        title: "Simulasi CAT Fokus — Deret Aritmatika Model Tabel HOTS (Paket 2 — 15 Soal)",
        description:
          "Latihan CAT lanjutan 15 soal: barisan menurun (b < 0), interval indeks acak, beda desimal, jumlah simetri dua suku, jumlah deret S_n, dan soal cerita tabel.",
        durationMinutes: 18,
        pgTiu: 35,
      },
      questions: da.paket2,
    },
    {
      spec: {
        slug: "cpns-fokus-tiu-kesetaraan-operasi-1",
        title: "Simulasi CAT Fokus — Kesetaraan Perkalian (Paket 1 — 15 Soal)",
        description:
          "Latihan CAT 15 soal pasangan perkalian setara (A × B = C × D) menggunakan filter 3 lapis: digit satuan, taksiran orde puluhan, rasio silang, dan faktor prima.",
        durationMinutes: 15,
        pgTiu: 35,
      },
      questions: ks.paket1,
    },
    {
      spec: {
        slug: "cpns-fokus-tiu-kesetaraan-operasi-2",
        title: "Simulasi CAT Fokus — Kesetaraan Operasi Campuran & HOTS (Paket 2 — 15 Soal)",
        description:
          "Latihan CAT 15 soal kesetaraan persentase, perkalian desimal, melengkapi suku pengganti, ekspresi campuran, serta aplikasi perbandingan berbalik nilai.",
        durationMinutes: 15,
        pgTiu: 35,
      },
      questions: ks.paket2,
    },
    {
      spec: {
        slug: "cpns-fokus-tiu-pembagian-setara-1",
        title: "Simulasi CAT Fokus — Pembagian Setara Bilangan Bulat (Paket 1 — 15 Soal)",
        description:
          "Latihan CAT 15 soal pasangan pembagian setara (A : B = C : D) dengan trik patokan ×10/×20/×30, aturan sisip kelipatan 11, uji ekor terbalik, dan keterbagian.",
        durationMinutes: 15,
        pgTiu: 35,
      },
      questions: pb.paket1,
    },
    {
      spec: {
        slug: "cpns-fokus-tiu-pembagian-setara-2",
        title: "Simulasi CAT Fokus — Pembagian Setara Rasio, Desimal & Aplikasi (Paket 2 — 15 Soal)",
        description:
          "Latihan CAT 15 soal pembagian rasio pecahan searah, pembagian bilangan desimal, mencari bilangan pengganti, serta aplikasi laju debit, kecepatan, dan produktivitas.",
        durationMinutes: 15,
        pgTiu: 35,
      },
      questions: pb.paket2,
    },
  ];

  for (const item of specs) {
    const sim = await upsertSimulation(item.spec, item.questions);
    const cnt = await prisma.simulationQuestion.count({ where: { simulationId: sim.id } });
    console.log(`Seeded '${sim.slug}' (${cnt} questions)`);
  }

  const totalSims = await prisma.simulation.count();
  console.log(`Total simulations in DB: ${totalSims}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
