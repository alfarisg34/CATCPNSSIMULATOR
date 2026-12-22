import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

const MODULE_META = {
  slug: "tiu-num-pembagian-setara",
  title: "Pembagian Setara & Trik Keterbagian",
  program: "CPNS",
  category: "TIU",
  level: 2,
  order: 82,
  sourceRef: "Pola SKD CPNS & Kedinasan 2024–2026 & KepmenPANRB No. 674 Tahun 2026",
  materialPdfUrls: ["/materi-pdfs/tiu-num-pembagian-setara.pdf"],
  description:
    "Trik cepat menaklukkan soal Pembagian Setara (A : B sama dengan C : D) tanpa porogapit: patokan kelipatan puluhan (×10, ×20, ×30), uji ekor terbalik, aturan kelipatan 11, uji keterbagian, dan desimal.",
  content: `## Pembagian Setara & Trik Keterbagian Cepat

Pada soal TIU SKD terbaru, peserta kerap diminta menentukan pasangan pembagian **A : B sama dengan C : D** (umumnya 3-digit dibagi 2-digit) dalam waktu singkat tanpa pembagian bersusun panjang.

### 4 Trik Kilat (< 12 Detik)
1. **Patokan Kelipatan Puluhan (×10, ×20, ×30):** Bandingkan pembilang terhadap B×10, B×20, atau B×30 lalu lihat selisihnya (contoh: 406 : 14 → 420 − 14 → 29).
2. **Uji Ekor Terbalik:** Ekor(Penyebut) × Ekor(Hasil) wajib sama dengan Ekor(Pembilang).
3. **Ciri Hasil Bagi 11 (Sisip Jumlah Digit):** Bilangan 3-digit *xyz* habis dibagi dua digit tepinya *xz* dengan hasil 11 bila *y = x + z* (atau *x + z ≥ 10* dengan simpanan 1 ke ratusan).
4. **Cek Keterbagian Ganjil / Genap:** Bilangan ganjil dibagi genap tidak mungkin menghasilkan bilangan bulat.`,
};

async function main() {
  const questionsPath = path.resolve("prisma/seed-data/curated-pembagian-setara.json");
  const questions = JSON.parse(fs.readFileSync(questionsPath, "utf8"));

  const parent = await prisma.module.findUnique({
    where: { slug: "tiu-penalaran-numerikal" },
    select: { id: true },
  });
  if (!parent) throw new Error("Parent 'tiu-penalaran-numerikal' not found");

  const mod = await prisma.module.upsert({
    where: { slug: MODULE_META.slug },
    update: {
      title: MODULE_META.title,
      program: MODULE_META.program,
      category: MODULE_META.category,
      level: MODULE_META.level,
      parentId: parent.id,
      order: MODULE_META.order,
      sourceRef: MODULE_META.sourceRef,
      materialPdfUrls: MODULE_META.materialPdfUrls,
      description: MODULE_META.description,
      content: MODULE_META.content,
    },
    create: {
      slug: MODULE_META.slug,
      title: MODULE_META.title,
      program: MODULE_META.program,
      category: MODULE_META.category,
      level: MODULE_META.level,
      parentId: parent.id,
      order: MODULE_META.order,
      sourceRef: MODULE_META.sourceRef,
      materialPdfUrls: MODULE_META.materialPdfUrls,
      description: MODULE_META.description,
      content: MODULE_META.content,
    },
  });

  await prisma.$transaction(async (tx) => {
    await tx.exampleQuestion.deleteMany({ where: { moduleId: mod.id } });
    await tx.exampleQuestion.createMany({
      data: questions.map((q) => ({
        moduleId: mod.id,
        subCategory: q.subCategory,
        subSubCategory: q.subSubCategory,
        questionText: q.questionText,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        optionE: q.optionE,
        correctOption: q.correctOption,
        explanation: q.explanation,
        order: q.order,
      })),
    });
  });

  // Sync prisma/seed-data/curriculum.json
  const currPath = path.resolve("prisma/seed-data/curriculum.json");
  const curr = JSON.parse(fs.readFileSync(currPath, "utf8"));
  const currEntry = {
    slug: MODULE_META.slug,
    title: MODULE_META.title,
    program: MODULE_META.program,
    category: MODULE_META.category,
    level: MODULE_META.level,
    parentSlug: "tiu-penalaran-numerikal",
    sourceRef: MODULE_META.sourceRef,
    materialPdfUrls: MODULE_META.materialPdfUrls,
    description: MODULE_META.description,
    content: MODULE_META.content,
    order: MODULE_META.order,
    exampleQuestions: questions,
  };

  const existingIdx = curr.findIndex((m) => m.slug === MODULE_META.slug);
  if (existingIdx >= 0) {
    curr[existingIdx] = currEntry;
  } else {
    const afterIdx = curr.findIndex((m) => m.slug === "tiu-num-kesetaraan-operasi");
    if (afterIdx >= 0) curr.splice(afterIdx + 1, 0, currEntry);
    else curr.push(currEntry);
  }
  fs.writeFileSync(currPath, JSON.stringify(curr, null, 2), "utf8");

  const qCount = await prisma.exampleQuestion.count({ where: { moduleId: mod.id } });
  const totalMods = await prisma.module.count();
  const subBabs = await prisma.module.count({ where: { parentId: parent.id } });
  console.log(`Upserted '${mod.slug}' with ${qCount} Qs. Total modules: ${totalMods}, tiu-penalaran-numerikal Sub-Babs: ${subBabs}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
