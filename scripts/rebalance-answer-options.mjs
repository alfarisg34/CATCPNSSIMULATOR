import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const DRY_RUN = process.argv.includes("--dry-run");

function isPositionalOption(q) {
  const opts = [q.optionA, q.optionB, q.optionC, q.optionD, q.optionE]
    .filter(Boolean)
    .join(" | ");
  return /semua\s+(jawaban\s+)?(benar|salah)|[a-e]\s+dan\s+[a-e]\s+(benar|salah)|pilihan\s+[a-e]\s+dan\s+[a-e]|semua\s+(pilihan|opsi|pernyataan\s+di\s+atas)\s+(benar|salah)|keduanya\s+(benar|salah)/i.test(
    opts
  );
}

function isOrderedNumeric(q) {
  const letters =
    q.optionE && String(q.optionE).trim()
      ? ["A", "B", "C", "D", "E"]
      : ["A", "B", "C", "D"];
  const vals = letters.map((l) =>
    String(q[`option${l}`] || "")
      .trim()
      .replace(/,/g, ".")
  );
  const nums = vals.map((v) => (/^-?\d+(\.\d+)?$/.test(v) ? Number(v) : NaN));
  if (nums.some((n) => Number.isNaN(n))) return false;
  const asc = nums.every((n, i) => i === 0 || nums[i - 1] <= n);
  const desc = nums.every((n, i) => i === 0 || nums[i - 1] >= n);
  return asc || desc;
}

function hasExplanationLetterRef(exp) {
  if (!exp) return false;
  if (/\b(opsi|jawaban|pilihan|kesimpulan|kubus|gambar|butir)\s+[A-E]\b/i.test(exp))
    return true;
  if (/\([A-E]\)/.test(exp)) return true;
  if (/\b[A-E]\s*,\s*[A-E](?:\s*,?\s*(?:dan|atau)\s+[A-E])?\b/.test(exp))
    return true;
  return false;
}

function isSafeToSwap(q) {
  if (!q.correctOption) return false;
  if (q.imageUrl) return false;
  if (isPositionalOption(q)) return false;
  if (isOrderedNumeric(q)) return false;
  if (hasExplanationLetterRef(q.explanation)) return false;
  return true;
}

function getAllowedLetters(q) {
  return q.optionE && String(q.optionE).trim()
    ? ["A", "B", "C", "D", "E"]
    : ["A", "B", "C", "D"];
}

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Rebalance a list of non-TKP questions toward equal counts across allowed option letters.
 * Returns array of { id, oldCorrect, newCorrect, swapA, swapB, updatedFields }.
 */
function computeRebalanceOps(questions, seedKey, thresholdPct) {
  const valid = questions.filter((q) => q.correctOption);
  if (valid.length < 4) return [];

  const fourChoiceCount = valid.filter((q) => getAllowedLetters(q).length === 4).length;
  const isFourChoiceGroup = fourChoiceCount > valid.length / 2;
  const letters = isFourChoiceGroup
    ? ["A", "B", "C", "D"]
    : ["A", "B", "C", "D", "E"];

  const counts = {};
  for (const l of letters) counts[l] = 0;
  for (const q of valid) {
    if (counts[q.correctOption] !== undefined) {
      counts[q.correctOption]++;
    }
  }

  const total = valid.length;
  const maxCount = Math.max(...letters.map((l) => counts[l]));
  const minCount = Math.min(...letters.map((l) => counts[l]));
  const maxPct = Math.round((maxCount / total) * 100);
  const idealMax = Math.ceil(total / letters.length);

  const needsBalance =
    maxPct >= thresholdPct ||
    maxCount > idealMax + (total >= 15 ? 1 : 0) ||
    (total >= letters.length && minCount === 0);

  if (!needsBalance) return [];

  // Target per letter, distributing remainder cyclically based on seedKey hash
  const base = Math.floor(total / letters.length);
  const rem = total % letters.length;
  const offset = hashStr(seedKey) % letters.length;
  const targets = {};
  for (let i = 0; i < letters.length; i++) {
    const l = letters[(i + offset) % letters.length];
    targets[l] = base + (i < rem ? 1 : 0);
  }

  // Deterministic order of swappable questions
  const swappable = valid
    .filter((q) => isSafeToSwap(q))
    .sort((a, b) => hashStr(a.id + seedKey) - hashStr(b.id + seedKey));

  const ops = [];
  for (const q of swappable) {
    const cur = q.correctOption;
    const allowed = getAllowedLetters(q);
    if (!allowed.includes(cur)) continue;
    if ((counts[cur] ?? 0) <= (targets[cur] ?? idealMax)) continue;

    // Pick most-deficient allowed target letter
    const candidates = allowed
      .filter((l) => l !== cur && (counts[l] ?? 0) < (targets[l] ?? idealMax))
      .sort((a, b) => {
        const defA = (targets[a] ?? idealMax) - (counts[a] ?? 0);
        const defB = (targets[b] ?? idealMax) - (counts[b] ?? 0);
        if (defB !== defA) return defB - defA;
        return (counts[a] ?? 0) - (counts[b] ?? 0);
      });

    if (candidates.length === 0) continue;
    const dst = candidates[0];

    counts[cur]--;
    counts[dst]++;

    const oldCurVal = q[`option${cur}`];
    const oldDstVal = q[`option${dst}`];
    ops.push({
      id: q.id,
      oldCorrect: cur,
      newCorrect: dst,
      updatedFields: {
        [`option${cur}`]: oldDstVal,
        [`option${dst}`]: oldCurVal,
        correctOption: dst,
      },
      questionText: q.questionText,
    });
  }

  return ops;
}

