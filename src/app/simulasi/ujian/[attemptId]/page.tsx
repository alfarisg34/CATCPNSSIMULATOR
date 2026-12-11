import { notFound, redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { canUserAccessSimulation } from "@/lib/simulation-access";
import { prisma } from "@/lib/prisma";
import { finalizeAttempt } from "@/lib/grade-attempt";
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

  const hasTimer = attempt.simulation.durationMinutes > 0;
  const expiresAtMs = hasTimer
    ? attempt.startedAt.getTime() +
      attempt.simulation.durationMinutes * 60 * 1000
    : null;

  if (expiresAtMs !== null && Date.now() >= expiresAtMs) {
    await finalizeAttempt(attempt.id);
    redirect(`/simulasi/hasil/${attempt.id}`);
  }

  return (
    <CatExamClient
      attemptId={attempt.id}
      simulationTitle={attempt.simulation.title}
      program={attempt.simulation.program}
      expiresAtMs={expiresAtMs}
      questions={attempt.simulation.questions}
      initialAnswers={attempt.answers}
    />
  );
}
