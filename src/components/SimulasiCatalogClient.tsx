"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpen, ClipboardCheck, Clock, ArrowUpRight, ArrowDownRight, Layers } from "lucide-react";
import { StartSimulationButton } from "@/components/StartSimulationButton";

export type SimCatalogTab = "TRYOUT" | "FOKUS";
export type SimCategoryTag = "TWK" | "TIU" | "TKP" | "PBJP" | "CAMPURAN";

export interface SimulasiCardData {
  id: string;
  slug: string;
  title: string;
  description: string;
  program: string;
  durationMinutes: number;
  isOfficialFormat: boolean;
  isModuleFocus: boolean;
  linkedModuleSlug: string | null;
  linkedModuleTitle: string | null;
  passingGradeTwk: number;
  passingGradeTiu: number;
  passingGradeTkp: number;
  passingGradeTotal: number | null;
  totalQuestions: number;
  twkCount: number;
  tiuCount: number;
  tkpCount: number;
  pbjpCount: number;
  simTag: SimCategoryTag;
  hasInProgress: boolean;
  remainingQuestions: number | null;
  inProgressExpiresAtMs: number | null;
  inProgressPausedSeconds: number | null;
  hasCompletedBefore: boolean;
  maxScore: number | null;
  minScore: number | null;
  attemptCount: number;
}

const SIM_TAG_STYLES: Record<SimCategoryTag, string> = {
  TWK: "bg-red-50 text-red-700 border-red-200",
  TIU: "bg-blue-50 text-blue-700 border-blue-200",
  TKP: "bg-emerald-50 text-emerald-700 border-emerald-200",
  PBJP: "bg-indigo-50 text-indigo-700 border-indigo-200",
  CAMPURAN: "bg-purple-50 text-purple-700 border-purple-200",
};

function formatRemainingDuration(secondsLeft: number): string {
  const s = Math.max(0, Math.floor(secondsLeft));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
}

