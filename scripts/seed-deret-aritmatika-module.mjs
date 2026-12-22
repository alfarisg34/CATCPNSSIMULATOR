import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

const MODULE_META = {
  slug: "tiu-num-deret-aritmatika",
  title: "Deret Aritmatika (Model Tabel & Suku ke-n)",
  program: "CPNS",
  category: "TIU",
  level: 2,
  order: 80,
  sourceRef: "Pola SKD CPNS 2024–2026 & KepmenPANRB No. 674 Tahun 2026",
  materialPdfUrls: ["/materi-pdfs/tiu-num-deret-aritmatika.pdf"],
  description:
    "Strategi cepat menaklukkan soal Deret Aritmatika model tabel (Suku ke- | Nilai): rumus beda rasio ΔU/Δn, selisih dua suku jauh (Up − Uq), mencari indeks n, sifat simetri, serta jumlah S_n.",
  content: `## Deret Aritmatika — Model Tabel & Rumus Suku ke-n

Pada SKD CPNS terbaru (2024–2026), soal deret aritmatika banyak disajikan dalam format **tabel pasangan Suku ke- dan Nilai** yang tidak berurutan (misalnya hanya diketahui U₄, U₇, U₁₀, U₁₃).

### Rumus Kunci Tanpa Mencari Suku Awal (a)
1. **Beda (b) dari dua baris tabel:** b = (Uₚ − U_q) / (p − q) = ΔU / Δn
2. **Suku ke-n Lintas Indeks:** Uₙ = Uₖ + (n − k) · b
3. **Selisih Dua Suku Besar:** |Uₚ − U_q| = |p − q| · b
4. **Sifat Simetri Penjumlahan:** Uₚ + U_q = Uᵣ + Uₛ jika p + q = r + s
5. **Jumlah n Suku Pertama:** Sₙ = (n / 2)(U₁ + Uₙ), dan untuk n ganjil Sₙ = n · U_tengah.`,
};

async function main() {
  const questionsPath = path.resolve("prisma/seed-data/curated-deret-aritmatika.json");
  const questions = JSON.parse(fs.readFileSync(questionsPath, "utf8"));

  const parent = await prisma.module.findUnique({
    where: { slug: "tiu-penalaran-numerikal" },
    select: { id: true, slug: true },
  });
  if (!parent) {
    throw new Error("Parent module 'tiu-penalaran-numerikal' not found!");
  }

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
        imageUrl: q.imageUrl,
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
    exampleQuestions: questions.map((q) => ({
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
      order: q.order,
    })),
  };

  const existingIdx = curr.findIndex((m) => m.slug === MODULE_META.slug);
  if (existingIdx >= 0) {
    curr[existingIdx] = currEntry;
  } else {
    const afterIdx = curr.findIndex((m) => m.slug === "tiu-num-soal-cerita");
    if (afterIdx >= 0) {
      curr.splice(afterIdx + 1, 0, currEntry);
    } else {
      curr.push(currEntry);
    }
  }
  fs.writeFileSync(currPath, JSON.stringify(curr, null, 2), "utf8");

  const count = await prisma.exampleQuestion.count({ where: { moduleId: mod.id } });
  const totalMods = await prisma.module.count();
  console.log(`Upserted module '${mod.slug}' (${mod.id}) with ${count} questions. Total modules in DB: ${totalMods}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
