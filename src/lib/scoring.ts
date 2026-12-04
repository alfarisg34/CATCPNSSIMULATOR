import { SkdCategory } from "@prisma/client";

export type OptionKey = "A" | "B" | "C" | "D" | "E";

export const OFFICIAL_SKD_RULES = {
  TWK: {
    label: "Tes Wawasan Kebangsaan (TWK)",
    questionCount: 30,
    correctPoints: 5,
    wrongPoints: 0,
    emptyPoints: 0,
    maxScore: 150,
    passingGradeUmum: 65,
  },
  TIU: {
    label: "Tes Intelegensia Umum (TIU)",
    questionCount: 35,
    correctPoints: 5,
    wrongPoints: 0,
    emptyPoints: 0,
    maxScore: 175,
    passingGradeUmum: 80,
  },
  TKP: {
    label: "Tes Karakteristik Pribadi (TKP)",
    questionCount: 45,
    minPoints: 1,
    maxPoints: 5,
    emptyPoints: 0,
    maxScore: 225,
    passingGradeUmum: 166,
  },
  TOTAL_QUESTIONS: 110,
  DURATION_MINUTES: 100,
  MAX_TOTAL_SCORE: 550,
  MIN_PASSING_CUMULATIVE_UMUM: 311,
} as const;

export const REGULATION_REF = {
  number: "KepmenPANRB Nomor 674 Tahun 2026",
  date: "20 November 2026",
  title:
    "Mekanisme Seleksi Pengadaan Pegawai Negeri Sipil dan Nilai Ambang Batas Seleksi Kompetensi Dasar Tahun Anggaran 2026",
} as const;

export interface FormasiRule {
  id: string;
  label: string;
  description: string;
  pgTwk: number | null;
  pgTiu: number | null;
  pgTkp: number | null;
  pgCumulative: number | null;
  isDynamicThreshold?: boolean;
}

export const FORMASI_PASSING_GRADES: FormasiRule[] = [
  {
    id: "umum",
    label: "Kebutuhan Umum",
    description:
      "Wajib memenuhi nilai ambang batas pada ketiga subtes: TWK ≥ 65, TIU ≥ 80, dan TKP ≥ 166.",
    pgTwk: 65,
    pgTiu: 80,
    pgTkp: 166,
    pgCumulative: 311,
  },
  {
    id: "cumlaude",
    label: "Putra/Putri Lulusan Terbaik (Cum Laude) & Diaspora",
    description:
      "Nilai kumulatif SKD paling rendah 311 dan nilai TIU paling rendah 85 (TWK & TKP tanpa ambang tersendiri).",
    pgTwk: null,
    pgTiu: 85,
    pgTkp: null,
    pgCumulative: 311,
  },
  {
    id: "disabilitas",
    label: "Penyandang Disabilitas",
    description:
      "Nilai kumulatif SKD paling rendah 286 dan nilai TIU paling rendah 60 (TWK & TKP tanpa ambang tersendiri).",
    pgTwk: null,
    pgTiu: 60,
    pgTkp: null,
    pgCumulative: 286,
  },
  {
    id: "papua",
    label: "Putra/Putri Papua",
    description:
      "Khusus Instansi Pusat: nilai kumulatif SKD paling rendah 286 dan nilai TIU paling rendah 60 (TWK & TKP tanpa ambang tersendiri).",
    pgTwk: null,
    pgTiu: 60,
    pgTkp: null,
    pgCumulative: 286,
  },
  {
    id: "olahragawan",
    label: "Olahragawan Berprestasi (Kemenpora)",
    description:
      "Nilai ambang batas diberlakukan berdasarkan nilai terendah dari pelamar pada kebutuhan khusus olahragawan berprestasi.",
    pgTwk: null,
    pgTiu: null,
    pgTkp: null,
    pgCumulative: null,
    isDynamicThreshold: true,
  },
];

export function scoreQuestion(params: {
  category: SkdCategory;
  selectedOption: string | null | undefined;
  correctOption: string | null | undefined;
  optionScores: unknown;
}): number {
  const { category, selectedOption, correctOption, optionScores } = params;
  if (!selectedOption) return 0;

  if (category === "TKP") {
    if (optionScores && typeof optionScores === "object") {
      const scores = optionScores as Record<string, number>;
      const val = scores[selectedOption];
      return typeof val === "number" ? val : 0;
    }
    return 0;
  }

  // TWK & TIU: Benar = 5, Salah = 0, Kosong = 0
  return selectedOption === correctOption ? 5 : 0;
}

export function evaluateFormasiPassingGrade(
  formasiId: string,
  twk: number,
  tiu: number,
  tkp: number
): { passed: boolean | null; total: number; rule: FormasiRule } {
  const rule =
    FORMASI_PASSING_GRADES.find((f) => f.id === formasiId) ??
    FORMASI_PASSING_GRADES[0];
  const total = twk + tiu + tkp;

  if (rule.isDynamicThreshold) {
    return { passed: null, total, rule };
  }

  const twkOk = rule.pgTwk === null || twk >= rule.pgTwk;
  const tiuOk = rule.pgTiu === null || tiu >= rule.pgTiu;
  const tkpOk = rule.pgTkp === null || tkp >= rule.pgTkp;
  const cumOk = rule.pgCumulative === null || total >= rule.pgCumulative;

  return {
    passed: twkOk && tiuOk && tkpOk && cumOk,
    total,
    rule,
  };
}

export function evaluateAllFixedFormasi(twk: number, tiu: number, tkp: number) {
  return FORMASI_PASSING_GRADES.filter((f) => !f.isDynamicThreshold).map((f) =>
    evaluateFormasiPassingGrade(f.id, twk, tiu, tkp)
  );
}
