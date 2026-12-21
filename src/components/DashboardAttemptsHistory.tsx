"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  XCircle,
} from "lucide-react";

export interface DashboardAttemptItem {
  id: string;
  simulationTitle: string;
  status: "IN_PROGRESS" | "COMPLETED";
  twkScore: number | null;
  tiuScore: number | null;
  tkpScore: number | null;
  totalScore: number | null;
  passed: boolean | null;
}

type StatusFilter = "ALL" | "PASSED" | "IN_PROGRESS" | "FAILED";

export function DashboardAttemptsHistory({
  attempts,
  hasCpns,
}: {
  attempts: DashboardAttemptItem[];
  hasCpns: boolean;
}) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [pageSize, setPageSize] = useState<5 | 10>(5);
  const [page, setPage] = useState(1);

  const passedCount = attempts.filter(
    (a) => a.status === "COMPLETED" && Boolean(a.passed)
  ).length;
  const inProgressCount = attempts.filter(
    (a) => a.status === "IN_PROGRESS"
  ).length;
  const failedCount = attempts.filter(
    (a) => a.status === "COMPLETED" && !a.passed
  ).length;

  const filtered = attempts.filter((a) => {
    if (statusFilter === "PASSED") {
      return a.status === "COMPLETED" && Boolean(a.passed);
    }
    if (statusFilter === "IN_PROGRESS") {
      return a.status === "IN_PROGRESS";
    }
    if (statusFilter === "FAILED") {
      return a.status === "COMPLETED" && !a.passed;
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visible = filtered.slice(startIdx, startIdx + pageSize);

  const filterTabs: {
    key: StatusFilter;
    label: string;
    count: number;
    activeClass: string;
  }[] = [
    {
      key: "ALL",
      label: "Semua",
      count: attempts.length,
      activeClass: "bg-blue-800 text-white border-blue-800",
    },
    {
      key: "PASSED",
      label: "Sudah Lulus",
      count: passedCount,
      activeClass: "bg-emerald-700 text-white border-emerald-700",
    },
    {
      key: "IN_PROGRESS",
      label: "Sedang Berlangsung",
      count: inProgressCount,
      activeClass: "bg-amber-600 text-white border-amber-600",
    },
    {
      key: "FAILED",
      label: "Belum Lulus",
      count: failedCount,
      activeClass: "bg-rose-700 text-white border-rose-700",
    },
  ];

  return (
    <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 px-5 py-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900">
            Riwayat Simulasi Terakhir
          </h2>
          {hasCpns && (
            <Link
              href="/cek-pg"
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              Cek Aturan Passing Grade
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {filterTabs.map((tab) => {
              const active = statusFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setStatusFilter(tab.key);
                    setPage(1);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? tab.activeClass
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 font-medium">Tampilkan:</span>
            {([5, 10] as const).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => {
                  setPageSize(size);
                  setPage(1);
                }}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  pageSize === size
                    ? "border-blue-800 bg-blue-800 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600 uppercase">
            <tr>
              <th className="px-5 py-3 font-semibold">Paket Simulasi</th>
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
            {visible.length === 0 ? (
              <tr>
                <td
                  colSpan={hasCpns ? 7 : 4}
                  className="px-5 py-8 text-center text-xs text-slate-500"
                >
                  Belum ada riwayat simulasi untuk filter ini.
                </td>
              </tr>
            ) : (
              visible.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3.5 font-medium text-slate-900">
                    {a.simulationTitle}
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
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">
                        <Clock className="h-3.5 w-3.5" />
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
                  <td className="px-5 py-3.5 text-right">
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
                        Lihat Pembahasan
                      </Link>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {filtered.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/70 px-5 py-3 text-xs">
          <span className="text-slate-500">
            Menampilkan {startIdx + 1}–{Math.min(startIdx + pageSize, filtered.length)} dari{" "}
            {filtered.length} riwayat
          </span>

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Halaman sebelumnya"
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={`h-7 min-w-7 rounded-lg px-2 font-bold cursor-pointer ${
                    n === safePage
                      ? "bg-blue-800 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Halaman berikutnya"
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
