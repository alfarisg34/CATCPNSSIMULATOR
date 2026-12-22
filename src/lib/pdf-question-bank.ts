export type BankCategory = "TWK" | "TIU" | "TKP" | "PBJP";
export type BankSourceBook =
  | "Bintang Wahyu"
  | "Grasindo"
  | "Garuda Eduka"
  | "1000 Soal SKD CPNS 2025"
  | "Pelatihan PBJP Level-1"
  | "Pusdiklat Pemerintahan RI — Tryout PBJP Level-1"
  | "Modul Materi";

export interface PdfBankQuestion {
  id: string;
  sourceBook: BankSourceBook;
  sectionTitle: string;
  category: BankCategory;
  subCategory?: string | null;
  subSubCategory?: string | null;
  questionNumber: number;
  sourcePage: number;
  answerPage: number | null;
  questionText: string;
  imageUrl?: string | null;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctOption: "A" | "B" | "C" | "D" | "E" | null;
  optionScores: Record<"A" | "B" | "C" | "D" | "E", number> | null;
  explanation: string;
}

export interface PdfQuestionUsage {
  kind: "MODUL" | "PAKET_SOAL";
  targetId: string;
  title: string;
  href: string;
  questionIds?: string[];
}

const gBank = globalThis as typeof globalThis & {
  __cpnsMatchedBankCache?: unknown | null;
  __pbjpMatchedBankCache?: unknown | null;
};

export function invalidateBankSoalCache(): void {
  gBank.__cpnsMatchedBankCache = null;
  gBank.__pbjpMatchedBankCache = null;
}

export type ReviewStatusType = "UNREVIEWED" | "NEEDS_FIX" | "REVIEWED_OK";

export interface PdfQuestionReviewData {
  isFlagged: boolean;
  status: ReviewStatusType;
  note: string;
  updatedBy: string | null;
  updatedAt: string | null;
}

export interface PdfBankQuestionWithUsage extends PdfBankQuestion {
  usages: PdfQuestionUsage[];
  review: PdfQuestionReviewData | null;
  isEdited?: boolean;
  editedBy?: string | null;
  editedAt?: string | null;
}

export interface DbModuleQuestionRef {
  id: string;
  category: string;
  questionText: string;
  moduleId: string;
  moduleTitle: string;
}

export interface DbSimulationQuestionRef {
  id: string;
  category: string;
  questionText: string;
  simulationId: string;
  simulationTitle: string;
}

const STOPWORDS = new Set([
  "yang",
  "dan",
  "di",
  "ke",
  "dari",
  "dalam",
  "untuk",
  "pada",
  "dengan",
  "adalah",
  "merupakan",
  "sebagai",
  "berikut",
  "dibawah",
  "bawah",
  "antara",
  "atau",
  "oleh",
  "akan",
  "tidak",
  "terhadap",
  "secara",
  "suatu",
  "anda",
  "saya",
  "kami",
  "kita",
  "hal",
  "ini",
  "itu",
  "kecuali",
  "yaitu",
  "yakni",
  "dapat",
  "harus",
  "jika",
  "maka",
  "agar",
  "bahwa",
  "karena",
  "saat",
  "ketika",
]);

