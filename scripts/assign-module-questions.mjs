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

function cleanOcrIndonesian(text) {
  let s = String(text || "").trim();
  const replacements = [
    [/\bpent\s+Impin\b/g, "pemimpin"],
    [/\bpernimpin\b/gi, "pemimpin"],
    [/\bmengordinir\b/gi, "mengoordinir"],
    [/\bkepegawaiant\b/g, "kepegawaian,"],
    [/\breman\b/g, "teman"],
    [/\bsi kap\b/gi, "sikap"],
    [/\bda tam\b/gi, "dalam"],
    [/\bAndar\b/g, "Anda,"],
    [/\bsetalu\b/gi, "selalu"],
    [/\bIibur\b/g, "libur"],
    [/\bIakukan\b/g, "lakukan"],
    [/\bpimpinanm\b/g, "pimpinan."],
    [/\bpattai\b/gi, "partai"],
    [/\bmenggantikam\b/gi, "menggantikan."],
    [/\bdekaty\b/gi, "dekat,"],
    [/\btirn\b/gi, "tim"],
    [/\bketja\b/gi, "kerja"],
    [/\bbettujuan\b/gi, "bertujuan"],
    [/\bternarnpuan\b|\bkemarnpuan\b/gi, "kemampuan"],
    [/\bdirniliki\b/gi, "dimiliki"],
    [/\btercanturn\b/gi, "tercantum"],
    [/\bmengetah\s+i\b/gi, "mengetahui"],
    [/\bdiembam\b/gi, "diemban."],
    [/\bacalc\b/gi, "acak"],
    [/\btuar\b/gi, "luar"],
    [/\bmenujukkan\b/gi, "menunjukkan"],
    [/\bsaya\s+anak\s+saya\b/gi, "anak saya"],
    [/\buntuk\s+Saya\b/g, "untuk saya"],
    [/\btersebut\s+maka\b/gi, "tersebut, maka"],
    [/„\s*\.*/g, "..."],
    [/,\s*$/g, "."],
  ];
  for (const [pat, rep] of replacements) {
    s = s.replace(pat, rep);
  }
  return s.replace(/\s+/g, " ").trim();
}

function cleanQuestionFields(q) {
  if (q.sourceBook !== "1000 Soal SKD CPNS 2025") return q;
  return {
    ...q,
    questionText: cleanOcrIndonesian(q.questionText),
    optionA: cleanOcrIndonesian(q.optionA),
    optionB: cleanOcrIndonesian(q.optionB),
    optionC: cleanOcrIndonesian(q.optionC),
    optionD: cleanOcrIndonesian(q.optionD),
    optionE: cleanOcrIndonesian(q.optionE),
    explanation: cleanOcrIndonesian(q.explanation),
  };
}

function isValidTkpScores(scores) {
  if (!scores || typeof scores !== "object") return false;
  const vals = ["A", "B", "C", "D", "E"].map((k) => scores[k]);
  if (vals.some((v) => typeof v !== "number" || v < 1 || v > 5)) return false;
  return new Set(vals).size === 5;
}

const BAD_BANK_IDS = new Set([
  "skd2025-p01-q59",
  "skd2025-p01-q96",
  "skd2025-p02-q57",
  "skd2025-p02-q58",
  "skd2025-p02-q82",
  "skd2025-p03-q26",
  "skd2025-p03-q62",
  "skd2025-p03-q92",
  "skd2025-p05-q27",
  "skd2025-p05-q49",
  "skd2025-p05-q58",
  "skd2025-p05-q59",
  "skd2025-p06-q27",
  "skd2025-p06-q36",
  "skd2025-p06-q50",
  "skd2025-p06-q92",
  "skd2025-p07-q9",
  "skd2025-p07-q35",
  "skd2025-p07-q77",
  "skd2025-p07-q91",
  "skd2025-p08-q77",
  "skd2025-p08-q96",
  "skd2025-p09-q26",
  "skd2025-p09-q77",
  "skd2025-p09-q100",
  "garuda-paket-3-sistem-cat-q12",
  "bintang-subtes-2-pancasila-q4",
]);

