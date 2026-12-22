import pdfQuestionBankRaw from "@/lib/pdf-question-bank.json";
import pbjpQuestionBankRaw from "@/lib/pbjp-question-bank.json";
import { TrackProgram } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  invalidateBankSoalCache,
  matchPdfQuestionsWithDb,
  type BankCategory,
  type BankSourceBook,
  type PdfBankQuestion,
  type PdfBankQuestionWithUsage,
  type PdfQuestionReviewData,
  type PdfQuestionUsage,
} from "@/lib/pdf-question-bank";
import { classifyCpnsQuestion, CPNS_TAXONOMY } from "@/lib/cpns-taxonomy";

export const DELETED_BANK_QUESTION_MARKER = "__BANK_SOAL_DELETED__";

export { invalidateBankSoalCache };

export type BankReviewFilter =
  | "ALL"
  | "FLAGGED"
  | "NEEDS_FIX"
  | "REVIEWED_OK"
  | "WITH_NOTE"
  | "UNREVIEWED";

export interface BankSoalSummary {
  total: number;
  used: number;
  unused: number;
  usedInModul: number;
  usedInPaket: number;
  byCat: Record<BankCategory, { total: number; used: number }>;
  byBook: Record<BankSourceBook, { total: number; used: number }>;
  review: {
    flagged: number;
    needsFix: number;
    reviewedOk: number;
    withNote: number;
    unreviewed: number;
  };
}

export interface BankSoalDbStats {
  moduleQuestionsCount: number;
  simulationQuestionsCount: number;
  modulesCount: number;
  simulationsCount: number;
}