export function normalizeQuestionText(text: string): string {
  return text
    .toLowerCase()
    .replace(/i-jud|i jud/g, "uud")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getContentTokens(normalized: string): string[] {
  return normalized
    .split(" ")
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
}

function computeSimilarity(
  normA: string,
  tokensA: string[],
  normB: string,
  tokensB: string[]
): boolean {
  if (!normA || !normB) return false;
  if (normA === normB) return true;
  if (
    normA.length >= 42 &&
    normB.length >= 42 &&
    (normA.includes(normB) || normB.includes(normA))
  ) {
    return true;
  }
  if (tokensA.length < 4 || tokensB.length < 4) return false;

  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  let overlap = 0;
  for (const t of setA) {
    if (setB.has(t)) overlap++;
  }
  const minLen = Math.min(setA.size, setB.size);
  const unionLen = setA.size + setB.size - overlap;
  const jaccard = unionLen > 0 ? overlap / unionLen : 0;
  const containment = minLen > 0 ? overlap / minLen : 0;

  return jaccard >= 0.72 || (containment >= 0.85 && minLen >= 5);
}

/**
 * Matches PDF questions against live DB ExampleQuestions (Modul) and SimulationQuestions (Paket Soal).
 */
export function matchPdfQuestionsWithDb(
  pdfQuestions: PdfBankQuestion[],
  moduleQuestions: DbModuleQuestionRef[],
  simulationQuestions: DbSimulationQuestionRef[]
): PdfBankQuestionWithUsage[] {
  type IndexedDbRef = {
    questionId: string;
    category: string;
    norm: string;
    tokens: string[];
    tokenSet: Set<string>;
    usage: PdfQuestionUsage;
  };

  const indexedRefs: IndexedDbRef[] = [
    ...moduleQuestions.map((q) => {
      const norm = normalizeQuestionText(q.questionText);
      const tokens = getContentTokens(norm);
      return {
        questionId: q.id,
        category: q.category,
        norm,
        tokens,
        tokenSet: new Set(tokens),
        usage: {
          kind: "MODUL" as const,
          targetId: q.moduleId,
          title: q.moduleTitle,
          href: `/admin/modul/${q.moduleId}`,
        },
      };
    }),
    ...simulationQuestions.map((q) => {
      const norm = normalizeQuestionText(q.questionText);
      const tokens = getContentTokens(norm);
      return {
        questionId: q.id,
        category: q.category,
        norm,
        tokens,
        tokenSet: new Set(tokens),
        usage: {
          kind: "PAKET_SOAL" as const,
          targetId: q.simulationId,
          title: q.simulationTitle,
          href: `/admin/paket-soal/${q.simulationId}`,
        },
      };
    }),
  ];

  // Exact lookup map + inverted token index for fast O(1) candidate lookup across thousands of items
  const exactMap = new Map<string, IndexedDbRef[]>();
  const tokenIndex = new Map<string, number[]>();

  indexedRefs.forEach((ref, idx) => {
    if (ref.norm) {
      const arr = exactMap.get(ref.norm);
      if (arr) arr.push(ref);
      else exactMap.set(ref.norm, [ref]);
    }
    for (const tok of ref.tokenSet) {
      const list = tokenIndex.get(tok);
      if (list) list.push(idx);
      else tokenIndex.set(tok, [idx]);
    }
  });

  return pdfQuestions.map((pq) => {
    const norm = normalizeQuestionText(pq.questionText);
    const tokens = getContentTokens(norm);
    const usages: PdfQuestionUsage[] = [];
    const usageByKey = new Map<string, PdfQuestionUsage>();

    const addUsage = (u: PdfQuestionUsage, matchedQuestionId: string) => {
      const key = `${u.kind}:${u.targetId}`;
      const existing = usageByKey.get(key);
      if (existing) {
        if (existing.questionIds && !existing.questionIds.includes(matchedQuestionId)) {
          existing.questionIds.push(matchedQuestionId);
        }
        return;
      }
      const nextUsage: PdfQuestionUsage = {
        ...u,
        questionIds: [matchedQuestionId],
      };
      usageByKey.set(key, nextUsage);
      usages.push(nextUsage);
    };

    const exactMatches = exactMap.get(norm);
    if (exactMatches) {
      for (const m of exactMatches) addUsage(m.usage, m.questionId);
    }

    // Score only candidate DB items sharing at least 3 tokens
    if (tokens.length >= 4) {
      const hitCounts = new Map<number, number>();
      const uniqueToks = Array.from(new Set(tokens));
      for (const tok of uniqueToks) {
        const refIdxs = tokenIndex.get(tok);
        if (!refIdxs) continue;
        for (const rIdx of refIdxs) {
          hitCounts.set(rIdx, (hitCounts.get(rIdx) ?? 0) + 1);
        }
      }
      for (const [rIdx, hits] of hitCounts.entries()) {
        if (hits < 3) continue;
        const ref = indexedRefs[rIdx];
        if (ref.category !== pq.category) continue;
        if (computeSimilarity(norm, tokens, ref.norm, ref.tokens)) {
          addUsage(ref.usage, ref.questionId);
        }
      }
    }

    return {
      ...pq,
      usages,
      review: null,
    };
  });
}
