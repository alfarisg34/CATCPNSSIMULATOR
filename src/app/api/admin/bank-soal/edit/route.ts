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
  applyDeleteToBankCache,
  applyEditToBankCache,
  DELETED_BANK_QUESTION_MARKER,
  invalidateBankSoalCache,
  queryBankSoalPage,
} from "@/lib/bank-soal-server";
import { invalidateModuleCatalogCache } from "@/lib/module-catalog";
import { invalidateSimulationCatalogCache } from "@/lib/simulation-catalog";

const VALID_CATEGORIES: BankCategory[] = ["TWK", "TIU", "TKP", "PBJP"];
const VALID_OPTIONS = ["A", "B", "C", "D", "E"] as const;
type OptionLetter = (typeof VALID_OPTIONS)[number];

function findBankQuestionById(questionId: string): {
  originalQuestion: PdfBankQuestion;
  questionProgram: "CPNS" | "PBJP";
} | null {
  const cpnsList = Array.isArray(pdfQuestionBankRaw)
    ? (pdfQuestionBankRaw as PdfBankQuestion[])
    : [];
  const cpnsMatch = cpnsList.find((q) => q.id === questionId);
  if (cpnsMatch) {
    return { originalQuestion: cpnsMatch, questionProgram: "CPNS" };
  }
  const pbjpList = Array.isArray(pbjpQuestionBankRaw)
    ? (pbjpQuestionBankRaw as PdfBankQuestion[])
    : [];
  const pbjpMatch = pbjpList.find((q) => q.id === questionId);
  if (pbjpMatch) {
    return { originalQuestion: pbjpMatch, questionProgram: "PBJP" };
  }
  return null;
}