export interface BankSoalQueryParams {
  program?: TrackProgram;
  status?: "ALL" | "USED" | "UNUSED";
  category?: "ALL" | BankCategory;
  subCategory?: string;
  subSubCategory?: string;
  source?: "ALL" | BankSourceBook;
  target?: "ALL" | "MODUL" | "PAKET_SOAL";
  review?: BankReviewFilter;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface BankSoalFacetCounts {
  status: {
    total: number;
    used: number;
    unused: number;
  };
  target: {
    usedInModul: number;
    usedInPaket: number;
  };
  byBook: Record<BankSourceBook, number>;
  review: {
    flagged: number;
    needsFix: number;
    reviewedOk: number;
    withNote: number;
    unreviewed: number;
  };
}

export interface BankSoalPageResult {
  items: PdfBankQuestionWithUsage[];
  totalFiltered: number;
  page: number;
  pageSize: number;
  totalPages: number;
  summary: BankSoalSummary;
  facetCounts: BankSoalFacetCounts;
  dbStats: BankSoalDbStats;
}

interface MatchedCacheEntry {
  questions: PdfBankQuestionWithUsage[];
  searchIndex: string[];
  summary: BankSoalSummary;
  dbStats: BankSoalDbStats;
  expiresAt: number;
}

const g = globalThis as typeof globalThis & {
  __cpnsMatchedBankCache?: MatchedCacheEntry | null;
  __pbjpMatchedBankCache?: MatchedCacheEntry | null;
};

const CACHE_TTL_MS = 5 * 60 * 1000;

function buildSearchRow(item: PdfBankQuestionWithUsage): string {
  return [
    item.questionText,
    item.optionA,
    item.optionB,
    item.optionC,
    item.optionD,
    item.optionE,
    item.explanation,
    item.sectionTitle,
    item.subCategory ?? "",
    item.subSubCategory ?? "",
    item.sourceBook,
    ...item.usages.map((u) => u.title),
    item.review?.note ?? "",
  ]
    .join(" ")
    .toLowerCase();
}

function buildSummary(questions: PdfBankQuestionWithUsage[]): BankSoalSummary {
  let used = 0;
  let usedInModul = 0;
  let usedInPaket = 0;
  let flagged = 0;
  let needsFix = 0;
  let reviewedOk = 0;
  let withNote = 0;
  let unreviewed = 0;

  const byCat: Record<BankCategory, { total: number; used: number }> = {
    TWK: { total: 0, used: 0 },
    TIU: { total: 0, used: 0 },
    TKP: { total: 0, used: 0 },
    PBJP: { total: 0, used: 0 },
  };

  const byBook: Record<BankSourceBook, { total: number; used: number }> = {
    "Bintang Wahyu": { total: 0, used: 0 },
    Grasindo: { total: 0, used: 0 },
    "Garuda Eduka": { total: 0, used: 0 },
    "1000 Soal SKD CPNS 2025": { total: 0, used: 0 },
    "Pelatihan PBJP Level-1": { total: 0, used: 0 },
    "Pusdiklat Pemerintahan RI — Tryout PBJP Level-1": { total: 0, used: 0 },
    "Modul Materi": { total: 0, used: 0 },
  };

  for (const q of questions) {
    const isUsed = q.usages.length > 0;
    const inMod = q.usages.some((u) => u.kind === "MODUL");
    const inPkg = q.usages.some((u) => u.kind === "PAKET_SOAL");

    if (isUsed) used++;
    if (inMod) usedInModul++;
    if (inPkg) usedInPaket++;

    byCat[q.category].total++;
    if (isUsed) byCat[q.category].used++;

    if (!byBook[q.sourceBook]) {
      byBook[q.sourceBook] = { total: 0, used: 0 };
    }
    byBook[q.sourceBook].total++;
    if (isUsed) byBook[q.sourceBook].used++;

    const rev = q.review;
    if (rev?.isFlagged) flagged++;
    if (rev?.note && rev.note.trim().length > 0) withNote++;
    if (rev?.status === "NEEDS_FIX") needsFix++;
    else if (rev?.status === "REVIEWED_OK") reviewedOk++;
    else unreviewed++;
  }

  return {
    total: questions.length,
    used,
    unused: questions.length - used,
    usedInModul,
    usedInPaket,
    byCat,
    byBook,
    review: {
      flagged,
      needsFix,
      reviewedOk,
      withNote,
      unreviewed,
    },
  };
}

export function applyReviewToBankCache(
  questionId: string,
  review: PdfQuestionReviewData | null
): BankSoalSummary | null {
  for (const cache of [g.__cpnsMatchedBankCache, g.__pbjpMatchedBankCache]) {
    if (!cache) continue;
    const idx = cache.questions.findIndex((q) => q.id === questionId);
    if (idx >= 0) {
      cache.questions[idx] = {
        ...cache.questions[idx],
        review,
      };
      cache.searchIndex[idx] = buildSearchRow(cache.questions[idx]);
      cache.summary = buildSummary(cache.questions);
      return cache.summary;
    }
  }
  return null;
}

export interface BankQuestionEditPatch {
  category: BankCategory;
  subCategory?: string | null;
  subSubCategory?: string | null;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctOption: "A" | "B" | "C" | "D" | "E" | null;
  optionScores: Record<"A" | "B" | "C" | "D" | "E", number> | null;
  explanation: string;
  editedBy: string | null;
  editedAt: string;
}

export function applyEditToBankCache(
  questionId: string,
  patch: BankQuestionEditPatch,
  review?: PdfQuestionReviewData | null
): { question: PdfBankQuestionWithUsage | null; summary: BankSoalSummary } | null {
  for (const cache of [g.__cpnsMatchedBankCache, g.__pbjpMatchedBankCache]) {
    if (!cache) continue;
    const idx = cache.questions.findIndex((q) => q.id === questionId);
    if (idx >= 0) {
      const prev = cache.questions[idx];
      const nextItem: PdfBankQuestionWithUsage = {
        ...prev,
        category: patch.category,
        subCategory:
          patch.subCategory !== undefined ? patch.subCategory : prev.subCategory,
        subSubCategory:
          patch.subSubCategory !== undefined
            ? patch.subSubCategory
            : prev.subSubCategory,
        questionText: patch.questionText,
        optionA: patch.optionA,
        optionB: patch.optionB,
        optionC: patch.optionC,
        optionD: patch.optionD,
        optionE: patch.optionE,
        correctOption: patch.correctOption,
        optionScores: patch.optionScores,
        explanation: patch.explanation,
        isEdited: true,
        editedBy: patch.editedBy,
        editedAt: patch.editedAt,
        review: review !== undefined ? review : prev.review,
      };
      cache.questions[idx] = nextItem;
      cache.searchIndex[idx] = buildSearchRow(nextItem);
      cache.summary = buildSummary(cache.questions);
      return { question: nextItem, summary: cache.summary };
    }
  }
  return null;
}

export function applyDeleteToBankCache(
  questionId: string,
  removedSimQuestions = 0,
  removedModQuestions = 0
): BankSoalSummary | null {
  for (const cache of [g.__cpnsMatchedBankCache, g.__pbjpMatchedBankCache]) {
    if (!cache) continue;
    const idx = cache.questions.findIndex((q) => q.id === questionId);
    if (idx >= 0) {
      cache.questions.splice(idx, 1);
      cache.searchIndex.splice(idx, 1);
      cache.summary = buildSummary(cache.questions);
      cache.dbStats = {
        ...cache.dbStats,
        simulationQuestionsCount: Math.max(
          0,
          cache.dbStats.simulationQuestionsCount - removedSimQuestions
        ),
        moduleQuestionsCount: Math.max(
          0,
          cache.dbStats.moduleQuestionsCount - removedModQuestions
        ),
      };
      return cache.summary;
    }
  }
  return null;
}

interface ModuleQuestionRow {
  id: string;
  order: number;
  subCategory: string | null;
  subSubCategory: string | null;
  questionText: string;
  imageUrl: string | null;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctOption: string | null;
  optionScores: unknown;
  explanation: string;
  module: {
    id: string;
    title: string;
    category: "TWK" | "TIU" | "TKP" | "PBJP";
    level: number;
    parent: { title: string } | null;
  };
}

function resolveModuleQuestionTaxonomy(
  eq: ModuleQuestionRow,
  program: TrackProgram
): { subCategory: string | null; subSubCategory: string | null } {
  if (program === "PBJP" || eq.module.category === "PBJP") {
    return {
      subCategory: eq.subCategory ?? eq.module.title,
      subSubCategory: eq.subSubCategory ?? null,
    };
  }

  if (eq.subCategory && eq.subSubCategory) {
    return {
      subCategory: eq.subCategory,
      subSubCategory: eq.subSubCategory,
    };
  }

  const nodes = CPNS_TAXONOMY[eq.module.category] ?? [];
  const parentTitle = eq.module.parent?.title ?? null;
  const modTitle = eq.module.title;

  if (parentTitle) {
    const parentNode = nodes.find((n) => n.subCategory === parentTitle);
    if (parentNode) {
      const subCat = eq.subCategory ?? parentNode.subCategory;
      if (parentNode.subSubCategories.includes(modTitle)) {
        return {
          subCategory: subCat,
          subSubCategory: eq.subSubCategory ?? modTitle,
        };
      }
      const classified = classifyCpnsQuestion({
        category: eq.module.category,
        sectionTitle: parentTitle,
        subtopic: modTitle,
        questionText: eq.questionText,
        explanation: eq.explanation,
        imageUrl: eq.imageUrl,
      });
      return {
        subCategory: subCat,
        subSubCategory:
          eq.subSubCategory ??
          (classified.subCategory === parentNode.subCategory
            ? classified.subSubCategory
            : modTitle),
      };
    }
  }

  const directNode = nodes.find((n) => n.subCategory === modTitle);
  if (directNode) {
    const classified = classifyCpnsQuestion({
      category: eq.module.category,
      sectionTitle: modTitle,
      subtopic: modTitle,
      questionText: eq.questionText,
      explanation: eq.explanation,
      imageUrl: eq.imageUrl,
    });
    return {
      subCategory: eq.subCategory ?? directNode.subCategory,
      subSubCategory:
        eq.subSubCategory ??
        (classified.subCategory === directNode.subCategory
          ? classified.subSubCategory
          : directNode.subSubCategories[0] ?? null),
    };
  }

  const ownerNode = nodes.find((n) => n.subSubCategories.includes(modTitle));
  if (ownerNode) {
    return {
      subCategory: eq.subCategory ?? ownerNode.subCategory,
      subSubCategory: eq.subSubCategory ?? modTitle,
    };
  }

  const fallback = classifyCpnsQuestion({
    category: eq.module.category,
    sectionTitle: parentTitle ?? modTitle,
    subtopic: modTitle,
    questionText: eq.questionText,
    explanation: eq.explanation,
    imageUrl: eq.imageUrl,
  });
  return {
    subCategory: eq.subCategory ?? fallback.subCategory,
    subSubCategory: eq.subSubCategory ?? fallback.subSubCategory,
  };
}

async function getMatchedBank(program: TrackProgram = "CPNS"): Promise<MatchedCacheEntry> {
  const now = Date.now();
  const cached =
    program === "PBJP" ? g.__pbjpMatchedBankCache : g.__cpnsMatchedBankCache;
  if (cached && cached.expiresAt > now) {
    return cached;
  }

  const rawSource = program === "PBJP" ? pbjpQuestionBankRaw : pdfQuestionBankRaw;
  const pdfQuestions = Array.isArray(rawSource)
    ? (rawSource as PdfBankQuestion[])
    : [];

  const [moduleQuestions, simulationQuestions, counts, reviews, overrides] =
    await Promise.all([
      prisma.exampleQuestion.findMany({
        where: { module: { program } },
        orderBy: [{ module: { order: "asc" } }, { order: "asc" }],
        select: {
          id: true,
          order: true,
          subCategory: true,
          subSubCategory: true,
          questionText: true,
          imageUrl: true,
          optionA: true,
          optionB: true,
          optionC: true,
          optionD: true,
          optionE: true,
          correctOption: true,
          optionScores: true,
          explanation: true,
          module: {
            select: {
              id: true,
              title: true,
              category: true,
              level: true,
              parent: {
                select: {
                  title: true,
                },
              },
            },
          },
        },
      }),
      prisma.simulationQuestion.findMany({
        where: { simulation: { program } },
        select: {
          id: true,
          category: true,
          questionText: true,
          imageUrl: true,
          simulation: {
            select: {
              id: true,
              title: true,
            },
          },
        },
      }),
      Promise.all([
        prisma.module.count({ where: { program } }),
        prisma.simulation.count({ where: { program } }),
      ]),
      prisma.pdfQuestionReview.findMany(),
      prisma.pdfQuestionOverride.findMany(),
    ]);

  const reviewMap = new Map<string, PdfQuestionReviewData>(
    reviews.map((r) => [
      r.questionId,
      {
        isFlagged: r.isFlagged,
        status: r.status,
        note: r.note,
        updatedBy: r.updatedBy ?? null,
        updatedAt: r.updatedAt.toISOString(),
      },
    ])
  );

  const overrideMap = new Map(overrides.map((o) => [o.questionId, o]));

  const effectivePdfQuestions: PdfBankQuestion[] = pdfQuestions
    .filter(
      (pq) =>
        overrideMap.get(pq.id)?.explanation !== DELETED_BANK_QUESTION_MARKER
    )
    .map((pq) => {
    const ov = overrideMap.get(pq.id);
    if (!ov) return pq;
    const validCorrect =
      ov.correctOption === "A" ||
      ov.correctOption === "B" ||
      ov.correctOption === "C" ||
      ov.correctOption === "D" ||
      ov.correctOption === "E"
        ? ov.correctOption
        : null;
    const scores =
      ov.optionScores && typeof ov.optionScores === "object"
        ? (ov.optionScores as Record<"A" | "B" | "C" | "D" | "E", number>)
        : null;

    return {
      ...pq,
      category: ov.category,
      subCategory: ov.subCategory ?? pq.subCategory ?? null,
      subSubCategory: ov.subSubCategory ?? pq.subSubCategory ?? null,
      questionText: ov.questionText,
      optionA: ov.optionA,
      optionB: ov.optionB,
      optionC: ov.optionC,
      optionD: ov.optionD,
      optionE: ov.optionE,
      correctOption: ov.category === "TKP" ? null : validCorrect,
      optionScores: ov.category === "TKP" ? scores : null,
      explanation: ov.explanation,
    };
  });

  const moduleQuestionById = new Map(moduleQuestions.map((q) => [q.id, q]));
  const simulationQuestionById = new Map(
    simulationQuestions.map((q) => [q.id, q])
  );
  const matchedExampleIds = new Set<string>();

  const matchedPdf: PdfBankQuestionWithUsage[] = matchPdfQuestionsWithDb(
    effectivePdfQuestions,
    moduleQuestions.map((q) => ({
      id: q.id,
      category: q.module.category,
      questionText: q.questionText,
      moduleId: q.module.id,
      moduleTitle: q.module.title,
    })),
    simulationQuestions.map((q) => ({
      id: q.id,
      category: q.category,
      questionText: q.questionText,
      simulationId: q.simulation.id,
      simulationTitle: q.simulation.title,
    }))
  ).map((item) => {
    const ov = overrideMap.get(item.id);
    let resolvedImage = item.imageUrl ?? null;
    for (const u of item.usages) {
      if (u.kind === "MODUL" && u.questionIds) {
        for (const qId of u.questionIds) {
          matchedExampleIds.add(qId);
          if (!resolvedImage) {
            resolvedImage = moduleQuestionById.get(qId)?.imageUrl ?? null;
          }
        }
      } else if (!resolvedImage && u.kind === "PAKET_SOAL" && u.questionIds) {
        for (const qId of u.questionIds) {
          resolvedImage = simulationQuestionById.get(qId)?.imageUrl ?? null;
          if (resolvedImage) break;
        }
      }
    }
    return {
      ...item,
      imageUrl: resolvedImage,
      review: reviewMap.get(item.id) ?? null,
      isEdited: Boolean(ov),
      editedBy: ov?.updatedBy ?? null,
      editedAt: ov ? ov.updatedAt.toISOString() : null,
    };
  });

  const unmatchedModuleItems: PdfBankQuestionWithUsage[] = [];
  for (const eq of moduleQuestions) {
    if (matchedExampleIds.has(eq.id)) continue;
    const { subCategory, subSubCategory } = resolveModuleQuestionTaxonomy(
      eq as ModuleQuestionRow,
      program
    );
    const validCorrect =
      eq.correctOption === "A" ||
      eq.correctOption === "B" ||
      eq.correctOption === "C" ||
      eq.correctOption === "D" ||
      eq.correctOption === "E"
        ? eq.correctOption
        : null;
    const scores =
      eq.optionScores &&
      typeof eq.optionScores === "object" &&
      !Array.isArray(eq.optionScores)
        ? (eq.optionScores as Record<"A" | "B" | "C" | "D" | "E", number>)
        : null;
    const qId = `modul-${eq.id}`;
    const sectionTitle = eq.module.parent?.title
      ? `${eq.module.parent.title} — ${eq.module.title}`
      : eq.module.title;
    const usage: PdfQuestionUsage = {
      kind: "MODUL",
      targetId: eq.module.id,
      title: eq.module.title,
      href: `/admin/modul/${eq.module.id}`,
      questionIds: [eq.id],
    };

    unmatchedModuleItems.push({
      id: qId,
      sourceBook: "Modul Materi",
      sectionTitle,
      category: eq.module.category,
      subCategory,
      subSubCategory,
      questionNumber: eq.order || 1,
      sourcePage: 0,
      answerPage: null,
      questionText: eq.questionText,
      imageUrl: eq.imageUrl ?? null,
      optionA: eq.optionA,
      optionB: eq.optionB,
      optionC: eq.optionC,
      optionD: eq.optionD,
      optionE: eq.optionE,
      correctOption: eq.module.category === "TKP" ? null : validCorrect,
      optionScores: eq.module.category === "TKP" ? scores : null,
      explanation: eq.explanation,
      usages: [usage],
      review: reviewMap.get(qId) ?? null,
    });
  }

  const matched = [...matchedPdf, ...unmatchedModuleItems];

  const searchIndex = matched.map(buildSearchRow);

  const entry: MatchedCacheEntry = {
    questions: matched,
    searchIndex,
    summary: buildSummary(matched),
    dbStats: {
      moduleQuestionsCount: moduleQuestions.length,
      simulationQuestionsCount: simulationQuestions.length,
      modulesCount: counts[0],
      simulationsCount: counts[1],
    },
    expiresAt: now + CACHE_TTL_MS,
  };

  if (program === "PBJP") {
    g.__pbjpMatchedBankCache = entry;
  } else {
    g.__cpnsMatchedBankCache = entry;
  }
  return entry;
}

function matchesReviewFilter(
  rev: PdfQuestionReviewData | null,
  review: BankReviewFilter
): boolean {
  if (review === "ALL") return true;
  if (review === "FLAGGED") return Boolean(rev?.isFlagged);
  if (review === "NEEDS_FIX") return rev?.status === "NEEDS_FIX";
  if (review === "REVIEWED_OK") return rev?.status === "REVIEWED_OK";
  if (review === "WITH_NOTE") {
    return Boolean(rev?.note && rev.note.trim().length > 0);
  }
  if (review === "UNREVIEWED") {
    return !rev || rev.status === "UNREVIEWED";
  }
  return true;
}

export async function queryBankSoalPage(
  params: BankSoalQueryParams = {}
): Promise<BankSoalPageResult> {
  const {
    program = "CPNS",
    status = "ALL",
    category = "ALL",
    subCategory = "ALL",
    subSubCategory = "ALL",
    source = "ALL",
    target = "ALL",
    review = "ALL",
    search = "",
    page = 1,
    pageSize = 15,
  } = params;

  const entry = await getMatchedBank(program);
  const qLower = search.trim().toLowerCase();

  const facetCounts: BankSoalFacetCounts = {
    status: { total: 0, used: 0, unused: 0 },
    target: { usedInModul: 0, usedInPaket: 0 },
    byBook: {
      "Bintang Wahyu": 0,
      Grasindo: 0,
      "Garuda Eduka": 0,
      "1000 Soal SKD CPNS 2025": 0,
      "Pelatihan PBJP Level-1": 0,
      "Pusdiklat Pemerintahan RI — Tryout PBJP Level-1": 0,
      "Modul Materi": 0,
    },
    review: {
      flagged: 0,
      needsFix: 0,
      reviewedOk: 0,
      withNote: 0,
      unreviewed: 0,
    },
  };

  const filtered: PdfBankQuestionWithUsage[] = [];
  for (let i = 0; i < entry.questions.length; i++) {
    const item = entry.questions[i];
    if (category !== "ALL" && item.category !== category) continue;
    if (subCategory !== "ALL" && item.subCategory !== subCategory) continue;
    if (subSubCategory !== "ALL" && item.subSubCategory !== subSubCategory) {
      continue;
    }
    if (qLower && !entry.searchIndex[i].includes(qLower)) continue;

    const isUsed = item.usages.length > 0;
    const inMod = item.usages.some((u) => u.kind === "MODUL");
    const inPkg = item.usages.some((u) => u.kind === "PAKET_SOAL");
    const rev = item.review;

    const mStatus =
      status === "ALL" || (status === "USED" ? isUsed : !isUsed);
    const mSource = source === "ALL" || item.sourceBook === source;
    const mTarget = target === "ALL" || (target === "MODUL" ? inMod : inPkg);
    const mReview = matchesReviewFilter(rev, review);

    const failCount =
      (mStatus ? 0 : 1) +
      (mSource ? 0 : 1) +
      (mTarget ? 0 : 1) +
      (mReview ? 0 : 1);

    if (failCount === 0) {
      filtered.push(item);
    }

    if (failCount === 0 || (failCount === 1 && !mStatus)) {
      facetCounts.status.total++;
      if (isUsed) facetCounts.status.used++;
      else facetCounts.status.unused++;
    }

    if (failCount === 0 || (failCount === 1 && !mSource)) {
      facetCounts.byBook[item.sourceBook] =
        (facetCounts.byBook[item.sourceBook] ?? 0) + 1;
    }

    if (failCount === 0 || (failCount === 1 && !mTarget)) {
      if (inMod) facetCounts.target.usedInModul++;
      if (inPkg) facetCounts.target.usedInPaket++;
    }

    if (failCount === 0 || (failCount === 1 && !mReview)) {
      if (rev?.isFlagged) facetCounts.review.flagged++;
      if (rev?.note && rev.note.trim().length > 0) {
        facetCounts.review.withNote++;
      }
      if (rev?.status === "NEEDS_FIX") facetCounts.review.needsFix++;
      else if (rev?.status === "REVIEWED_OK") facetCounts.review.reviewedOk++;
      else facetCounts.review.unreviewed++;
    }
  }

  const totalFiltered = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIdx = (safePage - 1) * pageSize;

  return {
    items: filtered.slice(startIdx, startIdx + pageSize),
    totalFiltered,
    page: safePage,
    pageSize,
    totalPages,
    summary: entry.summary,
    facetCounts,
    dbStats: entry.dbStats,
  };
}
