"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import {
  evaluateFormasiPassingGrade,
  FORMASI_PASSING_GRADES,
} from "@/lib/scoring";

export function PassingGradeChecker() {
  const [formasiId, setFormasiId] = useState("umum");
  const [twk, setTwk] = useState(85);
  const [tiu, setTiu] = useState(110);
  const [tkp, setTkp] = useState(185);

  const result = evaluateFormasiPassingGrade(formasiId, twk, tiu, tkp);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Kalkulator Cek Passing Grade (Ambang Batas) SKD
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Masukkan skor TWK, TIU, dan TKP Anda untuk mengecek kelulusan ambang
          batas berdasarkan kategori kebutuhan formasi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-4">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Pilih Jalur / Kategori Formasi
          </label>
          <select
            value={formasiId}
            onChange={(e) => setFormasiId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            {FORMASI_PASSING_GRADES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Skor TWK (Maks 150)
          </label>
          <input
            type="number"
            min={0}
            max={150}
            value={twk}
            onChange={(e) => setTwk(Math.max(0, Math.min(150, Number(e.target.value) || 0)))}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Skor TIU (Maks 175)
          </label>
          <input
            type="number"
            min={0}
            max={175}
            value={tiu}
            onChange={(e) => setTiu(Math.max(0, Math.min(175, Number(e.target.value) || 0)))}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Skor TKP (Maks 225)
          </label>
          <input
            type="number"
            min={0}
            max={225}
            value={tkp}
            onChange={(e) => setTkp(Math.max(0, Math.min(225, Number(e.target.value) || 0)))}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="rounded-xl bg-slate-100 p-3 flex flex-col justify-center">
          <span className="text-[11px] font-semibold text-slate-500">
            Total Skor Kumulatif
          </span>
          <span className="text-2xl font-extrabold text-slate-900">
            {result.total}{" "}
            <span className="text-xs font-normal text-slate-500">/ 550</span>
          </span>
        </div>
      </div>

      {/* Result Banner */}
      <div
        className={`rounded-xl border p-4 flex items-start gap-3 ${
          result.passed
            ? "border-emerald-300 bg-emerald-50 text-emerald-900"
            : "border-red-300 bg-red-50 text-red-900"
        }`}
      >
        {result.passed ? (
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
        )}
        <div className="text-xs space-y-1">
          <div className="text-sm font-bold">
            {result.passed
              ? "MEMENUHI AMBANG BATAS (LULUS PASSING GRADE)"
              : "TIDAK MEMENUHI AMBANG BATAS"}
          </div>
          <p>{result.rule.description}</p>
        </div>
      </div>
    </div>
  );
}
