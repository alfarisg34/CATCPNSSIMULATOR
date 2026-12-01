import type { SkdCategory } from "@prisma/client";
import pdfStats from "./materi-pdf-stats.json";

type PdfStat = { sources: number; pages: number };
const STATS_MAP = pdfStats as Record<string, PdfStat>;

export function estimateStudyMinutes(
  content: string,
  questionCount = 20,
  category?: SkdCategory,
  slug?: string
): number {
  const perQuestion =
    category === "TIU" ? 0.9 : category === "TKP" ? 0.7 : 0.65;
  const practiceMinutes = questionCount * perQuestion;

  // Parent Bab / parent Sub-Bab (100 questions, no direct PDF viewer)
  if (questionCount >= 100) {
    return Math.round(practiceMinutes);
  }

  let stat: PdfStat | undefined = slug ? STATS_MAP[slug] : undefined;
  if (!stat && slug && slug.startsWith("tkp-aspek-") && slug !== "tkp-aspek-aspek") {
    // Each TKP aspect sub-sub-bab shares the 11-page, 2-source TKP aspects PDF (~1-2 pages per aspect)
    stat = { sources: 2, pages: 2 };
  }

  let readingMinutes = 0;
  if (stat && stat.pages > 0) {
    const minPerPage =
      category === "TIU" ? 3.0 : category === "TKP" ? 2.0 : 2.5;
    const extraSourceMinutes = Math.max(0, stat.sources - 1) * 2;
    readingMinutes = stat.pages * minPerPage + extraSourceMinutes;
  } else {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    const sections = (content.match(/^##/gm) ?? []).length;
    const wpm = category === "TIU" ? 90 : category === "TKP" ? 130 : 115;
    readingMinutes =
      words > 0
        ? Math.max(3, words / wpm) + sections * 0.6
        : questionCount <= 5
        ? 4
        : 8;
  }

  const minMinutes = questionCount <= 5 ? 5 : 10;
  return Math.max(minMinutes, Math.round(readingMinutes + practiceMinutes));
}

export function formatStudyDuration(
  totalMinutes: number,
  compact = false
): string {
  const minsRounded = Math.max(0, Math.round(totalMinutes));
  if (minsRounded < 60) {
    return compact ? `${minsRounded}m` : `${minsRounded} menit`;
  }
  const hours = Math.floor(minsRounded / 60);
  const mins = minsRounded % 60;
  if (compact) {
    return mins > 0 ? `${hours}j ${mins}m` : `${hours}j`;
  }
  return mins > 0 ? `${hours} jam ${mins} menit` : `${hours} jam`;
}

export type ModuleDurationInput = {
  id: string;
  slug: string;
  parentId: string | null;
  category: SkdCategory;
  content: string;
  questionCount: number;
};

export function buildModuleDurationMap(modules: ModuleDurationInput[]): {
  ownMap: Map<string, number>;
  subtreeMap: Map<string, number>;
} {
  const ownMap = new Map<string, number>();
  const childrenMap = new Map<string, string[]>();

  for (const m of modules) {
    ownMap.set(
      m.id,
      estimateStudyMinutes(m.content, m.questionCount, m.category, m.slug)
    );
    if (m.parentId) {
      const list = childrenMap.get(m.parentId) ?? [];
      list.push(m.id);
      childrenMap.set(m.parentId, list);
    }
  }

  const subtreeMap = new Map<string, number>();
  function computeSubtree(id: string): number {
    const cached = subtreeMap.get(id);
    if (cached !== undefined) return cached;
    let total = ownMap.get(id) ?? 0;
    for (const childId of childrenMap.get(id) ?? []) {
      total += computeSubtree(childId);
    }
    subtreeMap.set(id, total);
    return total;
  }

  for (const m of modules) {
    computeSubtree(m.id);
  }

  return { ownMap, subtreeMap };
}
