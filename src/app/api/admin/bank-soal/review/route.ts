import { NextRequest, NextResponse } from "next/server";
import { ReviewStatus } from "@prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  applyReviewToBankCache,
  queryBankSoalPage,
} from "@/lib/bank-soal-server";
import type {
  PdfQuestionReviewData,
  ReviewStatusType,
} from "@/lib/pdf-question-bank";

const VALID_STATUSES = new Set<ReviewStatusType>([
  "UNREVIEWED",
  "NEEDS_FIX",
  "REVIEWED_OK",
]);

export async function PATCH(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const questionId =
    typeof body?.questionId === "string" ? body.questionId.trim() : "";

  if (!questionId) {
    return NextResponse.json(
      { error: "questionId wajib diisi." },
      { status: 400 }
    );
  }

  const existing = await prisma.pdfQuestionReview.findUnique({
    where: { questionId },
  });

  const nextIsFlagged =
    typeof body.isFlagged === "boolean"
      ? body.isFlagged
      : (existing?.isFlagged ?? false);

  const nextStatus: ReviewStatusType =
    typeof body.status === "string" &&
    VALID_STATUSES.has(body.status as ReviewStatusType)
      ? (body.status as ReviewStatusType)
      : (existing?.status ?? "UNREVIEWED");

  const nextNote =
    typeof body.note === "string" ? body.note : (existing?.note ?? "");

  let savedReview: PdfQuestionReviewData | null = null;

  const isAllEmpty =
    !nextIsFlagged &&
    nextStatus === "UNREVIEWED" &&
    nextNote.trim().length === 0;

  if (isAllEmpty) {
    if (existing) {
      await prisma.pdfQuestionReview.delete({
        where: { questionId },
      });
    }
    savedReview = null;
  } else {
    const row = await prisma.pdfQuestionReview.upsert({
      where: { questionId },
      create: {
        questionId,
        isFlagged: nextIsFlagged,
        status: nextStatus as ReviewStatus,
        note: nextNote,
        updatedBy: session.username,
      },
      update: {
        isFlagged: nextIsFlagged,
        status: nextStatus as ReviewStatus,
        note: nextNote,
        updatedBy: session.username,
      },
    });

    savedReview = {
      isFlagged: row.isFlagged,
      status: row.status,
      note: row.note,
      updatedBy: row.updatedBy ?? null,
      updatedAt: row.updatedAt.toISOString(),
    };
  }

  let summary = applyReviewToBankCache(questionId, savedReview);
  if (!summary) {
    const fresh = await queryBankSoalPage({ page: 1, pageSize: 1 });
    summary = fresh.summary;
  }

  return NextResponse.json({
    ok: true,
    review: savedReview,
    summary,
  });
}
