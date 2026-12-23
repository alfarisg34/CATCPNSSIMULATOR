"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock, HelpCircle } from "lucide-react";
import { SkdCategory } from "@prisma/client";
import { formatStudyDuration } from "@/lib/study-time";
import { ModuleProgressToggle } from "@/components/ModuleProgressToggle";

export interface MateriCardItem {
  id: string;
  slug: string;
  title: string;
  category: SkdCategory;
  description: string;
  childCount: number;
  questionCount: number;
  subtreeMinutes: number;
}

const CATEGORY_META: Record<
  SkdCategory,
  { badge: string; label: string; pg: string }
> = {
  TWK: {
    badge: "bg-red-50 text-red-700 border-red-200",
    label: "Tes Wawasan Kebangsaan",
    pg: "PG Umum ≥ 65 (30 Soal)",
  },
  TIU: {
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    label: "Tes Intelegensia Umum",
    pg: "PG Umum ≥ 80 (35 Soal)",
  },
  TKP: {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    label: "Tes Karakteristik Pribadi",
    pg: "PG Umum ≥ 166 (45 Soal)",
  },
  PBJP: {
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    label: "Pelatihan PBJP Level-1",
    pg: "Ambang Batas 80 / 100",
  },
};

const TWK_OUTLINE_BADGE: Record<string, { label: string; style: string }> = {
  "twk-pancasila": {
    label: "Empat Konsensus",
    style: "bg-amber-50 text-amber-800 border-amber-200",
  },
  "twk-uud-1945": {
    label: "Empat Konsensus",
    style: "bg-amber-50 text-amber-800 border-amber-200",
  },
  "twk-nkri": {
    label: "Empat Konsensus",
    style: "bg-amber-50 text-amber-800 border-amber-200",
  },
  "twk-bhinneka-tunggal-ika": {
    label: "Empat Konsensus",
    style: "bg-amber-50 text-amber-800 border-amber-200",
  },
  "twk-nasionalisme": {
    label: "Kisi-Kisi Inti 2026",
    style: "bg-blue-50 text-blue-700 border-blue-200",
  },
  "twk-integritas-nasional": {
    label: "Kisi-Kisi Inti 2026",
    style: "bg-blue-50 text-blue-700 border-blue-200",
  },
  "twk-bela-negara": {
    label: "Kisi-Kisi Inti 2026",
    style: "bg-blue-50 text-blue-700 border-blue-200",
  },
  "twk-bahasa-indonesia": {
    label: "Kisi-Kisi Inti 2026",
    style: "bg-blue-50 text-blue-700 border-blue-200",
  },
  "twk-demokrasi-indonesia": {
    label: "Pengayaan",
    style: "bg-slate-100 text-slate-600 border-slate-200",
  },
  "twk-ham": {
    label: "Pengayaan",
    style: "bg-slate-100 text-slate-600 border-slate-200",
  },
  "twk-geopolitik-indonesia": {
    label: "Pengayaan",
    style: "bg-slate-100 text-slate-600 border-slate-200",
  },
  "twk-peristiwa-sejarah": {
    label: "Pengayaan",
    style: "bg-slate-100 text-slate-600 border-slate-200",
  },
};

