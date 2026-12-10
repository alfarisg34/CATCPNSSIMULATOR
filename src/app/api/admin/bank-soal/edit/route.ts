import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import pdfQuestionBankRaw from "@/lib/pdf-question-bank.json";
import pbjpQuestionBankRaw from "@/lib/pbjp-question-bank.json";
import {
  matchPdfQuestionsWithDb,
  type BankCategory,
  type PdfBankQuestion,
  type PdfQuestionReviewData,
} from "@/lib/pdf-question-bank";
import {
  applyEditToBankCache,
  invalidateBankSoalCache,
  queryBankSoalPage,
} from "@/lib/bank-soal-server";
import { invalidateModuleCatalogCache } from "@/lib/module-catalog";

const VALID_CATEGORIES: BankCategory[] = ["TWK", "TIU", "TKP", "PBJP"];
const VALID_OPTIONS = ["A", "B", "C", "D", "E"] as const;
type OptionLetter = (typeof VALID_OPTIONS)[number];

function parseOptionScores(
  raw: unknown
): Record<OptionLetter, number> | null {
  if (!raw || typeof raw !== "object") return null;
  const src = raw as Record<string, unknown>;
  const result = {} as Record<OptionLetter, number>;
  for (const key of VALID_OPTIONS) {
    const val = Number(src[key]);
    if (!Number.isInteger(val) || val < 1 || val > 5) {
      return null;
    }
    result[key] = val;
  }
  return result;
}

