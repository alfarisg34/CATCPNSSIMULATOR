"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ClipboardCheck,
  Clock,
  FileText,
  Filter,
  Flag,
  Loader2,
  MessageSquareText,
  Pencil,
  Save,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { ConfirmActionModal } from "@/components/ConfirmActionModal";
import { MathText } from "@/components/MathText";
import type {
  BankCategory,
  BankSourceBook,
  PdfBankQuestionWithUsage,
  PdfQuestionReviewData,
  ReviewStatusType,
} from "@/lib/pdf-question-bank";
import type {
  BankReviewFilter,
  BankSoalPageResult,
  BankSoalSummary,
} from "@/lib/bank-soal-server";
import { CPNS_TAXONOMY } from "@/lib/cpns-taxonomy";

interface AdminBankSoalClientProps {
  initialData: BankSoalPageResult;
  program?: "CPNS" | "PBJP";
}

const CATEGORY_BADGE: Record<BankCategory, string> = {
  TWK: "bg-red-50 text-red-700 border-red-200",
  TIU: "bg-blue-50 text-blue-700 border-blue-200",
  TKP: "bg-emerald-50 text-emerald-700 border-emerald-200",
  PBJP: "bg-indigo-50 text-indigo-700 border-indigo-200",
};

const SOURCE_BADGE: Record<BankSourceBook, string> = {
  "Bintang Wahyu": "bg-amber-50 text-amber-800 border-amber-200",
  Grasindo: "bg-indigo-50 text-indigo-800 border-indigo-200",
  "Garuda Eduka": "bg-cyan-50 text-cyan-800 border-cyan-200",
  "1000 Soal SKD CPNS 2025": "bg-teal-50 text-teal-800 border-teal-200",
  "Pelatihan PBJP Level-1": "bg-indigo-50 text-indigo-800 border-indigo-200",
  "Pusdiklat Pemerintahan RI — Tryout PBJP Level-1":
    "bg-violet-50 text-violet-800 border-violet-200",
  "Modul Materi": "bg-emerald-50 text-emerald-800 border-emerald-200",
};

const REVIEW_STATUS_META: Record<
  ReviewStatusType,
  { label: string; badge: string }
> = {
  UNREVIEWED: {
    label: "Belum Direviu",
    badge: "border-slate-200 bg-white text-slate-600",
  },
  NEEDS_FIX: {
    label: "Perlu Perbaikan",
    badge: "border-rose-300 bg-rose-50 text-rose-700",
  },
  REVIEWED_OK: {
    label: "Sudah Oke",
    badge: "border-emerald-300 bg-emerald-50 text-emerald-700",
  },
};

function getPageNumbers(current: number, total: number): (number | "dots")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "dots")[] = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) pages.push("dots");
  for (let p = left; p <= right; p++) pages.push(p);
  if (right < total - 1) pages.push("dots");
  pages.push(total);
  return pages;
}