function isSelfContainedQuestion(q) {
  if (BAD_BANK_IDS.has(q.id)) return false;
  const txt = String(q.questionText || "").trim();
  const exp = String(q.explanation || "").trim();
  const opts = [q.optionA, q.optionB, q.optionC, q.optionD, q.optionE].map((x) =>
    String(x || "").trim()
  );

  if (txt.length < 4 || opts.some((o) => !o || o === "-") || exp.length < 8) {
    return false;
  }
  if (new Set(opts.map((o) => o.toLowerCase())).size < 4) {
    return false;
  }
  // Tolak soal yang menyatu dua nomor / opsi bocor akibat OCR halaman PDF
  const combinedText = `${txt} || ${opts.join(" || ")}`;
  if (
    /\b[B-E]\.\s+\S+.*\b[C-E]\.\s+/i.test(combinedText) ||
    /\b\d{1,2}\.\s+[-—\d(].*\b(A|B|C|D|E)\.\s+/i.test(txt) ||
    /^\s*[A-Z]\s+\d+\s+[A-Z]{2,}/.test(txt)
  ) {
    return false;
  }
  // Tolak salah klasifikasi topik yang jelas pada modul terkait
  if (q.subSubCategory === "Menulis Terbatas" && /hukum perdata/i.test(txt)) return false;
  if (q.subSubCategory === "Menyunting Ejaan dan Tanda Baca" && /\bantonim\b/i.test(txt)) return false;
  if (q.subSubCategory === "Analogi" && txt.length > 55 && !/:/.test(txt) && /paling|urutan|duduk|lebih mahal|lebih cepat/i.test(txt)) return false;
  if (q.subSubCategory === "Sejarah Lahirnya Pancasila" && /provinsi/i.test(txt) && /^\d{4}$/.test(opts[0])) return false;
  if (q.category === "TKP") {
    if (!isValidTkpScores(q.optionScores)) return false;
  } else {
    if (!["A", "B", "C", "D", "E"].includes(String(q.correctOption || "").toUpperCase())) {
      return false;
    }
  }

  // Soal Figural wajib punya gambar valid
  if (q.subCategory && q.subCategory.includes("Figural") && !q.imageUrl) {
    return false;
  }

  // Tolak soal yang merujuk bacaan/puisi/tabel/diagram/gambar yang tidak ikut terbawa
  if (
    !q.imageUrl &&
    /(puisi tersebut|paragraf pertama|paragraf kedua|paragraf ketiga|paragraf\s*ke-?\d+|paragraf di atas|paragraf tersebut|kutipan teks tersebut|kutipan di atas|teks tersebut|wacana di atas|wacana tersebut|bacaan tersebut|tabel di atas|tabel berikut|diagram di atas|diagram berikut|grafik di atas|gambar di atas|gambar berikut|gambar di bawah|perhatikan gambar)/i.test(
      txt
    ) &&
    txt.length < 260
  ) {
    return false;
  }

  if (
    txt.length < 110 &&
    /^(siapakah yang|yang berada di|urutan ke|pohon mana|pernyataan mana yang benar tentang|inti puisi|kalimat utama|ide pokok|simpulan teks|arti kata|makna kata tersebut|hal tersebut)/i.test(
      txt
    )
  ) {
    return false;
  }

  if (
    ["Urutan Kualitas", "Urutan Kuantitas", "Implikasi", "Kombinatorik"].includes(
      q.subSubCategory
    ) &&
    txt.length < 95 &&
    !/jika|suatu|lima|empat|enam|tujuh|delapan|berikut|urutan/i.test(txt)
  ) {
    return false;
  }

  // Pastikan Sinonim vs Antonim tidak tertukar
  if (q.subSubCategory === "Sinonim" && (/></.test(txt) || /antonim|lawan kata/i.test(txt))) {
    return false;
  }
  if (q.subSubCategory === "Antonim" && (/===/.test(txt) || /sinonim|persamaan kata/i.test(txt))) {
    return false;
  }

  return true;
}

// 4 modul Kisi-Kisi 2026 CPNS yang sudah bersih & tidak diubah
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
  const bankPath = path.join(process.cwd(), "src", "lib", "pdf-question-bank.json");
  const curriculumPath = path.join(
    process.cwd(),
    "prisma",
    "seed-data",
    "curriculum.json"
  );

  const rawBank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
  const overrides = await withDbRetry(() => prisma.pdfQuestionOverride.findMany());
  const ovMap = new Map(overrides.map((o) => [o.questionId, o]));

  const cleanBank = [];
  for (const q of rawBank) {
    const ov = ovMap.get(q.id);
    if (ov && ov.explanation === "__BANK_SOAL_DELETED__") continue;
    const merged = ov
      ? {
          ...q,
          category: ov.category,
          subCategory: ov.subCategory,
          subSubCategory: ov.subSubCategory,
          questionText: ov.questionText,
          optionA: ov.optionA,
          optionB: ov.optionB,
          optionC: ov.optionC,
          optionD: ov.optionD,
          optionE: ov.optionE,
          correctOption: ov.correctOption,
          optionScores: ov.optionScores,
          explanation: ov.explanation,
        }
      : q;
    const cleaned = cleanQuestionFields(merged);
    if (isSelfContainedQuestion(cleaned)) {
      cleanBank.push(cleaned);
    }
  }

  const simQs = await withDbRetry(() =>
    prisma.simulationQuestion.findMany({
      where: { simulation: { program: "CPNS" } },
      select: { questionText: true },
    })
  );
  const simNorms = new Set(simQs.map((s) => norm(s.questionText)));

  const mods = await withDbRetry(() =>
    prisma.module.findMany({
      where: { program: "CPNS" },
      orderBy: [{ category: "asc" }, { level: "asc" }, { order: "asc" }],
      include: {
        parent: { select: { id: true, slug: true, title: true } },
        children: {
          orderBy: { order: "asc" },
          select: { id: true, slug: true, title: true },
        },
        exampleQuestions: { orderBy: { order: "asc" } },
      },
    })
  );

  const usedBankIds = new Set();
  const usedLeafNorms = new Set();

  // Amankan teks dari 4 modul bersih agar tidak terduplikasi ke modul lain
  for (const m of mods) {
    if (CLEAN_SLUGS.has(m.slug)) {
      for (const eq of m.exampleQuestions) {
        usedLeafNorms.add(norm(eq.questionText));
      }
    }
  }

  function matchLeaf(m, q) {
    if (q.category !== m.category) return false;
    if (m.category === "TKP") {
      if (m.level === 3) {
        return q.subCategory === m.title || q.subSubCategory === m.title;
      }
      return false; // tkp-pengetahuan-dasar & tkp-strategi-hots tidak diisi studi kasus
    }
    return q.subCategory === m.parent?.title && q.subSubCategory === m.title;
  }

  function scoreCandidate(q) {
    let s = 0;
    const isUnusedSim = !simNorms.has(norm(q.questionText));
    if (isUnusedSim) s += 1000;
    if (q.sourceBook !== "1000 Soal SKD CPNS 2025") s += 300;
    if (q.imageUrl) s += 50;
    s += Math.min(40, Math.floor((q.explanation || "").length / 15));
    if ((q.questionText || "").length >= 30) s += 20;
    return s;
  }

  // Tahap A: 98 Modul Daun (94 bermasalah target 5, 4 bersih tetap)
  const leaves = mods.filter((m) => m.children.length === 0);
  const assignedByModId = new Map();

  for (const m of leaves) {
    if (CLEAN_SLUGS.has(m.slug)) {
      assignedByModId.set(
        m.id,
        m.exampleQuestions.map((eq) => ({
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
          sourceBook: "CLEAN_EXISTING",
          inSim: false,
        }))
      );
      continue;
    }

    const candidates = cleanBank
      .filter((q) => matchLeaf(m, q))
      .sort((a, b) => scoreCandidate(b) - scoreCandidate(a));

    const picked = [];
    for (const q of candidates) {
      if (picked.length >= 5) break;
      const n = norm(q.questionText);
      if (usedBankIds.has(q.id) || usedLeafNorms.has(n)) continue;
      usedBankIds.add(q.id);
      usedLeafNorms.add(n);
      picked.push({
        subCategory: q.subCategory ?? m.parent?.title ?? null,
        subSubCategory: q.subSubCategory ?? m.title,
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
        sourceBook: q.sourceBook,
        inSim: simNorms.has(n),
      });
    }
    assignedByModId.set(m.id, picked);
  }

  // Tahap B: 19 Modul Induk (Level 2 lebih dulu, lalu Level 1)
  const parents = mods
    .filter((m) => m.children.length > 0)
    .sort((a, b) => b.level - a.level || a.order - b.order);

  for (const p of parents) {
    const childQueues = p.children.map((ch) => [...(assignedByModId.get(ch.id) || [])]);
    const picked = [];
    const seenParentNorms = new Set();

    let progressed = true;
    while (picked.length < 20 && progressed) {
      progressed = false;
      for (const qList of childQueues) {
        if (picked.length >= 20) break;
        while (qList.length > 0) {
          const item = qList.shift();
          const n = norm(item.questionText);
          if (seenParentNorms.has(n)) continue;
          seenParentNorms.add(n);
          picked.push({ ...item, sourceFrom: "child" });
          progressed = true;
          break;
        }
      }
    }

    // Jika total unik dari anak < 20 (mis. Bab dengan < 4 sub-bab atau sub-bab masih kekurangan),
    // top-up dari bank soal dengan subCategory yang sama dan belum dipakai di modul anak
    if (picked.length < 20) {
      const topUpCandidates = cleanBank
        .filter((q) => {
          if (q.category !== p.category) return false;
          if (usedBankIds.has(q.id)) return false;
          const n = norm(q.questionText);
          if (usedLeafNorms.has(n) || seenParentNorms.has(n)) return false;
          if (p.category === "TKP") return true;
          return q.subCategory === p.title;
        })
        .sort((a, b) => scoreCandidate(b) - scoreCandidate(a));

      for (const q of topUpCandidates) {
        if (picked.length >= 20) break;
        const n = norm(q.questionText);
        if (usedBankIds.has(q.id) || usedLeafNorms.has(n) || seenParentNorms.has(n)) {
          continue;
        }
        usedBankIds.add(q.id);
        usedLeafNorms.add(n);
        seenParentNorms.add(n);
        picked.push({
          subCategory: q.subCategory ?? p.title,
          subSubCategory: q.subSubCategory ?? null,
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
          sourceBook: q.sourceBook,
          inSim: simNorms.has(n),
          sourceFrom: "subcat_topup",
        });
      }
    }

    assignedByModId.set(p.id, picked);
  }

  // Tahap C1: Simpan perubahan ke PostgreSQL dalam batch transaksi per modul (aman terhadap timeout Neon)
  const targetMods = mods.filter((m) => !CLEAN_SLUGS.has(m.slug));
  console.log(`Menulis perubahan ke DB untuk ${targetMods.length} modul CPNS...`);

  for (let i = 0; i < targetMods.length; i += 10) {
    const chunk = targetMods.slice(i, i + 10);
    await withDbRetry(() =>
      prisma.$transaction(
        async (tx) => {
          for (const m of chunk) {
            const list = assignedByModId.get(m.id) || [];
            await tx.exampleQuestion.deleteMany({ where: { moduleId: m.id } });
            if (list.length > 0) {
              await tx.exampleQuestion.createMany({
                data: list.map((q, idx) => ({
                  moduleId: m.id,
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
          }
        },
        { maxWait: 10000, timeout: 30000 }
      )
    );
  }

  // Tahap C2: Sinkronisasi prisma/seed-data/curriculum.json
  const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
  const modBySlug = new Map(mods.map((m) => [m.slug, m]));
  let syncedCurCount = 0;
  const updatedCurriculum = curriculum.map((entry) => {
    const dbMod = modBySlug.get(entry.slug);
    if (!dbMod) return entry;
    const list = assignedByModId.get(dbMod.id) || [];
    syncedCurCount++;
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
  fs.writeFileSync(
    curriculumPath,
    JSON.stringify(updatedCurriculum, null, 2) + "\n",
    "utf8"
  );

  // Tahap D: Audit Integritas Pasca-Write di PostgreSQL
  const verifyMods = await withDbRetry(() =>
    prisma.module.findMany({
      where: { program: "CPNS" },
      orderBy: [{ category: "asc" }, { level: "asc" }, { order: "asc" }],
      include: {
        parent: { select: { slug: true, title: true } },
        children: { select: { id: true, slug: true } },
        exampleQuestions: { orderBy: { order: "asc" } },
      },
    })
  );

  let templateRemaining = 0;
  let internalDuplicates = 0;
  const leafSeenGlobal = new Map();
  let crossLeafDuplicates = 0;
  let invalidQuestions = 0;

  const leafShortages = [];
  const parentStatus = [];
  const leafSourceStats = {};
  let leafTotalAssigned = 0;
  let leafUnusedSim = 0;
  let leafFromSim = 0;

  for (const m of verifyMods) {
    const eqs = m.exampleQuestions;
    const seenMod = new Set();
    for (const q of eqs) {
      if (/^\[(Latihan|Studi Kasus)\b/i.test(q.questionText)) templateRemaining++;
      const n = norm(q.questionText);
      if (seenMod.has(n)) internalDuplicates++;
      seenMod.add(n);
      if (m.children.length === 0) {
        if (leafSeenGlobal.has(n)) crossLeafDuplicates++;
        else leafSeenGlobal.set(n, m.slug);
      }
      if (m.category === "TKP" && !isValidTkpScores(q.optionScores)) invalidQuestions++;
      if (
        m.category !== "TKP" &&
        !["A", "B", "C", "D", "E"].includes(String(q.correctOption || "").toUpperCase())
      ) {
        invalidQuestions++;
      }
    }

    if (m.children.length === 0 && !CLEAN_SLUGS.has(m.slug)) {
      const assigned = assignedByModId.get(m.id) || [];
      leafTotalAssigned += eqs.length;
      for (const a of assigned) {
        leafSourceStats[a.sourceBook] = (leafSourceStats[a.sourceBook] || 0) + 1;
        if (a.inSim) leafFromSim++;
        else leafUnusedSim++;
      }
      if (eqs.length < 5) {
        leafShortages.push({
          slug: m.slug,
          title: m.title,
          category: m.category,
          level: m.level,
          parentSlug: m.parent?.slug || null,
          parentTitle: m.parent?.title || null,
          filled: eqs.length,
          shortage: 5 - eqs.length,
        });
      }
    } else if (m.children.length > 0) {
      const assigned = assignedByModId.get(m.id) || [];
      parentStatus.push({
        slug: m.slug,
        title: m.title,
        category: m.category,
        level: m.level,
        filled: eqs.length,
        shortage: Math.max(0, 20 - eqs.length),
        fromChildren: assigned.filter((a) => a.sourceFrom === "child").length,
        fromSubCatTopUp: assigned.filter((a) => a.sourceFrom === "subcat_topup").length,
      });
    }
  }

  const report = {
    executedAt: new Date().toISOString(),
    cpnsModulesTotal: verifyMods.length,
    cleanPreservedModules: CLEAN_SLUGS.size,
    updatedModules: targetMods.length,
    curriculumEntriesSynced: syncedCurCount,
    integrityAudit: {
      templateRemaining,
      internalDuplicates,
      crossLeafDuplicates,
      invalidQuestions,
    },
    leafSummary: {
      targetModules: leaves.length - CLEAN_SLUGS.size,
      targetQuestions: (leaves.length - CLEAN_SLUGS.size) * 5,
      filledQuestions: leafTotalAssigned,
      fromUnusedSimulation: leafUnusedSim,
      reusedFromSimulation: leafFromSim,
      bySourceBook: leafSourceStats,
      shortageModulesCount: leafShortages.length,
      totalShortageQuestions: leafShortages.reduce((a, b) => a + b.shortage, 0),
    },
    leafShortages,
    parentSummary: {
      totalParents: parentStatus.length,
      shortageParentsCount: parentStatus.filter((p) => p.shortage > 0).length,
      totalShortageQuestions: parentStatus.reduce((a, b) => a + b.shortage, 0),
    },
    parentStatus,
  };

  console.log("\n=== HASIL AUDIT INTEGRITAS & ASSIGNMENT PLAN 2 ===");
  console.log(JSON.stringify(report.integrityAudit, null, 2));
  console.log("LEAF SUMMARY:", JSON.stringify(report.leafSummary, null, 2));
  console.log("PARENT SUMMARY:", JSON.stringify(report.parentSummary, null, 2));
  console.log("\n--- DAFTAR KEKURANGAN MODUL DAUN ---");
  for (const s of leafShortages) {
    console.log(`  [${s.category} L${s.level}] ${s.slug} (${s.title}): ${s.filled}/5 (kurang ${s.shortage})`);
  }
  console.log("\n--- STATUS MODUL INDUK ---");
  for (const p of parentStatus) {
    console.log(
      `  [${p.category} L${p.level}] ${p.slug}: ${p.filled}/20 (anak=${p.fromChildren}, topUp=${p.fromSubCatTopUp}, kurang=${p.shortage})`
    );
  }

  fs.writeFileSync(
    path.join(
      "C:/Users/PC/.gemini/antigravity/brain/bd533ff6-3dfb-4a85-90c8-166a048e1ec4/scratch",
      "plan2_report.json"
    ),
    JSON.stringify(report, null, 2),
    "utf8"
  );

  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await prisma.$disconnect();
  process.exit(1);
});
