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
  }

  const totalScore = twkScore + tiuScore + tkpScore;

  const passedTwk = twkScore >= attempt.simulation.passingGradeTwk;
  const passedTiu = tiuScore >= attempt.simulation.passingGradeTiu;
  const passedTkp = tkpScore >= attempt.simulation.passingGradeTkp;
  const passed = passedTwk && passedTiu && passedTkp;

  return prisma.simulationAttempt.update({
    where: { id: attempt.id },
    data: {
      status: "COMPLETED",
      completedAt: new Date(),
      twkScore,
      tiuScore,
      tkpScore,
      totalScore,
      passed,
    },
  });
}
