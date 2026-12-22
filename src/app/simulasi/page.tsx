import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckCircle2, History, ShieldAlert, XCircle } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildVisibleSimulationsWhere } from "@/lib/simulation-access";
import { computeAttemptTimerState } from "@/lib/attempt-timer";
import { AppNavbar } from "@/components/AppNavbar";
import { getSimulationModuleFocus } from "@/lib/module-simulations";
import {
  SimCatalogTab,
  SimCategoryTag,
  SimulasiCardData,
  SimulasiCatalogClient,
} from "@/components/SimulasiCatalogClient";

function getSimulationTag(
  twk: number,
  tiu: number,
  tkp: number,
  pbjp: number
): SimCategoryTag {
  if (pbjp > 0 && twk === 0 && tiu === 0 && tkp === 0) return "PBJP";
  if (twk > 0 && tiu === 0 && tkp === 0) return "TWK";
  if (tiu > 0 && twk === 0 && tkp === 0) return "TIU";
  if (tkp > 0 && twk === 0 && tiu === 0) return "TKP";
  return "CAMPURAN";
}

export default async function SimulasiListPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string; tab?: string; bab?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const { kategori, tab, bab } = await searchParams;
  const activeTab: SimCatalogTab = tab === "fokus" ? "FOKUS" : "TRYOUT";
  const initialBab = typeof bab === "string" && bab.trim() ? bab.trim() : "ALL";
  const activeFilter: "ALL" | SimCategoryTag =
    kategori === "TWK" ||
    kategori === "TIU" ||
    kategori === "TKP" ||
    kategori === "PBJP" ||
    kategori === "CAMPURAN"
      ? (kategori as SimCategoryTag)
      : "ALL";

  const [
    rawSimulations,
    questionCategoryCounts,
    inProgressAttempts,
    allTimeStats,
    userAttempts,
  ] = await Promise.all([
    prisma.simulation.findMany({
      where: buildVisibleSimulationsWhere(
        user.userId,
        user.role,
        user.hasCpnsAccess,
        user.hasPbjpAccess,
        user.allowedProgramCodes
      ),
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        program: true,
        durationMinutes: true,
        isOfficialFormat: true,
        passingGradeTwk: true,
        passingGradeTiu: true,
        passingGradeTkp: true,
        passingGradeTotal: true,
        createdAt: true,
        _count: { select: { questions: true } },
      },
      orderBy: { createdAt: "asc" },
    }),
    prisma.simulationQuestion.groupBy({
      by: ["simulationId", "category"],
      _count: { _all: true },
    }),
    prisma.simulationAttempt.findMany({
      where: { userId: user.userId, status: "IN_PROGRESS" },
      select: {
        simulationId: true,
        startedAt: true,
        pausedAt: true,
        lastResumedAt: true,
        remainingSeconds: true,
        _count: {
          select: {
            answers: { where: { selectedOption: { not: null } } },
          },
        },
      },
      orderBy: { startedAt: "desc" },
    }),
    prisma.simulationAttempt.groupBy({
      by: ["simulationId"],
      where: { userId: user.userId, status: "COMPLETED" },
      _max: { totalScore: true },
      _min: { totalScore: true },
      _count: { _all: true },
    }),
    prisma.simulationAttempt.findMany({
      where: { userId: user.userId },
      select: {
        id: true,
        simulationId: true,
        status: true,
        startedAt: true,
        completedAt: true,
        twkScore: true,
        tiuScore: true,
        tkpScore: true,
        totalScore: true,
        passed: true,
        simulation: { select: { title: true } },
      },
      orderBy: { startedAt: "desc" },
      take: 50,
    }),
  ]);

  const catCountMap = new Map<
    string,
    { TWK: number; TIU: number; TKP: number; PBJP: number }
  >();
  for (const row of questionCategoryCounts) {
    const cur = catCountMap.get(row.simulationId) ?? {
      TWK: 0,
      TIU: 0,
      TKP: 0,
      PBJP: 0,
    };
    cur[row.category] = row._count._all;
    catCountMap.set(row.simulationId, cur);
  }

  const getPriority = (sim: (typeof rawSimulations)[number]) => {
    if (sim.durationMinutes <= 0) return 0;
    if (!sim.isOfficialFormat) return 1;
    return 2;
  };
  const allSortedSimulations = [...rawSimulations].sort(
    (a, b) => getPriority(a) - getPriority(b)
  );

  const nowMs = Date.now();
  const inProgressMap = new Map<
    string,
    {
      startedAt: Date;
      pausedAt: Date | null;
      lastResumedAt: Date | null;
      remainingSeconds: number | null;
      answeredCount: number;
    }
  >();
  for (const a of inProgressAttempts) {
    if (!inProgressMap.has(a.simulationId)) {
      inProgressMap.set(a.simulationId, {
        startedAt: a.startedAt,
        pausedAt: a.pausedAt,
        lastResumedAt: a.lastResumedAt,
        remainingSeconds: a.remainingSeconds,
        answeredCount: a._count.answers,
      });
    }
  }
  const statsMap = new Map(
    allTimeStats.map((s) => [
      s.simulationId,
      {
        maxScore: s._max.totalScore,
        minScore: s._min.totalScore,
        count: s._count._all,
      },
    ])
  );
  const completedSimSet = new Set(
    userAttempts
      .filter((a) => a.status === "COMPLETED")
      .map((a) => a.simulationId)
  );

  const cardsData: SimulasiCardData[] = allSortedSimulations.map((sim) => {
    const counts = catCountMap.get(sim.id) ?? {
      TWK: 0,
      TIU: 0,
      TKP: 0,
      PBJP: 0,
    };
    const pkgStat = statsMap.get(sim.id);
    const inProg = inProgressMap.get(sim.id);
    const timerState = inProg
      ? computeAttemptTimerState(inProg, sim.durationMinutes, nowMs)
      : null;
    const isActiveInProgress = Boolean(inProg) && !timerState?.isExpired;
    const focusInfo = getSimulationModuleFocus(sim.slug);
    return {
      id: sim.id,
      slug: sim.slug,
      title: sim.title,
      description: sim.description,
      program: sim.program,
      durationMinutes: sim.durationMinutes,
      isOfficialFormat: sim.isOfficialFormat,
      isModuleFocus: focusInfo.isModuleFocus,
      linkedModuleSlug: focusInfo.moduleSlug,
      linkedModuleTitle: focusInfo.moduleTitle,
      passingGradeTwk: sim.passingGradeTwk,
      passingGradeTiu: sim.passingGradeTiu,
      passingGradeTkp: sim.passingGradeTkp,
      passingGradeTotal: sim.passingGradeTotal,
      totalQuestions: sim._count.questions,
      twkCount: counts.TWK,
      tiuCount: counts.TIU,
      tkpCount: counts.TKP,
      pbjpCount: counts.PBJP,
      simTag: getSimulationTag(counts.TWK, counts.TIU, counts.TKP, counts.PBJP),
      hasInProgress: isActiveInProgress,
      remainingQuestions:
        isActiveInProgress && inProg
          ? Math.max(0, sim._count.questions - inProg.answeredCount)
          : null,
      inProgressExpiresAtMs:
        isActiveInProgress && timerState && !timerState.isPaused
          ? timerState.expiresAtMs
          : null,
      inProgressPausedSeconds:
        isActiveInProgress && timerState?.isPaused
          ? timerState.remainingSeconds
          : null,
      hasCompletedBefore: completedSimSet.has(sim.id),
      maxScore: pkgStat?.maxScore ?? null,
      minScore: pkgStat?.minScore ?? null,
      attemptCount: pkgStat?.count ?? 0,
    };
  });

  const hasCpns =
    user.role === "ADMIN" || user.allowedProgramCodes.includes("CPNS");
  const hasPbjp =
    user.role === "ADMIN" || user.allowedProgramCodes.includes("PBJP");

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {hasCpns && (
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 flex items-start gap-3 text-xs text-blue-900">
            <ShieldAlert className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold">Aturan Skoring Resmi SKD CPNS:</div>
              <p>
                <strong>TWK &amp; TIU:</strong> Benar +5, Salah 0, Kosong 0.{" "}
                <strong>TKP:</strong> Skala nilai 1 s/d 5 per pilihan, Kosong 0.{" "}
                <strong>Ambang Batas (Passing Grade) Umum:</strong> TWK ≥ 65,
                TIU ≥ 80, TKP ≥ 166.
              </p>
            </div>
          </div>
        )}

        <SimulasiCatalogClient
          simulations={cardsData}
          initialFilter={activeFilter}
          initialTab={activeTab}
          initialBab={initialBab}
          hasCpnsAccess={hasCpns}
          hasPbjpAccess={hasPbjp}
        />

        {/* Log History Nilai dari Waktu ke Waktu */}
        <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <History className="h-5 w-5 text-blue-700" />
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Log Riwayat Nilai Simulasi (Dari Waktu ke Waktu)
                </h2>
                <p className="text-xs text-slate-500">
                  {!hasCpns && hasPbjp
                    ? "Catatan seluruh percobaan tryout PBJP Level-1 Anda beserta rincian skor dan status ambang batas."
                    : "Catatan seluruh percobaan simulasi Anda beserta rincian skor TWK, TIU, TKP, dan status ambang batas."}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {userAttempts.length} Percobaan
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase">
                <tr>
                  <th className="px-5 py-3 font-semibold">Waktu Pengerjaan</th>
                  <th className="px-4 py-3 font-semibold">Paket Simulasi</th>
                  {hasCpns && (
                    <>
                      <th className="px-4 py-3 font-semibold">TWK</th>
                      <th className="px-4 py-3 font-semibold">TIU</th>
                      <th className="px-4 py-3 font-semibold">TKP</th>
                    </>
                  )}
                  <th className="px-4 py-3 font-semibold">Total</th>
                  <th className="px-4 py-3 font-semibold">Status PG</th>
                  <th className="px-5 py-3 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {userAttempts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={hasCpns ? 8 : 5}
                      className="px-5 py-8 text-center text-slate-500"
                    >
                      Belum ada riwayat pengerjaan simulasi. Pilih salah satu
                      paket di atas untuk memulai!
                    </td>
                  </tr>
                ) : (
                  userAttempts.map((a) => {
                    const timestamp = new Intl.DateTimeFormat("id-ID", {
                      dateStyle: "medium",
                      timeStyle: "short",
                      timeZone: "Asia/Jakarta",
                    }).format(a.completedAt ?? a.startedAt);

                    return (
                      <tr key={a.id} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3.5 whitespace-nowrap text-slate-600">
                          {timestamp} WIB
                        </td>
                        <td className="px-4 py-3.5 font-medium text-slate-900">
                          {a.simulation.title}
                        </td>
                        {hasCpns && (
                          <>
                            <td className="px-4 py-3.5">{a.twkScore ?? "-"}</td>
                            <td className="px-4 py-3.5">{a.tiuScore ?? "-"}</td>
                            <td className="px-4 py-3.5">{a.tkpScore ?? "-"}</td>
                          </>
                        )}
                        <td className="px-4 py-3.5 font-bold text-slate-900">
                          {a.totalScore ?? "-"}
                        </td>
                        <td className="px-4 py-3.5">
                          {a.status === "IN_PROGRESS" ? (
                            <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">
                              Sedang Berlangsung
                            </span>
                          ) : a.passed ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Lulus PG
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 font-semibold text-red-700">
                              <XCircle className="h-3.5 w-3.5" />
                              Belum Lulus PG
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          {a.status === "IN_PROGRESS" ? (
                            <Link
                              href={`/simulasi/ujian/${a.id}`}
                              className="font-semibold text-blue-700 hover:underline"
                            >
                              Lanjutkan
                            </Link>
                          ) : (
                            <Link
                              href={`/simulasi/hasil/${a.id}`}
                              className="font-semibold text-blue-700 hover:underline"
                            >
                              Pembahasan
                            </Link>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
