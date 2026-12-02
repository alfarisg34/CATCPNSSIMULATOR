import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  History,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { StartSimulationButton } from "@/components/StartSimulationButton";

type SimCategoryTag = "TWK" | "TIU" | "TKP" | "CAMPURAN";

function getSimulationTag(twk: number, tiu: number, tkp: number): SimCategoryTag {
  if (twk > 0 && tiu === 0 && tkp === 0) return "TWK";
  if (tiu > 0 && twk === 0 && tkp === 0) return "TIU";
  if (tkp > 0 && twk === 0 && tiu === 0) return "TKP";
  return "CAMPURAN";
}

const SIM_TAG_STYLES: Record<SimCategoryTag, string> = {
  TWK: "bg-red-50 text-red-700 border-red-200",
  TIU: "bg-blue-50 text-blue-700 border-blue-200",
  TKP: "bg-emerald-50 text-emerald-700 border-emerald-200",
  CAMPURAN: "bg-purple-50 text-purple-700 border-purple-200",
};

export default async function SimulasiListPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const { kategori } = await searchParams;
  const activeFilter =
    kategori === "TWK" ||
    kategori === "TIU" ||
    kategori === "TKP" ||
    kategori === "CAMPURAN"
      ? (kategori as SimCategoryTag)
      : "ALL";

  const [rawSimulations, inProgressAttempts, allTimeStats, userAttempts] =
    await Promise.all([
      prisma.simulation.findMany({
        where: { isPublished: true },
        include: {
          _count: { select: { questions: true } },
          questions: { select: { category: true } },
        },
        orderBy: { createdAt: "asc" },
      }),
      prisma.simulationAttempt.findMany({
        where: { userId: user.userId, status: "IN_PROGRESS" },
        select: { simulationId: true },
      }),
      prisma.simulationAttempt.groupBy({
        by: ["simulationId"],
        where: { status: "COMPLETED" },
        _max: { totalScore: true },
        _min: { totalScore: true },
        _count: { _all: true },
      }),
      prisma.simulationAttempt.findMany({
        where: { userId: user.userId },
        include: { simulation: { select: { title: true } } },
        orderBy: { startedAt: "desc" },
        take: 50,
      }),
    ]);

  const getPriority = (sim: (typeof rawSimulations)[number]) => {
    if (sim.durationMinutes <= 0) return 0; // Latihan Bebas Tanpa Waktu (paling atas)
    if (!sim.isOfficialFormat) return 1; // Paket Latihan (tengah)
    return 2; // Standar Resmi BKN (paling bawah)
  };
  const allSortedSimulations = [...rawSimulations].sort(
    (a, b) => getPriority(a) - getPriority(b)
  );

  const catCounts: Record<"ALL" | SimCategoryTag, number> = {
    ALL: allSortedSimulations.length,
    TWK: 0,
    TIU: 0,
    TKP: 0,
    CAMPURAN: 0,
  };
  for (const sim of allSortedSimulations) {
    const twk = sim.questions.filter((q) => q.category === "TWK").length;
    const tiu = sim.questions.filter((q) => q.category === "TIU").length;
    const tkp = sim.questions.filter((q) => q.category === "TKP").length;
    catCounts[getSimulationTag(twk, tiu, tkp)]++;
  }

  const simulations = allSortedSimulations.filter((sim) => {
    if (activeFilter === "ALL") return true;
    const twk = sim.questions.filter((q) => q.category === "TWK").length;
    const tiu = sim.questions.filter((q) => q.category === "TIU").length;
    const tkp = sim.questions.filter((q) => q.category === "TKP").length;
    return getSimulationTag(twk, tiu, tkp) === activeFilter;
  });

  const inProgressSet = new Set(inProgressAttempts.map((a) => a.simulationId));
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

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Simulasi Tes CAT CPNS 2026
            </h1>
            <p className="mt-1 text-sm text-slate-600 max-w-2xl">
              Pilih paket simulasi CAT di bawah ini. Anda dapat mengulang simulasi
              terus-menerus dan memantau log riwayat nilai dari waktu ke waktu.
            </p>
          </div>

          {/* Filter Kategori Paket (Segmented Control) */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
            {(
              [
                {
                  key: "ALL",
                  label: "Semua Paket",
                  active: "bg-blue-800 text-white shadow-xs",
                  dot: "bg-slate-400",
                },
                {
                  key: "TWK",
                  label: "TWK",
                  active: "bg-red-600 text-white shadow-xs",
                  dot: "bg-red-500",
                },
                {
                  key: "TIU",
                  label: "TIU",
                  active: "bg-blue-700 text-white shadow-xs",
                  dot: "bg-blue-500",
                },
                {
                  key: "TKP",
                  label: "TKP",
                  active: "bg-emerald-600 text-white shadow-xs",
                  dot: "bg-emerald-500",
                },
                {
                  key: "CAMPURAN",
                  label: "Campuran",
                  active: "bg-purple-700 text-white shadow-xs",
                  dot: "bg-purple-500",
                },
              ] as const
            ).map((item) => {
              const isSelected = activeFilter === item.key;
              return (
                <Link
                  key={item.key}
                  href={
                    item.key === "ALL"
                      ? "/simulasi"
                      : `/simulasi?kategori=${item.key}`
                  }
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
                    isSelected
                      ? item.active
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {!isSelected && (
                    <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                  )}
                  <span>{item.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {catCounts[item.key]}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Aturan Singkat */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 flex items-start gap-3 text-xs text-blue-900">
          <ShieldAlert className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold">Aturan Skoring Resmi SKD CPNS:</div>
            <p>
              <strong>TWK & TIU:</strong> Benar +5, Salah 0, Kosong 0.{" "}
              <strong>TKP:</strong> Skala nilai 1 s/d 5 per pilihan, Kosong 0.{" "}
              <strong>Ambang Batas (Passing Grade) Umum:</strong> TWK ≥ 65, TIU
              ≥ 80, TKP ≥ 166.
            </p>
          </div>
        </div>

        {/* Simulation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {simulations.map((sim) => {
            const twkCount = sim.questions.filter(
              (q) => q.category === "TWK"
            ).length;
            const tiuCount = sim.questions.filter(
              (q) => q.category === "TIU"
            ).length;
            const tkpCount = sim.questions.filter(
              (q) => q.category === "TKP"
            ).length;

            const pkgStat = statsMap.get(sim.id);
            const hasInProgress = inProgressSet.has(sim.id);
            const hasCompletedBefore = completedSimSet.has(sim.id);
            const simTag = getSimulationTag(twkCount, tiuCount, tkpCount);

            return (
              <div
                key={sim.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded-lg border px-2.5 py-0.5 text-[11px] font-bold ${SIM_TAG_STYLES[simTag]}`}
                      >
                        {simTag}
                      </span>
                      {sim.isOfficialFormat ? (
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-[11px] font-bold text-blue-800">
                          STANDAR RESMI BKN
                        </span>
                      ) : sim.durationMinutes <= 0 ? (
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
                          LATIHAN BEBAS (TANPA WAKTU)
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">
                          PAKET LATIHAN
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                      <Clock className="h-4 w-4 text-blue-700" />
                      {sim.durationMinutes > 0
                        ? `${sim.durationMinutes} Menit`
                        : "Tanpa Waktu"}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-slate-900">
                    {sim.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {sim.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700">
                      <ClipboardCheck className="h-3.5 w-3.5 text-blue-700" />
                      Total {sim._count.questions} Soal
                    </span>
                    {twkCount > 0 && (
                      <span className="rounded-lg bg-red-50 px-2.5 py-1 text-red-700">
                        TWK: {twkCount} (PG {sim.passingGradeTwk})
                      </span>
                    )}
                    {tiuCount > 0 && (
                      <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-blue-700">
                        TIU: {tiuCount} (PG {sim.passingGradeTiu})
                      </span>
                    )}
                    {tkpCount > 0 && (
                      <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-700">
                        TKP: {tkpCount} (PG {sim.passingGradeTkp})
                      </span>
                    )}
                  </div>

                  {/* All-Time High & Low Stats */}
                  <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-[11px]">
                    <div>
                      <div className="text-slate-500 font-medium flex items-center gap-1">
                        <ArrowUpRight className="h-3.5 w-3.5 text-emerald-600" />
                        Tertinggi All-Time
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-emerald-700">
                        {pkgStat?.maxScore ?? "-"}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500 font-medium flex items-center gap-1">
                        <ArrowDownRight className="h-3.5 w-3.5 text-red-500" />
                        Terendah All-Time
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-red-600">
                        {pkgStat?.minScore ?? "-"}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500 font-medium">
                        Total Dikerjakan
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-slate-800">
                        {pkgStat?.count ?? 0}x
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-end">
                  <StartSimulationButton
                    simulationId={sim.id}
                    hasInProgress={hasInProgress}
                    label={
                      hasInProgress
                        ? undefined
                        : hasCompletedBefore
                          ? "Ulangi Simulasi"
                          : "Mulai Simulasi"
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>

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
                  Catatan seluruh percobaan simulasi Anda beserta rincian skor
                  TWK, TIU, TKP, dan status ambang batas.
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
                  <th className="px-4 py-3 font-semibold">TWK</th>
                  <th className="px-4 py-3 font-semibold">TIU</th>
                  <th className="px-4 py-3 font-semibold">TKP</th>
                  <th className="px-4 py-3 font-semibold">Total</th>
                  <th className="px-4 py-3 font-semibold">Status PG</th>
                  <th className="px-5 py-3 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {userAttempts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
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
                        <td className="px-4 py-3.5">{a.twkScore ?? "-"}</td>
                        <td className="px-4 py-3.5">{a.tiuScore ?? "-"}</td>
                        <td className="px-4 py-3.5">{a.tkpScore ?? "-"}</td>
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