export function AdminBankSoalClient({
  initialData,
  program = "CPNS",
}: AdminBankSoalClientProps) {
  const [data, setData] = useState<BankSoalPageResult>(initialData);
  const [statusFilter, setStatusFilter] = useState<"ALL" | "USED" | "UNUSED">(
    "ALL"
  );
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | BankCategory>(
    "ALL"
  );
  const [subCategoryFilter, setSubCategoryFilter] = useState<string>("ALL");
  const [subSubCategoryFilter, setSubSubCategoryFilter] =
    useState<string>("ALL");
  const [sourceFilter, setSourceFilter] = useState<"ALL" | BankSourceBook>(
    "ALL"
  );
  const [targetFilter, setTargetFilter] = useState<
    "ALL" | "MODUL" | "PAKET_SOAL"
  >("ALL");
  const [reviewFilter, setReviewFilter] = useState<BankReviewFilter>("ALL");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [fetching, setFetching] = useState(false);

  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingMap, setSavingMap] = useState<Record<string, boolean>>({});
  const [savedNoticeMap, setSavedNoticeMap] = useState<Record<string, boolean>>(
    {}
  );
  const [reviewError, setReviewError] = useState<Record<string, string>>({});
  const [openOptionsMap, setOpenOptionsMap] = useState<Record<string, boolean>>(
    {}
  );
  const [openExpMap, setOpenExpMap] = useState<Record<string, boolean>>({});
  const [openReviewMap, setOpenReviewMap] = useState<Record<string, boolean>>(
    {}
  );

  // Edit Soal Modal
  const [editingItem, setEditingItem] =
    useState<PdfBankQuestionWithUsage | null>(null);
  const [editCategory, setEditCategory] = useState<BankCategory>("TWK");
  const [editSubCategory, setEditSubCategory] = useState("");
  const [editSubSubCategory, setEditSubSubCategory] = useState("");
  const [editText, setEditText] = useState("");
  const [editA, setEditA] = useState("");
  const [editB, setEditB] = useState("");
  const [editC, setEditC] = useState("");
  const [editD, setEditD] = useState("");
  const [editE, setEditE] = useState("");
  const [editCorrect, setEditCorrect] = useState<"A" | "B" | "C" | "D" | "E">(
    "A"
  );
  const [editScores, setEditScores] = useState<
    Record<"A" | "B" | "C" | "D" | "E", number>
  >({
    A: 5,
    B: 4,
    C: 3,
    D: 2,
    E: 1,
  });
  const [editExplanation, setEditExplanation] = useState("");
  const [editMarkOk, setEditMarkOk] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState("");
  const [editSuccessMap, setEditSuccessMap] = useState<Record<string, string>>(
    {}
  );

  // Hapus Soal Modal
  const [deletingItem, setDeletingItem] =
    useState<PdfBankQuestionWithUsage | null>(null);
  const [deletingLoading, setDeletingLoading] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const isFirstRender = useRef(true);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const delay = search ? 180 : 0;
    const timer = window.setTimeout(async () => {
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setFetching(true);

      try {
        const qs = new URLSearchParams({
          program,
          status: statusFilter,
          category: categoryFilter,
          subCategory: subCategoryFilter,
          subSubCategory: subSubCategoryFilter,
          source: sourceFilter,
          target: targetFilter,
          review: reviewFilter,
          q: search,
          page: String(page),
        });
        const res = await fetch(`/api/admin/bank-soal?${qs.toString()}`, {
          signal: ctrl.signal,
          cache: "no-store",
        });
        if (res.ok) {
          const json = (await res.json()) as BankSoalPageResult;
          setData(json);
        }
      } catch (err) {
        if ((err as Error)?.name !== "AbortError") {
          // ignore network hiccup
        }
      } finally {
        if (!ctrl.signal.aborted) {
          setFetching(false);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    statusFilter,
    categoryFilter,
    subCategoryFilter,
    subSubCategoryFilter,
    sourceFilter,
    targetFilter,
    reviewFilter,
    search,
    page,
  ]);

  const {
    summary,
    facetCounts,
    dbStats,
    items,
    totalFiltered,
    pageSize,
    totalPages,
  } = data;
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;

  const activeTaxonomyNodes =
    categoryFilter === "TWK" ||
    categoryFilter === "TIU" ||
    categoryFilter === "TKP"
      ? CPNS_TAXONOMY[categoryFilter]
      : [...CPNS_TAXONOMY.TWK, ...CPNS_TAXONOMY.TIU, ...CPNS_TAXONOMY.TKP];

  const subSubCategoryOptions = Array.from(
    new Set(
      (subCategoryFilter !== "ALL"
        ? activeTaxonomyNodes.filter((n) => n.subCategory === subCategoryFilter)
        : activeTaxonomyNodes
      ).flatMap((n) => n.subSubCategories)
    )
  );

  function resetPageAnd(fn: () => void) {
    fn();
    setPage(1);
  }

  async function saveReview(
    questionId: string,
    patch: {
      isFlagged?: boolean;
      status?: ReviewStatusType;
      note?: string;
    }
  ) {
    setSavingMap((prev) => ({ ...prev, [questionId]: true }));
    setReviewError((prev) => ({ ...prev, [questionId]: "" }));

    try {
      const res = await fetch("/api/admin/bank-soal/review", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId, ...patch }),
      });
      const json = await res.json();
      if (!res.ok) {
        setReviewError((prev) => ({
          ...prev,
          [questionId]: json?.error || "Gagal menyimpan reviu.",
        }));
        return;
      }

      const nextReview = (json.review ?? null) as PdfQuestionReviewData | null;
      const nextSummary = json.summary as BankSoalSummary | undefined;

      setData((prev) => ({
        ...prev,
        summary: nextSummary ?? prev.summary,
        items: prev.items.map((item) =>
          item.id === questionId ? { ...item, review: nextReview } : item
        ),
      }));

      setNoteDrafts((prev) => {
        const copy = { ...prev };
        delete copy[questionId];
        return copy;
      });

      setSavedNoticeMap((prev) => ({ ...prev, [questionId]: true }));
      window.setTimeout(() => {
        setSavedNoticeMap((prev) => ({ ...prev, [questionId]: false }));
      }, 2200);
    } catch {
      setReviewError((prev) => ({
        ...prev,
        [questionId]: "Terjadi kesalahan jaringan saat menyimpan reviu.",
      }));
    } finally {
      setSavingMap((prev) => ({ ...prev, [questionId]: false }));
    }
  }

  function openEditModal(q: PdfBankQuestionWithUsage) {
    setEditingItem(q);
    setEditCategory(q.category);
    setEditSubCategory(q.subCategory ?? "");
    setEditSubSubCategory(q.subSubCategory ?? "");
    setEditText(q.questionText);
    setEditA(q.optionA);
    setEditB(q.optionB);
    setEditC(q.optionC);
    setEditD(q.optionD);
    setEditE(q.optionE);
    setEditCorrect(q.correctOption ?? "A");
    setEditScores(
      q.optionScores ?? {
        A: 5,
        B: 4,
        C: 3,
        D: 2,
        E: 1,
      }
    );
    setEditExplanation(q.explanation);
    setEditMarkOk(
      Boolean(q.review?.isFlagged || q.review?.status === "NEEDS_FIX")
    );
    setEditError("");
  }

  async function handleSaveEdit(e: FormEvent) {
    e.preventDefault();
    if (!editingItem) return;

    const targetId = editingItem.id;
    setSavingEdit(true);
    setEditError("");

    try {
      const res = await fetch("/api/admin/bank-soal/edit", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: targetId,
          category: editCategory,
          subCategory: editSubCategory || null,
          subSubCategory: editSubSubCategory || null,
          questionText: editText,
          optionA: editA,
          optionB: editB,
          optionC: editC,
          optionD: editD,
          optionE: editE,
          correctOption: editCategory === "TKP" ? null : editCorrect,
          optionScores: editCategory === "TKP" ? editScores : null,
          explanation: editExplanation,
          markReviewedOk: editMarkOk,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setEditError(json?.error || "Gagal menyimpan perubahan soal.");
        return;
      }

      const updatedQ = json.question as PdfBankQuestionWithUsage | null;
      const nextSummary = json.summary as BankSoalSummary | undefined;
      const counts = (json.updatedCounts ?? {
        simulationQuestions: 0,
        exampleQuestions: 0,
      }) as { simulationQuestions: number; exampleQuestions: number };

      if (updatedQ) {
        setData((prev) => ({
          ...prev,
          summary: nextSummary ?? prev.summary,
          items: prev.items.map((item) =>
            item.id === targetId ? updatedQ : item
          ),
        }));
      }

      const syncParts: string[] = [];
      if (counts.simulationQuestions > 0) {
        syncParts.push(`${counts.simulationQuestions} soal Paket Simulasi`);
      }
      if (counts.exampleQuestions > 0) {
        syncParts.push(`${counts.exampleQuestions} soal Modul`);
      }
      const notice =
        syncParts.length > 0
          ? `Perubahan soal tersimpan & otomatis disinkronkan ke ${syncParts.join(" dan ")}.`
          : "Perubahan soal berhasil disimpan.";

      setEditingItem(null);
      setEditSuccessMap((prev) => ({ ...prev, [targetId]: notice }));
      window.setTimeout(() => {
        setEditSuccessMap((prev) => {
          const copy = { ...prev };
          delete copy[targetId];
          return copy;
        });
      }, 4500);
    } catch {
      setEditError("Terjadi kesalahan jaringan saat menyimpan perubahan soal.");
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingItem || deletingLoading) return;
    const targetId = deletingItem.id;
    setDeletingLoading(true);
    setDeleteError("");
    try {
      const res = await fetch("/api/admin/bank-soal/edit", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: targetId }),
      });
      const json = await res.json();
      if (!res.ok) {
        setDeleteError(json?.error || "Gagal menghapus soal.");
        return;
      }

      const nextSummary = json.summary as BankSoalSummary | undefined;
      const shouldStepBack = data.items.length <= 1 && page > 1;
      const nextPage = shouldStepBack ? page - 1 : page;

      setDeletingItem(null);

      const qs = new URLSearchParams({
        program,
        status: statusFilter,
        category: categoryFilter,
        subCategory: subCategoryFilter,
        subSubCategory: subSubCategoryFilter,
        source: sourceFilter,
        target: targetFilter,
        review: reviewFilter,
        q: search,
        page: String(nextPage),
      });
      const refreshRes = await fetch(`/api/admin/bank-soal?${qs.toString()}`, {
        cache: "no-store",
      });
      if (refreshRes.ok) {
        const fresh = (await refreshRes.json()) as BankSoalPageResult;
        setData(fresh);
        if (shouldStepBack) setPage(nextPage);
      } else {
        setData((prev) => ({
          ...prev,
          summary: nextSummary ?? prev.summary,
          totalFiltered: Math.max(0, prev.totalFiltered - 1),
          items: prev.items.filter((item) => item.id !== targetId),
        }));
        if (shouldStepBack) setPage(nextPage);
      }
    } catch {
      setDeleteError("Terjadi kesalahan jaringan saat menghapus soal.");
    } finally {
      setDeletingLoading(false);
    }
  }

  function renderPagination() {
    if (totalFiltered === 0) return null;
    const pageNums = getPageNumbers(safePage, totalPages);
    const showStart = startIdx + 1;
    const showEnd = Math.min(totalFiltered, startIdx + items.length);

    return (
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <p className="text-xs text-slate-600 flex items-center gap-2">
          <span>
            Menampilkan{" "}
            <span className="font-bold text-slate-900">
              {showStart}–{showEnd}
            </span>{" "}
            dari{" "}
            <span className="font-bold text-slate-900">{totalFiltered}</span>{" "}
            soal
          </span>
          {fetching && (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-700" />
          )}
        </p>

        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setPage(1)}
            disabled={safePage <= 1}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronsLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">First</span>
          </button>
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={safePage <= 1}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          {pageNums.map((p, idx) =>
            p === "dots" ? (
              <span
                key={`dots-${idx}`}
                className="px-2 text-xs font-semibold text-slate-400"
              >
                ...
              </span>
            ) : (
              <button
                key={p}
                type="button"
                onClick={() => setPage(p)}
                className={`inline-flex h-8 min-w-[2rem] items-center justify-center rounded-lg px-2 text-xs font-bold transition cursor-pointer ${
                  p === safePage
                    ? "bg-blue-700 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {p}
              </button>
            )
          )}

          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage >= totalPages}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPage(totalPages)}
            disabled={safePage >= totalPages}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span className="hidden sm:inline">Last</span>
            <ChevronsRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Total Bank Soal
            </span>
            <FileText className="h-4 w-4 text-blue-700" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 tabular-nums">
            {summary.total.toLocaleString("id-ID")}
          </p>
          <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 pt-1 text-[11px] text-slate-500 tabular-nums">
            <span>BW: {summary.byBook["Bintang Wahyu"].total.toLocaleString("id-ID")}</span>
            <span>·</span>
            <span>GR: {summary.byBook.Grasindo.total.toLocaleString("id-ID")}</span>
            <span>·</span>
            <span>GE: {summary.byBook["Garuda Eduka"].total.toLocaleString("id-ID")}</span>
            <span>·</span>
            <span>SKD25: {(summary.byBook["1000 Soal SKD CPNS 2025"]?.total ?? 0).toLocaleString("id-ID")}</span>
            <span>·</span>
            <span>Modul: {(summary.byBook["Modul Materi"]?.total ?? 0).toLocaleString("id-ID")}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-800">
              Sudah Digunakan
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-extrabold text-emerald-900 tabular-nums">
              {summary.used.toLocaleString("id-ID")}
            </p>
            <span className="text-xs font-semibold text-emerald-700 tabular-nums">
              (
              {summary.total > 0
                ? Math.round((summary.used / summary.total) * 100)
                : 0}
              %)
            </span>
          </div>
          <p className="text-[11px] text-emerald-800/80 tabular-nums">
            Modul: <strong>{summary.usedInModul.toLocaleString("id-ID")}</strong> · Paket Soal:{" "}
            <strong>{summary.usedInPaket.toLocaleString("id-ID")}</strong>
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-800">
              Belum Digunakan
            </span>
            <Clock className="h-4 w-4 text-amber-700" />
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-extrabold text-amber-900 tabular-nums">
              {summary.unused.toLocaleString("id-ID")}
            </p>
            <span className="text-xs font-semibold text-amber-700 tabular-nums">
              (
              {summary.total > 0
                ? Math.round((summary.unused / summary.total) * 100)
                : 0}
              %)
            </span>
          </div>
          <p className="text-[11px] text-amber-800/80">
            Siap diambil untuk modul atau paket CAT baru
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-500">
              {program === "PBJP" ? "Kategori PBJP" : "Kategori TWK / TIU / TKP"}
            </span>
            <Sparkles className="h-4 w-4 shrink-0 text-slate-600" />
          </div>
          <div className="space-y-2 pt-0.5">
            {(program === "PBJP"
              ? (["PBJP"] as BankCategory[])
              : (["TWK", "TIU", "TKP"] as BankCategory[])
            ).map((cat) => (
              <div
                key={cat}
                className="flex items-center justify-between gap-2"
              >
                <span
                  className={`inline-flex min-w-[3rem] shrink-0 items-center justify-center rounded-md border px-2 py-0.5 text-[11px] font-bold ${CATEGORY_BADGE[cat]}`}
                >
                  {cat}
                </span>
                <span className="text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                  <strong className="font-bold text-emerald-700">
                    {summary.byCat[cat].used.toLocaleString("id-ID")}
                  </strong>{" "}
                  terpakai <span className="text-slate-300">/</span>{" "}
                  <strong className="font-semibold text-slate-700">
                    {summary.byCat[cat].total.toLocaleString("id-ID")}
                  </strong>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live DB & Review Quick Stats Bar */}
      <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-900 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div>
            Pencocokan langsung dengan database aktif:{" "}
            <strong>
              {dbStats.moduleQuestionsCount.toLocaleString("id-ID")}
            </strong>{" "}
            soal pada <strong>{dbStats.modulesCount} Modul</strong> &amp;{" "}
            <strong>
              {dbStats.simulationQuestionsCount.toLocaleString("id-ID")}
            </strong>{" "}
            soal pada <strong>{dbStats.simulationsCount} Paket Soal</strong>.
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-blue-800">
            <span className="font-semibold">Ringkasan Reviu Admin:</span>
            <button
              type="button"
              onClick={() =>
                resetPageAnd(() =>
                  setReviewFilter(
                    reviewFilter === "FLAGGED" ? "ALL" : "FLAGGED"
                  )
                )
              }
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-semibold cursor-pointer transition ${
                reviewFilter === "FLAGGED"
                  ? "border-amber-500 bg-amber-500 text-white"
                  : "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
              }`}
            >
              <Flag className="h-3 w-3" />
              Ditandai: {summary.review.flagged}
            </button>
            <button
              type="button"
              onClick={() =>
                resetPageAnd(() =>
                  setReviewFilter(
                    reviewFilter === "NEEDS_FIX" ? "ALL" : "NEEDS_FIX"
                  )
                )
              }
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-semibold cursor-pointer transition ${
                reviewFilter === "NEEDS_FIX"
                  ? "border-rose-600 bg-rose-600 text-white"
                  : "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
              }`}
            >
              <AlertTriangle className="h-3 w-3" />
              Perlu Perbaikan: {summary.review.needsFix}
            </button>
            <button
              type="button"
              onClick={() =>
                resetPageAnd(() =>
                  setReviewFilter(
                    reviewFilter === "REVIEWED_OK" ? "ALL" : "REVIEWED_OK"
                  )
                )
              }
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-semibold cursor-pointer transition ${
                reviewFilter === "REVIEWED_OK"
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              }`}
            >
              <CheckCircle2 className="h-3 w-3" />
              Sudah Oke: {summary.review.reviewedOk}
            </button>
            <button
              type="button"
              onClick={() =>
                resetPageAnd(() =>
                  setReviewFilter(
                    reviewFilter === "WITH_NOTE" ? "ALL" : "WITH_NOTE"
                  )
                )
              }
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-semibold cursor-pointer transition ${
                reviewFilter === "WITH_NOTE"
                  ? "border-blue-700 bg-blue-700 text-white"
                  : "border-blue-200 bg-white text-blue-800 hover:bg-blue-100"
              }`}
            >
              <MessageSquareText className="h-3 w-3" />
              Ada Keterangan: {summary.review.withNote}
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/admin/modul"
            className="font-bold text-blue-800 hover:underline inline-flex items-center gap-1"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Kelola Modul
          </Link>
          <Link
            href="/admin/paket-soal"
            className="font-bold text-blue-800 hover:underline inline-flex items-center gap-1"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Kelola Paket Soal
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Status Filter */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1">
            {(
              [
                { key: "ALL", label: `Semua (${facetCounts.status.total})` },
                {
                  key: "USED",
                  label: `Sudah Digunakan (${facetCounts.status.used})`,
                },
                {
                  key: "UNUSED",
                  label: `Belum Digunakan (${facetCounts.status.unused})`,
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => resetPageAnd(() => setStatusFilter(opt.key))}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  statusFilter === opt.key
                    ? "bg-white text-blue-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative flex-1 lg:max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => resetPageAnd(() => setSearch(e.target.value))}
              placeholder="Cari pertanyaan, opsi, pembahasan, catatan reviu, atau modul/paket..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-slate-100">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter className="h-3.5 w-3.5" />
            Filter:
          </div>

          {/* Category Pills (CPNS only) */}
          {program === "CPNS" && (
            <div className="inline-flex flex-wrap items-center gap-1.5">
              {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    resetPageAnd(() => {
                      setCategoryFilter(cat);
                      setSubCategoryFilter("ALL");
                      setSubSubCategoryFilter("ALL");
                    })
                  }
                  className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                    categoryFilter === cat
                      ? cat === "TWK"
                        ? "border-red-600 bg-red-600 text-white"
                        : cat === "TIU"
                          ? "border-blue-600 bg-blue-600 text-white"
                          : cat === "TKP"
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-slate-800 bg-slate-800 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {cat === "ALL" ? "Semua Kategori" : cat}
                </button>
              ))}
            </div>
          )}

          {/* Sub Category Select (CPNS only) */}
          {program === "CPNS" && (
            <select
              value={subCategoryFilter}
              onChange={(e) =>
                resetPageAnd(() => {
                  setSubCategoryFilter(e.target.value);
                  setSubSubCategoryFilter("ALL");
                })
              }
              className="max-w-[230px] rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="ALL">Semua Sub Kategori</option>
              {activeTaxonomyNodes.map((node) => (
                <option key={node.subCategory} value={node.subCategory}>
                  {node.subCategory}
                </option>
              ))}
            </select>
          )}

          {/* Sub-Sub Category Select (CPNS only) */}
          {program === "CPNS" && (
            <select
              value={subSubCategoryFilter}
              onChange={(e) =>
                resetPageAnd(() => setSubSubCategoryFilter(e.target.value))
              }
              className="max-w-[250px] rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="ALL">Semua Sub-Sub Kategori</option>
              {subSubCategoryOptions.map((subSub) => (
                <option key={subSub} value={subSub}>
                  {subSub}
                </option>
              ))}
            </select>
          )}

          {/* Source PDF Select (CPNS only) */}
          {program === "CPNS" && (
            <select
              value={sourceFilter}
              onChange={(e) =>
                resetPageAnd(() =>
                  setSourceFilter(e.target.value as "ALL" | BankSourceBook)
                )
              }
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="ALL">Semua Sumber (PDF & Modul)</option>
              <option value="Bintang Wahyu">
                Bintang Wahyu ({facetCounts.byBook["Bintang Wahyu"]})
              </option>
              <option value="Grasindo">
                Grasindo ({facetCounts.byBook.Grasindo})
              </option>
              <option value="Garuda Eduka">
                Garuda Eduka ({facetCounts.byBook["Garuda Eduka"]})
              </option>
              <option value="1000 Soal SKD CPNS 2025">
                1000 Soal SKD CPNS 2025 ({facetCounts.byBook["1000 Soal SKD CPNS 2025"] ?? 0})
              </option>
              <option value="Modul Materi">
                Modul Materi ({facetCounts.byBook["Modul Materi"] ?? 0})
              </option>
            </select>
          )}

          {/* Target Location Filter */}
          <select
            value={targetFilter}
            onChange={(e) =>
              resetPageAnd(() =>
                setTargetFilter(
                  e.target.value as "ALL" | "MODUL" | "PAKET_SOAL"
                )
              )
            }
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            <option value="ALL">Semua Lokasi Penggunaan</option>
            <option value="MODUL">
              Sudah Digunakan di Modul ({facetCounts.target.usedInModul})
            </option>
            <option value="PAKET_SOAL">
              Sudah Digunakan di Paket Soal ({facetCounts.target.usedInPaket})
            </option>
          </select>

          {/* Review Filter Select */}
          <select
            value={reviewFilter}
            onChange={(e) =>
              resetPageAnd(() =>
                setReviewFilter(e.target.value as BankReviewFilter)
              )
            }
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            <option value="ALL">Semua Status Reviu</option>
            <option value="FLAGGED">
              Ditandai ({facetCounts.review.flagged})
            </option>
            <option value="NEEDS_FIX">
              Perlu Perbaikan ({facetCounts.review.needsFix})
            </option>
            <option value="REVIEWED_OK">
              Sudah Oke ({facetCounts.review.reviewedOk})
            </option>
            <option value="WITH_NOTE">
              Ada Keterangan ({facetCounts.review.withNote})
            </option>
            <option value="UNREVIEWED">
              Belum Direviu ({facetCounts.review.unreviewed})
            </option>
          </select>
        </div>
      </div>

      {/* Top Pagination */}
      {renderPagination()}

      {/* Question List */}
      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Tidak ada soal yang sesuai dengan filter.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Coba ubah filter status, kategori, sumber buku, filter reviu, atau kata kunci pencarian.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((q, idx) => {
            const globalNo = startIdx + idx + 1;
            const options: {
              key: "A" | "B" | "C" | "D" | "E";
              text: string;
            }[] = (
              [
                { key: "A", text: q.optionA },
                { key: "B", text: q.optionB },
                { key: "C", text: q.optionC },
                { key: "D", text: q.optionD },
                { key: "E", text: q.optionE },
              ] as const
            ).filter((o) => o.key !== "E" || o.text.trim().length > 0);
            const bestKey =
              q.correctOption ??
              (q.optionScores
                ? (Object.entries(q.optionScores).sort(
                    (a, b) => b[1] - a[1]
                  )[0]?.[0] as "A" | "B" | "C" | "D" | "E" | undefined) ?? null
                : null);

            const revStatus: ReviewStatusType =
              q.review?.status ?? "UNREVIEWED";
            const isFlagged = Boolean(q.review?.isFlagged);
            const savedNote = q.review?.note ?? "";
            const draftNote = noteDrafts[q.id] ?? savedNote;
            const isNoteDirty = draftNote !== savedNote;
            const isSaving = Boolean(savingMap[q.id]);
            const isJustSaved = Boolean(savedNoticeMap[q.id]);
            const errMsg = reviewError[q.id];

            const cardHighlight =
              revStatus === "NEEDS_FIX"
                ? "border-rose-300 ring-1 ring-rose-100"
                : isFlagged
                  ? "border-amber-300 ring-1 ring-amber-100"
                  : revStatus === "REVIEWED_OK"
                    ? "border-emerald-200"
                    : "border-slate-200";

            return (
              <article
                key={q.id}
                className={`rounded-2xl border bg-white p-5 shadow-xs space-y-4 ${cardHighlight}`}
              >
                {/* Header Badges & Action Icons (Ujung Kanan) */}
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="flex flex-1 min-w-0 flex-wrap items-center gap-2">
                    <span className="inline-flex h-6 min-w-[2rem] items-center justify-center rounded-md bg-slate-900 px-2 text-xs font-bold text-white">
                      #{globalNo}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-bold ${CATEGORY_BADGE[q.category]}`}
                    >
                      {q.category}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${SOURCE_BADGE[q.sourceBook]}`}
                    >
                      {q.sourceBook}
                    </span>
                    {q.isEdited && (
                      <span
                        title={
                          q.editedBy
                            ? `Terakhir diedit oleh @${q.editedBy}`
                            : "Soal telah diedit"
                        }
                        className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700"
                      >
                        <Pencil className="h-3 w-3" />
                        Diedit
                      </span>
                    )}
                    <span className="text-xs font-medium text-slate-500">
                      {q.sourceBook === "Modul Materi"
                        ? `${q.sectionTitle} · No. ${q.questionNumber}`
                        : `${q.sectionTitle} · No. ${q.questionNumber} (Hal. ${q.sourcePage}${q.answerPage ? ` · Pemb. Hal. ${q.answerPage}` : ""})`}
                    </span>
                    {(q.subCategory || q.subSubCategory) && (
                      <div className="flex flex-wrap items-center gap-1">
                        {q.subCategory && (
                          <span className="rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-800">
                            {q.subCategory}
                          </span>
                        )}
                        {q.subSubCategory && (
                          <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                            {q.subSubCategory}
                          </span>
                        )}
                      </div>
                    )}
                    {q.usages.length === 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                        <Clock className="h-3 w-3" />
                        Belum Digunakan
                      </span>
                    ) : (
                      q.usages.map((u) => (
                        <Link
                          key={`${u.kind}-${u.targetId}`}
                          href={u.href}
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition hover:opacity-85 ${
                            u.kind === "MODUL"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                              : "border-blue-200 bg-blue-50 text-blue-800"
                          }`}
                        >
                          {u.kind === "MODUL" ? (
                            <BookOpen className="h-3 w-3" />
                          ) : (
                            <ClipboardCheck className="h-3 w-3" />
                          )}
                          {u.kind === "MODUL" ? "Modul: " : "Paket Soal: "}
                          {u.title}
                        </Link>
                      ))
                    )}
                  </div>

                  {/* Icon-only Actions pinned to top-right */}
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(q)}
                      title="Edit Soal"
                      aria-label="Edit Soal"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200 bg-white text-blue-700 hover:border-blue-400 hover:bg-blue-50 transition cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setOpenReviewMap((prev) => ({
                          ...prev,
                          [q.id]: !prev[q.id],
                        }))
                      }
                      title="Buka/tutup panel reviu admin"
                      aria-label="Reviu Soal"
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition cursor-pointer ${
                        openReviewMap[q.id]
                          ? "border-amber-500 bg-amber-500 text-white"
                          : revStatus === "NEEDS_FIX"
                            ? "border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100"
                            : revStatus === "REVIEWED_OK"
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                              : "border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50"
                      }`}
                    >
                      <MessageSquareText className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() =>
                        saveReview(q.id, { isFlagged: !isFlagged })
                      }
                      title={
                        isFlagged
                          ? "Hapus penandaan soal"
                          : "Tandai soal ini untuk reviu"
                      }
                      aria-label={isFlagged ? "Hapus penandaan soal" : "Tandai soal"}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition cursor-pointer disabled:opacity-50 ${
                        isFlagged
                          ? "border-amber-400 bg-amber-100 text-amber-900"
                          : "border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
                      }`}
                    >
                      <Flag
                        className={`h-3.5 w-3.5 ${isFlagged ? "fill-amber-500 text-amber-600" : ""}`}
                      />
                    </button>

                    <button
                      type="button"
                      disabled={deletingLoading}
                      onClick={() => {
                        setDeleteError("");
                        setDeletingItem(q);
                      }}
                      title="Hapus soal dari bank soal"
                      aria-label="Hapus soal"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-white text-red-600 hover:border-red-300 hover:bg-red-50 transition cursor-pointer disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Pertanyaan */}
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Pertanyaan
                  </p>
                  <p className="text-sm font-medium leading-relaxed text-slate-900 whitespace-pre-line">
                    <MathText text={q.questionText} />
                  </p>
                  {q.imageUrl && (
                    <div className="pt-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={q.imageUrl}
                        alt={`Gambar soal ${q.id}`}
                        className="max-h-72 rounded-xl border border-slate-200 bg-white object-contain p-2"
                      />
                    </div>
                  )}
                </div>

                {/* Toggle Bar: Pilihan Ganda & Pembahasan */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenOptionsMap((prev) => ({
                        ...prev,
                        [q.id]: !prev[q.id],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      openOptionsMap[q.id]
                        ? "border-blue-300 bg-blue-50 text-blue-800"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        openOptionsMap[q.id] ? "rotate-180" : ""
                      }`}
                    />
                    Pilihan Ganda &amp; Jawaban Benar
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenExpMap((prev) => ({
                        ...prev,
                        [q.id]: !prev[q.id],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      openExpMap[q.id]
                        ? "border-blue-300 bg-blue-50 text-blue-800"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        openExpMap[q.id] ? "rotate-180" : ""
                      }`}
                    />
                    Pembahasan
                  </button>
                </div>

                {/* Pilihan Ganda (Dropdown/Toggle) */}
                {openOptionsMap[q.id] && (
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Pilihan Ganda
                      </p>
                      {bestKey ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {q.category === "TKP" && q.optionScores
                            ? `Poin Tertinggi: ${bestKey} (Skor ${q.optionScores[bestKey]})`
                            : `Jawaban Benar: ${bestKey}`}
                        </span>
                      ) : (
                        <span className="text-[11px] italic text-slate-400">
                          Kunci jawaban belum terdeteksi
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-1.5">
                      {options.map((opt) => {
                        const isCorrect = bestKey === opt.key;
                        const score = q.optionScores?.[opt.key];
                        return (
                          <div
                            key={opt.key}
                            className={`flex items-start justify-between gap-3 rounded-xl border px-3 py-2 text-xs ${
                              isCorrect
                                ? "border-emerald-300 bg-emerald-50/70 text-emerald-950 font-semibold"
                                : "border-slate-200 bg-slate-50/50 text-slate-700"
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <span
                                className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold ${
                                  isCorrect
                                    ? "bg-emerald-700 text-white"
                                    : "bg-slate-200 text-slate-700"
                                }`}
                              >
                                {opt.key}
                              </span>
                              <span className="leading-relaxed">
                                {opt.text ? (
                                  <MathText text={opt.text} />
                                ) : (
                                  <em className="text-slate-400">
                                    (opsi tidak terbaca)
                                  </em>
                                )}
                              </span>
                            </div>
                            {q.category === "TKP" && typeof score === "number" && (
                              <span
                                className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                                  score === 5
                                    ? "bg-emerald-700 text-white"
                                    : "bg-slate-200 text-slate-700"
                                }`}
                              >
                                Skor {score}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Pembahasan (Dropdown/Toggle) */}
                {openExpMap[q.id] && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Pembahasan
                    </p>
                    <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line">
                      {q.explanation ? (
                        <MathText text={q.explanation} />
                      ) : (
                        "Pembahasan tidak tersedia di halaman terkait."
                      )}
                    </p>
                  </div>
                )}

                {/* Panel Penandaan & Keterangan Reviu Admin */}
                {openReviewMap[q.id] && (
                  <div className="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-600 mr-1">
                        <MessageSquareText className="h-3.5 w-3.5 text-amber-700" />
                        Reviu Admin:
                      </span>
                      {(
                        [
                          "UNREVIEWED",
                          "NEEDS_FIX",
                          "REVIEWED_OK",
                        ] as ReviewStatusType[]
                      ).map((st) => {
                        const active = revStatus === st;
                        const meta = REVIEW_STATUS_META[st];
                        return (
                          <button
                            key={st}
                            type="button"
                            disabled={isSaving}
                            onClick={() => saveReview(q.id, { status: st })}
                            className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer disabled:opacity-50 ${
                              active
                                ? st === "NEEDS_FIX"
                                  ? "border-rose-600 bg-rose-600 text-white"
                                  : st === "REVIEWED_OK"
                                    ? "border-emerald-600 bg-emerald-600 text-white"
                                    : "border-slate-700 bg-slate-700 text-white"
                                : `${meta.badge} hover:bg-slate-100`
                            }`}
                          >
                            {meta.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2 text-[11px]">
                      {isSaving && (
                        <span className="inline-flex items-center gap-1 text-blue-700 font-semibold">
                          <Loader2 className="h-3 w-3 animate-spin" />
                          Menyimpan...
                        </span>
                      )}
                      {isJustSaved && !isSaving && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 font-bold text-emerald-800">
                          <Check className="h-3 w-3" />
                          Tersimpan
                        </span>
                      )}
                      {q.review?.updatedBy && (
                        <span className="text-slate-500">
                          Oleh <strong>@{q.review.updatedBy}</strong>
                          {q.review.updatedAt
                            ? ` · ${new Intl.DateTimeFormat("id-ID", {
                                dateStyle: "short",
                                timeStyle: "short",
                                timeZone: "Asia/Jakarta",
                              }).format(new Date(q.review.updatedAt))}`
                            : ""}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <textarea
                      rows={2}
                      value={draftNote}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({
                          ...prev,
                          [q.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                          e.preventDefault();
                          saveReview(q.id, { note: draftNote });
                        }
                      }}
                      placeholder="Tambahkan keterangan atau catatan perbaikan untuk soal ini (misal: opsi C terpotong OCR, perbaiki kunci jawaban, atau cocok untuk modul Pancasila)..."
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                    />
                    <div className="flex sm:flex-col justify-end gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={isSaving || !isNoteDirty}
                        onClick={() => saveReview(q.id, { note: draftNote })}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-900 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition"
                      >
                        <Save className="h-3.5 w-3.5" />
                        Simpan Keterangan
                      </button>
                    </div>
                  </div>

                  {errMsg && (
                    <p className="text-xs font-semibold text-rose-700">
                      {errMsg}
                    </p>
                  )}
                  {editSuccessMap[q.id] && (
                    <p className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {editSuccessMap[q.id]}
                    </p>
                  )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Pagination */}
      {renderPagination()}

      {/* Edit Soal Modal */}
      {editingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Edit Butir Soal"
        >
          <div className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-4">
              <div className="min-w-0">
                <h2 className="text-base font-bold text-slate-900 truncate">
                  Edit Soal Bank PDF
                </h2>
                <p className="text-xs text-slate-500 truncate">
                  {editingItem.sourceBook} · {editingItem.sectionTitle} ·{" "}
                  <span className="font-mono">{editingItem.id}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => !savingEdit && setEditingItem(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Tutup modal edit soal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              {editingItem.usages.length > 0 && (
                <div className="rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs text-blue-900">
                  <strong>Sinkronisasi Otomatis:</strong> Perubahan soal ini
                  juga akan langsung memperbarui butir soal terkait di{" "}
                  <strong>
                    {editingItem.usages.map((u) => u.title).join(", ")}
                  </strong>
                  .
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Kategori SKD
                  </label>
                  <select
                    value={editCategory}
                    onChange={(e) =>
                      setEditCategory(e.target.value as BankCategory)
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="TWK">TWK</option>
                    <option value="TIU">TIU</option>
                    <option value="TKP">TKP</option>
                    <option value="PBJP">PBJP</option>
                  </select>
                </div>

                {editCategory !== "TKP" && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Kunci Jawaban
                    </label>
                    <select
                      value={editCorrect}
                      onChange={(e) =>
                        setEditCorrect(
                          e.target.value as "A" | "B" | "C" | "D" | "E"
                        )
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                    >
                      {(["A", "B", "C", "D", "E"] as const).map((opt) => (
                        <option key={opt} value={opt}>
                          Opsi {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {(editCategory === "TWK" ||
                editCategory === "TIU" ||
                editCategory === "TKP") && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Sub Kategori
                    </label>
                    <select
                      value={editSubCategory}
                      onChange={(e) => {
                        const nextSub = e.target.value;
                        setEditSubCategory(nextSub);
                        const node = CPNS_TAXONOMY[editCategory].find(
                          (n) => n.subCategory === nextSub
                        );
                        if (node && node.subSubCategories.length > 0) {
                          setEditSubSubCategory(node.subSubCategories[0]);
                        }
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                    >
                      <option value="">— Pilih Sub Kategori —</option>
                      {CPNS_TAXONOMY[editCategory].map((node) => (
                        <option key={node.subCategory} value={node.subCategory}>
                          {node.subCategory}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Sub-Sub Kategori
                    </label>
                    <select
                      value={editSubSubCategory}
                      onChange={(e) => setEditSubSubCategory(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                    >
                      <option value="">— Pilih Sub-Sub Kategori —</option>
                      {(
                        CPNS_TAXONOMY[editCategory].find(
                          (n) => n.subCategory === editSubCategory
                        )?.subSubCategories ?? []
                      ).map((sub2) => (
                        <option key={sub2} value={sub2}>
                          {sub2}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Teks Pertanyaan
                </label>
                <textarea
                  rows={4}
                  required
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-700">
                  Pilihan Jawaban (A–E)
                </p>
                {(
                  [
                    ["A", editA, setEditA],
                    ["B", editB, setEditB],
                    ["C", editC, setEditC],
                    ["D", editD, setEditD],
                    ["E", editE, setEditE],
                  ] as const
                ).map(([opt, val, setter]) => (
                  <div key={opt} className="flex items-start gap-2">
                    <span className="mt-2 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-200 text-xs font-bold text-slate-700">
                      {opt}
                    </span>
                    <textarea
                      rows={2}
                      required={opt !== "E" || editCategory !== "PBJP"}
                      value={val}
                      onChange={(e) => setter(e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                    {editCategory === "TKP" && (
                      <div className="shrink-0 w-20">
                        <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                          Skor
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={5}
                          required
                          value={editScores[opt]}
                          onChange={(e) =>
                            setEditScores((prev) => ({
                              ...prev,
                              [opt]: Number(e.target.value),
                            }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pembahasan
                </label>
                <textarea
                  rows={4}
                  value={editExplanation}
                  onChange={(e) => setEditExplanation(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs font-semibold text-emerald-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editMarkOk}
                  onChange={(e) => setEditMarkOk(e.target.checked)}
                  className="h-4 w-4 rounded border-emerald-400 text-emerald-700 focus:ring-emerald-600"
                />
                Sekaligus tandai status reviu menjadi &quot;Sudah Oke&quot; &amp;
                hapus penandaan (flag)
              </label>

              {editError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                  {editError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  disabled={savingEdit}
                  onClick={() => setEditingItem(null)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-5 py-2 text-xs font-bold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
                >
                  {savingEdit ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      Simpan Perubahan Soal
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmActionModal
        open={Boolean(deletingItem)}
        title="Hapus Butir Soal?"
        tone="danger"
        confirmLabel="Hapus Soal"
        loading={deletingLoading}
        description={
          deletingItem
            ? `${
                deletingItem.usages.length > 0
                  ? `Perhatian: Soal ini juga terhubung ke ${deletingItem.usages
                      .map((u) => u.title)
                      .join(", ")} dan akan ikut dihapus dari paket/modul tersebut. `
                  : ""
              }Soal (${deletingItem.category} · No. ${deletingItem.questionNumber}): "${deletingItem.questionText.slice(0, 120)}${deletingItem.questionText.length > 120 ? "..." : ""}"${
                deleteError ? ` — Error: ${deleteError}` : ""
              }`
            : ""
        }
        onCancel={() => {
          if (deletingLoading) return;
          setDeleteError("");
          setDeletingItem(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
