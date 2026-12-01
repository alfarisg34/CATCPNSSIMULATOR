export function estimateStudyMinutes(
  content: string,
  questionCount = 20
): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(4, Math.ceil(words / 140));
  const practiceMinutes = Math.round(questionCount * 0.55);
  const raw = readingMinutes + practiceMinutes;
  // Bulatkan ke kelipatan 5 terdekat agar rapi (minimal 10 menit)
  return Math.max(10, Math.round(raw / 5) * 5);
}
