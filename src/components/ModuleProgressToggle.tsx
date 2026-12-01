"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Circle } from "lucide-react";

interface ModuleProgressToggleProps {
  moduleId: string;
  initialCompleted: boolean;
  compact?: boolean;
}

export function ModuleProgressToggle({
  moduleId,
  initialCompleted,
  compact = false,
}: ModuleProgressToggleProps) {
  const router = useRouter();
  const [completed, setCompleted] = useState(initialCompleted);
  const [loading, setLoading] = useState(false);

  async function handleToggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (loading) return;

    const next = !completed;
    setCompleted(next);
    setLoading(true);
    try {
      const res = await fetch(`/api/modules/${moduleId}/progress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: next }),
      });
      if (!res.ok) {
        setCompleted(!next);
      } else {
        router.refresh();
      }
    } catch {
      setCompleted(!next);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={loading}
      className={`inline-flex items-center gap-1.5 rounded-xl font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
        compact ? "px-2.5 py-1 text-[11px]" : "px-4 py-2 text-xs"
      } ${
        completed
          ? "border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
      }`}
    >
      {completed ? (
        <CheckCircle2 className={compact ? "h-3.5 w-3.5 text-emerald-600" : "h-4 w-4 text-emerald-600"} />
      ) : (
        <Circle className={compact ? "h-3.5 w-3.5 text-slate-400" : "h-4 w-4 text-slate-400"} />
      )}
      {completed ? "Sudah Dipelajari" : "Tandai Sudah Dipelajari"}
    </button>
  );
}
