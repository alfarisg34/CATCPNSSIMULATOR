import { prisma } from "./prisma";
import { scoreQuestion } from "./scoring";

export async function finalizeAttempt(attemptId: string) {
  const attempt = await prisma.simulationAttempt.findUnique({
    where: { id: attemptId },
    include: {
      simulation: {
        include: {
          questions: true,
        },
      },
      answers: true,
    },
  });

  if (!attempt) {
    throw new Error("Attempt tidak ditemukan");
  }

  if (attempt.status === "COMPLETED") {
    return attempt;
  }

  const answerMap = new Map(
    attempt.answers.map((a) => [a.questionId, a.selectedOption])
  );

  let twkScore = 0;
  let tiuScore = 0;
  let tkpScore = 0;
  let pbjpScore = 0;

  for (const q of attempt.simulation.questions) {
    const selected = answerMap.get(q.id);
    const pts = scoreQuestion({
      category: q.category,
      selectedOption: selected,
      correctOption: q.correctOption,
      optionScores: q.optionScores,
    });

    if (q.category === "TWK") twkScore += pts;
    else if (q.category === "TIU") tiuScore += pts;
    else if (q.category === "TKP") tkpScore += pts;
    else if (q.category === "PBJP") pbjpScore += pts;
  }

  const totalScore = twkScore + tiuScore + tkpScore + pbjpScore;

  const isPbjp =
    attempt.simulation.program === "PBJP" ||
    attempt.simulation.passingGradeTotal !== null;

  const passed = isPbjp
    ? totalScore >=
      (attempt.simulation.passingGradeTotal ??
        Math.round(attempt.simulation.questions.length * 5 * 0.65))
    : twkScore >= attempt.simulation.passingGradeTwk &&
      tiuScore >= attempt.simulation.passingGradeTiu &&
      tkpScore >= attempt.simulation.passingGradeTkp;

  return prisma.simulationAttempt.update({
    where: { id: attempt.id },
    data: {
      status: "COMPLETED",
      completedAt: new Date(),
      pausedAt: null,
      twkScore,
      tiuScore,
      tkpScore,
      totalScore,
      passed,
    },
  });
}
