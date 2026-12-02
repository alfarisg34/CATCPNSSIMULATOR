"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ClipboardCheck,
  Clock,
  FileText,
  Filter,
  Search,
  Sparkles,
} from "lucide-react";
import type {
  BankCategory,
  BankSourceBook,
  PdfBankQuestionWithUsage,
} from "@/lib/pdf-question-bank";

interface AdminBankSoalClientProps {
  questions: PdfBankQuestionWithUsage[];
  dbStats: {
    moduleQuestionsCount: number;
    simulationQuestionsCount: number;
    modulesCount: number;
    simulationsCount: number;
  };
}

const PAGE_SIZE = 15;

const CATEGORY_BADGE: Record<BankCategory, string> = {
  TWK: "bg-red-50 text-red-700 border-red-200",
  TIU: "bg-blue-50 text-blue-700 border-blue-200",
  TKP: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const SOURCE_BADGE: Record<BankSourceBook, string> = {
  "Bintang Wahyu": "bg-amber-50 text-amber-800 border-amber-200",
  Grasindo: "bg-indigo-50 text-indigo-800 border-indigo-200",
  "Garuda Eduka": "bg-cyan-50 text-cyan-800 border-cyan-200",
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
  questions,
  dbStats,
}: AdminBankSoalClientProps) {
  const [statusFilter, setStatusFilter] = useState<"ALL" | "USED" | "UNUSED">(
    "ALL"
  );
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | BankCategory>(
    "ALL"
  );
  const [sourceFilter, setSourceFilter] = useState<"ALL" | BankSourceBook>(
    "ALL"
  );
  const [targetFilter, setTargetFilter] = useState<
    "ALL" | "MODUL" | "PAKET_SOAL"
  >("ALL");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const summary = useMemo(() => {
    let used = 0;
    let usedInModul = 0;
    let usedInPaket = 0;

    const byCat: Record<BankCategory, { total: number; used: number }> = {
      TWK: { total: 0, used: 0 },
      TIU: { total: 0, used: 0 },
      TKP: { total: 0, used: 0 },
    };

    const byBook: Record<BankSourceBook, { total: number; used: number }> = {
      "Bintang Wahyu": { total: 0, used: 0 },
      Grasindo: { total: 0, used: 0 },
      "Garuda Eduka": { total: 0, used: 0 },
    };

    for (const q of questions) {
      const isUsed = q.usages.length > 0;
      const inMod = q.usages.some((u) => u.kind === "MODUL");
      const inPkg = q.usages.some((u) => u.kind === "PAKET_SOAL");

      if (isUsed) used++;
      if (inMod) usedInModul++;
      if (inPkg) usedInPaket++;

      byCat[q.category].total++;
      if (isUsed) byCat[q.category].used++;

      byBook[q.sourceBook].total++;
      if (isUsed) byBook[q.sourceBook].used++;
    }

    return {
      total: questions.length,
      used,
      unused: questions.length - used,
      usedInModul,
      usedInPaket,
      byCat,
      byBook,
    };
  }, [questions]);

  const filtered = useMemo(() => {
    const qLower = search.trim().toLowerCase();
    return questions.filter((item) => {
      const isUsed = item.usages.length > 0;
      if (statusFilter === "USED" && !isUsed) return false;
      if (statusFilter === "UNUSED" && isUsed) return false;
      if (categoryFilter !== "ALL" && item.category !== categoryFilter) {
        return false;
      }
      if (sourceFilter !== "ALL" && item.sourceBook !== sourceFilter) {
        return false;
      }
      if (targetFilter === "MODUL") {
        if (!item.usages.some((u) => u.kind === "MODUL")) return false;
      } else if (targetFilter === "PAKET_SOAL") {
        if (!item.usages.some((u) => u.kind === "PAKET_SOAL")) return false;
      }

      if (qLower) {
        const hay = [
          item.questionText,
          item.optionA,
          item.optionB,
          item.optionC,
          item.optionD,
          item.optionE,
          item.explanation,
          item.sectionTitle,
          item.sourceBook,
          ...item.usages.map((u) => u.title),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [
    questions,
    statusFilter,
    categoryFilter,
    sourceFilter,
    targetFilter,
    search,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  function resetPageAnd(fn: () => void) {
    fn();
    setPage(1);
  }

  function renderPagination() {
    if (filtered.length === 0) return null;
    const pageNums = getPageNumbers(safePage, totalPages);
    const showStart = startIdx + 1;
    const showEnd = Math.min(filtered.length, startIdx + PAGE_SIZE);

    return (
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <p className="text-xs text-slate-600">
          Menampilkan{" "}
          <span className="font-bold text-slate-900">
            {showStart}–{showEnd}
          </span>{" "}
          dari{" "}
          <span className="font-bold text-slate-900">{filtered.length}</span>{" "}
          soal PDF
        </p>

        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setPage(1)}
            disabled={safePage <= 1}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronsLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">First</span>
          </button>
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={safePage <= 1}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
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
                className={`inline-flex h-8 min-w-[2rem] items-center justify-center rounded-lg px-2 text-xs font-bold transition ${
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
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPage(totalPages)}
            disabled={safePage >= totalPages}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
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
              Total Soal di PDF
            </span>
            <FileText className="h-4 w-4 text-blue-700" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">
            {summary.total.toLocaleString("id-ID")}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] text-slate-500">
            <span>BW: {summary.byBook["Bintang Wahyu"].total}</span>
            <span>·</span>
            <span>GR: {summary.byBook.Grasindo.total}</span>
            <span>·</span>
            <span>GE: {summary.byBook["Garuda Eduka"].total}</span>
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
            <p className="text-2xl font-extrabold text-emerald-900">
              {summary.used.toLocaleString("id-ID")}
            </p>
            <span className="text-xs font-semibold text-emerald-700">
              (
              {summary.total > 0
                ? Math.round((summary.used / summary.total) * 100)
                : 0}
              %)
            </span>
          </div>
          <p className="text-[11px] text-emerald-800/80">
            Modul: <strong>{summary.usedInModul}</strong> · Paket Soal:{" "}
            <strong>{summary.usedInPaket}</strong>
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
            <p className="text-2xl font-extrabold text-amber-900">
              {summary.unused.toLocaleString("id-ID")}
            </p>
            <span className="text-xs font-semibold text-amber-700">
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

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Tag TWK / TIU / TKP (PDF)
            </span>
            <Sparkles className="h-4 w-4 text-slate-600" />
          </div>
          <div className="space-y-1.5 pt-0.5 text-xs">
            {(["TWK", "TIU", "TKP"] as BankCategory[]).map((cat) => (
              <div key={cat} className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold ${CATEGORY_BADGE[cat]}`}
                >
                  {cat}
                </span>
                <span className="text-slate-600">
                  <strong className="text-emerald-700">
                    {summary.byCat[cat].used}
                  </strong>{" "}
                  terpakai / <strong>{summary.byCat[cat].total}</strong> total
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live DB Context Bar */}
      <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-900 flex flex-wrap items-center justify-between gap-2">
        <div>
          Pencocokan langsung dengan database aktif:{" "}
          <strong>{dbStats.moduleQuestionsCount.toLocaleString("id-ID")}</strong>{" "}
          soal pada <strong>{dbStats.modulesCount} Modul</strong> &amp;{" "}
          <strong>
            {dbStats.simulationQuestionsCount.toLocaleString("id-ID")}
          </strong>{" "}
          soal pada <strong>{dbStats.simulationsCount} Paket Soal</strong>.
        </div>
        <div className="flex items-center gap-3">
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
                { key: "ALL", label: `Semua (${summary.total})` },
                { key: "USED", label: `Sudah Digunakan (${summary.used})` },
                {
                  key: "UNUSED",
                  label: `Belum Digunakan (${summary.unused})`,
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => resetPageAnd(() => setStatusFilter(opt.key))}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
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
              placeholder="Cari pertanyaan, opsi, pembahasan, atau nama modul/paket..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-slate-100">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter className="h-3.5 w-3.5" />
            Filter:
          </div>

          {/* Category Pills */}
          <div className="inline-flex flex-wrap items-center gap-1.5">
            {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => resetPageAnd(() => setCategoryFilter(cat))}
                className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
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

          {/* Source PDF Select */}
          <select
            value={sourceFilter}
            onChange={(e) =>
              resetPageAnd(() =>
                setSourceFilter(e.target.value as "ALL" | BankSourceBook)
              )
            }
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            <option value="ALL">Semua Sumber PDF (3 Buku)</option>
            <option value="Bintang Wahyu">
              Bintang Wahyu ({summary.byBook["Bintang Wahyu"].total})
            </option>
            <option value="Grasindo">
              Grasindo ({summary.byBook.Grasindo.total})
            </option>
            <option value="Garuda Eduka">
              Garuda Eduka ({summary.byBook["Garuda Eduka"].total})
            </option>
          </select>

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
              Sudah Digunakan di Modul ({summary.usedInModul})
            </option>
            <option value="PAKET_SOAL">
              Sudah Digunakan di Paket Soal ({summary.usedInPaket})
            </option>
          </select>
        </div>
      </div>

      {/* Top Pagination */}
      {renderPagination()}

      {/* Question List */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Tidak ada soal PDF yang sesuai dengan filter.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Coba ubah filter status, kategori, sumber buku, atau kata kunci pencarian.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((q, idx) => {
            const globalNo = startIdx + idx + 1;
            const options: {
              key: "A" | "B" | "C" | "D" | "E";
              text: string;
            }[] = [
              { key: "A", text: q.optionA },
              { key: "B", text: q.optionB },
              { key: "C", text: q.optionC },
              { key: "D", text: q.optionD },
              { key: "E", text: q.optionE },
            ];
            const bestKey =
              q.correctOption ??
              (q.optionScores
                ? (Object.entries(q.optionScores).sort(
                    (a, b) => b[1] - a[1]
                  )[0]?.[0] as "A" | "B" | "C" | "D" | "E" | undefined) ?? null
                : null);

            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
              >
                {/* Header Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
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
                    <span className="text-xs font-medium text-slate-500">
                      {q.sectionTitle} · No. {q.questionNumber} (Hal.{" "}
                      {q.sourcePage}
                      {q.answerPage ? ` · Pemb. Hal. ${q.answerPage}` : ""})
                    </span>
                  </div>

                  {/* Usage Badges */}
                  <div className="flex flex-wrap items-center gap-1.5">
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
                </div>

                {/* Pertanyaan */}
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Pertanyaan
                  </p>
                  <p className="text-sm font-medium leading-relaxed text-slate-900 whitespace-pre-line">
                    {q.questionText}
                  </p>
                </div>

                {/* Pilihan Ganda */}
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
                              {opt.text || (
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

                {/* Pembahasan */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Pembahasan
                  </p>
                  <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line">
                    {q.explanation || "Pembahasan tidak tersedia di halaman terkait."}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Pagination */}
      {renderPagination()}
    </div>
  );
}
