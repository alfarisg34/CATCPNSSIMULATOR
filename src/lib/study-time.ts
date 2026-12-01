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

  const readingMinutes =
    words > 0
      ? Math.max(3, words / wpm) + sections * 0.6
      : questionCount >= 100
      ? 0
      : questionCount <= 5
      ? 4
      : 8;
  const practiceMinutes = questionCount * perQuestion;

  const minMinutes = questionCount <= 5 ? 5 : 10;
  return Math.max(minMinutes, Math.round(readingMinutes + practiceMinutes));
}