async function findLinkedDbQuestions(
  originalQuestion: PdfBankQuestion,
  questionId: string
) {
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

  return {
    existingOverride,
    simulationQuestionIds: Array.from(simQuestionIdSet),
    exampleQuestionIds: Array.from(modQuestionIdSet),
  };
}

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

  const scoreJsonValue =
    optionScores !== null ? optionScores : Prisma.JsonNull;

  if (questionId.startsWith("modul-")) {
    const eqId = questionId.slice("modul-".length).trim();
    const existingEq = eqId
      ? await prisma.exampleQuestion.findUnique({
          where: { id: eqId },
          include: {
            module: { select: { program: true, category: true } },
          },
        })
      : null;
    if (!existingEq) {
      return NextResponse.json(
        { error: "Soal modul tidak ditemukan di database." },
        { status: 404 }
      );
    }

    const eqCategory = existingEq.module.category;
    const eqProgram = existingEq.module.program === "PBJP" ? "PBJP" : "CPNS";
    const subCategory =
      typeof body.subCategory === "string" && body.subCategory.trim()
        ? body.subCategory.trim()
        : existingEq.subCategory ?? null;
    const subSubCategory =
      typeof body.subSubCategory === "string" && body.subSubCategory.trim()
        ? body.subSubCategory.trim()
        : existingEq.subSubCategory ?? null;

    const savedReview = await prisma.$transaction(async (tx) => {
      await tx.exampleQuestion.update({
        where: { id: eqId },
        data: {
          subCategory,
          subSubCategory,
          questionText,
          optionA,
          optionB,
          optionC,
          optionD,
          optionE,
          correctOption: eqCategory === "TKP" ? null : correctOption,
          optionScores: eqCategory === "TKP" ? scoreJsonValue : Prisma.JsonNull,
          explanation,
        },
      });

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
      return rev;
    });

    invalidateModuleCatalogCache();

    const cachedResult = applyEditToBankCache(
      questionId,
      {
        category: eqCategory,
        subCategory,
        subSubCategory,
        questionText,
        optionA,
        optionB,
        optionC,
        optionD,
        optionE,
        correctOption: eqCategory === "TKP" ? null : correctOption,
        optionScores: eqCategory === "TKP" ? optionScores : null,
        explanation,
        editedBy: session.username,
        editedAt: new Date().toISOString(),
      },
      savedReview
    );

    let responseQuestion = cachedResult?.question ?? null;
    let responseSummary = cachedResult?.summary ?? null;
    if (!responseQuestion || !responseSummary) {
      invalidateBankSoalCache();
      const fresh = await queryBankSoalPage({
        program: eqProgram,
        search: questionText.slice(0, 48),
        page: 1,
        pageSize: 50,
      });
      responseSummary = fresh.summary;
      responseQuestion = fresh.items.find((it) => it.id === questionId) ?? null;
    }

    return NextResponse.json({
      ok: true,
      question: responseQuestion,
      summary: responseSummary,
      updatedCounts: {
        simulationQuestions: 0,
        exampleQuestions: 1,
      },
    });
  }

  const found = findBankQuestionById(questionId);
  if (!found) {
    return NextResponse.json(
      { error: "Soal tidak ditemukan di Bank Soal PDF." },
      { status: 404 }
    );
  }
  const { originalQuestion, questionProgram } = found;

  // Locate any live ExampleQuestion / SimulationQuestion rows currently linked
  // to either the original PDF text or an existing override.
  const { existingOverride, simulationQuestionIds, exampleQuestionIds } =
    await findLinkedDbQuestions(originalQuestion, questionId);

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
  if (simulationQuestionIds.length > 0) {
    invalidateSimulationCatalogCache();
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

export async function DELETE(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let questionId = req.nextUrl.searchParams.get("questionId")?.trim() ?? "";
  if (!questionId) {
    try {
      const body = (await req.json()) as { questionId?: string };
      if (typeof body?.questionId === "string") {
        questionId = body.questionId.trim();
      }
    } catch {
      // Ignore empty body when query param was omitted
    }
  }

  if (!questionId) {
    return NextResponse.json(
      { error: "questionId wajib diisi." },
      { status: 400 }
    );
  }

  if (questionId.startsWith("modul-")) {
    const eqId = questionId.slice("modul-".length).trim();
    const existingEq = eqId
      ? await prisma.exampleQuestion.findUnique({
          where: { id: eqId },
          include: { module: { select: { program: true } } },
        })
      : null;
    if (!existingEq) {
      return NextResponse.json(
        { error: "Soal modul tidak ditemukan di database." },
        { status: 404 }
      );
    }

    await prisma.$transaction(async (tx) => {
      await tx.pdfQuestionReview.deleteMany({ where: { questionId } });
      await tx.exampleQuestion.delete({ where: { id: eqId } });
    });

    invalidateModuleCatalogCache();

    let summary = applyDeleteToBankCache(questionId, 0, 1);
    if (!summary) {
      invalidateBankSoalCache();
      const fresh = await queryBankSoalPage({
        program: existingEq.module.program === "PBJP" ? "PBJP" : "CPNS",
        page: 1,
        pageSize: 1,
      });
      summary = fresh.summary;
    }

    return NextResponse.json({
      ok: true,
      questionId,
      summary,
      deletedCounts: {
        simulationQuestions: 0,
        exampleQuestions: 1,
      },
    });
  }

  const found = findBankQuestionById(questionId);
  if (!found) {
    return NextResponse.json(
      { error: "Soal tidak ditemukan di Bank Soal PDF." },
      { status: 404 }
    );
  }
  const { originalQuestion, questionProgram } = found;

  const { existingOverride, simulationQuestionIds, exampleQuestionIds } =
    await findLinkedDbQuestions(originalQuestion, questionId);

  const baseCategory = existingOverride?.category ?? originalQuestion.category;
  const baseScores =
    existingOverride?.optionScores ??
    originalQuestion.optionScores ??
    Prisma.JsonNull;

  await prisma.$transaction(async (tx) => {
    await tx.pdfQuestionOverride.upsert({
      where: { questionId },
      create: {
        questionId,
        category: baseCategory,
        subCategory:
          existingOverride?.subCategory ?? originalQuestion.subCategory ?? null,
        subSubCategory:
          existingOverride?.subSubCategory ??
          originalQuestion.subSubCategory ??
          null,
        questionText:
          existingOverride?.questionText ?? originalQuestion.questionText,
        optionA: existingOverride?.optionA ?? originalQuestion.optionA,
        optionB: existingOverride?.optionB ?? originalQuestion.optionB,
        optionC: existingOverride?.optionC ?? originalQuestion.optionC,
        optionD: existingOverride?.optionD ?? originalQuestion.optionD,
        optionE: existingOverride?.optionE ?? originalQuestion.optionE,
        correctOption:
          existingOverride?.correctOption ??
          originalQuestion.correctOption ??
          null,
        optionScores: baseScores,
        explanation: DELETED_BANK_QUESTION_MARKER,
        updatedBy: session.username,
      },
      update: {
        explanation: DELETED_BANK_QUESTION_MARKER,
        updatedBy: session.username,
      },
    });

    await tx.pdfQuestionReview.deleteMany({ where: { questionId } });

    if (simulationQuestionIds.length > 0) {
      await tx.simulationQuestion.deleteMany({
        where: { id: { in: simulationQuestionIds } },
      });
    }

    if (exampleQuestionIds.length > 0) {
      await tx.exampleQuestion.deleteMany({
        where: { id: { in: exampleQuestionIds } },
      });
    }
  });

  if (exampleQuestionIds.length > 0) {
    invalidateModuleCatalogCache();
  }
  if (simulationQuestionIds.length > 0) {
    invalidateSimulationCatalogCache();
  }

  let summary = applyDeleteToBankCache(
    questionId,
    simulationQuestionIds.length,
    exampleQuestionIds.length
  );
  if (!summary) {
    invalidateBankSoalCache();
    const fresh = await queryBankSoalPage({
      program: questionProgram,
      page: 1,
      pageSize: 1,
    });
    summary = fresh.summary;
  }

  return NextResponse.json({
    ok: true,
    questionId,
    summary,
    deletedCounts: {
      simulationQuestions: simulationQuestionIds.length,
      exampleQuestions: exampleQuestionIds.length,
    },
  });
}
