import { SeedExampleQuestion, SeedModule } from "./modules";
import { TWK_QUESTIONS, SeedSimulationQuestion } from "./questions-twk";
import { TIU_QUESTIONS } from "./questions-tiu";
import { TKP_QUESTIONS } from "./questions-tkp";
import { FIGURAL_IMAGE_QUESTIONS } from "./questions-figural-images";
import { EXTRA_MODULES } from "./modules-extra";
import { COMPLETE_PDF_MODULES } from "./modules-complete";
import { SEED_MODULES } from "./modules";

function toExampleQuestion(q: SeedSimulationQuestion): SeedExampleQuestion {
  return {
    questionText: q.questionText,
    imageUrl: q.imageUrl,
    optionA: q.optionA,
    optionB: q.optionB,
    optionC: q.optionC,
    optionD: q.optionD,
    optionE: q.optionE,
    correctOption: q.correctOption,
    optionScores: q.optionScores,
    explanation: q.explanation,
  };
}

const SLUG_SUBTOPIC_HINTS: Record<string, string[]> = {
  "twk-nasionalisme": ["Nasionalisme"],
  "twk-integritas": ["Integritas"],
  "twk-bela-negara": ["Bela Negara"],
  "twk-pilar-negara": ["Pilar Negara"],
  "twk-bahasa-indonesia": ["Bahasa Indonesia"],
  "twk-pancasila-mendalam": ["Pilar Negara"],
  "twk-amandemen-uud-1945": ["Pilar Negara"],
  "twk-bhinneka-tunggal-ika": ["Pilar Negara", "Nasionalisme"],
  "twk-nkri-tata-negara-pemda": ["Pilar Negara"],
  "twk-sejarah-perjuangan-bangsa": ["Nasionalisme", "Bela Negara"],
  "tiu-kemampuan-verbal": ["Verbal"],
  "tiu-kemampuan-numerik": ["Numerik"],
  "tiu-kemampuan-figural": ["Figural"],
  "tiu-analisa-verbal-lengkap": ["Verbal"],
  "tiu-berpikir-logis-analitis": ["Silogisme", "Analitis"],
  "tkp-pelayanan-publik": ["Pelayanan Publik"],
  "tkp-jejaring-kerja": ["Jejaring Kerja"],
  "tkp-sosial-budaya": ["Sosial Budaya"],
  "tkp-tik": ["TIK"],
  "tkp-profesionalisme": ["Profesionalisme"],
  "tkp-anti-radikalisme": ["Anti-Radikalisme"],
  "tkp-integritas-prestasi-adaptasi": ["Profesionalisme", "Pelayanan Publik"],
  "tkp-kreativitas-kepemimpinan": ["Jejaring Kerja", "TIK"],
  "twk-demokrasi-indonesia": ["Pilar Negara", "Nasionalisme"],
  "twk-negara-konstitusi-ham": ["Pilar Negara"],
  "twk-geopolitik-wawasan-nusantara": ["Nasionalisme", "Bela Negara"],
  "twk-sejarah-indonesia-dunia": ["Nasionalisme", "Bela Negara"],
  "tiu-pemahaman-bacaan": ["Verbal"],
  "tiu-aljabar-geometri-statistika": ["Numerik", "Geometri"],
};

export function getTwentyExampleQuestions(
  mod: SeedModule
): SeedExampleQuestion[] {
  const result: SeedExampleQuestion[] = [...mod.exampleQuestions];
  const seenTexts = new Set(result.map((q) => q.questionText.trim()));

  if (result.length >= 20) {
    return result.slice(0, 20);
  }

  const hints = SLUG_SUBTOPIC_HINTS[mod.slug] ?? [];
  const allModulesInCat = [
    ...SEED_MODULES,
    ...EXTRA_MODULES,
    ...COMPLETE_PDF_MODULES,
  ]
    .filter((m) => m.category === mod.category && m.slug !== mod.slug)
    .flatMap((m) => m.exampleQuestions);

  let simPool: SeedSimulationQuestion[] = [];
  if (mod.category === "TWK") simPool = TWK_QUESTIONS;
  else if (mod.category === "TIU")
    simPool =
      mod.slug === "tiu-kemampuan-figural"
        ? [...FIGURAL_IMAGE_QUESTIONS, ...TIU_QUESTIONS]
        : [...TIU_QUESTIONS, ...FIGURAL_IMAGE_QUESTIONS];
  else simPool = TKP_QUESTIONS;

  // 1. Prioritize matching subtopics from simulation pool
  const matchingSubtopic = simPool.filter((q) =>
    hints.some((h) => q.subtopic.toLowerCase().includes(h.toLowerCase()))
  );
  const otherSim = simPool.filter(
    (q) => !hints.some((h) => q.subtopic.toLowerCase().includes(h.toLowerCase()))
  );

  const candidates: SeedExampleQuestion[] = [
    ...matchingSubtopic.map(toExampleQuestion),
    ...otherSim.map(toExampleQuestion),
    ...allModulesInCat,
  ];

  for (const cand of candidates) {
    if (result.length >= 20) break;
    const key = cand.questionText.trim();
    if (!seenTexts.has(key)) {
      seenTexts.add(key);
      result.push(cand);
    }
  }

  return result.slice(0, 20);
}
