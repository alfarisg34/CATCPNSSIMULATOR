import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function norm(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/^\d+[\.)]\s*/, "")
    .replace(/[^a-z0-9]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isValidTkpScores(scores) {
  if (!scores || typeof scores !== "object") return false;
  const vals = ["A", "B", "C", "D", "E"].map((k) => scores[k]);
  if (vals.some((v) => typeof v !== "number" || v < 1 || v > 5)) return false;
  return new Set(vals).size === 5;
}

const CLEAN_SLUGS = new Set([
  "tiu-verbal-penalaran-induktif",
  "tiu-num-perbandingan-kuantitatif",
  "tiu-fig-penalaran-matriks",
  "tkp-aspek-anti-radikalisme",
]);

async function withDbRetry(fn, retries = 3) {
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
    }
  }
  throw lastErr;
}

async function main() {
  const seedDir = path.join(process.cwd(), "prisma", "seed-data");
  const files = [
    "curated-twk.json",
    "curated-tkp.json",
    "curated-tiu-text.json",
    "curated-tiu-figural.json",
  ];
  const allCurated = files.flatMap((f) =>
    JSON.parse(fs.readFileSync(path.join(seedDir, f), "utf8"))
  );
  console.log(`Total soal terkurasi dimuat: ${allCurated.length}`);

  // 1. Validasi integritas soal & gambar
  const bank = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "src", "lib", "pdf-question-bank.json"), "utf8")
  );
  const simQs = await withDbRetry(() =>
    prisma.simulationQuestion.findMany({
      where: { simulation: { program: "CPNS" } },
      select: { questionText: true },
    })
  );

  const globalSeenNorms = new Set([
    ...bank.map((q) => norm(q.questionText)),
    ...simQs.map((q) => norm(q.questionText)),
  ]);

  const mods = await withDbRetry(() =>
    prisma.module.findMany({
      where: { program: "CPNS" },
      orderBy: [{ category: "asc" }, { level: "asc" }, { order: "asc" }],
      include: {
        parent: { select: { id: true, slug: true, title: true } },
        children: { orderBy: { order: "asc" }, select: { id: true, slug: true, title: true } },
        exampleQuestions: { orderBy: { order: "asc" } },
      },
    })
  );

  const modBySlug = new Map(mods.map((m) => [m.slug, m]));
  // Tambahkan soal daun eksisting ke dedup guard
  for (const m of mods) {
    if (m.children.length === 0) {
      for (const eq of m.exampleQuestions) {
        globalSeenNorms.add(norm(eq.questionText));
      }
    }
  }

  const curatedBySlug = new Map();
  for (const item of allCurated) {
    const m = modBySlug.get(item.moduleSlug);
    if (!m) {
      throw new Error(`Module slug tidak ditemukan: ${item.moduleSlug}`);
    }
    const n = norm(item.questionText);
    if (globalSeenNorms.has(n)) {
      throw new Error(`Duplikat terdeteksi pada ${item.moduleSlug}: ${item.questionText.slice(0, 60)}`);
    }
    globalSeenNorms.add(n);

    if (item.imageUrl) {
      const diskPath = path.join(process.cwd(), "public", item.imageUrl.replace(/^\//, ""));
      if (!fs.existsSync(diskPath)) {
        throw new Error(`File gambar hilang: ${diskPath}`);
      }
    }

    if (m.category === "TKP") {
      if (!isValidTkpScores(item.optionScores)) {
        throw new Error(`Skor TKP invalid pada ${item.moduleSlug}: ${item.questionText.slice(0, 40)}`);
      }
    } else if (!["A", "B", "C", "D", "E"].includes(item.correctOption)) {
      throw new Error(`Kunci jawaban invalid pada ${item.moduleSlug}: ${item.questionText.slice(0, 40)}`);
    }

    if (!curatedBySlug.has(item.moduleSlug)) curatedBySlug.set(item.moduleSlug, []);
    curatedBySlug.get(item.moduleSlug).push(item);
  }
  console.log("Validasi 0 duplikat & 0 aset hilang: LULUS");

  // 2. Append soal terkurasi ke modul DAUN yang kekurangan (sehingga semua daun = 5+)
  const leafListByModId = new Map();
  const leaves = mods.filter((m) => m.children.length === 0);

  for (const m of leaves) {
    const existing = m.exampleQuestions.map((eq) => ({
      subCategory: eq.subCategory ?? null,
      subSubCategory: eq.subSubCategory ?? m.title,
      questionText: eq.questionText,
      imageUrl: eq.imageUrl ?? null,
      optionA: eq.optionA,
      optionB: eq.optionB,
      optionC: eq.optionC,
      optionD: eq.optionD,
      optionE: eq.optionE,
      correctOption: eq.correctOption ?? null,
      optionScores: eq.optionScores ?? null,
      explanation: eq.explanation,
    }));
    const added = (curatedBySlug.get(m.slug) || []).map((c) => ({
      subCategory: c.subCategory,
      subSubCategory: c.subSubCategory,
      questionText: c.questionText,
      imageUrl: c.imageUrl ?? null,
      optionA: c.optionA,
      optionB: c.optionB,
      optionC: c.optionC,
      optionD: c.optionD,
      optionE: c.optionE,
      correctOption: c.correctOption ?? null,
      optionScores: c.optionScores ?? null,
      explanation: c.explanation,
    }));
    const combined = [...existing, ...added];
    if (!CLEAN_SLUGS.has(m.slug) && combined.length !== 5) {
      throw new Error(`Leaf ${m.slug} memiliki ${combined.length} soal (seharusnya 5)`);
    }
    leafListByModId.set(m.id, combined);
  }

  // Simpan daun yang mendapat tambahan kurasi
  const updatedLeafMods = leaves.filter((m) => (curatedBySlug.get(m.slug) || []).length > 0);
  console.log(`Memperbarui ${updatedLeafMods.length} modul daun di PostgreSQL...`);
  for (let i = 0; i < updatedLeafMods.length; i += 10) {
    const chunk = updatedLeafMods.slice(i, i + 10);
    await withDbRetry(() =>
      prisma.$transaction(
        async (tx) => {
          for (const m of chunk) {
            const existingLen = m.exampleQuestions.length;
            const added = (curatedBySlug.get(m.slug) || []).map((c, idx) => ({
              moduleId: m.id,
              subCategory: c.subCategory,
              subSubCategory: c.subSubCategory,
              questionText: c.questionText,
              imageUrl: c.imageUrl ?? null,
              optionA: c.optionA,
              optionB: c.optionB,
              optionC: c.optionC,
              optionD: c.optionD,
              optionE: c.optionE,
              correctOption: c.correctOption ?? null,
              optionScores: c.optionScores ?? undefined,
              explanation: c.explanation,
              order: existingLen + idx + 1,
            }));
            await tx.exampleQuestion.createMany({ data: added });
          }
        },
        { maxWait: 10000, timeout: 30000 }
      )
    );
  }

  // 3. Re-agregasi seluruh 19 Modul Induk (secara proporsional dari anak-anaknya yang kini penuh 5/5!)
  // Pertahankan bank topUp eksisting pada induk yang < 4 anak (yaitu soal induk yg bukan berasal dari anak),
  // lalu tambah top-up kurasi khusus bab (twk-demokrasi-indonesia +2, twk-ham +2)
  const parents = mods
    .filter((m) => m.children.length > 0)
    .sort((a, b) => b.level - a.level || a.order - b.order);

  const allModFinalLists = new Map(leafListByModId);
  const usedInLeavesSet = new Set();
  for (const [, arr] of leafListByModId) {
    for (const q of arr) usedInLeavesSet.add(norm(q.questionText));
  }

  for (const p of parents) {
    const childQueues = p.children.map((ch) => [...(allModFinalLists.get(ch.id) || [])]);
    const picked = [];
    const seenP = new Set();

    let progressed = true;
    while (picked.length < 20 && progressed) {
      progressed = false;
      for (const qList of childQueues) {
        if (picked.length >= 20) break;
        while (qList.length > 0) {
          const item = qList.shift();
          const n = norm(item.questionText);
          if (seenP.has(n)) continue;
          seenP.add(n);
          picked.push(item);
          progressed = true;
          break;
        }
      }
    }

    // Jika masih < 20 (bab dengan < 4 sub-bab), pertahankan topUp subCategory non-child yang sebelumnya ada di DB, lalu tambah curated bab!
    if (picked.length < 20) {
      for (const eq of p.exampleQuestions) {
        if (picked.length >= 20) break;
        const n = norm(eq.questionText);
        if (seenP.has(n) || usedInLeavesSet.has(n)) continue;
        seenP.add(n);
        picked.push({
          subCategory: eq.subCategory ?? p.title,
          subSubCategory: eq.subSubCategory ?? null,
          questionText: eq.questionText,
          imageUrl: eq.imageUrl ?? null,
          optionA: eq.optionA,
          optionB: eq.optionB,
          optionC: eq.optionC,
          optionD: eq.optionD,
          optionE: eq.optionE,
          correctOption: eq.correctOption ?? null,
          optionScores: eq.optionScores ?? null,
          explanation: eq.explanation,
        });
      }
    }

    if (picked.length < 20) {
      for (const c of curatedBySlug.get(p.slug) || []) {
        if (picked.length >= 20) break;
        const n = norm(c.questionText);
        if (seenP.has(n)) continue;
        seenP.add(n);
        picked.push({
          subCategory: c.subCategory,
          subSubCategory: c.subSubCategory,
          questionText: c.questionText,
          imageUrl: c.imageUrl ?? null,
          optionA: c.optionA,
          optionB: c.optionB,
          optionC: c.optionC,
          optionD: c.optionD,
          optionE: c.optionE,
          correctOption: c.correctOption ?? null,
          optionScores: c.optionScores ?? null,
          explanation: c.explanation,
        });
      }
    }

    allModFinalLists.set(p.id, picked);
  }

  console.log(`Memperbarui ${parents.length} modul induk di PostgreSQL...`);
  for (let i = 0; i < parents.length; i += 10) {
    const chunk = parents.slice(i, i + 10);
    await withDbRetry(() =>
      prisma.$transaction(
        async (tx) => {
          for (const p of chunk) {
            const list = allModFinalLists.get(p.id) || [];
            await tx.exampleQuestion.deleteMany({ where: { moduleId: p.id } });
            await tx.exampleQuestion.createMany({
              data: list.map((q, idx) => ({
                moduleId: p.id,
                subCategory: q.subCategory ?? null,
                subSubCategory: q.subSubCategory ?? null,
                questionText: q.questionText,
                imageUrl: q.imageUrl ?? null,
                optionA: q.optionA,
                optionB: q.optionB,
                optionC: q.optionC,
                optionD: q.optionD,
                optionE: q.optionE,
                correctOption: q.correctOption ?? null,
                optionScores: q.optionScores ?? undefined,
                explanation: q.explanation,
                order: idx + 1,
              })),
            });
          }
        },
        { maxWait: 10000, timeout: 30000 }
      )
    );
  }

  // 4. Sinkronisasi prisma/seed-data/curriculum.json
  const curriculumPath = path.join(seedDir, "curriculum.json");
  const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
  const updatedCurriculum = curriculum.map((entry) => {
    const dbMod = modBySlug.get(entry.slug);
    if (!dbMod) return entry;
    const list = allModFinalLists.get(dbMod.id) || [];
    return {
      ...entry,
      exampleQuestions: list.map((q) => ({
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
  fs.writeFileSync(curriculumPath, JSON.stringify(updatedCurriculum, null, 2) + "\n", "utf8");

  // 5. Audit Final Menyeluruh langsung dari DB
  const finalMods = await withDbRetry(() =>
    prisma.module.findMany({
      where: { program: "CPNS" },
      orderBy: [{ category: "asc" }, { level: "asc" }, { order: "asc" }],
      include: {
        children: { select: { id: true } },
        exampleQuestions: { orderBy: { order: "asc" } },
      },
    })
  );

  let shortLeaves = 0;
  let shortParents = 0;
  let templateCount = 0;
  let internalDups = 0;
  let crossLeafDups = 0;
  let brokenImgs = 0;
  const seenLeafNorm = new Set();

  for (const m of finalMods) {
    const isLeaf = m.children.length === 0;
    const len = m.exampleQuestions.length;
    if (isLeaf && len < 5) {
      shortLeaves++;
      console.log(`SHORT LEAF: ${m.slug} -> ${len}/5`);
    }
    if (!isLeaf && len < 20) {
      shortParents++;
      console.log(`SHORT PARENT: ${m.slug} -> ${len}/20`);
    }
    const seenM = new Set();
    for (const q of m.exampleQuestions) {
      if (/^\[(Latihan|Studi Kasus)\b/i.test(q.questionText)) templateCount++;
      const n = norm(q.questionText);
      if (seenM.has(n)) internalDups++;
      seenM.add(n);
      if (isLeaf) {
        if (seenLeafNorm.has(n)) crossLeafDups++;
        seenLeafNorm.add(n);
      }
      if (q.imageUrl && q.imageUrl.startsWith("/")) {
        const dp = path.join(process.cwd(), "public", q.imageUrl.replace(/^\//, ""));
        if (!fs.existsSync(dp)) brokenImgs++;
      }
    }
  }

  console.log("\n=== AUDIT AKHIR NOL KEKURANGAN (DB REALTIME) ===");
  console.log(
    JSON.stringify(
      {
        totalCpnsModules: finalMods.length,
        leavesTotal: finalMods.filter((m) => m.children.length === 0).length,
        parentsTotal: finalMods.filter((m) => m.children.length > 0).length,
        curatedQuestionsAdded: allCurated.length,
        shortLeaves,
        shortParents,
        templateCount,
        internalDups,
        crossLeafDups,
        brokenImgs,
      },
      null,
      2
    )
  );

  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await prisma.$disconnect();
  process.exit(1);
});
