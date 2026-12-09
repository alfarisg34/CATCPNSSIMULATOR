"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Eye, EyeOff, Globe, Lock, Pencil, Plus, Trash2 } from "lucide-react";
import { ConfirmActionModal } from "@/components/ConfirmActionModal";

interface SimulationRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  program?: "CPNS" | "PBJP";
  durationMinutes: number;
  isPublished: boolean;
  isOfficialFormat: boolean;
  isRestricted?: boolean;
  passingGradeTwk: number;
  passingGradeTiu: number;
  passingGradeTkp: number;
  passingGradeTotal?: number | null;
  _count: { questions: number; allowedUsers?: number };
}

interface ParticipantUserOption {
  id: string;
  username: string;
  name: string;
}

export function AdminSoalClient({
  initialSimulations,
  program = "CPNS",
  participantUsers = [],
}: {
  initialSimulations: SimulationRow[];
  program?: "CPNS" | "PBJP";
  participantUsers?: ParticipantUserOption[];
}) {
  const [sims, setSims] = useState<SimulationRow[]>(initialSimulations);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  // Create simulation
  const [showCreateSim, setShowCreateSim] = useState(false);
  const [sTitle, setSTitle] = useState("");
  const [sDesc, setSDesc] = useState("");
  const [sDuration, setSDuration] = useState(program === "PBJP" ? 30 : 100);
  const [sPgTwk, setSPgTwk] = useState(65);
  const [sPgTiu, setSPgTiu] = useState(80);
  const [sPgTkp, setSPgTkp] = useState(166);
  const [sPgTotal, setSPgTotal] = useState(80);
  const [sRestricted, setSRestricted] = useState(program === "PBJP");
  const [sAllowedIds, setSAllowedIds] = useState<string[]>(() =>
    program === "PBJP"
      ? participantUsers
          .filter((u) => u.username === "alfarisidnanghilmana")
          .map((u) => u.id)
      : []
  );
  const [creatingSim, setCreatingSim] = useState(false);

  const totalQuestions = sims.reduce((acc, s) => acc + s._count.questions, 0);
  const totalPublished = sims.filter((s) => s.isPublished).length;

  async function handleCreateSim(e: FormEvent) {
    e.preventDefault();
    setCreatingSim(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/simulations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: sTitle,
          description: sDesc,
          program,
          durationMinutes: sDuration,
          passingGradeTwk: program === "PBJP" ? 0 : sPgTwk,
          passingGradeTiu: program === "PBJP" ? 0 : sPgTiu,
          passingGradeTkp: program === "PBJP" ? 0 : sPgTkp,
          passingGradeTotal: program === "PBJP" ? sPgTotal : null,
          isRestricted: sRestricted,
          allowedUserIds: sRestricted ? sAllowedIds : [],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal membuat paket soal." });
        return;
      }
      setSims((prev) => [{ ...data.simulation, _count: { questions: 0 } }, ...prev]);
      setSTitle("");
      setSDesc("");
      setShowCreateSim(false);
      setFeedback({
        type: "ok",
        text: `Paket soal "${data.simulation.title}" berhasil dibuat.`,
      });
    } finally {
      setCreatingSim(false);
    }
  }

  const [pendingDeleteSim, setPendingDeleteSim] = useState<SimulationRow | null>(null);
  const [deletingSim, setDeletingSim] = useState(false);

  async function executeDeleteSim() {
    if (!pendingDeleteSim) return;
    const sim = pendingDeleteSim;
    setDeletingSim(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/simulations/${sim.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        setFeedback({ type: "err", text: "Gagal menghapus paket soal." });
        return;
      }
      setSims((prev) => prev.filter((s) => s.id !== sim.id));
      setPendingDeleteSim(null);
      setFeedback({ type: "ok", text: `Paket "${sim.title}" berhasil dihapus.` });
    } finally {
      setDeletingSim(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Total Paket Soal</div>
          <div className="mt-1 text-2xl font-bold text-slate-900">{sims.length}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Paket Dipublikasikan</div>
          <div className="mt-1 text-2xl font-bold text-emerald-700">{totalPublished}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Total Butir Soal</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">{totalQuestions}</div>
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs font-medium ${
            feedback.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-slate-900">Daftar Paket Simulasi</h2>
        <button
          type="button"
          onClick={() => setShowCreateSim((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-900 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {showCreateSim ? "Tutup Form" : "Tambah Paket Soal"}
        </button>
      </div>

      {/* Create Simulation Form */}
      {showCreateSim && (
        <form
          onSubmit={handleCreateSim}
          className="rounded-2xl border border-blue-200 bg-white p-6 shadow-xs space-y-4"
        >
          <h3 className="text-sm font-bold text-slate-900">Buat Paket Soal Baru</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Judul Paket
              </label>
              <input
                type="text"
                required
                value={sTitle}
                onChange={(e) => setSTitle(e.target.value)}
                placeholder="Misal: Tryout SKD Khusus TWK & TIU"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Deskripsi
              </label>
              <textarea
                rows={2}
                required
                value={sDesc}
                onChange={(e) => setSDesc(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Durasi (Menit)
              </label>
              <input
                type="number"
                min={0}
                value={sDuration}
                onChange={(e) => setSDuration(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  PG TWK
                </label>
                <input
                  type="number"
                  value={sPgTwk}
                  onChange={(e) => setSPgTwk(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  PG TIU
                </label>
                <input
                  type="number"
                  value={sPgTiu}
                  onChange={(e) => setSPgTiu(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  PG TKP
                </label>
                <input
                  type="number"
                  value={sPgTkp}
                  onChange={(e) => setSPgTkp(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-sm"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreateSim(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={creatingSim}
              className="rounded-xl bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
            >
              {creatingSim ? "Menyimpan..." : "Simpan Paket"}
            </button>
          </div>
        </form>
      )}

      {/* Simulation Packages Table */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <th className="py-3 px-4 font-semibold">Judul Paket</th>
                <th className="py-3 px-4 font-semibold">Durasi</th>
                <th className="py-3 px-4 font-semibold">Passing Grade</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold text-right">Soal</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sims.map((sim) => (
                <tr key={sim.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">{sim.title}</div>
                    <div className="text-[11px] text-slate-500 line-clamp-1">
                      {sim.description}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {sim.durationMinutes === 0
                      ? "Tanpa Batas"
                      : `${sim.durationMinutes} Menit`}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {sim.program === "PBJP"
                      ? `PBJP Total PG ${sim.passingGradeTotal ?? 80}`
                      : `TWK ${sim.passingGradeTwk} · TIU ${sim.passingGradeTiu} · TKP ${sim.passingGradeTkp}`}
                  </td>
                  <td className="py-3 px-4 space-y-1">
                    <div>
                      {sim.isPublished ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                          <Eye className="h-3 w-3" />
                          Terbit
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          <EyeOff className="h-3 w-3" />
                          Draft
                        </span>
                      )}
                    </div>
                    <div>
                      {sim.isRestricted ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                          <Lock className="h-2.5 w-2.5" />
                          Khusus {sim._count.allowedUsers ?? 0} Akun
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700">
                          <Globe className="h-2.5 w-2.5" />
                          Semua Akun
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800">
                    {sim._count.questions}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/admin/paket-soal/${sim.id}`}
                        title="Edit Paket & Kelola Soal"
                        aria-label={`Edit ${sim.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteSim(sim)}
                        title="Hapus Paket"
                        aria-label={`Hapus ${sim.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-red-600 hover:border-red-300 hover:bg-red-50 cursor-pointer transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {sims.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    Belum ada paket simulasi.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmActionModal
        open={Boolean(pendingDeleteSim)}
        tone="danger"
        title="Hapus Paket Soal"
        description={`Paket "${pendingDeleteSim?.title ?? ""}" beserta seluruh ${pendingDeleteSim?._count.questions ?? 0} butir soal dan riwayat pengerjaannya akan dihapus permanen.`}
        confirmLabel="Ya, Hapus Paket"
        requireText="HAPUS"
        loading={deletingSim}
        onCancel={() => !deletingSim && setPendingDeleteSim(null)}
        onConfirm={executeDeleteSim}
      />
    </div>
  );
}
