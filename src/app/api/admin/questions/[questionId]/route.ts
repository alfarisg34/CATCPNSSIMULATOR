import { NextRequest, NextResponse } from "next/server";
import { SkdCategory } from "@prisma/client";
import { getSessionUser } from "@/lib/auth";
import { invalidateBankSoalCache } from "@/lib/pdf-question-bank";
import { invalidateSimulationCatalogCache } from "@/lib/simulation-catalog";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ questionId: string }> }
) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { questionId } = await context.params;
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const existing = await prisma.simulationQuestion.findUnique({
    where: { id: questionId },
  });
  if (!existing) {
    return NextResponse.json({ error: "Soal tidak ditemukan." }, { status: 404 });
  }

  const category = ["TWK", "TIU", "TKP"].includes(body.category)
    ? (body.category as SkdCategory)
    : existing.category;

  const updated = await prisma.simulationQuestion.update({
    where: { id: questionId },
    data: {
      category,
      subtopic:
        typeof body.subtopic === "string"
          ? body.subtopic.trim() || category
          : existing.subtopic,
      subCategory:
        body.subCategory !== undefined
          ? typeof body.subCategory === "string" && body.subCategory.trim()
            ? body.subCategory.trim()
            : null
          : existing.subCategory,
      subSubCategory:
        body.subSubCategory !== undefined
          ? typeof body.subSubCategory === "string" && body.subSubCategory.trim()
            ? body.subSubCategory.trim()
            : null
          : existing.subSubCategory,
      questionText:
        typeof body.questionText === "string" && body.questionText.trim()
          ? body.questionText.trim()
          : existing.questionText,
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
      correctOption:
        category === "TKP"
          ? null
          : typeof body.correctOption === "string"
            ? body.correctOption
            : existing.correctOption || "A",
      optionScores:
        category === "TKP"
          ? body.optionScores || existing.optionScores || { A: 5, B: 4, C: 3, D: 2, E: 1 }
          : undefined,
      explanation:
        typeof body.explanation === "string"
          ? body.explanation
          : existing.explanation,
    },
  });

  invalidateBankSoalCache();
  invalidateSimulationCatalogCache();
  return NextResponse.json({ question: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ questionId: string }> }
) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { questionId } = await context.params;
  await prisma.simulationQuestion.delete({
    where: { id: questionId },
  });

  invalidateBankSoalCache();
  invalidateSimulationCatalogCache();
  return NextResponse.json({ ok: true });
}
