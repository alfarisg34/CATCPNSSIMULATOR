import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { invalidateModuleCatalogCache } from "@/lib/module-catalog";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ moduleId: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { moduleId } = await context.params;
  const body = await req.json().catch(() => null);
  if (!body || !body.questionText) {
    return NextResponse.json(
      { error: "Teks soal wajib diisi." },
      { status: 400 }
    );
  }

  const mod = await prisma.module.findUnique({
    where: { id: moduleId },
    select: { category: true },
  });
  if (!mod) {
    return NextResponse.json({ error: "Modul tidak ditemukan." }, { status: 404 });
  }

  const count = await prisma.exampleQuestion.count({ where: { moduleId } });

  const created = await prisma.exampleQuestion.create({
    data: {
      moduleId,
      questionText: String(body.questionText).trim(),
      imageUrl:
        typeof body.imageUrl === "string" && body.imageUrl.trim()
          ? body.imageUrl.trim()
          : null,
      optionA: String(body.optionA || ""),
      optionB: String(body.optionB || ""),
      optionC: String(body.optionC || ""),
      optionD: String(body.optionD || ""),
      optionE: String(body.optionE || ""),
      correctOption:
        mod.category === "TKP" ? null : String(body.correctOption || "A"),
      optionScores:
        mod.category === "TKP"
          ? body.optionScores || { A: 5, B: 4, C: 3, D: 2, E: 1 }
          : undefined,
      explanation: String(body.explanation || "Pembahasan belum ditambahkan."),
      order: count + 1,
    },
  });

  invalidateModuleCatalogCache();
  return NextResponse.json({ question: created }, { status: 201 });
}