function summarizeDist(items) {
  const d = { total: 0, A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (const q of items) {
    if (!q.correctOption) continue;
    d.total++;
    d[q.correctOption]++;
  }
  return d;
}

async function connectWithRetry() {
  for (let i = 0; i < 4; i++) {
    try {
      await prisma.$connect();
      return;
    } catch (err) {
      if (i === 3) throw err;
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
}

async function main() {
  await connectWithRetry();
  // 1. Fetch all ExampleQuestions grouped by module
  const modules = await prisma.module.findMany({
    orderBy: [{ level: "desc" }, { order: "asc" }],
    include: {
      exampleQuestions: {
        orderBy: { order: "asc" },
      },
    },
  });

  // Process leaf/Level 3 & Level 2 first, then Level 1
  const eqUpdates = new Map(); // id -> updatedFields
  const swappedModSummary = [];

  for (const m of modules) {
    if (m.category === "TKP" || m.exampleQuestions.length === 0) continue;
    const before = summarizeDist(m.exampleQuestions);
    const threshold = m.exampleQuestions.length <= 5 ? 40 : 30;
    const ops = computeRebalanceOps(m.exampleQuestions, m.slug, threshold);
    if (ops.length === 0) continue;

    const simAfter = m.exampleQuestions.map((q) => {
      const op = ops.find((o) => o.id === q.id);
      return op ? { ...q, ...op.updatedFields } : q;
    });
    const after = summarizeDist(simAfter);
    swappedModSummary.push({
      slug: m.slug,
      level: m.level,
      category: m.category,
      swapped: ops.length,
      before: `A:${before.A} B:${before.B} C:${before.C} D:${before.D} E:${before.E}`,
      after: `A:${after.A} B:${after.B} C:${after.C} D:${after.D} E:${after.E}`,
    });

    for (const op of ops) {
      eqUpdates.set(op.id, { slug: m.slug, questionText: op.questionText, ...op.updatedFields });
    }
  }

  // 2. Fetch all SimulationQuestions grouped by simulation
  const simulations = await prisma.simulation.findMany({
    orderBy: { createdAt: "asc" },
    include: {
      questions: {
        orderBy: { order: "asc" },
      },
    },
  });

  const sqUpdates = []; // { id, slug, oldCorrect, newCorrect, updatedFields }
  const swappedSimSummary = [];

  for (const sim of simulations) {
    const nonTkp = sim.questions.filter((q) => q.category !== "TKP" && q.correctOption);
    if (nonTkp.length === 0) continue;

    const before = summarizeDist(nonTkp);
    // Balance within each category if mixed CPNS simulation with >= 10 questions per category, else whole nonTkp
    const byCat = new Map();
    for (const q of nonTkp) {
      const arr = byCat.get(q.category) ?? [];
      arr.push(q);
      byCat.set(q.category, arr);
    }

    let simOps = [];
    if (byCat.size > 1 && Array.from(byCat.values()).every((arr) => arr.length >= 10)) {
      for (const [cat, catQs] of byCat.entries()) {
        simOps.push(...computeRebalanceOps(catQs, `${sim.slug}:${cat}`, 30));
      }
    } else {
      const isPbjp = sim.program === "PBJP";
      simOps = computeRebalanceOps(nonTkp, sim.slug, isPbjp ? 33 : 30);
    }

    if (simOps.length === 0) continue;

    const opMap = new Map(simOps.map((o) => [o.id, o]));
    const simAfter = nonTkp.map((q) => {
      const op = opMap.get(q.id);
      return op ? { ...q, ...op.updatedFields } : q;
    });
    const after = summarizeDist(simAfter);

    swappedSimSummary.push({
      slug: sim.slug,
      program: sim.program,
      swapped: simOps.length,
      before: `A:${before.A} B:${before.B} C:${before.C} D:${before.D} E:${before.E}`,
      after: `A:${after.A} B:${after.B} C:${after.C} D:${after.D} E:${after.E}`,
    });

    for (const op of simOps) {
      sqUpdates.push({ ...op, slug: sim.slug });
    }
  }

  console.log(`Mode: ${DRY_RUN ? "DRY_RUN" : "APPLY"}`);
  console.log(`Modules to update: ${swappedModSummary.length} (${eqUpdates.size} ExampleQuestions)`);
  console.log(JSON.stringify(swappedModSummary, null, 2));
  console.log(`Simulations to update: ${swappedSimSummary.length} (${sqUpdates.length} SimulationQuestions)`);
  console.log(JSON.stringify(swappedSimSummary, null, 2));

  if (DRY_RUN) {
    await prisma.$disconnect();
    return;
  }

  // 3. Apply ExampleQuestion updates in DB (batched transactions)
  const eqEntries = Array.from(eqUpdates.entries());
  for (let i = 0; i < eqEntries.length; i += 40) {
    const chunk = eqEntries.slice(i, i + 40);
    await prisma.$transaction(
      chunk.map(([id, data]) => {
        const { slug: _s, questionText: _qt, ...fields } = data;
        return prisma.exampleQuestion.update({
          where: { id },
          data: fields,
        });
      })
    );
  }

  // 4. Apply SimulationQuestion + AttemptAnswer updates in DB
  for (let i = 0; i < sqUpdates.length; i += 25) {
    const chunk = sqUpdates.slice(i, i + 25);
    await prisma.$transaction(async (tx) => {
      for (const op of chunk) {
        await tx.simulationQuestion.update({
          where: { id: op.id },
          data: op.updatedFields,
        });
        // Swap existing AttemptAnswer selectedOption for this questionId so past & active attempts stay accurate
        const existingAnswers = await tx.attemptAnswer.findMany({
          where: {
            questionId: op.id,
            selectedOption: { in: [op.oldCorrect, op.newCorrect] },
          },
          select: { id: true, selectedOption: true },
        });
        for (const ans of existingAnswers) {
          const nextOpt =
            ans.selectedOption === op.oldCorrect ? op.newCorrect : op.oldCorrect;
          await tx.attemptAnswer.update({
            where: { id: ans.id },
            data: { selectedOption: nextOpt },
          });
        }
      }
    });
  }

  // 5. Sync prisma/seed-data/curriculum.json
  const currPath = path.join(process.cwd(), "prisma", "seed-data", "curriculum.json");
  const curriculum = JSON.parse(fs.readFileSync(currPath, "utf-8"));
  const eqBySlugAndText = new Map();
  for (const [id, data] of eqUpdates.entries()) {
    const key = `${data.slug}::${data.questionText.trim()}`;
    eqBySlugAndText.set(key, data);
  }
  let currSynced = 0;
  for (const mod of curriculum) {
    for (const q of mod.exampleQuestions || []) {
      const key = `${mod.slug}::${String(q.questionText || "").trim()}`;
      const upd = eqBySlugAndText.get(key);
      if (upd) {
        for (const f of ["optionA", "optionB", "optionC", "optionD", "optionE", "correctOption"]) {
          if (upd[f] !== undefined) q[f] = upd[f];
        }
        currSynced++;
      }
    }
  }
  fs.writeFileSync(currPath, JSON.stringify(curriculum, null, 2) + "\n", "utf-8");

  console.log(`Applied DB updates: ${eqEntries.length} ExampleQuestions, ${sqUpdates.length} SimulationQuestions. Synced curriculum.json: ${currSynced}`);
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
