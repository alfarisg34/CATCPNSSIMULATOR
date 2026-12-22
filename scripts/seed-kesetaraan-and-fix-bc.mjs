import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

const NEW_MODULE_META = {
  slug: "tiu-num-kesetaraan-operasi",
  title: "Kesetaraan Operasi & Trik Perkalian",
  program: "CPNS",
  category: "TIU",
  level: 2,
  order: 81,
  sourceRef: "Pola SKD CPNS & Kedinasan 2024–2026 & KepmenPANRB No. 674 Tahun 2026",
  materialPdfUrls: ["/materi-pdfs/tiu-num-kesetaraan-operasi.pdf"],
  description:
    "Trik eliminasi 3 lapis (<15 detik) untuk soal kesetaraan perkalian (A × B = C × D), pembagian, persentase, desimal, dan mencari nilai pengganti tanpa perkalian bersusun penuh.",
  content: `## Kesetaraan Operasi & Trik Perkalian Cepat

Pada soal TIU SKD CPNS/Kedinasan 2024–2026, peserta sering diminta menentukan pasangan operasi mana yang memiliki hasil yang sama (misalnya *A × B = C × D*, *A : B = C : D*, persentase, atau desimal) tanpa cukup waktu untuk mengalikan seluruh opsi A–E satu per satu.

### Filter 3 Lapis Cepat
1. **Lapis 1 — Digit Satuan:** Cek angka terakhir kedua ruas; jika berbeda, langsung eliminasi opsi.
2. **Lapis 2 — Taksiran Orde:** Bulatkan ke puluhan terdekat untuk membedakan hasil ratusan vs ribuan.
3. **Lapis 3 — Rasio Silang & Faktor:** Pada *A × B = C × D*, uji kesamaan rasio **A / C = D / B** atau cocokan faktor primanya (termasuk sisa bagi 9 / kelipatan 7, 11, 13).`,
};

