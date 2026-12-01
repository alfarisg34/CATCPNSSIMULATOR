import { TWK_QUESTIONS, SeedSimulationQuestion } from "./questions-twk";
import { TIU_QUESTIONS } from "./questions-tiu";
import { TKP_QUESTIONS } from "./questions-tkp";

export interface SeedSimulation {
  slug: string;
  title: string;
  description: string;
  durationMinutes: number;
  isOfficialFormat: boolean;
  passingGradeTwk: number;
  passingGradeTiu: number;
  passingGradeTkp: number;
  questions: SeedSimulationQuestion[];
}

export const SEED_SIMULATIONS: SeedSimulation[] = [
  {
    slug: "simulasi-cat-skd-resmi-paket-1",
    title: "Simulasi CAT SKD CPNS 2026 — Standar Resmi BKN (110 Soal)",
    description:
      "Simulasi penuh sesuai format resmi CAT BKN: 30 soal TWK, 35 soal TIU, dan 45 soal TKP dalam waktu 100 menit. Passing Grade Umum: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166.",
    durationMinutes: 100,
    isOfficialFormat: true,
    passingGradeTwk: 65,
    passingGradeTiu: 80,
    passingGradeTkp: 166,
    questions: [...TWK_QUESTIONS, ...TIU_QUESTIONS, ...TKP_QUESTIONS],
  },
  {
    slug: "simulasi-cat-mini-twk-kebangsaan",
    title: "Simulasi CAT Fokus TWK — Pilar Negara & Kebangsaan (30 Soal)",
    description:
      "Latihan intensif khusus Tes Wawasan Kebangsaan (Nasionalisme, Integritas, Bela Negara, Pilar Negara, dan Bahasa Indonesia) dengan target Passing Grade ≥ 65.",
    durationMinutes: 25,
    isOfficialFormat: false,
    passingGradeTwk: 65,
    passingGradeTiu: 0,
    passingGradeTkp: 0,
    questions: [...TWK_QUESTIONS],
  },
  {
    slug: "simulasi-cat-mini-tiu-intelegensia",
    title: "Simulasi CAT Fokus TIU — Verbal, Numerik & Figural (35 Soal)",
    description:
      "Latihan kecepatan dan ketepatan Tes Intelegensia Umum (Analogi, Silogisme, Deret, Soal Cerita, Perbandingan Kuantitatif, dan Figural) dengan target Passing Grade ≥ 80.",
    durationMinutes: 35,
    isOfficialFormat: false,
    passingGradeTwk: 0,
    passingGradeTiu: 80,
    passingGradeTkp: 0,
    questions: [...TIU_QUESTIONS],
  },
  {
    category: undefined,
    slug: "simulasi-cat-mini-tkp-karakteristik",
    title: "Simulasi CAT Fokus TKP — Etika ASN & Anti-Radikalisme (45 Soal)",
    description:
      "Latihan Tes Karakteristik Pribadi (skala bobot 1–5) mencakup Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, dan Anti-Radikalisme. Target ≥ 166.",
    durationMinutes: 40,
    isOfficialFormat: false,
    passingGradeTwk: 0,
    passingGradeTiu: 0,
    passingGradeTkp: 166,
    questions: [...TKP_QUESTIONS],
  } as SeedSimulation,
  {
    slug: "simulasi-cat-campuran-hots-30",
    title: "Tryout CAT Campuran HOTS & Penalaran (30 Soal)",
    description:
      "Paket simulasi ringkas 30 menit berisi 10 soal TWK, 10 soal TIU, dan 10 soal TKP pilihan untuk pemanasan harian sebelum tryout penuh.",
    durationMinutes: 30,
    isOfficialFormat: false,
    passingGradeTwk: 25,
    passingGradeTiu: 25,
    passingGradeTkp: 38,
    questions: [
      ...TWK_QUESTIONS.slice(0, 10),
      ...TIU_QUESTIONS.slice(10, 20),
      ...TKP_QUESTIONS.slice(0, 10),
    ],
  },
  {
    slug: "simulasi-cat-evaluasi-kilat-15",
    title: "Simulasi CAT Evaluasi Kilat 15 Menit (15 Soal)",
    description:
      "Simulasi cepat 15 menit (5 TWK, 5 TIU, 5 TKP) untuk menguji manajemen waktu dan fitur CAT (navigasi soal, ragu-ragu, dan hapus pilihan).",
    durationMinutes: 15,
    isOfficialFormat: false,
    passingGradeTwk: 15,
    passingGradeTiu: 15,
    passingGradeTkp: 18,
    questions: [
      ...TWK_QUESTIONS.slice(20, 25),
      ...TIU_QUESTIONS.slice(25, 30),
      ...TKP_QUESTIONS.slice(30, 35),
    ],
  },
];
