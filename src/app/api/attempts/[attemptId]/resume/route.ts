import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { computeAttemptTimerState } from "@/lib/attempt-timer";
import { finalizeAttempt } from "@/lib/grade-attempt";

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ attemptId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { attemptId } = await context.params;
  const attempt = await prisma.simulationAttempt.findUnique({
    where: { id: attemptId },
    include: { simulation: { select: { durationMinutes: true } } },
  });

  if (!attempt || attempt.userId !== user.userId) {
    return NextResponse.json(
      { error: "Sesi ujian tidak ditemukan." },
      { status: 404 }
    );
  }

  if (attempt.status !== "IN_PROGRESS") {
    return NextResponse.json({ finalized: true, remainingSeconds: 0 });
  }

  const now = new Date();
  const nowMs = now.getTime();
  const timer = computeAttemptTimerState(
    attempt,
    attempt.simulation.durationMinutes,
    nowMs
  );

  if (!timer.hasTimer) {
    return NextResponse.json({
      hasTimer: false,
      remainingSeconds: null,
      expiresAtMs: null,
      serverNowMs: nowMs,
    });
  }

  if (timer.isExpired) {
    await finalizeAttempt(attempt.id);
    return NextResponse.json({ finalized: true, remainingSeconds: 0 });
  }

  if (attempt.pausedAt) {
    const remainingSeconds = timer.remainingSeconds ?? 0;
    await prisma.simulationAttempt.update({
      where: { id: attempt.id },
      data: {
        pausedAt: null,
        lastResumedAt: now,
      },
    });
    return NextResponse.json({
      hasTimer: true,
      remainingSeconds,
      expiresAtMs: nowMs + remainingSeconds * 1000,
      serverNowMs: nowMs,
    });
  }

  return NextResponse.json({
    hasTimer: true,
    remainingSeconds: timer.remainingSeconds,
    expiresAtMs: timer.expiresAtMs,
    serverNowMs: nowMs,
  });
}
