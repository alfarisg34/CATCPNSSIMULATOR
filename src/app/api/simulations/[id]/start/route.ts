import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { finalizeAttempt } from "@/lib/grade-attempt";
import { recordUserActivity } from "@/lib/activity-log";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: simulationId } = await context.params;
  const body = await req.json().catch(() => ({}));
  const forceNew = Boolean(body?.forceNew);

  const simulation = await prisma.simulation.findUnique({
    where: { id: simulationId },
    include: {
      allowedUsers: {
        where: { userId: user.userId },
        select: { id: true },
        take: 1,
      },
    },
  });

  if (!simulation || !simulation.isPublished) {
    return NextResponse.json(
      { error: "Simulasi tidak ditemukan." },
      { status: 404 }
    );
  }

  if (
    user.role !== "ADMIN" &&
    ((simulation.program === "CPNS" && !user.hasCpnsAccess) ||
      (simulation.program === "PBJP" && !user.hasPbjpAccess) ||
      (simulation.isRestricted && simulation.allowedUsers.length === 0))
  ) {
    return NextResponse.json(
      { error: "Anda tidak memiliki akses ke paket soal ini." },
      { status: 403 }
    );
  }

  // Cek apakah ada attempt IN_PROGRESS
  const existing = await prisma.simulationAttempt.findFirst({
    where: {
      userId: user.userId,
      simulationId: simulation.id,
      status: "IN_PROGRESS",
    },
    orderBy: { startedAt: "desc" },
  });

  if (existing) {
    const hasTimer = simulation.durationMinutes > 0;
    const expiresAt =
      existing.startedAt.getTime() + simulation.durationMinutes * 60 * 1000;
    if (hasTimer && Date.now() >= expiresAt) {
      await finalizeAttempt(existing.id);
    } else if (!forceNew) {
      return NextResponse.json({ attemptId: existing.id });
    } else {
      await finalizeAttempt(existing.id);
    }
  }

  const created = await prisma.simulationAttempt.create({
    data: {
      userId: user.userId,
      simulationId: simulation.id,
      status: "IN_PROGRESS",
    },
  });

  await recordUserActivity({
    userId: user.userId,
    type: "SIMULATION_START",
    detail: simulation.title,
  });

  return NextResponse.json({ attemptId: created.id });
}
