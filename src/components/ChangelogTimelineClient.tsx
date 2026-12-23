"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Cpu,
  Lock,
  Rocket,
  Sparkles,
  Wrench,
} from "lucide-react";
import type {
  ChangelogRelease,
  ChangeTag,
  ReleaseType,
} from "@/lib/changelog";

const RELEASE_TYPE_STYLE: Record<ReleaseType, string> = {
  MAJOR: "bg-indigo-100 text-indigo-800 border-indigo-200",
  MINOR: "bg-blue-100 text-blue-800 border-blue-200",
  PATCH: "bg-slate-100 text-slate-700 border-slate-200",
};

const TAG_META: Record<
  ChangeTag,
  { label: string; badge: string; icon: typeof Sparkles }
> = {
  FEAT: {
    label: "FEAT",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    icon: Rocket,
  },
  UX: {
    label: "UI / UX",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: Sparkles,
  },
  SECURITY: {
    label: "SECURITY",
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    icon: Lock,
  },
  FIX: {
    label: "FIX",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    icon: Wrench,
  },
  INFRA: {
    label: "INFRA",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    icon: Cpu,
  },
  CONTENT: {
    label: "MATERI",
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    icon: BookOpen,
  },
};

export function ChangelogTimelineClient({
  releases,
  isAdmin,
}: {
  releases: ChangelogRelease[];
  isAdmin: boolean;
}) {
  const [showAll, setShowAll] = useState(false);
  const initialCount = 4;
  const visibleReleases = showAll ? releases : releases.slice(0, initialCount);
  const hasOlder = releases.length > initialCount;
  const latestVersion = releases[0]?.version ?? "1.0.0";

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="text-center max-w-2xl mx-auto space-y-3 pt-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-800">
          <Sparkles className="h-3.5 w-3.5" />
          Catatan Pembaruan Sistem
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Release{" "}
          <span className="bg-gradient-to-r from-blue-800 to-indigo-600 bg-clip-text text-transparent">
            Notes
          </span>{" "}
          &amp; Log Versi
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Dokumentasi resmi seluruh pembaruan fitur, peningkatan antarmuka,
          dan perbaikan keamanan pada ekosistem{" "}
          <span className="font-semibold text-slate-800">CAT CPNS 2026</span>.
        </p>
      </header>

      {/* Timeline */}
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical line */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-10 top-4 bottom-8 w-px bg-slate-200"
        />

        <div className="space-y-10">
          {visibleReleases.map((release, idx) => (
            <section
              key={release.version}
              className="relative sm:pl-24 space-y-4"
            >
              {/* Version Pill on timeline */}
              <div className="sm:absolute sm:left-0 sm:top-0.5 flex items-center gap-2">
                <span
                  className={`inline-flex items-center justify-center rounded-full border px-3 py-1 text-[11px] font-bold shadow-xs ${
                    idx === 0
                      ? "border-blue-700 bg-blue-800 text-white"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  v{release.version}
                </span>
              </div>

              {/* Release Header */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    Version {release.version}
                  </h2>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    {release.date}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${RELEASE_TYPE_STYLE[release.type]}`}
                  >
                    {release.type}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-600">
                  {release.title}
                </p>
              </div>

              {/* Release Items */}
              <div className="space-y-3">
                {release.items.map((item, itemIdx) => {
                  const meta = TAG_META[item.tag];
                  const Icon = meta.icon;
                  return (
                    <div
                      key={`${release.version}-${itemIdx}`}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-blue-200 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider shrink-0 self-start ${meta.badge}`}
                        >
                          <Icon className="h-3 w-3" />
                          {meta.label}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <h3 className="text-sm font-bold text-slate-900">
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Show older versions toggle */}
        {hasOlder && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 shadow-xs hover:border-blue-300 hover:text-blue-800 transition cursor-pointer"
            >
              {showAll ? (
                <>
                  Sembunyikan Versi Lama
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Tampilkan Versi Sebelumnya ({releases.length - initialCount})
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Bottom CTA Banner */}
      <div className="max-w-4xl mx-auto rounded-2xl bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 p-8 text-center text-white shadow-sm space-y-4">
        <h2 className="text-xl sm:text-2xl font-extrabold">
          {isAdmin
            ? "Siap Mengelola Ekosistem CAT CPNS 2026?"
            : "Siap Melanjutkan Persiapan SKD CPNS 2026?"}
        </h2>
        <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">
          {isAdmin
            ? "Akses menu Akun, Modul, dan Soal untuk mengelola peserta, kurikulum materi, serta bank soal simulasi CAT."
            : "Akses dashboard terpadu untuk memantau progres modul materi, berlatih soal bertingkat, dan mengikuti simulasi CAT resmi."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href={isAdmin ? "/admin/akun" : "/dashboard"}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-blue-900 hover:bg-blue-50 transition"
          >
            {isAdmin ? "Buka Panel Akun" : "Buka Dashboard"}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={isAdmin ? "/admin/paket-soal" : "/simulasi"}
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition"
          >
            {isAdmin ? "Kelola Paket Soal" : "Mulai Simulasi CAT"}
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 text-[11px] text-slate-400">
        <span>CAT CPNS 2026 · Portal Simulasi &amp; Materi SKD</span>
        <span className="font-mono font-semibold text-blue-700">
          v{latestVersion}
        </span>
      </footer>
    </div>
  );
}
