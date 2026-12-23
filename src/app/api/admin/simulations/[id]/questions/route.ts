import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { invalidateBankSoalCache } from "@/lib/pdf-question-bank";
import { invalidateSimulationCatalogCache } from "@/lib/simulation-catalog";
import { prisma } from "@/lib/prisma";
import { SkdCategory } from "@prisma/client";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id: simulationId } = await context.params;
  const body = await req.json().catch(() => null);

  if (!body || !body.questionText || !body.category) {
    return NextResponse.json(
      { error: "Kategori dan teks soal wajib diisi." },
      { status: 400 }
    );
  }

  const category = body.category as SkdCategory;
  if (!["TWK", "TIU", "TKP"].includes(category)) {
    return NextResponse.json(
      { error: "Kategori harus TWK, TIU, atau TKP." },
      { status: 400 }
    );
  }

  const count = await prisma.simulationQuestion.count({
    where: { simulationId },
  });

  const question = await prisma.simulationQuestion.create({
    data: {
      simulationId,
      category,
      subtopic: typeof body.subtopic === "string" ? body.subtopic : category,
      subCategory:
        typeof body.subCategory === "string" && body.subCategory.trim()
          ? body.subCategory.trim()
          : null,
      subSubCategory:
        typeof body.subSubCategory === "string" && body.subSubCategory.trim()
          ? body.subSubCategory.trim()
          : null,
      questionText: String(body.questionText),
      optionA: String(body.optionA || ""),
      optionB: String(body.optionB || ""),
      optionC: String(body.optionC || ""),
      optionD: String(body.optionD || ""),
      optionE: String(body.optionE || ""),
      correctOption:
        category === "TKP" ? null : String(body.correctOption || "A"),
      optionScores:
        category === "TKP"
          ? body.optionScores || { A: 5, B: 4, C: 3, D: 2, E: 1 }
          : undefined,
      explanation: String(body.explanation || "Pembahasan belum ditambahkan."),
      order: count + 1,
    },
  });

  invalidateBankSoalCache();
  invalidateSimulationCatalogCache();
  return NextResponse.json({ question }, { status: 201 });
}
