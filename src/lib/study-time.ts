import { SkdCategory } from "@prisma/client";

export function estimateStudyMinutes(
  content: string,
  questionCount = 20,
  category?: SkdCategory
): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const sections = (content.match(/^##/gm) ?? []).length;

  const wpm = category === "TIU" ? 90 : category === "TKP" ? 130 : 115;
  const perQuestion =
    category === "TIU" ? 0.9 : category === "TKP" ? 0.7 : 0.6;

  const readingMinutes = Math.max(3, words / wpm) + sections * 0.6;
  const practiceMinutes = questionCount * perQuestion;

  return Math.max(10, Math.round(readingMinutes + practiceMinutes));
}
