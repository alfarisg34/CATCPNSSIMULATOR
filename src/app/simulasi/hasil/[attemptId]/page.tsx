import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Flag,
  XCircle,
} from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  evaluateAllFixedFormasi,
  REGULATION_REF,
  scoreQuestion,
} from "@/lib/scoring";
import { AppNavbar } from "@/components/AppNavbar";
import { MathText } from "@/components/MathText";
import { StartSimulationButton } from "@/components/StartSimulationButton";

export default async function SimulationResultPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const { attemptId } = await params;

  const attempt = await prisma.simulationAttempt.findUnique({
    where: { id: attemptId },
    include: {
      simulation: {
        include: {
          questions: {
            orderBy: { order: "asc" },
          },
        },
      },
      answers: true,
    },
  });

  if (!attempt || attempt.userId !== user.userId) {
    notFound();
  }

  if (attempt.status !== "COMPLETED") {
    redirect(`/simulasi/ujian/${attempt.id}`);
  }

  const answerMap = new Map(attempt.answers.map((a) => [a.questionId, a]));

  const twkQuestions = attempt.simulation.questions.filter(
    (q) => q.category === "TWK"
  );
  const tiuQuestions = attempt.simulation.questions.filter(
    (q) => q.category === "TIU"
  );
  const tkpQuestions = attempt.simulation.questions.filter(
    (q) => q.category === "TKP"
  );
  const pbjpQuestions = attempt.simulation.questions.filter(
    (q) => q.category === "PBJP"
  );

  const isFullSkdPackage =
    twkQuestions.length > 0 &&
    tiuQuestions.length > 0 &&
    tkpQuestions.length > 0;

  const pathwayResults = isFullSkdPackage
    ? evaluateAllFixedFormasi(
        attempt.twkScore ?? 0,
        attempt.tiuScore ?? 0,
        attempt.tkpScore ?? 0
      )
    : [];

  const specialPassedCount = pathwayResults.filter(
    (r) => r.rule.id !== "umum" && r.passed
  ).length;

  const allQuestions = attempt.simulation.questions;
  function countCorrect(
    qs: typeof allQuestions,
    isTkp = false
  ): number {
    let n = 0;
    for (const q of qs) {
      const a = answerMap.get(q.id);
      if (!a || !a.selectedOption) continue;
      if (isTkp) {
        const scores = q.optionScores as Record<string, number> | null;
        if (scores && scores[a.selectedOption] === 5) n++;
      } else if (q.correctOption && a.selectedOption === q.correctOption) {
        n++;
      }
    }
    return n;
  }

  const pbjpPg =
    attempt.simulation.passingGradeTotal ??
    Math.round(pbjpQuestions.length * 5 * 0.65);

  const isPbjpOnly = pbjpQuestions.length > 0 && !isFullSkdPackage;
  const effectivePassed = isPbjpOnly
    ? (attempt.totalScore ?? 0) >= pbjpPg
    : attempt.passed;

  const totalNonTkpQuestions = [
    ...twkQuestions,
    ...tiuQuestions,
    ...pbjpQuestions,
  ];
  const totalNonTkpCorrect = countCorrect(totalNonTkpQuestions, false);

  const subtests = [
    {
      key: "TWK",
      label: "Tes Wawasan Kebangsaan (TWK)",
      score: attempt.twkScore ?? 0,
      pg: attempt.simulation.passingGradeTwk,
      max: twkQuestions.length * 5,
      count: twkQuestions.length,
      correctCount: countCorrect(twkQuestions, false),
      correctLabel: "Benar",
    },
    {
      key: "TIU",
      label: "Tes Intelegensia Umum (TIU)",
      score: attempt.tiuScore ?? 0,
      pg: attempt.simulation.passingGradeTiu,
      max: tiuQuestions.length * 5,
      count: tiuQuestions.length,
      correctCount: countCorrect(tiuQuestions, false),
      correctLabel: "Benar",
    },
    {
      key: "TKP",
      label: "Tes Karakteristik Pribadi (TKP)",
      score: attempt.tkpScore ?? 0,
      pg: attempt.simulation.passingGradeTkp,
      max: tkpQuestions.length * 5,
      count: tkpQuestions.length,
      correctCount: countCorrect(tkpQuestions, true),
      correctLabel: "Poin 5",
    },
    {
      key: "PBJP",
      label: "Kompetensi PBJP Level-1",
      score: attempt.totalScore ?? 0,
      pg: pbjpPg,
      max: pbjpQuestions.length * 5,
      count: pbjpQuestions.length,
      correctCount: countCorrect(pbjpQuestions, false),
      correctLabel: "Benar",
    },
  ].filter((s) => s.count > 0);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/simulasi"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Daftar Simulasi
          </Link>
          <StartSimulationButton
            simulationId={attempt.simulationId}
            label="Ulangi Simulasi Ini"
            variant="secondary"
          />
        </div>

        {/* Summary Score Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {attempt.simulation.program === "PBJP"
                  ? "HASIL TRYOUT PBJP LEVEL-1"
                  : attempt.simulation.program !== "CPNS"
                    ? `HASIL SIMULASI ${attempt.simulation.program}`
                    : "HASIL SIMULASI CAT CPNS 2026"}
              </div>
              <h1 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">
                {attempt.simulation.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {effectivePassed ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" />
                    MEMENUHI AMBANG BATAS UMUM (LULUS PASSING GRADE)
                  </span>
                ) : specialPassedCount > 0 ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1.5 text-xs font-bold text-amber-900">
                    <CheckCircle2 className="h-4 w-4 text-amber-700" />
                    BELUM LOLOS UMUM · LOLOS JALUR KHUSUS ({specialPassedCount} JALUR)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3.5 py-1.5 text-xs font-bold text-red-700">
                    <XCircle className="h-4 w-4" />
                    BELUM MEMENUHI AMBANG BATAS
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl bg-blue-900 px-6 py-4 text-white shrink-0">
              <Award className="h-8 w-8 text-amber-300" />
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                  Total Skor
                </div>
                <div className="text-3xl font-extrabold">
                  {attempt.totalScore ?? 0}
                </div>
                {totalNonTkpQuestions.length > 0 && (
                  <div className="mt-0.5 text-xs font-medium text-blue-200">
                    Benar: <strong className="text-white">{totalNonTkpCorrect}</strong> / {totalNonTkpQuestions.length} soal
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Subtest Breakdown */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {subtests.map((sub) => {
              const passedSub = sub.score >= sub.pg;
              const pct = sub.max > 0 ? Math.min(100, (sub.score / sub.max) * 100) : 0;
              return (
                <div
                  key={sub.key}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">
                      {sub.key}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        passedSub
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {passedSub ? "LULUS PG" : "TIDAK LULUS PG"}
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-2xl font-extrabold text-slate-900">
                      {sub.score}
                    </span>
                    <span className="text-xs text-slate-500">/ {sub.max}</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        passedSub ? "bg-emerald-600" : "bg-red-500"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 text-[11px] font-medium text-slate-600">
                    <span>
                      Ambang Batas (PG): <strong>{sub.pg}</strong> ({sub.count}{" "}
                      soal)
                    </span>
                    <span className="text-slate-700">
                      {sub.correctLabel}:{" "}
                      <strong>
                        {sub.correctCount} / {sub.count}
                      </strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pathway Breakdown per KepmenPANRB 674/2026 */}
          {pathwayResults.length > 0 && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Evaluasi Kelulusan per Jalur Kebutuhan ({REGULATION_REF.number})
                </h2>
                <span className="text-[11px] text-slate-500">
                  Total Skor: <strong>{attempt.totalScore ?? 0}</strong> / 550
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {pathwayResults.map((res) => (
                  <div
                    key={res.rule.id}
                    className={`rounded-xl border p-3 text-xs ${
                      res.passed
                        ? "border-emerald-200 bg-emerald-50/70"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-slate-900 leading-snug">
                        {res.rule.label}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          res.passed
                            ? "bg-emerald-700 text-white"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {res.passed ? "LOLOS" : "BELUM"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-600">
                      {res.rule.pgTwk !== null
                        ? `TWK ≥ ${res.rule.pgTwk}, TIU ≥ ${res.rule.pgTiu}, TKP ≥ ${res.rule.pgTkp}`
                        : `Kumulatif ≥ ${res.rule.pgCumulative}, TIU ≥ ${res.rule.pgTiu}`}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Detailed Question Review */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Pembahasan Lengkap ({attempt.simulation.questions.length} Soal)
          </h2>

          <div className="space-y-4">
            {attempt.simulation.questions.map((q, idx) => {
              const userAns = answerMap.get(q.id);
              const selected = userAns?.selectedOption ?? null;
              const isFlagged = userAns?.isFlagged ?? false;
              const pts = scoreQuestion({
                category: q.category,
                selectedOption: selected,
                correctOption: q.correctOption,
                optionScores: q.optionScores,
              });

              const tkpScores =
                q.category === "TKP" &&
                q.optionScores &&
                typeof q.optionScores === "object"
                  ? (q.optionScores as Record<string, number>)
                  : null;

              const options = [
                { key: "A", text: q.optionA },
                { key: "B", text: q.optionB },
                { key: "C", text: q.optionC },
                { key: "D", text: q.optionD },
                { key: "E", text: q.optionE },
              ].filter((o) => o.key !== "E" || o.text.trim().length > 0);

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-bold text-white">
                        No. {idx + 1}
                      </span>
                      <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-800">
                        {q.category}
                      </span>
                      {isFlagged && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-1 text-[11px] font-bold text-amber-800">
                          <Flag className="h-3 w-3" />
                          Sempat Ditandai
                        </span>
                      )}
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        pts > 0 && (q.category !== "TKP" || pts >= 4)
                          ? "bg-emerald-100 text-emerald-800"
                          : pts === 0
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      Poin: +{pts}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-slate-900 leading-relaxed whitespace-pre-line">
                    <MathText text={q.questionText} />
                  </p>

                  {q.imageUrl && (
                    <div className="mt-3">
                      <img
                        src={q.imageUrl}
                        alt={`Gambar Soal No. ${idx + 1}`}
                        className="max-h-80 w-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xs"
                      />
                    </div>
                  )}

                  <div className="mt-4 space-y-1.5">
                    {options.map((opt) => {
                      const isUserChoice = selected === opt.key;
                      const isKey =
                        q.category !== "TKP" && q.correctOption === opt.key;
                      const tkpPoint = tkpScores?.[opt.key];

                      let style = "border-slate-100 bg-slate-50/50 text-slate-700";
                      if (q.category !== "TKP") {
                        if (isKey) {
                          style =
                            "border-emerald-400 bg-emerald-50 text-emerald-950 font-medium";
                        } else if (isUserChoice && !isKey) {
                          style =
                            "border-red-300 bg-red-50 text-red-900";
                        }
                      } else {
                        if (tkpPoint === 5) {
                          style =
                            "border-emerald-400 bg-emerald-50 text-emerald-950 font-medium";
                        } else if (isUserChoice) {
                          style = "border-blue-300 bg-blue-50 text-blue-950";
                        }
                      }

                      return (
                        <div
                          key={opt.key}
                          className={`flex items-start justify-between gap-2 rounded-lg border px-3.5 py-2 text-xs ${style}`}
                        >
                          <span>
                            <strong className="mr-1.5">{opt.key}.</strong>
                            <MathText text={opt.text} />
                            {isUserChoice && (
                              <span className="ml-2 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                Jawaban Anda
                              </span>
                            )}
                          </span>
                          {q.category === "TKP" && tkpPoint !== undefined && (
                            <span className="shrink-0 font-bold">
                              Bobot {tkpPoint}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/50 p-3.5 text-xs text-slate-700 leading-relaxed">
                    <strong className="text-blue-900">Pembahasan: </strong>
                    <MathText text={q.explanation} />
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
