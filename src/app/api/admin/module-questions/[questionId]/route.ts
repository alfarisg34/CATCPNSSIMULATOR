import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { invalidateModuleCatalogCache } from "@/lib/module-catalog";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ questionId: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { questionId } = await context.params;
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const existing = await prisma.exampleQuestion.findUnique({
    where: { id: questionId },
    include: { module: { select: { category: true } } },
  });
  if (!existing) {
    return NextResponse.json({ error: "Soal tidak ditemukan." }, { status: 404 });
  }

  const isTkp = existing.module.category === "TKP";

  const updated = await prisma.exampleQuestion.update({
    where: { id: questionId },
    data: {
      questionText:
        typeof body.questionText === "string" && body.questionText.trim()
          ? body.questionText.trim()
          : existing.questionText,
      imageUrl:
        body.imageUrl !== undefined
          ? typeof body.imageUrl === "string" && body.imageUrl.trim()
            ? body.imageUrl.trim()
            : null
          : existing.imageUrl,
      optionA:
        typeof body.optionA === "string" ? body.optionA : existing.optionA,
      optionB:
        typeof body.optionB === "string" ? body.optionB : existing.optionB,
      optionC:
        typeof body.optionC === "string" ? body.optionC : existing.optionC,
      optionD:
        typeof body.optionD === "string" ? body.optionD : existing.optionD,
      optionE:
        typeof body.optionE === "string" ? body.optionE : existing.optionE,
      correctOption: isTkp
        ? null
        : typeof body.correctOption === "string"
          ? body.correctOption
          : existing.correctOption || "A",
      optionScores: isTkp
        ? body.optionScores || existing.optionScores || { A: 5, B: 4, C: 3, D: 2, E: 1 }
        : undefined,
      explanation:
        typeof body.explanation === "string"
          ? body.explanation
          : existing.explanation,
    },
  });

  invalidateModuleCatalogCache();
  return NextResponse.json({ question: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ questionId: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { questionId } = await context.params;
  await prisma.exampleQuestion.delete({ where: { id: questionId } });
  invalidateModuleCatalogCache();
  return NextResponse.json({ ok: true });
}
