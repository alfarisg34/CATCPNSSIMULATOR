import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const VALID_OPTIONS = new Set(["A", "B", "C", "D", "E"]);

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ attemptId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { attemptId } = await context.params;
  const body = await req.json().catch(() => null);

  if (!body || typeof body.questionId !== "string") {
    return NextResponse.json(
      { error: "questionId wajib diisi." },
      { status: 400 }
    );
  }

  const attempt = await prisma.simulationAttempt.findUnique({
    where: { id: attemptId },
    include: { simulation: true },
  });

  if (!attempt || attempt.userId !== user.userId) {
    return NextResponse.json(
      { error: "Sesi ujian tidak ditemukan." },
      { status: 404 }
    );
  }

  if (attempt.status !== "IN_PROGRESS") {
    return NextResponse.json(
      { error: "Sesi ujian sudah selesai." },
      { status: 400 }
    );
  }

  const selectedOption =
    body.selectedOption === null
      ? null
      : typeof body.selectedOption === "string" &&
          VALID_OPTIONS.has(body.selectedOption)
        ? body.selectedOption
        : undefined;

  const isFlagged =
    typeof body.isFlagged === "boolean" ? body.isFlagged : undefined;

  const existing = await prisma.attemptAnswer.findUnique({
    where: {
      attemptId_questionId: {
        attemptId,
        questionId: body.questionId,
      },
    },
  });

  const saved = await prisma.attemptAnswer.upsert({
    where: {
      attemptId_questionId: {
        attemptId,
        questionId: body.questionId,
      },
    },
    create: {
      attemptId,
      questionId: body.questionId,
      selectedOption: selectedOption !== undefined ? selectedOption : null,
      isFlagged: isFlagged !== undefined ? isFlagged : false,
    },
    update: {
      ...(selectedOption !== undefined ? { selectedOption } : {}),
      ...(isFlagged !== undefined ? { isFlagged } : {}),
    },
  });

  // Ensure existing reference isn't flagged unused
  void existing;

  return NextResponse.json({ answer: saved });
}
