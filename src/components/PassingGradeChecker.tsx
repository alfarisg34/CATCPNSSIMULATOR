"use client";

import { useState } from "react";
import { Calculator, CheckCircle2, XCircle } from "lucide-react";
import {
  evaluateFormasiPassingGrade,
  FORMASI_PASSING_GRADES,
} from "@/lib/scoring";

export function PassingGradeChecker() {
  const [formasiId, setFormasiId] = useState("umum");
  const [twk, setTwk] = useState(65);
  const [tiu, setTiu] = useState(80);
  const [tkp, setTkp] = useState(172);

  const result = evaluateFormasiPassingGrade(formasiId, twk, tiu, tkp);
  const { rule, passed, total } = result;

  const twkThreshold = rule.pgTwk ?? 0;
  const tiuThreshold = rule.pgTiu ?? 0;
  const tkpThreshold = rule.pgTkp ?? 0;
  const cumThreshold = rule.pgCumulative ?? 0;

  const twkPassed = rule.pgTwk === null || twk >= rule.pgTwk;
  const tiuPassed = rule.pgTiu === null || tiu >= rule.pgTiu;
  const tkpPassed = rule.pgTkp === null || tkp >= rule.pgTkp;
  const cumPassed = rule.pgCumulative === null || total >= rule.pgCumulative;

  const subtests = [
    {
      label: "TWK",
      score: twk,
      max: 150,
      threshold: twkThreshold,
      hasThreshold: rule.pgTwk !== null,
      passed: twkPassed,
      barColor: "bg-rose-500",
    },
    {
      label: "TIU",
      score: tiu,
      max: 175,
      threshold: tiuThreshold,
      hasThreshold: rule.pgTiu !== null,
      passed: tiuPassed,
      barColor: "bg-blue-600",
    },
    {
      label: "TKP",
      score: tkp,
      max: 225,
      threshold: tkpThreshold,
      hasThreshold: rule.pgTkp !== null,
      passed: tkpPassed,
      barColor: "bg-emerald-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section matching reference */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
          <Calculator className="h-3.5 w-3.5" />
          Cek Passing Grade
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Sudah lolos ambang batas{" "}
          <span className="text-blue-600">atau belum?</span>
        </h1>
        <p className="mx-auto max-w-lg text-sm text-slate-500">
          Masukkan skor try out terakhirmu. Kalkulator langsung mengecek ketiga
          subtes.
        </p>
      </div>

      {/* Main Two-Column Calculator Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Sliders & Inputs */}
          <div className="lg:col-span-6 space-y-6">
            {/* Formasi Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                Kategori Formasi
              </label>
              <select
                value={formasiId}
                onChange={(e) => setFormasiId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                {FORMASI_PASSING_GRADES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            {/* TWK Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">TWK</span>
                <span className="text-slate-400 font-medium">
                  maks 150 ·{" "}
                  {rule.pgTwk !== null
                    ? `ambang ${rule.pgTwk}`
                    : "tanpa ambang khusus"}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min={0}
                  max={150}
                  step={5}
                  value={twk}
                  onChange={(e) => setTwk(Number(e.target.value))}
                  className="flex-1 h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-slate-200"
                />
                <input
                  type="number"
                  min={0}
                  max={150}
                  step={5}
                  value={twk}
                  onChange={(e) =>
                    setTwk(Math.max(0, Math.min(150, Number(e.target.value) || 0)))
                  }
                  className="w-20 rounded-xl border border-slate-200 bg-slate-50 py-2 text-center text-sm font-bold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* TIU Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">TIU</span>
                <span className="text-slate-400 font-medium">
                  maks 175 ·{" "}
                  {rule.pgTiu !== null
                    ? `ambang ${rule.pgTiu}`
                    : "mengikuti nilai terendah pelamar"}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min={0}
                  max={175}
                  step={5}
                  value={tiu}
                  onChange={(e) => setTiu(Number(e.target.value))}
                  className="flex-1 h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-slate-200"
                />
                <input
                  type="number"
                  min={0}
                  max={175}
                  step={5}
                  value={tiu}
                  onChange={(e) =>
                    setTiu(Math.max(0, Math.min(175, Number(e.target.value) || 0)))
                  }
                  className="w-20 rounded-xl border border-slate-200 bg-slate-50 py-2 text-center text-sm font-bold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* TKP Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">TKP</span>
                <span className="text-slate-400 font-medium">
                  maks 225 ·{" "}
                  {rule.pgTkp !== null
                    ? `ambang ${rule.pgTkp}`
                    : "tanpa ambang khusus"}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min={45}
                  max={225}
                  step={1}
                  value={tkp}
                  onChange={(e) => setTkp(Number(e.target.value))}
                  className="flex-1 h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-slate-200"
                />
                <input
                  type="number"
                  min={0}
                  max={225}
                  step={1}
                  value={tkp}
                  onChange={(e) =>
                    setTkp(Math.max(0, Math.min(225, Number(e.target.value) || 0)))
                  }
                  className="w-20 rounded-xl border border-slate-200 bg-slate-50 py-2 text-center text-sm font-bold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Skor TWK dan TIU kelipatan 5. Skor TKP minimal 45 karena setiap
              soal bernilai paling rendah 1 (jika terjawab semua).
            </p>
          </div>

          {/* Right Side: Total Score & Subtest Threshold Bars */}
          <div className="lg:col-span-6 lg:border-l lg:border-slate-100 lg:pl-8 space-y-5">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-5xl font-extrabold tracking-tight text-slate-900">
                  {total}
                </span>
                <span className="text-sm font-medium text-slate-400">/ 550</span>
              </div>

              <div className="mt-3">
                {rule.isDynamicThreshold ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1.5 text-xs font-bold text-amber-800">
                    <Calculator className="h-4 w-4 text-amber-700" />
                    Ambang batas dinamis (nilai terendah pelamar)
                  </span>
                ) : passed ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Lolos passing grade
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3.5 py-1.5 text-xs font-bold text-red-700">
                    <XCircle className="h-4 w-4 text-red-600" />
                    Belum lolos passing grade
                  </span>
                )}
              </div>
            </div>

            {/* 3 Subtest Bars + Cumulative Bar */}
            <div className="space-y-3">
              {subtests.map((sub) => {
                const fillPct = Math.min(100, (sub.score / sub.max) * 100);
                const thresholdPct = Math.min(
                  100,
                  (sub.threshold / sub.max) * 100
                );

                return (
                  <div
                    key={sub.label}
                    className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 px-4 py-3"
                  >
                    <span className="w-16 text-xs font-bold text-slate-800">
                      {sub.label}
                    </span>

                    <div className="relative flex-1 h-2.5 rounded-full bg-slate-200/80 overflow-visible">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${sub.barColor}`}
                        style={{ width: `${fillPct}%` }}
                      />
                      {sub.hasThreshold && (
                        <div
                          title={`Ambang batas: ${sub.threshold}`}
                          className="absolute -top-1 bottom-[-4px] w-0.5 bg-amber-500 rounded-full"
                          style={{ left: `${thresholdPct}%` }}
                        />
                      )}
                    </div>

                    <span
                      className={`w-24 text-right text-[11px] font-extrabold tracking-wide ${
                        !sub.hasThreshold
                          ? "text-slate-400"
                          : sub.passed
                            ? "text-emerald-600"
                            : "text-red-600"
                      }`}
                    >
                      {!sub.hasThreshold
                        ? "TANPA AMBANG"
                        : sub.passed
                          ? "LOLOS"
                          : "BELUM"}
                    </span>
                  </div>
                );
              })}

              {/* Cumulative Total Indicator */}
              {rule.pgCumulative !== null && (
                <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3">
                  <span className="w-16 text-xs font-bold text-blue-900">
                    TOTAL
                  </span>

                  <div className="relative flex-1 h-2.5 rounded-full bg-blue-200/70 overflow-visible">
                    <div
                      className="h-full rounded-full transition-all duration-200 bg-blue-700"
                      style={{
                        width: `${Math.min(100, (total / 550) * 100)}%`,
                      }}
                    />
                    <div
                      title={`Kumulatif minimal: ${cumThreshold}`}
                      className="absolute -top-1 bottom-[-4px] w-0.5 bg-amber-500 rounded-full"
                      style={{
                        left: `${Math.min(100, (cumThreshold / 550) * 100)}%`,
                      }}
                    />
                  </div>

                  <span
                    className={`w-24 text-right text-[11px] font-extrabold tracking-wide ${
                      cumPassed ? "text-emerald-700" : "text-red-600"
                    }`}
                  >
                    {cumPassed
                      ? `LOLOS (≥${cumThreshold})`
                      : `BELUM (<${cumThreshold})`}
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              {rule.isDynamicThreshold
                ? "Khusus kebutuhan Olahragawan Berprestasi (Kemenpora), Nilai Ambang Batas SKD mengikuti nilai terendah dari seluruh pelamar pada jalur tersebut."
                : passed
                  ? rule.pgTwk !== null
                    ? `Ketiga subtes sudah memenuhi ambang batas (${rule.label}). Terus tingkatkan total skor agar unggul pada pemeringkatan SKB.`
                    : `Nilai TIU (≥ ${rule.pgTiu}) dan skor kumulatif SKD (≥ ${rule.pgCumulative}) sudah memenuhi syarat jalur ${rule.label}.`
                  : rule.pgTwk !== null
                    ? `Skor belum memenuhi seluruh syarat ambang batas ${rule.label} (TWK ≥ ${rule.pgTwk}, TIU ≥ ${rule.pgTiu}, TKP ≥ ${rule.pgTkp}).`
                    : `Skor belum memenuhi syarat jalur ${rule.label}: wajib TIU ≥ ${rule.pgTiu} dan total kumulatif ≥ ${rule.pgCumulative}.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
