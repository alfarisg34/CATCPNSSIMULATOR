import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  queryBankSoalPage,
  type BankReviewFilter,
} from "@/lib/bank-soal-server";
import type { BankCategory, BankSourceBook } from "@/lib/pdf-question-bank";

const VALID_REVIEW_FILTERS = new Set<BankReviewFilter>([
  "ALL",
  "FLAGGED",
  "NEEDS_FIX",
  "REVIEWED_OK",
  "WITH_NOTE",
  "UNREVIEWED",
]);

export async function GET(req: NextRequest) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const sp = req.nextUrl.searchParams;
  const program = sp.get("program") === "PBJP" ? "PBJP" : "CPNS";
  const statusRaw = sp.get("status");
  const catRaw = sp.get("category");
  const subCategoryRaw = sp.get("subCategory")?.trim() || "ALL";
  const subSubCategoryRaw = sp.get("subSubCategory")?.trim() || "ALL";
  const sourceRaw = sp.get("source");
  const targetRaw = sp.get("target");
  const reviewRaw = sp.get("review") as BankReviewFilter | null;
  const search = sp.get("q") ?? "";
  const page = Number(sp.get("page")) || 1;

  const result = await queryBankSoalPage({
    program,
    status:
      statusRaw === "USED" || statusRaw === "UNUSED" ? statusRaw : "ALL",
    category:
      catRaw === "TWK" ||
      catRaw === "TIU" ||
      catRaw === "TKP" ||
      catRaw === "PBJP"
        ? (catRaw as BankCategory)
        : "ALL",
    subCategory: subCategoryRaw,
    subSubCategory: subSubCategoryRaw,
    source:
      sourceRaw === "Bintang Wahyu" ||
      sourceRaw === "Grasindo" ||
      sourceRaw === "Garuda Eduka" ||
      sourceRaw === "1000 Soal SKD CPNS 2025" ||
      sourceRaw === "Pelatihan PBJP Level-1" ||
      sourceRaw === "Pusdiklat Pemerintahan RI — Tryout PBJP Level-1" ||
      sourceRaw === "Modul Materi"
        ? (sourceRaw as BankSourceBook)
        : "ALL",
    target:
      targetRaw === "MODUL" || targetRaw === "PAKET_SOAL" ? targetRaw : "ALL",
    review:
      reviewRaw && VALID_REVIEW_FILTERS.has(reviewRaw) ? reviewRaw : "ALL",
    search,
    page,
    pageSize: 15,
  });

  return NextResponse.json(result);
}
