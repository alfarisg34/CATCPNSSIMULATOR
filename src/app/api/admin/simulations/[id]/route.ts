import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { invalidateBankSoalCache } from "@/lib/pdf-question-bank";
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
  const description =
    typeof body.description === "string" && body.description.trim()
      ? body.description.trim()
      : existing.description;
  const durationMinutes =
    body.durationMinutes !== undefined
      ? Math.max(1, Number(body.durationMinutes) || 100)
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
  const isPublished =
    typeof body.isPublished === "boolean"
      ? body.isPublished
      : existing.isPublished;

  const updated = await prisma.simulation.update({
    where: { id },
    data: {
      title,
      description,
      durationMinutes,
      passingGradeTwk,
      passingGradeTiu,
      passingGradeTkp,
      isPublished,
    },
    include: { _count: { select: { questions: true } } },
  });

  invalidateBankSoalCache();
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
  return NextResponse.json({ ok: true });
}
