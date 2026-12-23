import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { invalidateBankSoalCache } from "@/lib/pdf-question-bank";
import { invalidateSimulationCatalogCache } from "@/lib/simulation-catalog";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const simulation = await prisma.simulation.findUnique({
    where: { id },
    include: {
      questions: {
        orderBy: { order: "asc" },
      },
      allowedUsers: {
        select: { userId: true },
      },
    },
  });

  if (!simulation) {
    return NextResponse.json(
      { error: "Paket simulasi tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ simulation });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const existing = await prisma.simulation.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json(
      { error: "Paket simulasi tidak ditemukan." },
      { status: 404 }
    );
  }

  const title =
    typeof body.title === "string" && body.title.trim()
      ? body.title.trim()
      : existing.title;
  const program: string =
    typeof body.program === "string" && body.program.trim()
      ? body.program.trim().toUpperCase()
      : existing.program;
  const description =
    typeof body.description === "string" && body.description.trim()
      ? body.description.trim()
      : existing.description;
  const durationMinutes =
    body.durationMinutes !== undefined
      ? Math.max(0, Number(body.durationMinutes) || 0)
      : existing.durationMinutes;
  const passingGradeTwk =
    body.passingGradeTwk !== undefined
      ? Math.max(0, Number(body.passingGradeTwk) || 0)
      : existing.passingGradeTwk;
  const passingGradeTiu =
    body.passingGradeTiu !== undefined
      ? Math.max(0, Number(body.passingGradeTiu) || 0)
      : existing.passingGradeTiu;
  const passingGradeTkp =
    body.passingGradeTkp !== undefined
      ? Math.max(0, Number(body.passingGradeTkp) || 0)
      : existing.passingGradeTkp;
  const passingGradeTotal =
    body.passingGradeTotal !== undefined
      ? body.passingGradeTotal === null
        ? null
        : Math.max(0, Number(body.passingGradeTotal) || 0)
      : existing.passingGradeTotal;
  const isPublished =
    typeof body.isPublished === "boolean"
      ? body.isPublished
      : existing.isPublished;
  const isRestricted =
    typeof body.isRestricted === "boolean"
      ? body.isRestricted
      : existing.isRestricted;
  const hasAllowedUsersField = Array.isArray(body.allowedUserIds);
  const allowedUserIds: string[] = hasAllowedUsersField
    ? Array.from(
        new Set(
          body.allowedUserIds.filter(
            (uid: unknown): uid is string =>
              typeof uid === "string" && uid.trim().length > 0
          )
        )
      )
    : [];

  const updated = await prisma.$transaction(async (tx) => {
    const sim = await tx.simulation.update({
      where: { id },
      data: {
        title,
        program,
        description,
        durationMinutes,
        passingGradeTwk,
        passingGradeTiu,
        passingGradeTkp,
        passingGradeTotal,
        isPublished,
        isRestricted,
      },
      include: {
        _count: { select: { questions: true, allowedUsers: true } },
      },
    });

    if (hasAllowedUsersField || !isRestricted) {
      await tx.simulationAccess.deleteMany({ where: { simulationId: id } });
      if (isRestricted && allowedUserIds.length > 0) {
        await tx.simulationAccess.createMany({
          data: allowedUserIds.map((userId) => ({ simulationId: id, userId })),
          skipDuplicates: true,
        });
      }
    }

    return sim;
  });

  invalidateBankSoalCache();
  invalidateSimulationCatalogCache();
  return NextResponse.json({ simulation: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  await prisma.simulation.delete({ where: { id } });
  invalidateBankSoalCache();
  invalidateSimulationCatalogCache();
  return NextResponse.json({ ok: true });
}
