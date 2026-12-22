"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  LogOut,
  Send,
} from "lucide-react";
import { SkdCategory } from "@prisma/client";
import { MathText } from "./MathText";

export interface ExamQuestionItem {
  id: string;
  order: number;
  category: SkdCategory;
  subtopic: string | null;
  questionText: string;
  imageUrl?: string | null;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
}

export interface InitialAnswerState {
  questionId: string;
  selectedOption: string | null;
  isFlagged: boolean;
}

interface CatExamClientProps {
  attemptId: string;
  simulationTitle: string;
  program?: string;
  hasTimer?: boolean;
  initialRemainingSeconds?: number | null;
  initiallyPaused?: boolean;
  expiresAtMs: number | null;
  serverNowMs?: number;
  questions: ExamQuestionItem[];
  initialAnswers: InitialAnswerState[];
}

function formatTimer(secondsLeft: number): string {
  const s = Math.max(0, Math.floor(secondsLeft));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
}

export function CatExamClient({
  attemptId,
  simulationTitle,
  program = "CPNS",
  hasTimer: hasTimerProp,
  initialRemainingSeconds,
  initiallyPaused = false,
  expiresAtMs,
  serverNowMs,
  questions,
  initialAnswers,
}: CatExamClientProps) {
  const hasTimer = hasTimerProp ?? expiresAtMs !== null;
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<
    Record<string, { selectedOption: string | null; isFlagged: boolean }>
  >(() => {
    const map: Record<
      string,
      { selectedOption: string | null; isFlagged: boolean }
    > = {};
    for (const a of initialAnswers) {
      map[a.questionId] = {
        selectedOption: a.selectedOption,
        isFlagged: a.isFlagged,
      };
    }
    return map;
  });

  const clockOffsetRef = useRef(
    serverNowMs !== undefined ? serverNowMs - Date.now() : 0
  );
  const [activeExpiresAtMs, setActiveExpiresAtMs] = useState<number | null>(
    () => (initiallyPaused ? null : expiresAtMs)
  );
  const [secondsLeft, setSecondsLeft] = useState(() => {
    if (!hasTimer) return 0;
    if (initialRemainingSeconds !== null && initialRemainingSeconds !== undefined) {
      return Math.max(0, initialRemainingSeconds);
    }
    if (expiresAtMs !== null) {
      const serverNow = Date.now() + clockOffsetRef.current;
      return Math.max(0, Math.floor((expiresAtMs - serverNow) / 1000));
    }
    return 0;
  });
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showExitConfirmModal, setShowExitConfirmModal] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savingStatus, setSavingStatus] = useState<"idle" | "saving" | "saved">(
    "idle"
  );
  const autoSubmittedRef = useRef(false);

  const submitExam = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/attempts/${attemptId}/submit`, {
        method: "POST",
      });
      if (res.ok) {
        router.push(`/simulasi/hasil/${attemptId}`);
        router.refresh();
      } else {
        setSubmitting(false);
        alert("Gagal mengirim jawaban ujian. Silakan coba lagi.");
      }
    } catch {
      setSubmitting(false);
      alert("Terjadi kesalahan jaringan saat menyelesaikan ujian.");
    }
  }, [attemptId, router, submitting]);

  // Resume / mulai timer hanya setelah halaman ujian selesai di-mount di browser
  useEffect(() => {
    if (!hasTimer || !initiallyPaused) return;
    let cancelled = false;
    fetch(`/api/attempts/${attemptId}/resume`, { method: "POST" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        if (data.finalized) {
          router.push(`/simulasi/hasil/${attemptId}`);
          router.refresh();
          return;
        }
        if (typeof data.serverNowMs === "number") {
          clockOffsetRef.current = data.serverNowMs - Date.now();
        }
        if (typeof data.remainingSeconds === "number") {
          setSecondsLeft(Math.max(0, data.remainingSeconds));
        }
        if (typeof data.expiresAtMs === "number") {
          setActiveExpiresAtMs(data.expiresAtMs);
        }
      })
      .catch(() => {
        // Fallback ke hitungan lokal jika offline/gagal resume
        if (!cancelled && initialRemainingSeconds !== null && initialRemainingSeconds !== undefined) {
          setActiveExpiresAtMs(Date.now() + initialRemainingSeconds * 1000);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [attemptId, hasTimer, initialRemainingSeconds, initiallyPaused, router]);

  // Live countdown timer (only when simulation has a timer and already started/resumed)
  useEffect(() => {
    if (!hasTimer || activeExpiresAtMs === null) return;
    const interval = setInterval(() => {
      const serverNow = Date.now() + clockOffsetRef.current;
      const remaining = Math.max(
        0,
        Math.floor((activeExpiresAtMs - serverNow) / 1000)
      );
      setSecondsLeft(remaining);
      if (remaining <= 0 && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        clearInterval(interval);
        submitExam();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [activeExpiresAtMs, hasTimer, submitExam]);

  function handleExitExam() {
    if (hasTimer) {
      setShowExitConfirmModal(true);
      return;
    }
    router.push("/simulasi");
    router.refresh();
  }

  async function confirmExitExam() {
    if (exiting) return;
    setExiting(true);
    try {
      await fetch(`/api/attempts/${attemptId}/pause`, {
        method: "POST",
      });
    } catch {
      // Proceed back even on transient error
    } finally {
      setShowExitConfirmModal(false);
      router.push("/simulasi");
      router.refresh();
    }
  }

  const currentQuestion = questions[currentIndex];
  const currentState = answers[currentQuestion.id] ?? {
    selectedOption: null,
    isFlagged: false,
  };

  async function persistAnswer(
    questionId: string,
    payload: { selectedOption?: string | null; isFlagged?: boolean }
  ) {
    setSavingStatus("saving");
    try {
      await fetch(`/api/attempts/${attemptId}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId, ...payload }),
      });
      setSavingStatus("saved");
    } catch {
      setSavingStatus("idle");
    }
  }

  function handleSelectOption(optKey: string) {
    const qId = currentQuestion.id;
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        selectedOption: optKey,
        isFlagged: prev[qId]?.isFlagged ?? false,
      },
    }));
    persistAnswer(qId, { selectedOption: optKey });
  }

  function handleClearOption() {
    const qId = currentQuestion.id;
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        selectedOption: null,
        isFlagged: prev[qId]?.isFlagged ?? false,
      },
    }));
    persistAnswer(qId, { selectedOption: null });
  }

  function handleToggleFlag() {
    const qId = currentQuestion.id;
    const nextFlag = !(answers[qId]?.isFlagged ?? false);
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        selectedOption: prev[qId]?.selectedOption ?? null,
        isFlagged: nextFlag,
      },
    }));
    persistAnswer(qId, { isFlagged: nextFlag });
  }

  const stats = useMemo(() => {
    let answeredCount = 0;
    let flaggedCount = 0;
    for (const q of questions) {
      const a = answers[q.id];
      if (a?.selectedOption) answeredCount++;
      if (a?.isFlagged) flaggedCount++;
    }
    return {
      answeredCount,
      unansweredCount: questions.length - answeredCount,
      flaggedCount,
    };
  }, [answers, questions]);

  const isLowTime = hasTimer && secondsLeft <= 300; // < 5 menit

  const options = [
    { key: "A", text: currentQuestion.optionA },
    { key: "B", text: currentQuestion.optionB },
    { key: "C", text: currentQuestion.optionC },
    { key: "D", text: currentQuestion.optionD },
    { key: "E", text: currentQuestion.optionE },
  ].filter((o) => o.key !== "E" || o.text.trim().length > 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* Top CAT Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
              {program === "PBJP"
                ? "SISTEM TRYOUT PBJP LEVEL-1"
                : program !== "CPNS"
                  ? `SISTEM UJIAN ${program}`
                  : "SISTEM CAT CPNS 2026"}
            </div>
            <h1 className="truncate text-sm sm:text-base font-bold text-slate-900">
              {simulationTitle}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {savingStatus === "saving" && (
              <span className="hidden sm:inline text-xs text-slate-400">
                Menyimpan...
              </span>
            )}
            {savingStatus === "saved" && (
              <span className="hidden sm:inline text-xs text-emerald-600 font-medium">
                Tersimpan
              </span>
            )}

            {hasTimer ? (
              <div
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-sm font-bold border ${
                  isLowTime
                    ? "border-red-300 bg-red-50 text-red-700 animate-pulse"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              >
                <Clock className="h-4 w-4" />
                <span>{formatTimer(secondsLeft)}</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800">
                <Clock className="h-4 w-4" />
                <span>Tanpa Batas Waktu</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleExitExam}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-xs cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>

            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 shadow-xs cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              Selesai Ujian
            </button>
          </div>
        </div>
      </header>

      {/* Main CAT Workspace */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card (Left 8 cols) */}
        <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-blue-800 px-3 py-1 text-xs font-bold text-white">
                Soal No. {currentIndex + 1} / {questions.length}
              </span>
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                {currentQuestion.category}
              </span>
              {currentQuestion.subtopic && (
                <span className="hidden sm:inline text-xs text-slate-500">
                  • {currentQuestion.subtopic}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleToggleFlag}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                currentState.isFlagged
                  ? "border-amber-400 bg-amber-100 text-amber-900"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-amber-50 hover:border-amber-300"
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {currentState.isFlagged
                ? "Ditandai Ragu-ragu"
                : "Tandai Soal (Ragu-ragu)"}
            </button>
          </div>

          {/* Question Text */}
          <div className="mt-5 text-sm sm:text-base text-slate-900 leading-relaxed whitespace-pre-line">
            <MathText text={currentQuestion.questionText} />
          </div>

          {/* Question Image (Figural / Visual) */}
          {currentQuestion.imageUrl && (
            <div className="mt-4">
              <img
                src={currentQuestion.imageUrl}
                alt={`Gambar Soal No. ${currentIndex + 1}`}
                className="max-h-96 w-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xs"
              />
            </div>
          )}

          {/* Radio Button Options */}
          <div className="mt-6 space-y-2.5">
            {options.map((opt) => {
              const checked = currentState.selectedOption === opt.key;
              return (
                <label
                  key={opt.key}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-sm cursor-pointer transition-all ${
                    checked
                      ? "border-blue-700 bg-blue-50/80 ring-1 ring-blue-700"
                      : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestion.id}`}
                    value={opt.key}
                    checked={checked}
                    onChange={() => handleSelectOption(opt.key)}
                    className="mt-0.5 h-4 w-4 text-blue-700 focus:ring-blue-600 cursor-pointer"
                  />
                  <span className="text-slate-800 leading-relaxed">
                    <strong className="mr-2 font-bold text-slate-900">
                      {opt.key}.
                    </strong>
                    <MathText text={opt.text} />
                  </span>
                </label>
              );
            })}
          </div>

          {/* Action Bar: Hapus Pilihan + Prev/Next */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleClearOption}
              disabled={!currentState.selectedOption}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
            >
              <Eraser className="h-3.5 w-3.5" />
              Hapus Pilihan
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Sebelumnya
              </button>

              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
                }
                disabled={currentIndex === questions.length - 1}
                className="inline-flex items-center gap-1 rounded-xl bg-blue-800 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                Selanjutnya
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Navigator Grid Sidebar (Right 4 cols) */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Navigasi Nomor Soal
            </h2>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="rounded-lg bg-emerald-50 p-2 text-emerald-800 font-semibold">
                <div className="text-base font-bold">{stats.answeredCount}</div>
                Dijawab
              </div>
              <div className="rounded-lg bg-amber-50 p-2 text-amber-800 font-semibold">
                <div className="text-base font-bold">{stats.flaggedCount}</div>
                Ragu-ragu
              </div>
              <div className="rounded-lg bg-slate-100 p-2 text-slate-700 font-semibold">
                <div className="text-base font-bold">
                  {stats.unansweredCount}
                </div>
                Kosong
              </div>
            </div>
          </div>

          {/* Grid Numbers */}
          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2 max-h-[380px] overflow-y-auto p-1.5">
            {questions.map((q, idx) => {
              const a = answers[q.id];
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(a?.selectedOption);
              const isFlagged = Boolean(a?.isFlagged);

              let btnClass =
                "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200";
              if (isFlagged) {
                btnClass =
                  "bg-amber-400 text-slate-950 border-amber-500 hover:bg-amber-500";
              } else if (isAnswered) {
                btnClass =
                  "bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700";
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative flex h-9 items-center justify-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${btnClass} ${
                    isCurrent ? "ring-2 ring-blue-700 ring-offset-1" : ""
                  }`}
                >
                  {idx + 1}
                  {isFlagged && isAnswered && (
                    <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-emerald-600 border border-white" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-emerald-600 inline-block" />
              Sudah Dijawab
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-amber-400 inline-block" />
              Ditandai Ragu-ragu
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-slate-200 inline-block" />
              Belum Dijawab
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border-2 border-blue-700 inline-block" />
              Soal Aktif
            </div>
          </div>
        </aside>
      </main>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Selesaikan Ujian CAT?
                </h3>
                <p className="text-xs text-slate-500">
                  Pastikan Anda telah memeriksa kembali jawaban Anda.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-600">Soal Sudah Dijawab</span>
                <span className="font-bold text-emerald-700">
                  {stats.answeredCount} soal
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Soal Belum Dijawab</span>
                <span className="font-bold text-slate-800">
                  {stats.unansweredCount} soal
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Ditandai Ragu-ragu</span>
                <span className="font-bold text-amber-700">
                  {stats.flaggedCount} soal
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                disabled={submitting}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Kembali ke Soal
              </button>
              <button
                type="button"
                onClick={submitExam}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
              >
                <CheckCircle2 className="h-4 w-4" />
                {submitting ? "Memproses Nilai..." : "Ya, Kumpulkan Sekarang"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal (Timed Exams) */}
      {showExitConfirmModal && expiresAtMs !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Apakah Anda yakin ingin keluar?
                </h3>
                <p className="text-xs text-slate-500">
                  Paket soal ini memiliki batas waktu. Jika Anda keluar, waktu
                  ujian akan dijeda (berhenti) dan sisa soal beserta sisa waktu
                  Anda akan disimpan.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-600">Sisa Soal Belum Dijawab</span>
                <span className="font-bold text-slate-900">
                  {stats.unansweredCount} dari {questions.length} soal
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Sisa Waktu</span>
                <span className="font-mono font-bold text-red-600">
                  {formatTimer(secondsLeft)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowExitConfirmModal(false)}
                disabled={exiting}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer disabled:opacity-60"
              >
                Batal, Lanjut Ujian
              </button>
              <button
                type="button"
                onClick={confirmExitExam}
                disabled={exiting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 cursor-pointer disabled:opacity-60"
              >
                <LogOut className="h-4 w-4" />
                {exiting ? "Menyimpan..." : "Ya, Keluar dari Soal"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