export function MateriCatalogClient({
  levelOneModules,
  initialCategory,
  completedIds,
  allModulesCount,
  totalMinutes,
  completedMinutes,
  hasCpnsAccess = true,
  hasPbjpAccess = false,
}: {
  levelOneModules: MateriCardItem[];
  initialCategory: "ALL" | SkdCategory;
  completedIds: string[];
  allModulesCount: number;
  totalMinutes: number;
  completedMinutes: number;
  hasCpnsAccess?: boolean;
  hasPbjpAccess?: boolean;
}) {
  const [activeCat, setActiveCat] = useState<"ALL" | SkdCategory>(
    initialCategory
  );

  const completedSet = new Set(completedIds);
  const completedCount = completedSet.size;
  const progressPct =
    allModulesCount > 0
      ? Math.round((completedCount / allModulesCount) * 100)
      : 0;
  const remainingMinutes = Math.max(0, totalMinutes - completedMinutes);

  const visibleModules =
    activeCat === "ALL"
      ? levelOneModules
      : levelOneModules.filter((m) => m.category === activeCat);

  function selectCat(cat: "ALL" | SkdCategory) {
    setActiveCat(cat);
    const url = cat === "ALL" ? "/materi" : `/materi?kategori=${cat}`;
    window.history.replaceState(null, "", url);
  }

  const catCounts: Record<"ALL" | SkdCategory, number> = {
    ALL: levelOneModules.length,
    TWK: 0,
    TIU: 0,
    TKP: 0,
    PBJP: 0,
  };
  for (const m of levelOneModules) {
    catCounts[m.category]++;
  }

  const filterOptions = [
    {
      key: "ALL" as const,
      label: "Semua Materi",
      active: "bg-blue-800 text-white shadow-xs",
      dot: "bg-slate-400",
    },
    ...(hasCpnsAccess
      ? ([
          {
            key: "TWK" as const,
            label: "TWK",
            active: "bg-red-600 text-white shadow-xs",
            dot: "bg-red-500",
          },
          {
            key: "TIU" as const,
            label: "TIU",
            active: "bg-blue-700 text-white shadow-xs",
            dot: "bg-blue-500",
          },
          {
            key: "TKP" as const,
            label: "TKP",
            active: "bg-emerald-600 text-white shadow-xs",
            dot: "bg-emerald-500",
          },
        ] as const)
      : []),
    ...(levelOneModules.some((m) => m.category === "PBJP")
      ? ([
          {
            key: "PBJP" as const,
            label: "PBJP",
            active: "bg-indigo-700 text-white shadow-xs",
            dot: "bg-indigo-500",
          },
        ] as const)
      : []),
  ];

  return (
    <>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {!hasCpnsAccess && hasPbjpAccess
              ? "Modul Materi PBJP Level-1"
              : hasCpnsAccess && hasPbjpAccess
                ? "Modul Materi CPNS & PBJP"
                : "Modul Materi SKD CPNS 2026"}
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            {!hasCpnsAccess && hasPbjpAccess
              ? "Pelajari modul Pengadaan Barang/Jasa Pemerintah (PBJP) Level-1 beserta contoh soal dan pembahasan di setiap modul."
              : "Pelajari rangkuman materi resmi beserta contoh soal dan pembahasan di setiap modul."}
          </p>
        </div>

        {/* Filter Kategori Materi (Segmented Control — Sejajar & Konsisten dengan /simulasi) */}
        <div className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
          {filterOptions.map((item) => {
            const isSelected = activeCat === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => selectCat(item.key)}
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
      </div>

      {/* Progress Belajar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-800">
            Progres Belajar Anda: {completedCount} dari {allModulesCount} Modul
            Sudah Dipelajari
          </span>
          <span className="font-bold text-emerald-700">{progressPct}%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
          <div className="rounded-xl bg-slate-50 px-3 py-2 border border-slate-100">
            <div className="text-[11px] text-slate-500">Total Waktu</div>
            <div className="font-bold text-slate-900">
              {formatStudyDuration(totalMinutes)}
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50/70 px-3 py-2 border border-emerald-100">
            <div className="text-[11px] text-emerald-700">
              Sudah Dipelajari
            </div>
            <div className="font-bold text-emerald-800">
              {formatStudyDuration(completedMinutes)}
            </div>
          </div>
          <div className="rounded-xl bg-blue-50/70 px-3 py-2 border border-blue-100">
            <div className="text-[11px] text-blue-700">Sisa Waktu</div>
            <div className="font-bold text-blue-900">
              {formatStudyDuration(remainingMinutes)}
            </div>
          </div>
        </div>
      </section>

      {/* Module Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleModules.map((mod) => {
          const meta = CATEGORY_META[mod.category];
          const isDone = completedSet.has(mod.id);
          return (
            <div
              key={mod.id}
              className={`group flex flex-col justify-between rounded-xl border bg-white p-5 hover:shadow-sm transition-all ${
                isDone
                  ? "border-emerald-300 bg-emerald-50/20"
                  : "border-slate-200 hover:border-blue-300"
              }`}
            >
              <Link href={`/materi/${mod.slug}`} prefetch={false} className="block">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-lg border px-2.5 py-0.5 text-xs font-bold ${meta.badge}`}
                    >
                      {mod.category}
                    </span>
                    {TWK_OUTLINE_BADGE[mod.slug] && (
                      <span
                        className={`rounded-lg border px-2 py-0.5 text-[10px] font-bold ${TWK_OUTLINE_BADGE[mod.slug].style}`}
                      >
                        {TWK_OUTLINE_BADGE[mod.slug].label}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                    <Clock className="h-3 w-3 text-slate-400" />
                    ~{formatStudyDuration(mod.subtreeMinutes)}
                  </span>
                </div>
                <h2 className="mt-3 text-base font-bold text-slate-900 group-hover:text-blue-800">
                  {mod.title}
                </h2>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {mod.description}
                </p>
              </Link>

              <div className="mt-5 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <ModuleProgressToggle
                  moduleId={mod.id}
                  initialCompleted={isDone}
                  compact
                />
                <Link
                  href={`/materi/${mod.slug}`}
                  prefetch={false}
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  {mod.childCount > 0 ? `${mod.childCount} Sub-Bab · ` : ""}
                  {mod.questionCount} Soal
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
