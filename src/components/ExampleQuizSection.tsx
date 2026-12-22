"use client";

import { useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Eraser,
  Eye,
  XCircle,
} from "lucide-react";
import { SkdCategory } from "@prisma/client";
import { MathText } from "./MathText";

interface ExampleQuestionItem {
  id: string;
  questionText: string;
  imageUrl?: string | null;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctOption: string | null;
  optionScores: unknown;
  explanation: string;
}

export function ExampleQuizSection({
  category,
  questions,
}: {
  category: SkdCategory;
  questions: ExampleQuestionItem[];
}) {
  const [selected, setSelected] = useState<Record<string, string | null>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  const pageSize = 1;
  const totalPages = Math.max(1, Math.ceil(questions.length / pageSize));
  const startIdx = (page - 1) * pageSize;
  const visibleQuestions = questions.slice(startIdx, startIdx + pageSize);

  function goToPage(nextPage: number, scrollTop = false) {
    setPage(nextPage);
    if (scrollTop) {
      topRef.current?.scrollIntoView({ behavior: "instant", block: "nearest" });
    }
  }

  function getPageTokens(current: number, total: number): Array<number | "ellipsis-left" | "ellipsis-right"> {
    if (total <= 6) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    if (current <= 2) {
      return current === 1
        ? [1, 2, "ellipsis-right", total - 1, total]
        : [1, 2, 3, "ellipsis-right", total - 1, total];
    }
    if (current >= total - 1) {
      return current === total
        ? [1, 2, "ellipsis-left", total - 1, total]
        : [1, 2, "ellipsis-left", total - 2, total - 1, total];
    }
    return [1, "ellipsis-left", current - 1, current, current + 1, "ellipsis-right", total];
  }

  function renderPagination(scrollTop = false) {
    if (totalPages <= 1) return null;
    const tokens = getPageTokens(page, totalPages);

    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
        <span className="font-semibold text-slate-600">
          Menampilkan soal {page} dari {questions.length} soal
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => goToPage(1, scrollTop)}
            disabled={page === 1}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            <ChevronsLeft className="h-3.5 w-3.5" />
            First
          </button>
          <button
            type="button"
            onClick={() => goToPage(Math.max(1, page - 1), scrollTop)}
            disabled={page === 1}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          {tokens.map((token) =>
            typeof token === "string" ? (
              <span
                key={token}
                className="inline-flex h-7 min-w-6 items-center justify-center px-1 font-bold text-slate-400 select-none"
              >
                ...
              </span>
            ) : (
              <button
                key={token}
                type="button"
                onClick={() => goToPage(token, scrollTop)}
                className={`h-7 min-w-7 rounded-lg px-2 font-bold transition-colors cursor-pointer ${
                  token === page
                    ? "bg-blue-800 text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {token}
              </button>
            )
          )}
          <button
            type="button"
            onClick={() => goToPage(Math.min(totalPages, page + 1), scrollTop)}
            disabled={page === totalPages}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => goToPage(totalPages, scrollTop)}
            disabled={page === totalPages}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            Last
            <ChevronsRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-8 text-center">
        <p className="text-sm font-semibold text-slate-700">
          Contoh soal untuk sub-materi ini sedang dalam tahap kurasi.
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Silakan pelajari materi di atas atau lanjutkan ke bab induk maupun modul lainnya.
        </p>
      </div>
    );
  }

  return (
    <div ref={topRef} className="space-y-5">
      {renderPagination(false)}

      {visibleQuestions.map((q, localIndex) => {
        const index = startIdx + localIndex;
        const chosen = selected[q.id] ?? null;
        const isRevealed = Boolean(revealed[q.id]);
        const options = [
          { key: "A", text: q.optionA },
          { key: "B", text: q.optionB },
          { key: "C", text: q.optionC },
          { key: "D", text: q.optionD },
          { key: "E", text: q.optionE },
        ].filter((o) => o.key !== "E" || o.text.trim().length > 0);
        const tkpScores =
          category === "TKP" && q.optionScores && typeof q.optionScores === "object"
            ? (q.optionScores as Record<string, number>)
            : null;

        return (
          <div
            key={q.id}
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-800">
                Contoh Soal #{index + 1} ({category})
              </span>
              {chosen && (
                <button
                  type="button"
                  onClick={() => {
                    setSelected((prev) => ({ ...prev, [q.id]: null }));
                    setRevealed((prev) => ({ ...prev, [q.id]: false }));
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  Hapus Pilihan
                </button>
              )}
            </div>

            <p className="text-sm font-medium text-slate-900 leading-relaxed">
              <MathText text={q.questionText} />
            </p>

            {q.imageUrl && (
              <div className="mt-4">
                <img
                  src={q.imageUrl}
                  alt={`Gambar Contoh Soal ${index + 1}`}
                  className="max-h-80 w-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xs"
                />
              </div>
            )}

            <div className="mt-4 space-y-2">
              {options.map((opt) => {
                const isChecked = chosen === opt.key;
                const isCorrectOpt =
                  category !== "TKP" && q.correctOption === opt.key;
                const tkpPoint = tkpScores?.[opt.key];

                let borderStyle =
                  "border-slate-200 hover:border-blue-300 hover:bg-slate-50";
                if (isRevealed) {
                  if (category !== "TKP") {
                    if (isCorrectOpt) {
                      borderStyle = "border-emerald-500 bg-emerald-50";
                    } else if (isChecked && !isCorrectOpt) {
                      borderStyle = "border-red-400 bg-red-50";
                    }
                  } else if (tkpPoint === 5) {
                    borderStyle = "border-emerald-500 bg-emerald-50";
                  } else if (isChecked) {
                    borderStyle = "border-blue-400 bg-blue-50";
                  }
                } else if (isChecked) {
                  borderStyle = "border-blue-600 bg-blue-50/70";
                }

                return (
                  <label
                    key={opt.key}
                    className={`flex items-start gap-3 rounded-xl border p-3 text-sm cursor-pointer transition-colors ${borderStyle}`}
                  >
                    <input
                      type="radio"
                      name={`example-${q.id}`}
                      value={opt.key}
                      checked={isChecked}
                      onChange={() =>
                        setSelected((prev) => ({ ...prev, [q.id]: opt.key }))
                      }
                      className="mt-1 h-4 w-4 text-blue-700 focus:ring-blue-600"
                    />
                    <div className="flex-1 flex items-start justify-between gap-2">
                      <span className="text-slate-800">
                        <strong className="mr-1.5">{opt.key}.</strong>
                        <MathText text={opt.text} />
                      </span>
                      {isRevealed && category === "TKP" && tkpPoint !== undefined && (
                        <span
                          className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                            tkpPoint === 5
                              ? "bg-emerald-600 text-white"
                              : "bg-slate-200 text-slate-700"
                          }`}
                        >
                          Skor {tkpPoint}
                        </span>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900 cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                {isRevealed ? "Sembunyikan Pembahasan" : "Cek Jawaban & Pembahasan"}
              </button>

              {isRevealed && chosen && (
                <span className="inline-flex items-center gap-1 text-xs font-bold">
                  {category !== "TKP" ? (
                    chosen === q.correctOption ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        Benar! (+5 Poin)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-600">
                        <XCircle className="h-4 w-4" />
                        Kurang tepat. Jawaban benar: {q.correctOption}
                      </span>
                    )
                  ) : (
                    <span className="text-blue-800">
                      Pilihan Anda ({chosen}) bernilai {tkpScores?.[chosen] ?? 0} poin
                    </span>
                  )}
                </span>
              )}
            </div>

            {isRevealed && (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-slate-700 leading-relaxed">
                <div className="font-bold text-emerald-900 mb-1">
                  Pembahasan:
                </div>
                <MathText text={q.explanation} />
              </div>
            )}
          </div>
        );
      })}

      {renderPagination(true)}
    </div>
  );
}