export async function PATCH(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: {
    questionId?: string;
    category?: string;
    subCategory?: string | null;
    subSubCategory?: string | null;
    questionText?: string;
    optionA?: string;
    optionB?: string;
    optionC?: string;
    optionD?: string;
    optionE?: string;
    correctOption?: string | null;
    optionScores?: Record<string, number> | null;
    explanation?: string;
    markReviewedOk?: boolean;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const questionId =
    typeof body.questionId === "string" ? body.questionId.trim() : "";
  if (!questionId) {
    return NextResponse.json(
      { error: "questionId wajib diisi." },
      { status: 400 }
    );
  }

  const cpnsList = Array.isArray(pdfQuestionBankRaw)
    ? (pdfQuestionBankRaw as PdfBankQuestion[])
    : [];
  const pbjpList = Array.isArray(pbjpQuestionBankRaw)
    ? (pbjpQuestionBankRaw as PdfBankQuestion[])
    : [];
  const originalQuestion =
    cpnsList.find((q) => q.id === questionId) ??
    pbjpList.find((q) => q.id === questionId);
  const questionProgram = pbjpList.some((q) => q.id === questionId)
    ? "PBJP"
    : "CPNS";
  if (!originalQuestion) {
    return NextResponse.json(
      { error: "Soal tidak ditemukan di Bank Soal PDF." },
      { status: 404 }
    );
  }

  const category = body.category as BankCategory;
  if (!VALID_CATEGORIES.includes(category)) {
    return NextResponse.json(
      { error: "Kategori soal harus TWK, TIU, atau TKP." },
      { status: 400 }
    );
  }

  const questionText =
    typeof body.questionText === "string" ? body.questionText.trim() : "";
  const optionA = typeof body.optionA === "string" ? body.optionA.trim() : "";
  const optionB = typeof body.optionB === "string" ? body.optionB.trim() : "";
  const optionC = typeof body.optionC === "string" ? body.optionC.trim() : "";
  const optionD = typeof body.optionD === "string" ? body.optionD.trim() : "";
  const optionE = typeof body.optionE === "string" ? body.optionE.trim() : "";
  const explanation =
    typeof body.explanation === "string" ? body.explanation.trim() : "";

  if (!questionText || !optionA || !optionB || !optionC || !optionD || (category !== "PBJP" && !optionE)) {
    return NextResponse.json(
      { error: "Pertanyaan dan pilihan jawaban wajib diisi." },
      { status: 400 }
    );
  }

  let correctOption: OptionLetter | null = null;
  let optionScores: Record<OptionLetter, number> | null = null;

  if (category === "TKP") {
    optionScores = parseOptionScores(body.optionScores);
    if (!optionScores) {
      return NextResponse.json(
        { error: "Bobot skor TKP untuk opsi A–E harus berupa angka 1 sampai 5." },
        { status: 400 }
      );
    }
  } else {
    const opt =
      typeof body.correctOption === "string"
        ? body.correctOption.trim().toUpperCase()
        : "";
    if (!VALID_OPTIONS.includes(opt as OptionLetter)) {
      return NextResponse.json(
        { error: "Kunci jawaban untuk TWK/TIU wajib dipilih (A–E)." },
        { status: 400 }
      );
    }
    correctOption = opt as OptionLetter;
  }

  // Locate any live ExampleQuestion / SimulationQuestion rows currently linked
  // to either the original PDF text or an existing override.
  const [existingOverride, moduleQuestions, simulationQuestions] =
    await Promise.all([
      prisma.pdfQuestionOverride.findUnique({ where: { questionId } }),
      prisma.exampleQuestion.findMany({
        select: {
          id: true,
          questionText: true,
          module: { select: { id: true, title: true, category: true } },
        },
      }),
      prisma.simulationQuestion.findMany({
        select: {
          id: true,
          category: true,
          questionText: true,
          simulation: { select: { id: true, title: true } },
        },
      }),
    ]);

  const variants: PdfBankQuestion[] = [originalQuestion];
  if (existingOverride) {
    variants.push({
      ...originalQuestion,
      category: existingOverride.category,
      questionText: existingOverride.questionText,
    });
  }

  const matchedVariants = matchPdfQuestionsWithDb(
    variants,
    moduleQuestions.map((q) => ({
      id: q.id,
      category: q.module.category,
      questionText: q.questionText,
      moduleId: q.module.id,
      moduleTitle: q.module.title,
    })),
    simulationQuestions.map((q) => ({
      id: q.id,
      category: q.category,
      questionText: q.questionText,
      simulationId: q.simulation.id,
      simulationTitle: q.simulation.title,
    }))
  );

  const simQuestionIdSet = new Set<string>();
  const modQuestionIdSet = new Set<string>();
  for (const mv of matchedVariants) {
    for (const u of mv.usages) {
      for (const qid of u.questionIds ?? []) {
        if (u.kind === "PAKET_SOAL") simQuestionIdSet.add(qid);
        else modQuestionIdSet.add(qid);
      }
    }
  }

  const simulationQuestionIds = Array.from(simQuestionIdSet);
  const exampleQuestionIds = Array.from(modQuestionIdSet);

  const subCategory =
    typeof body.subCategory === "string" && body.subCategory.trim()
      ? body.subCategory.trim()
      : existingOverride?.subCategory ?? originalQuestion.subCategory ?? null;
  const subSubCategory =
    typeof body.subSubCategory === "string" && body.subSubCategory.trim()
      ? body.subSubCategory.trim()
      : existingOverride?.subSubCategory ??
        originalQuestion.subSubCategory ??
        null;

  const scoreJsonValue =
    optionScores !== null ? optionScores : Prisma.JsonNull;

  const { savedOverride, savedReview } = await prisma.$transaction(
    async (tx) => {
      const ov = await tx.pdfQuestionOverride.upsert({
        where: { questionId },
        create: {
          questionId,
          category,
          subCategory,
          subSubCategory,
          questionText,
          optionA,
          optionB,
          optionC,
          optionD,
          optionE,
          correctOption,
          optionScores: scoreJsonValue,
          explanation,
          updatedBy: session.username,
        },
        update: {
          category,
          subCategory,
          subSubCategory,
          questionText,
          optionA,
          optionB,
          optionC,
          optionD,
          optionE,
          correctOption,
          optionScores: scoreJsonValue,
          explanation,
          updatedBy: session.username,
        },
      });

      if (simulationQuestionIds.length > 0) {
        await tx.simulationQuestion.updateMany({
          where: { id: { in: simulationQuestionIds } },
          data: {
            category,
            subCategory,
            subSubCategory,
            questionText,
            optionA,
            optionB,
            optionC,
            optionD,
            optionE,
            correctOption,
            optionScores: scoreJsonValue,
            explanation,
          },
        });
      }

      if (exampleQuestionIds.length > 0) {
        await tx.exampleQuestion.updateMany({
          where: { id: { in: exampleQuestionIds } },
          data: {
            subCategory,
            subSubCategory,
            questionText,
            optionA,
            optionB,
            optionC,
            optionD,
            optionE,
            correctOption,
            optionScores: scoreJsonValue,
            explanation,
          },
        });
      }

      let rev: PdfQuestionReviewData | undefined;
      if (body.markReviewedOk === true) {
        const upsertedRev = await tx.pdfQuestionReview.upsert({
          where: { questionId },
          create: {
            questionId,
            isFlagged: false,
            status: "REVIEWED_OK",
            note: "",
            updatedBy: session.username,
          },
          update: {
            isFlagged: false,
            status: "REVIEWED_OK",
            updatedBy: session.username,
          },
        });
        rev = {
          isFlagged: upsertedRev.isFlagged,
          status: upsertedRev.status,
          note: upsertedRev.note,
          updatedBy: upsertedRev.updatedBy ?? null,
          updatedAt: upsertedRev.updatedAt.toISOString(),
        };
      }

      return { savedOverride: ov, savedReview: rev };
    }
  );

  if (exampleQuestionIds.length > 0) {
    invalidateModuleCatalogCache();
  }

  const cachedResult = applyEditToBankCache(
    questionId,
    {
      category,
      subCategory,
      subSubCategory,
      questionText,
      optionA,
      optionB,
      optionC,
      optionD,
      optionE,
      correctOption,
      optionScores,
      explanation,
      editedBy: savedOverride.updatedBy ?? null,
      editedAt: savedOverride.updatedAt.toISOString(),
    },
    savedReview
  );

  let responseQuestion = cachedResult?.question ?? null;
  let responseSummary = cachedResult?.summary ?? null;

  if (!responseQuestion || !responseSummary) {
    invalidateBankSoalCache();
    const fresh = await queryBankSoalPage({
      program: questionProgram,
      search: questionText.slice(0, 48),
      page: 1,
      pageSize: 50,
    });
    responseSummary = fresh.summary;
    responseQuestion =
      fresh.items.find((it) => it.id === questionId) ?? null;
  }

  return NextResponse.json({
    ok: true,
    question: responseQuestion,
    summary: responseSummary,
    updatedCounts: {
      simulationQuestions: simulationQuestionIds.length,
      exampleQuestions: exampleQuestionIds.length,
    },
  });
}
