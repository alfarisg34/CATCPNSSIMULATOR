"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  LogIn,
  LogOut,
  MessageCircle,
  RotateCcw,
  Send,
  XCircle,
} from "lucide-react";
import { MathText } from "./MathText";

export interface DemoQuestion {
  id: string;
  order: number;
  category: "TWK" | "TIU" | "TKP";
  subtopic: string;
  questionText: string;
  imageUrl: string | null;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctOption: string | null;
  optionScores: Record<string, number> | null;
  explanation: string;
}

const DEMO_DURATION_SECONDS = 20 * 60; // 20 menit untuk 20 soal
const WA_ADMIN_HREF =
  "https://wa.me/6282288128811?text=" +
  encodeURIComponent("Halo min, Saya ingin nanya nanya soal CAT CPNS 2026.");

function formatTimer(secondsLeft: number): string {
  const s = Math.max(0, Math.floor(secondsLeft));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
}

const CATEGORY_BADGE: Record<"TWK" | "TIU" | "TKP", string> = {
  TWK: "bg-red-50 text-red-700 border-red-200",
  TIU: "bg-blue-50 text-blue-700 border-blue-200",
  TKP: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export function DemoCatExamClient({
  questions,
}: {
  questions: DemoQuestion[];
}) {
  const [phase, setPhase] = useState<"EXAM" | "RESULT">("EXAM");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<
    Record<string, { selectedOption: string | null; isFlagged: boolean }>
  >({});
  const [secondsLeft, setSecondsLeft] = useState(DEMO_DURATION_SECONDS);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [resultFilter, setResultFilter] = useState<"ALL" | "TWK" | "TIU" | "TKP">("ALL");
  const autoSubmittedRef = useRef(false);

  const finishExam = useCallback(() => {
    setShowSubmitModal(false);
    setShowExitModal(false);
    setPhase("RESULT");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (phase !== "EXAM") return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            setTimeout(() => finishExam(), 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase, finishExam]);

  function handleRestart() {
    autoSubmittedRef.current = false;
    setAnswers({});
    setCurrentIndex(0);
    setSecondsLeft(DEMO_DURATION_SECONDS);
    setResultFilter("ALL");
    setPhase("EXAM");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectOption(qId: string, opt: string) {
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        selectedOption: opt,
        isFlagged: prev[qId]?.isFlagged ?? false,
      },
    }));
  }

  function clearOption(qId: string) {
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        selectedOption: null,
        isFlagged: prev[qId]?.isFlagged ?? false,
      },
    }));
  }

  function toggleFlag(qId: string) {
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        selectedOption: prev[qId]?.selectedOption ?? null,
        isFlagged: !(prev[qId]?.isFlagged ?? false),
      },
    }));
  }

  const stats = useMemo(() => {
    let answered = 0;
    let flagged = 0;
    for (const q of questions) {
      const a = answers[q.id];
      if (a?.selectedOption) answered++;
      if (a?.isFlagged) flagged++;
    }
    return {
      answered,
      flagged,
      unanswered: questions.length - answered,
    };
  }, [answers, questions]);

  const evalResult = useMemo(() => {
    let twkScore = 0;
    let tiuScore = 0;
    let tkpScore = 0;
    let twkCorrect = 0;
    let tiuCorrect = 0;
    let tkpMaxHits = 0;
    let twkTotal = 0;
    let tiuTotal = 0;
    let tkpTotal = 0;

    for (const q of questions) {
      const chosen = answers[q.id]?.selectedOption ?? null;
      if (q.category === "TWK") {
        twkTotal++;
        if (chosen && chosen === q.correctOption) {
          twkScore += 5;
          twkCorrect++;
        }
      } else if (q.category === "TIU") {
        tiuTotal++;
        if (chosen && chosen === q.correctOption) {
          tiuScore += 5;
          tiuCorrect++;
        }
      } else if (q.category === "TKP") {
        tkpTotal++;
        if (chosen && q.optionScores && typeof q.optionScores[chosen] === "number") {
          const pts = q.optionScores[chosen];
          tkpScore += pts;
          if (pts === 5) tkpMaxHits++;
        }
      }
    }

    // Ambang batas proporsional sesuai KepmenPANRB 674/2026:
    // TWK 65/150 (~43.3%), TIU 80/175 (~45.7%), TKP 166/225 (~73.8%)
    const pgTwk = Math.ceil((twkTotal * 5 * 65) / 150);
    const pgTiu = Math.ceil((tiuTotal * 5 * 80) / 175);
    const pgTkp = Math.ceil((tkpTotal * 5 * 166) / 225);
    const totalScore = twkScore + tiuScore + tkpScore;
    const passed = twkScore >= pgTwk && tiuScore >= pgTiu && tkpScore >= pgTkp;

    return {
      twkScore,
      tiuScore,
      tkpScore,
      totalScore,
      twkCorrect,
      tiuCorrect,
      tkpMaxHits,
      twkTotal,
      tiuTotal,
      tkpTotal,
      pgTwk,
      pgTiu,
      pgTkp,
      passed,
      elapsedSeconds: DEMO_DURATION_SECONDS - secondsLeft,
    };
  }, [answers, questions, secondsLeft]);

  if (phase === "RESULT") {
    const filteredQuestions =
      resultFilter === "ALL"
        ? questions
        : questions.filter((q) => q.category === resultFilter);

    return (
      <div className="min-h-screen bg-slate-50">
        {/* Result Top Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 h-16">
            <Link
              href="/#uji-coba"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-blue-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Beranda
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Ulangi Uji Coba
              </button>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2 text-xs font-bold text-white hover:bg-blue-900"
              >
                <LogIn className="h-3.5 w-3.5" />
                Masuk Akun
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
          {/* Score Hero */}
          <section className="rounded-3xl bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 p-6 sm:p-8 text-white shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-blue-100">
                  <Award className="h-3.5 w-3.5 text-amber-300" />
                  HASIL UJI COBA LIVE CAT SKD (20 SOAL)
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold">
                  Skor Total Anda: {evalResult.totalScore} / 100
                </h1>
                <p className="text-xs sm:text-sm text-blue-100">
                  Waktu pengerjaan: {formatTimer(evalResult.elapsedSeconds)} &bull;{" "}
                  Dijawab: {stats.answered} dari {questions.length} soal
                </p>
              </div>
              <div
                className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold ${
                  evalResult.passed
                    ? "bg-emerald-500 text-white"
                    : "bg-amber-400 text-slate-900"
                }`}
              >
                {evalResult.passed ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    LULUS AMBANG PROPORSIONAL
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-5 w-5" />
                    BELUM MENCAPAI TARGET
                  </>
                )}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  label: "TWK",
                  score: evalResult.twkScore,
                  max: evalResult.twkTotal * 5,
                  pg: evalResult.pgTwk,
                  sub: `${evalResult.twkCorrect}/${evalResult.twkTotal} benar`,
                },
                {
                  label: "TIU",
                  score: evalResult.tiuScore,
                  max: evalResult.tiuTotal * 5,
                  pg: evalResult.pgTiu,
                  sub: `${evalResult.tiuCorrect}/${evalResult.tiuTotal} benar`,
                },
                {
                  label: "TKP",
                  score: evalResult.tkpScore,
                  max: evalResult.tkpTotal * 5,
                  pg: evalResult.pgTkp,
                  sub: `${evalResult.tkpMaxHits}/${evalResult.tkpTotal} poin maksimal (5)`,
                },
              ].map((s) => {
                const ok = s.score >= s.pg;
                return (
                  <div
                    key={s.label}
                    className="rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur-xs"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-blue-100">
                      <span>{s.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] ${
                          ok
                            ? "bg-emerald-400/25 text-emerald-100"
                            : "bg-red-400/25 text-red-100"
                        }`}
                      >
                        Target &ge; {s.pg}
                      </span>
                    </div>
                    <div className="mt-1.5 text-2xl font-extrabold tabular-nums">
                      {s.score}{" "}
                      <span className="text-sm font-semibold text-blue-200">
                        / {s.max}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-blue-100">{s.sub}</div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Upsell / Access CTA */}
          <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-bold text-slate-900">
                Ingin Mengakses 120 Modul Materi PDF &amp; 47 Paket Simulasi SKD Lengkap?
              </div>
              <p className="text-xs text-slate-600">
                Masuk dengan akun peserta atau hubungi Admin via WhatsApp untuk informasi akses penuh CAT CPNS 2026.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-900"
              >
                <LogIn className="h-3.5 w-3.5" />
                Masuk Akun
              </Link>
              <a
                href={WA_ADMIN_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Hubungi Admin (082288128811)
              </a>
            </div>
          </section>

          {/* Pembahasan 20 Soal */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-slate-900">
                Pembahasan Lengkap (20 Soal)
              </h2>
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
                {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setResultFilter(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer transition ${
                      resultFilter === cat
                        ? "bg-blue-800 text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {cat === "ALL" ? "Semua (20)" : cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredQuestions.map((q) => {
                const chosen = answers[q.id]?.selectedOption ?? null;
                const isTkp = q.category === "TKP";
                const isRight = !isTkp && chosen !== null && chosen === q.correctOption;
                const tkpPts =
                  isTkp && chosen && q.optionScores ? q.optionScores[chosen] ?? 0 : 0;

                const options = [
                  { key: "A", text: q.optionA },
                  { key: "B", text: q.optionB },
                  { key: "C", text: q.optionC },
                  { key: "D", text: q.optionD },
                  { key: "E", text: q.optionE },
                ];

                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                          No. {q.order}
                        </span>
                        <span
                          className={`rounded-lg border px-2.5 py-0.5 text-xs font-bold ${
                            CATEGORY_BADGE[q.category]
                          }`}
                        >
                          {q.category}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {q.subtopic}
                        </span>
                      </div>

                      {isTkp ? (
                        <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
                          Skor Pilihan Anda: {chosen ? `${tkpPts} / 5` : "Kosong (0)"}
                        </span>
                      ) : isRight ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Benar (+5)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
                          <XCircle className="h-3.5 w-3.5" />
                          {chosen ? `Salah (Kunci: ${q.correctOption})` : `Kosong (Kunci: ${q.correctOption})`}
                        </span>
                      )}
                    </div>

                    <div className="text-sm font-medium text-slate-900 leading-relaxed">
                      <MathText text={q.questionText} />
                    </div>

                    {q.imageUrl && (
                      <div>
                        <img
                          src={q.imageUrl}
                          alt={`Ilustrasi Soal ${q.order}`}
                          className="max-h-72 w-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xs"
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      {options.map((opt) => {
                        const isSelected = chosen === opt.key;
                        const isCorrectKey = !isTkp && q.correctOption === opt.key;
                        const scoreVal = isTkp && q.optionScores ? q.optionScores[opt.key] : null;
                        const isTopTkp = isTkp && scoreVal === 5;

                        let style = "border-slate-200 bg-slate-50/50 text-slate-700";
                        if (isCorrectKey || isTopTkp) {
                          style = "border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold";
                        } else if (isSelected && !isTkp && !isCorrectKey) {
                          style = "border-red-300 bg-red-50 text-red-900";
                        } else if (isSelected) {
                          style = "border-blue-400 bg-blue-50 text-blue-900 font-semibold";
                        }

                        return (
                          <div
                            key={opt.key}
                            className={`flex items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs ${style}`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span className="font-bold shrink-0">{opt.key}.</span>
                              <span>
                                <MathText text={opt.text} />
                              </span>
                            </div>
                            <div className="shrink-0 flex items-center gap-1.5">
                              {isSelected && (
                                <span className="rounded bg-slate-900/10 px-1.5 py-0.5 text-[10px] font-bold">
                                  Pilihan Anda
                                </span>
                              )}
                              {scoreVal !== null && (
                                <span className="rounded bg-white px-2 py-0.5 text-[11px] font-bold border border-slate-200">
                                  Poin {scoreVal}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-xs text-slate-800 leading-relaxed space-y-1">
                      <div className="font-bold text-blue-900">Pembahasan:</div>
                      <div>
                        <MathText text={q.explanation} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    );
  }

  // ===== EXAM MODE =====
  const currentQ = questions[currentIndex];
  const currentAns = answers[currentQ.id] ?? {
    selectedOption: null,
    isFlagged: false,
  };
  const isUrgent = secondsLeft <= 300;
  const options = [
    { key: "A", text: currentQ.optionA },
    { key: "B", text: currentQ.optionB },
    { key: "C", text: currentQ.optionC },
    { key: "D", text: currentQ.optionD },
    { key: "E", text: currentQ.optionE },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 h-16">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/logo.png"
              alt="Logo CAT CPNS 2026"
              className="h-8 w-8 rounded-lg object-cover shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-extrabold text-blue-800">
                  LIVE UJI COBA
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  Simulasi CAT SKD CPNS 2026 (20 Soal Campuran)
                </span>
              </div>
              <div className="text-[11px] text-slate-500 hidden sm:block">
                6 TWK &bull; 7 TIU (Model Tabel, Kesetaraan, Pembagian, Figural) &bull; 7 TKP
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs sm:text-sm font-extrabold tabular-nums ${
                isUrgent
                  ? "border-red-300 bg-red-50 text-red-700 animate-pulse"
                  : "border-slate-200 bg-slate-900 text-white"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatTimer(secondsLeft)}
            </div>

            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main 2-Column CAT Workspace */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card */}
        <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-extrabold text-white">
                Soal No. {currentIndex + 1} / {questions.length}
              </span>
              <span
                className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                  CATEGORY_BADGE[currentQ.category]
                }`}
              >
                {currentQ.category}
              </span>
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                {currentQ.subtopic}
              </span>
            </div>

            <button
              type="button"
              onClick={() => toggleFlag(currentQ.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer transition ${
                currentAns.isFlagged
                  ? "border-amber-400 bg-amber-50 text-amber-800"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {currentAns.isFlagged ? "Ditandai Ragu-ragu" : "Tandai Ragu-ragu"}
            </button>
          </div>

          <div className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
            <MathText text={currentQ.questionText} />
          </div>

          {currentQ.imageUrl && (
            <div>
              <img
                src={currentQ.imageUrl}
                alt={`Gambar Soal ${currentIndex + 1}`}
                className="max-h-80 w-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xs"
              />
            </div>
          )}

          {/* Radio Options */}
          <div className="space-y-2.5">
            {options.map((opt) => {
              const selected = currentAns.selectedOption === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => selectOption(currentQ.id, opt.key)}
                  className={`w-full text-left flex items-start gap-3 rounded-xl border p-3.5 text-xs sm:text-sm transition-all cursor-pointer ${
                    selected
                      ? "border-blue-600 bg-blue-50/80 text-blue-950 font-semibold ring-1 ring-blue-600/30"
                      : "border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                      selected
                        ? "bg-blue-700 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="pt-0.5 leading-relaxed">
                    <MathText text={opt.text} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom Navigation Bar */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Sebelumnya
              </button>
              {currentAns.selectedOption && (
                <button
                  type="button"
                  onClick={() => clearOption(currentQ.id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  Hapus Pilihan
                </button>
              )}
            </div>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1 rounded-xl bg-blue-800 px-4 py-2 text-xs font-bold text-white hover:bg-blue-900 cursor-pointer"
              >
                Selanjutnya
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Selesai &amp; Lihat Nilai
              </button>
            )}
          </div>
        </section>

        {/* Question Grid Navigator */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Navigasi Nomor Soal
            </h2>
            <span className="text-xs font-bold text-blue-800">
              {stats.answered} / {questions.length} Dijawab
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const a = answers[q.id];
              const isCurrent = idx === currentIndex;
              let cls = "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100";
              if (a?.isFlagged) {
                cls = "border-amber-400 bg-amber-100 text-amber-900 font-bold";
              } else if (a?.selectedOption) {
                cls = "border-emerald-500 bg-emerald-600 text-white font-bold";
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-10 rounded-xl border text-xs font-semibold transition cursor-pointer ${cls} ${
                    isCurrent ? "ring-2 ring-blue-700 ring-offset-1" : ""
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-emerald-600 inline-block" />
              Dijawab ({stats.answered})
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-amber-200 border border-amber-400 inline-block" />
              Ragu-ragu ({stats.flagged})
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-slate-100 border border-slate-300 inline-block" />
              Kosong ({stats.unanswered})
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded ring-2 ring-blue-700 inline-block" />
              Sedang Dibuka
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition cursor-pointer"
          >
            <Send className="h-4 w-4" />
            Selesai Uji Coba &amp; Lihat Hasil
          </button>
        </aside>
      </main>

      {/* Confirm Submit Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              Selesaikan Uji Coba Live CAT?
            </h3>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs space-y-1.5 text-slate-700">
              <div className="flex justify-between">
                <span>Soal Terjawab:</span>
                <strong>{stats.answered} soal</strong>
              </div>
              <div className="flex justify-between">
                <span>Ditandai Ragu-ragu:</span>
                <strong className="text-amber-700">{stats.flagged} soal</strong>
              </div>
              <div className="flex justify-between">
                <span>Belum Dijawab:</span>
                <strong className="text-red-600">{stats.unanswered} soal</strong>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Lanjut Mengerjakan
              </button>
              <button
                type="button"
                onClick={finishExam}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
              >
                Ya, Lihat Skor &amp; Pembahasan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Exit Modal */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              Keluar dari Mode Uji Coba?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Jawaban uji coba ini bersifat sementara di browser dan akan hilang jika Anda keluar tanpa menekan Selesai.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <Link
                href="/#uji-coba"
                className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
              >
                Ya, Keluar
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
