"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Play, RotateCcw } from "lucide-react";

interface StartSimulationButtonProps {
  simulationId: string;
  hasInProgress?: boolean;
  label?: string;
  variant?: "primary" | "secondary";
}

export function StartSimulationButton({
  simulationId,
  hasInProgress = false,
  label,
  variant = "primary",
}: StartSimulationButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleStart(forceNew = false) {
    setLoading(true);
    try {
      const res = await fetch(`/api/simulations/${simulationId}/start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ forceNew }),
      });
      const data = await res.json();
      if (res.ok && data.attemptId) {
        router.push(`/simulasi/ujian/${data.attemptId}`);
      } else {
        alert(data.error || "Gagal memulai simulasi.");
        setLoading(false);
      }
    } catch {
      alert("Terjadi kesalahan jaringan.");
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        onClick={() => handleStart(false)}
        disabled={loading}
        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
          variant === "primary"
            ? "bg-blue-800 text-white hover:bg-blue-900 shadow-sm"
            : "bg-blue-50 text-blue-800 hover:bg-blue-100"
        }`}
      >
        <Play className="h-3.5 w-3.5" />
        {loading
          ? "Memuat..."
          : label ?? (hasInProgress ? "Lanjutkan Ujian" : "Mulai Simulasi")}
      </button>
      {hasInProgress && (
        <button
          onClick={() => handleStart(true)}
          disabled={loading}
          title="Mulai sesi baru dari awal"
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer disabled:opacity-60"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Ulangi Baru
        </button>
      )}
    </div>
  );
}