function InProgressStatusBadge({
  remainingQuestions,
  expiresAtMs,
  pausedSeconds,
}: {
  remainingQuestions: number | null;
  expiresAtMs: number | null;
  pausedSeconds: number | null;
}) {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(() =>
    expiresAtMs !== null
      ? Math.max(0, Math.floor((expiresAtMs - Date.now()) / 1000))
      : null
  );

  useEffect(() => {
    if (pausedSeconds !== null || expiresAtMs === null) {
      setSecondsLeft(null);
      return;
    }
    const update = () => {
      setSecondsLeft(Math.max(0, Math.floor((expiresAtMs - Date.now()) / 1000)));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [expiresAtMs, pausedSeconds]);

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      {remainingQuestions !== null && (
        <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1 font-semibold text-amber-800">
          Sisa Soal: {remainingQuestions} soal
        </span>
      )}
      {pausedSeconds !== null ? (
        <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 border border-slate-300 px-2.5 py-1 font-mono font-bold text-slate-800">
          <Clock className="h-3.5 w-3.5 text-slate-600" />
          Sisa Waktu: {formatRemainingDuration(pausedSeconds)} (Dijeda)
        </span>
      ) : (
        secondsLeft !== null && (
          <span className="inline-flex items-center gap-1 rounded-lg bg-red-50 border border-red-200 px-2.5 py-1 font-mono font-bold text-red-700">
            <Clock className="h-3.5 w-3.5" />
            Sisa Waktu: {formatRemainingDuration(secondsLeft)}
          </span>
        )
      )}
    </div>
  );
}

export function SimulasiCatalogClient({
  simulations,
  initialFilter,
  initialTab = "TRYOUT",
  initialBab = "ALL",
  hasCpnsAccess = true,
  hasPbjpAccess = false,
}: {
  simulations: SimulasiCardData[];
  initialFilter: "ALL" | SimCategoryTag;
  initialTab?: SimCatalogTab;
  initialBab?: string;
  hasCpnsAccess?: boolean;
  hasPbjpAccess?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<SimCatalogTab>(initialTab);
  const [activeFilter, setActiveFilter] = useState<"ALL" | SimCategoryTag>(
    initialFilter
  );
  const [activeBab, setActiveBab] = useState<string>(initialBab);

  const tryoutCount = simulations.filter((s) => !s.isModuleFocus).length;
  const fokusCount = simulations.filter((s) => s.isModuleFocus).length;

  const tabSims = simulations.filter((s) =>
    activeTab === "FOKUS" ? s.isModuleFocus : !s.isModuleFocus
  );

  const catCounts: Record<"ALL" | SimCategoryTag, number> = {
    ALL: tabSims.length,
    TWK: 0,
    TIU: 0,
    TKP: 0,
    PBJP: 0,
    CAMPURAN: 0,
  };
  for (const s of tabSims) {
    catCounts[s.simTag]++;
  }

  const babOptionsMap = new Map<string, string>();
  if (activeTab === "FOKUS") {
    for (const s of tabSims) {
      if (activeFilter !== "ALL" && s.simTag !== activeFilter) continue;
      if (s.linkedModuleSlug && s.linkedModuleTitle) {
        babOptionsMap.set(s.linkedModuleSlug, s.linkedModuleTitle);
      }
    }
  }
  const babOptions = Array.from(babOptionsMap.entries()).map(([slug, title]) => ({
    slug,
    title,
  }));

  const effectiveBab =
    activeTab === "FOKUS" &&
    activeBab !== "ALL" &&
    babOptionsMap.has(activeBab)
      ? activeBab
      : "ALL";

  const visibleSims = tabSims.filter((s) => {
    if (activeFilter !== "ALL" && s.simTag !== activeFilter) return false;
    if (effectiveBab !== "ALL" && s.linkedModuleSlug !== effectiveBab) return false;
    return true;
  });

  function syncUrl(nextTab: SimCatalogTab, nextCat: "ALL" | SimCategoryTag, nextBab: string) {
    const params = new URLSearchParams();
    if (nextTab === "FOKUS") params.set("tab", "fokus");
    if (nextCat !== "ALL") params.set("kategori", nextCat);
    if (nextTab === "FOKUS" && nextBab !== "ALL") params.set("bab", nextBab);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `/simulasi?${qs}` : "/simulasi");
  }

  function handleSelectTab(nextTab: SimCatalogTab) {
    setActiveTab(nextTab);
    setActiveFilter("ALL");
    setActiveBab("ALL");
    syncUrl(nextTab, "ALL", "ALL");
  }

  function handleSelectFilter(key: "ALL" | SimCategoryTag) {
    setActiveFilter(key);
    setActiveBab("ALL");
    syncUrl(activeTab, key, "ALL");
  }

  function handleSelectBab(babSlug: string) {
    setActiveBab(babSlug);
    syncUrl(activeTab, activeFilter, babSlug);
  }

  return (
    <>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {!hasCpnsAccess && hasPbjpAccess
              ? "Simulasi Tryout PBJP Level-1"
              : hasCpnsAccess && hasPbjpAccess
                ? "Simulasi Tes CAT CPNS & PBJP"
                : "Simulasi Tes CAT CPNS 2026"}
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            {!hasCpnsAccess && hasPbjpAccess
              ? "Pilih paket tryout atau latihan per modul PBJP Level-1 di bawah ini. Anda dapat mengulang simulasi terus-menerus dan memantau log riwayat nilai dari waktu ke waktu."
              : "Pilih paket simulasi CAT di bawah ini. Anda dapat mengulang simulasi terus-menerus dan memantau log riwayat nilai dari waktu ke waktu."}
          </p>
        </div>

        {/* Tab Utama: Tryout Lengkap vs Fokus Modul / Bab */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
          <button
            type="button"
            onClick={() => handleSelectTab("TRYOUT")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
              activeTab === "TRYOUT"
                ? "bg-slate-900 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Tryout &amp; Paket Lengkap</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                activeTab === "TRYOUT"
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {tryoutCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleSelectTab("FOKUS")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
              activeTab === "FOKUS"
                ? "bg-blue-800 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Fokus Modul / Bab</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                activeTab === "FOKUS"
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {fokusCount}
            </span>
          </button>
        </div>

        {/* Filter Kategori Paket & Sub-Filter Bab */}
        <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
          {(
            [
              {
                key: "ALL",
                label: "Semua Paket",
                active: "bg-blue-800 text-white shadow-xs",
                dot: "bg-slate-400",
              },
              ...(catCounts.TWK > 0
                ? ([
                    {
                      key: "TWK",
                      label: "TWK",
                      active: "bg-red-600 text-white shadow-xs",
                      dot: "bg-red-500",
                    },
                  ] as const)
                : []),
              ...(catCounts.TIU > 0
                ? ([
                    {
                      key: "TIU",
                      label: "TIU",
                      active: "bg-blue-700 text-white shadow-xs",
                      dot: "bg-blue-500",
                    },
                  ] as const)
                : []),
              ...(catCounts.TKP > 0
                ? ([
                    {
                      key: "TKP",
                      label: "TKP",
                      active: "bg-emerald-600 text-white shadow-xs",
                      dot: "bg-emerald-500",
                    },
                  ] as const)
                : []),
              ...(catCounts.PBJP > 0
                ? ([
                    {
                      key: "PBJP",
                      label: "PBJP",
                      active: "bg-slate-900 text-white shadow-xs",
                      dot: "bg-slate-700",
                    },
                  ] as const)
                : []),
              ...(catCounts.CAMPURAN > 0
                ? ([
                    {
                      key: "CAMPURAN",
                      label: "Campuran",
                      active: "bg-purple-700 text-white shadow-xs",
                      dot: "bg-purple-500",
                    },
                  ] as const)
                : []),
            ] as const
          ).map((item) => {
            const isSelected = activeFilter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelectFilter(item.key)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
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
              </button>
            );
          })}
        </div>

        {activeTab === "FOKUS" && babOptions.length > 0 && (
          <div className="flex items-center gap-2">
            <label htmlFor="sim-bab-filter" className="text-xs font-semibold text-slate-600">
              Bab / Modul:
            </label>
            <select
              id="sim-bab-filter"
              value={effectiveBab}
              onChange={(e) => handleSelectBab(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs focus:border-blue-500 focus:outline-none"
            >
              <option value="ALL">Semua Bab / Modul ({babOptions.length})</option>
              {babOptions.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.title}
                </option>
              ))}
            </select>
          </div>
        )}
        </div>
      </div>

      {/* Simulation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleSims.map((sim) => (
          <div
            key={sim.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`rounded-lg border px-2.5 py-0.5 text-[11px] font-bold ${SIM_TAG_STYLES[sim.simTag]}`}
                  >
                    {sim.simTag}
                  </span>
                  {sim.isOfficialFormat && sim.program === "CPNS" ? (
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
              {sim.linkedModuleSlug && sim.linkedModuleTitle && (
                <div className="mt-1.5">
                  <Link
                    href={`/materi/${sim.linkedModuleSlug}`}
                    className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700 hover:bg-blue-100 transition"
                  >
                    <BookOpen className="h-3 w-3" />
                    Materi Terkait: {sim.linkedModuleTitle}
                  </Link>
                </div>
              )}
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                {sim.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700">
                  <ClipboardCheck className="h-3.5 w-3.5 text-blue-700" />
                  Total {sim.totalQuestions} Soal
                </span>
                {sim.twkCount > 0 && (
                  <span className="rounded-lg bg-red-50 px-2.5 py-1 text-red-700">
                    TWK: {sim.twkCount} (PG {sim.passingGradeTwk})
                  </span>
                )}
                {sim.tiuCount > 0 && (
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-blue-700">
                    TIU: {sim.tiuCount} (PG {sim.passingGradeTiu})
                  </span>
                )}
                {sim.tkpCount > 0 && (
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-700">
                    TKP: {sim.tkpCount} (PG {sim.passingGradeTkp})
                  </span>
                )}
                {sim.pbjpCount > 0 && (
                  <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-indigo-700">
                    PBJP: {sim.pbjpCount} (PG{" "}
                    {sim.passingGradeTotal ??
                      Math.round(sim.pbjpCount * 5 * 0.65)}
                    )
                  </span>
                )}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-[11px]">
                <div>
                  <div className="text-slate-500 font-medium flex items-center gap-1">
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-600" />
                    Tertinggi All-Time
                  </div>
                  <div className="mt-0.5 text-sm font-extrabold text-emerald-700">
                    {sim.maxScore ?? "-"}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 font-medium flex items-center gap-1">
                    <ArrowDownRight className="h-3.5 w-3.5 text-red-500" />
                    Terendah All-Time
                  </div>
                  <div className="mt-0.5 text-sm font-extrabold text-red-600">
                    {sim.minScore ?? "-"}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 font-medium">
                    Total Dikerjakan
                  </div>
                  <div className="mt-0.5 text-sm font-extrabold text-slate-800">
                    {sim.attemptCount}x
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div>
                {sim.hasInProgress && (
                  <InProgressStatusBadge
                    remainingQuestions={sim.remainingQuestions}
                    expiresAtMs={sim.inProgressExpiresAtMs}
                    pausedSeconds={sim.inProgressPausedSeconds}
                  />
                )}
              </div>
              <StartSimulationButton
                simulationId={sim.id}
                hasInProgress={sim.hasInProgress}
                label={
                  sim.hasInProgress
                    ? undefined
                    : sim.hasCompletedBefore
                      ? "Ulangi Simulasi"
                      : "Mulai Simulasi"
                }
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
