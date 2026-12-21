import { notFound, redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { canUserAccessSimulation } from "@/lib/simulation-access";
import { prisma } from "@/lib/prisma";
import { finalizeAttempt } from "@/lib/grade-attempt";
import { computeAttemptTimerState } from "@/lib/attempt-timer";
import { CatExamClient } from "@/components/CatExamClient";

export default async function CatExamPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const { attemptId } = await params;

  const attempt = await prisma.simulationAttempt.findUnique({
    where: { id: attemptId },
    include: {
      simulation: {
        include: {
          questions: {
            orderBy: { order: "asc" },
            select: {
              id: true,
              order: true,
              category: true,
              subtopic: true,
              questionText: true,
              imageUrl: true,
              optionA: true,
              optionB: true,
              optionC: true,
              optionD: true,
              optionE: true,
            },
          },
        },
      },
      answers: {
        select: {
          questionId: true,
          selectedOption: true,
          isFlagged: true,
        },
      },
    },
  });

  if (!attempt || attempt.userId !== user.userId) {
    notFound();
  }

  const access = await canUserAccessSimulation(
    attempt.simulationId,
    user.userId,
    user.role,
    user.hasCpnsAccess,
    user.hasPbjpAccess,
    user.allowedProgramCodes
  );
  if (!access.allowed) {
    notFound();
  }

  if (attempt.status === "COMPLETED") {
    redirect(`/simulasi/hasil/${attempt.id}`);
  }

  const serverNowMs = Date.now();
  const timerState = computeAttemptTimerState(
    attempt,
    attempt.simulation.durationMinutes,
    serverNowMs
  );

  if (timerState.isExpired) {
    await finalizeAttempt(attempt.id);
    redirect(`/simulasi/hasil/${attempt.id}`);
  }

  return (
    <CatExamClient
      attemptId={attempt.id}
      simulationTitle={attempt.simulation.title}
      program={attempt.simulation.program}
      hasTimer={timerState.hasTimer}
      initialRemainingSeconds={timerState.remainingSeconds}
      initiallyPaused={timerState.isPaused}
      expiresAtMs={timerState.expiresAtMs}
      serverNowMs={serverNowMs}
      questions={attempt.simulation.questions}
      initialAnswers={attempt.answers}
    />
  );
}
