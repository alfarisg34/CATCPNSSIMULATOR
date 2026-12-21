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
} from "@/lib/pdf-question-bank";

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
  source?: "ALL" | BankSourceBook;
  target?: "ALL" | "MODUL" | "PAKET_SOAL";
  review?: BankReviewFilter;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface BankSoalPageResult {
  items: PdfBankQuestionWithUsage[];
  totalFiltered: number;
  page: number;
  pageSize: number;
  totalPages: number;
  summary: BankSoalSummary;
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
    "Pelatihan PBJP Level-1": { total: 0, used: 0 },
    "Pusdiklat Pemerintahan RI — Tryout PBJP Level-1": { total: 0, used: 0 },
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
        select: {
          id: true,
          questionText: true,
          module: {
            select: {
              id: true,
              title: true,
              category: true,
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

  const matched = matchPdfQuestionsWithDb(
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
    return {
      ...item,
      review: reviewMap.get(item.id) ?? null,
      isEdited: Boolean(ov),
      editedBy: ov?.updatedBy ?? null,
      editedAt: ov ? ov.updatedAt.toISOString() : null,
    };
  });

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

export async function queryBankSoalPage(
  params: BankSoalQueryParams = {}
): Promise<BankSoalPageResult> {
  const {
    program = "CPNS",
    status = "ALL",
    category = "ALL",
    subCategory = "ALL",
    source = "ALL",
    target = "ALL",
    review = "ALL",
    search = "",
    page = 1,
    pageSize = 15,
  } = params;

  const entry = await getMatchedBank(program);
  const qLower = search.trim().toLowerCase();

  const filtered: PdfBankQuestionWithUsage[] = [];
  for (let i = 0; i < entry.questions.length; i++) {
    const item = entry.questions[i];
    const isUsed = item.usages.length > 0;
    if (status === "USED" && !isUsed) continue;
    if (status === "UNUSED" && isUsed) continue;
    if (category !== "ALL" && item.category !== category) continue;
    if (subCategory !== "ALL" && item.subCategory !== subCategory) continue;
    if (source !== "ALL" && item.sourceBook !== source) continue;
    if (target === "MODUL" && !item.usages.some((u) => u.kind === "MODUL")) {
      continue;
    }
    if (
      target === "PAKET_SOAL" &&
      !item.usages.some((u) => u.kind === "PAKET_SOAL")
    ) {
      continue;
    }

    const rev = item.review;
    if (review === "FLAGGED" && !rev?.isFlagged) continue;
    if (review === "NEEDS_FIX" && rev?.status !== "NEEDS_FIX") continue;
    if (review === "REVIEWED_OK" && rev?.status !== "REVIEWED_OK") continue;
    if (review === "WITH_NOTE" && !(rev?.note && rev.note.trim().length > 0)) {
      continue;
    }
    if (
      review === "UNREVIEWED" &&
      rev &&
      rev.status !== "UNREVIEWED"
    ) {
      continue;
    }

    if (qLower && !entry.searchIndex[i].includes(qLower)) continue;
    filtered.push(item);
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
    dbStats: entry.dbStats,
  };
}
