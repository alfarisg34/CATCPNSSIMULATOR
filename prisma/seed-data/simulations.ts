import { TWK_QUESTIONS, SeedSimulationQuestion } from "./questions-twk";
import { TIU_QUESTIONS } from "./questions-tiu";
import { TKP_QUESTIONS } from "./questions-tkp";
import { FIGURAL_IMAGE_QUESTIONS } from "./questions-figural-images";
import { PAKET_2_QUESTIONS, PAKET_3_QUESTIONS } from "./questions-paket-2-3";
import {
  LATIHAN_BEBAS_2_QUESTIONS,
  LATIHAN_BEBAS_3_QUESTIONS,
} from "./questions-bebas-2-3";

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
    slug: "latihan-bebas-skd-lengkap-tanpa-waktu-paket-2",
    title: "Latihan Bebas SKD Lengkap — Tanpa Batas Waktu (110 Soal) — Paket 2",
    description:
      "Paket lengkap 110 soal (30 TWK, 35 TIU, 45 TKP) tanpa timer (Paket 2) untuk belajar santai, mendalami pola soal, dan mengecek Passing Grade tanpa tekanan waktu.",
    durationMinutes: 0,
    isOfficialFormat: false,
    passingGradeTwk: 65,
    passingGradeTiu: 80,
    passingGradeTkp: 166,
    questions: [...LATIHAN_BEBAS_2_QUESTIONS],
  },
  {
    slug: "latihan-bebas-skd-lengkap-tanpa-waktu-paket-3",
    title: "Latihan Bebas SKD Lengkap — Tanpa Batas Waktu (110 Soal) — Paket 3",
    description:
      "Paket lengkap 110 soal (30 TWK, 35 TIU, 45 TKP) tanpa timer (Paket 3) untuk belajar santai, mendalami pola soal, dan mengecek Passing Grade tanpa tekanan waktu.",
    durationMinutes: 0,
    isOfficialFormat: false,
    passingGradeTwk: 65,
    passingGradeTiu: 80,
    passingGradeTkp: 166,
    questions: [...LATIHAN_BEBAS_3_QUESTIONS],
  },
  {
    slug: "simulasi-cat-skd-resmi-paket-2",
    title: "Simulasi CAT SKD CPNS 2026 — Standar Resmi BKN (110 Soal) — Paket 2",
    description:
      "Simulasi penuh Paket 2 sesuai format resmi CAT BKN: 30 soal TWK, 35 soal TIU, dan 45 soal TKP dalam waktu 100 menit. Passing Grade Umum: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166.",
    durationMinutes: 100,
    isOfficialFormat: true,
    passingGradeTwk: 65,
    passingGradeTiu: 80,
    passingGradeTkp: 166,
    questions: [...PAKET_2_QUESTIONS],
  },
  {
    slug: "simulasi-cat-skd-resmi-paket-3",
    title: "Simulasi CAT SKD CPNS 2026 — Standar Resmi BKN (110 Soal) — Paket 3",
    description:
      "Simulasi penuh Paket 3 sesuai format resmi CAT BKN: 30 soal TWK, 35 soal TIU, dan 45 soal TKP dalam waktu 100 menit. Passing Grade Umum: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166.",
    durationMinutes: 100,
    isOfficialFormat: true,
    passingGradeTwk: 65,
    passingGradeTiu: 80,
    passingGradeTkp: 166,
    questions: [...PAKET_3_QUESTIONS],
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
  // ==================== 5 PAKET TANPA BATAS WAKTU ====================
  {
    slug: "latihan-bebas-skd-lengkap-tanpa-waktu",
    title: "Latihan Bebas SKD Lengkap — Tanpa Batas Waktu (110 Soal)",
    description:
      "Paket lengkap 110 soal (30 TWK, 35 TIU, 45 TKP) tanpa timer untuk belajar santai, mendalami pola soal, dan mengecek Passing Grade tanpa tekanan waktu.",
    durationMinutes: 0,
    isOfficialFormat: false,
    passingGradeTwk: 65,
    passingGradeTiu: 80,
    passingGradeTkp: 166,
    questions: [...TWK_QUESTIONS, ...TIU_QUESTIONS, ...TKP_QUESTIONS],
  },
  {
    slug: "latihan-bebas-skd-lengkap-tanpa-waktu-paket-2",
    title: "Latihan Bebas SKD Lengkap — Tanpa Batas Waktu (110 Soal) — Paket 2",
    description:
      "Paket lengkap 110 soal (30 TWK, 35 TIU, 45 TKP) tanpa timer (Paket 2) untuk belajar santai, mendalami pola soal, dan mengecek Passing Grade tanpa tekanan waktu.",
    durationMinutes: 0,
    isOfficialFormat: false,
    passingGradeTwk: 65,
    passingGradeTiu: 80,
    passingGradeTkp: 166,
    questions: [...LATIHAN_BEBAS_2_QUESTIONS],
  },
  {
    slug: "latihan-bebas-skd-lengkap-tanpa-waktu-paket-3",
    title: "Latihan Bebas SKD Lengkap — Tanpa Batas Waktu (110 Soal) — Paket 3",
    description:
      "Paket lengkap 110 soal (30 TWK, 35 TIU, 45 TKP) tanpa timer (Paket 3) untuk belajar santai, mendalami pola soal, dan mengecek Passing Grade tanpa tekanan waktu.",
    durationMinutes: 0,
    isOfficialFormat: false,
    passingGradeTwk: 65,
    passingGradeTiu: 80,
    passingGradeTkp: 166,
    questions: [...LATIHAN_BEBAS_3_QUESTIONS],
  },
  {
    slug: "simulasi-cat-skd-resmi-paket-2",
    title: "Simulasi CAT SKD CPNS 2026 — Standar Resmi BKN (110 Soal) — Paket 2",
    description:
      "Simulasi penuh Paket 2 sesuai format resmi CAT BKN: 30 soal TWK, 35 soal TIU, dan 45 soal TKP dalam waktu 100 menit. Passing Grade Umum: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166.",
    durationMinutes: 100,
    isOfficialFormat: true,
    passingGradeTwk: 65,
    passingGradeTiu: 80,
    passingGradeTkp: 166,
    questions: [...PAKET_2_QUESTIONS],
  },
  {
    slug: "simulasi-cat-skd-resmi-paket-3",
    title: "Simulasi CAT SKD CPNS 2026 — Standar Resmi BKN (110 Soal) — Paket 3",
    description:
      "Simulasi penuh Paket 3 sesuai format resmi CAT BKN: 30 soal TWK, 35 soal TIU, dan 45 soal TKP dalam waktu 100 menit. Passing Grade Umum: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166.",
    durationMinutes: 100,
    isOfficialFormat: true,
    passingGradeTwk: 65,
    passingGradeTiu: 80,
    passingGradeTkp: 166,
    questions: [...PAKET_3_QUESTIONS],
  },
  {
    slug: "latihan-bebas-twk-tanpa-waktu",
    title: "Latihan Bebas TWK — Wawasan Kebangsaan Tanpa Waktu (30 Soal)",
    description:
      "Latihan mandiri 30 soal TWK (Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Indonesia) tanpa batas waktu.",
    durationMinutes: 0,
    isOfficialFormat: false,
    passingGradeTwk: 65,
    passingGradeTiu: 0,
    passingGradeTkp: 0,
    questions: [...TWK_QUESTIONS],
  },
  {
    slug: "latihan-bebas-tiu-tanpa-waktu",
    title: "Latihan Bebas TIU — Verbal, Numerik & Figural Tanpa Waktu (35 Soal)",
    description:
      "Latihan mandiri 35 soal TIU tanpa timer agar Anda leluasa melatih ketelitian hitungan, deret angka, silogisme, dan penalaran analitis.",
    durationMinutes: 0,
    isOfficialFormat: false,
    passingGradeTwk: 0,
    passingGradeTiu: 80,
    passingGradeTkp: 0,
    questions: [...TIU_QUESTIONS],
  },
  {
    slug: "latihan-bebas-tkp-tanpa-waktu",
    title: "Latihan Bebas TKP — Karakteristik Pribadi Tanpa Waktu (45 Soal)",
    description:
      "Latihan mandiri 45 soal TKP (skala bobot 1–5) tanpa batas waktu untuk memahami pola pilihan jawaban bernilai 5 terbaik.",
    durationMinutes: 0,
    isOfficialFormat: false,
    passingGradeTwk: 0,
    passingGradeTiu: 0,
    passingGradeTkp: 166,
    questions: [...TKP_QUESTIONS],
  },
  {
    slug: "latihan-bebas-campuran-hots-tanpa-waktu",
    title: "Latihan Bebas Campuran HOTS — Tanpa Batas Waktu (30 Soal)",
    description:
      "Paket 30 soal campuran (10 TWK, 10 TIU, 10 TKP) tanpa timer untuk latihan harian yang fokus pada pemahaman konsep.",
    durationMinutes: 0,
    isOfficialFormat: false,
    passingGradeTwk: 25,
    passingGradeTiu: 25,
    passingGradeTkp: 38,
    questions: [
      ...TWK_QUESTIONS.slice(10, 20),
      ...TIU_QUESTIONS.slice(15, 25),
      ...TKP_QUESTIONS.slice(15, 25),
    ],
  },
  // ==================== PAKET KHUSUS SOAL GAMBAR (FIGURAL) ====================
  {
    slug: "simulasi-cat-figural-gambar-25m",
    title: "Simulasi CAT Khusus Tes Figural & Soal Gambar (21 Soal)",
    description:
      "Latihan intensif Tes Kemampuan Figural berbasis gambar asli (Deret Gambar, Perbedaan Gambar, dan Geometri Visual) dalam waktu 25 menit.",
    durationMinutes: 25,
    isOfficialFormat: false,
    passingGradeTwk: 0,
    passingGradeTiu: 60,
    passingGradeTkp: 0,
    questions: [...FIGURAL_IMAGE_QUESTIONS],
  },
  {
    slug: "latihan-bebas-figural-gambar-tanpa-waktu",
    title: "Latihan Bebas Tes Figural & Soal Gambar — Tanpa Waktu (21 Soal)",
    description:
      "Latihan santai tanpa batas waktu khusus soal-soal gambar TIU Figural (Deret Gambar, Perbedaan Pola, dan Geometri Visual) lengkap dengan pembahasan.",
    durationMinutes: 0,
    isOfficialFormat: false,
    passingGradeTwk: 0,
    passingGradeTiu: 60,
    passingGradeTkp: 0,
    questions: [...FIGURAL_IMAGE_QUESTIONS],
  },
];