async function main() {
  const newQuestions = JSON.parse(
    fs.readFileSync(path.resolve("prisma/seed-data/curated-kesetaraan-operasi.json"), "utf8")
  );
  const bcFixes = JSON.parse(
    fs.readFileSync(path.resolve("prisma/seed-data/curated-berhitung-cepat-fixes.json"), "utf8")
  );

  const parent = await prisma.module.findUnique({
    where: { slug: "tiu-penalaran-numerikal" },
    select: { id: true },
  });
  if (!parent) throw new Error("Parent 'tiu-penalaran-numerikal' not found");

  // 1. Upsert tiu-num-kesetaraan-operasi + 10 questions
  const newMod = await prisma.module.upsert({
    where: { slug: NEW_MODULE_META.slug },
    update: {
      title: NEW_MODULE_META.title,
      program: NEW_MODULE_META.program,
      category: NEW_MODULE_META.category,
      level: NEW_MODULE_META.level,
      parentId: parent.id,
      order: NEW_MODULE_META.order,
      sourceRef: NEW_MODULE_META.sourceRef,
      materialPdfUrls: NEW_MODULE_META.materialPdfUrls,
      description: NEW_MODULE_META.description,
      content: NEW_MODULE_META.content,
    },
    create: {
      slug: NEW_MODULE_META.slug,
      title: NEW_MODULE_META.title,
      program: NEW_MODULE_META.program,
      category: NEW_MODULE_META.category,
      level: NEW_MODULE_META.level,
      parentId: parent.id,
      order: NEW_MODULE_META.order,
      sourceRef: NEW_MODULE_META.sourceRef,
      materialPdfUrls: NEW_MODULE_META.materialPdfUrls,
      description: NEW_MODULE_META.description,
      content: NEW_MODULE_META.content,
    },
  });

  await prisma.$transaction(async (tx) => {
    await tx.exampleQuestion.deleteMany({ where: { moduleId: newMod.id } });
    await tx.exampleQuestion.createMany({
      data: newQuestions.map((q) => ({
        moduleId: newMod.id,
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

  // 2. Clean & fix tiu-num-berhitung-cepat (replace order 2,3,4 + polish order 1,5)
  const bcMod = await prisma.module.findUnique({
    where: { slug: "tiu-num-berhitung-cepat" },
    include: { exampleQuestions: { orderBy: { order: "asc" } } },
  });
  if (!bcMod) throw new Error("Module 'tiu-num-berhitung-cepat' not found");

  const bcByOrder = new Map(bcMod.exampleQuestions.map((q) => [q.order, q]));
  const q1 = bcByOrder.get(1);
  const q2 = bcByOrder.get(2);
  const q3 = bcByOrder.get(3);
  const q4 = bcByOrder.get(4);
  const q5 = bcByOrder.get(5);

  await prisma.$transaction(async (tx) => {
    if (q1) {
      await tx.exampleQuestion.update({
        where: { id: q1.id },
        data: {
          questionText: bcFixes.order1Patch.questionText,
          explanation: bcFixes.order1Patch.explanation,
        },
      });
    }
    if (q2) {
      await tx.exampleQuestion.update({
        where: { id: q2.id },
        data: bcFixes.order2New,
      });
    }
    if (q3) {
      await tx.exampleQuestion.update({
        where: { id: q3.id },
        data: bcFixes.order3New,
      });
    }
    if (q4) {
      await tx.exampleQuestion.update({
        where: { id: q4.id },
        data: bcFixes.order4New,
      });
    }
    if (q5) {
      await tx.exampleQuestion.update({
        where: { id: q5.id },
        data: { explanation: bcFixes.order5Patch.explanation },
      });
    }

    // Also replace any matching stale Anji / "+ 198 + 200)" / Rudi copies if aggregated into parent tiu-penalaran-numerikal
    await tx.exampleQuestion.updateMany({
      where: {
        moduleId: parent.id,
        questionText: { contains: "Jika Anji lebih tua daripada Meli" },
      },
      data: bcFixes.order2New,
    });
    await tx.exampleQuestion.updateMany({
      where: {
        moduleId: parent.id,
        questionText: { contains: "+ 198 + 200) -2" },
      },
      data: bcFixes.order3New,
    });
    await tx.exampleQuestion.updateMany({
      where: {
        moduleId: parent.id,
        questionText: { contains: "Rudi adalah supir bajaj" },
      },
      data: bcFixes.order4New,
    });
  });

  // 3. Sync prisma/seed-data/curriculum.json
  const currPath = path.resolve("prisma/seed-data/curriculum.json");
  const curr = JSON.parse(fs.readFileSync(currPath, "utf8"));

  const newEntry = {
    slug: NEW_MODULE_META.slug,
    title: NEW_MODULE_META.title,
    program: NEW_MODULE_META.program,
    category: NEW_MODULE_META.category,
    level: NEW_MODULE_META.level,
    parentSlug: "tiu-penalaran-numerikal",
    sourceRef: NEW_MODULE_META.sourceRef,
    materialPdfUrls: NEW_MODULE_META.materialPdfUrls,
    description: NEW_MODULE_META.description,
    content: NEW_MODULE_META.content,
    order: NEW_MODULE_META.order,
    exampleQuestions: newQuestions,
  };

  const idxNew = curr.findIndex((m) => m.slug === NEW_MODULE_META.slug);
  if (idxNew >= 0) {
    curr[idxNew] = newEntry;
  } else {
    const afterIdx = curr.findIndex((m) => m.slug === "tiu-num-deret-aritmatika");
    if (afterIdx >= 0) curr.splice(afterIdx + 1, 0, newEntry);
    else curr.push(newEntry);
  }

  // Update tiu-num-berhitung-cepat in curriculum.json from DB
  const updatedBc = await prisma.exampleQuestion.findMany({
    where: { moduleId: bcMod.id },
    orderBy: { order: "asc" },
  });
  const bcCurrIdx = curr.findIndex((m) => m.slug === "tiu-num-berhitung-cepat");
  if (bcCurrIdx >= 0) {
    curr[bcCurrIdx].exampleQuestions = updatedBc.map((q) => ({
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
    }));
  }

  // Update parent tiu-penalaran-numerikal in curriculum.json too if any stale copied items existed
  const updatedParentQs = await prisma.exampleQuestion.findMany({
    where: { moduleId: parent.id },
    orderBy: { order: "asc" },
  });
  const parentCurrIdx = curr.findIndex((m) => m.slug === "tiu-penalaran-numerikal");
  if (parentCurrIdx >= 0) {
    curr[parentCurrIdx].exampleQuestions = updatedParentQs.map((q) => ({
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
    }));
  }

  fs.writeFileSync(currPath, JSON.stringify(curr, null, 2), "utf8");

  const newQCount = await prisma.exampleQuestion.count({ where: { moduleId: newMod.id } });
  const totalMods = await prisma.module.count();
  console.log(`Upserted '${newMod.slug}' with ${newQCount} Qs. Fixed '${bcMod.slug}' (5 clean Qs). Total modules: ${totalMods}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
