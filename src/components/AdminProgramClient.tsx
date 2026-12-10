"use client";

import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  EyeOff,
  Layers,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { ConfirmActionModal } from "@/components/ConfirmActionModal";

export interface AdminProgramRow {
  id: string;
  code: string;
  name: string;
  description: string;
  isActive: boolean;
  isDefault: boolean;
  order: number;
  createdAt: string;
  moduleCount: number;
  simulationCount: number;
  userCount: number;
}

export function AdminProgramClient({
  initialPrograms,
}: {
  initialPrograms: AdminProgramRow[];
}) {
  const [programs, setPrograms] = useState<AdminProgramRow[]>(initialPrograms);
  const [feedback, setFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Create form
  const [showCreate, setShowCreate] = useState(false);
  const [cCode, setCCode] = useState("");
  const [cName, setCName] = useState("");
  const [cDesc, setCDesc] = useState("");
  const [cOrder, setCOrder] = useState<number>(initialPrograms.length + 1);
  const [cActive, setCActive] = useState(true);
  const [cDefault, setCDefault] = useState(false);
  const [creating, setCreating] = useState(false);

  // Edit modal/inline
  const [editing, setEditing] = useState<AdminProgramRow | null>(null);
  const [eName, setEName] = useState("");
  const [eDesc, setEDesc] = useState("");
  const [eOrder, setEOrder] = useState(0);
  const [eActive, setEActive] = useState(true);
  const [eDefault, setEDefault] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  // Delete modal
  const [deleteTarget, setDeleteTarget] = useState<AdminProgramRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setCreating(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/programs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: cCode,
          name: cName,
          description: cDesc,
          order: cOrder,
          isActive: cActive,
          isDefault: cDefault,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "err",
          text: data.error || "Gagal menambah program.",
        });
        return;
      }
      setPrograms((prev) =>
        [...prev, data.program].sort((a, b) => a.order - b.order)
      );
      setCCode("");
      setCName("");
      setCDesc("");
      setCOrder((prev) => prev + 1);
      setCActive(true);
      setCDefault(false);
      setShowCreate(false);
      setFeedback({
        type: "ok",
        text: `Program "${data.program.name}" (${data.program.code}) berhasil ditambahkan.`,
      });
      window.dispatchEvent(new Event("programs-updated"));
    } finally {
      setCreating(false);
    }
  }

  function startEdit(row: AdminProgramRow) {
    setEditing(row);
    setEName(row.name);
    setEDesc(row.description);
    setEOrder(row.order);
    setEActive(row.isActive);
    setEDefault(row.isDefault);
  }

  async function handleSaveEdit(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSavingEdit(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/programs/${editing.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: eName,
          description: eDesc,
          order: eOrder,
          isActive: eActive,
          isDefault: eDefault,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "err",
          text: data.error || "Gagal memperbarui program.",
        });
        return;
      }
      setPrograms((prev) =>
        prev
          .map((p) =>
            p.id === editing.id ? { ...p, ...data.program } : p
          )
          .sort((a, b) => a.order - b.order)
      );
      setEditing(null);
      setFeedback({
        type: "ok",
        text: `Program "${data.program.name}" berhasil diperbarui.`,
      });
      window.dispatchEvent(new Event("programs-updated"));
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/programs/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "err",
          text: data.error || "Gagal menghapus program.",
        });
        setDeleteTarget(null);
        return;
      }
      setPrograms((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setFeedback({
        type: "ok",
        text: `Program "${deleteTarget.name}" (${deleteTarget.code}) berhasil dihapus.`,
      });
      window.dispatchEvent(new Event("programs-updated"));
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Total Program</div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {programs.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Program Aktif</div>
          <div className="mt-1 text-2xl font-bold text-emerald-700">
            {programs.filter((p) => p.isActive).length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Centang Default Akun Baru</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">
            {programs.filter((p) => p.isDefault).length}
          </div>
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
      <div className="flex items-center justify-between">
        <div className="text-xs text-slate-500">
          Program yang dibuat di sini dapat dipilih saat mengatur akses akun,
          modul, dan paket soal.
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Tambah Program
        </button>
      </div>

      {/* Create Form */}
      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-blue-200 bg-white p-6 shadow-xs space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900">
            Tambah Program Baru
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kode Program
              </label>
              <input
                type="text"
                required
                value={cCode}
                onChange={(e) => setCCode(e.target.value.toUpperCase())}
                placeholder="misal: PPPK atau TOEFL"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono uppercase focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Program
              </label>
              <input
                type="text"
                required
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                placeholder="misal: Seleksi PPPK Teknis"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Urutan Tampil
              </label>
              <input
                type="number"
                value={cOrder}
                onChange={(e) => setCOrder(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Deskripsi
            </label>
            <textarea
              rows={2}
              value={cDesc}
              onChange={(e) => setCDesc(e.target.value)}
              placeholder="Ringkasan materi & simulasi pada program ini..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={cActive}
                onChange={(e) => setCActive(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300"
              />
              Status Aktif
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={cDefault}
                onChange={(e) => setCDefault(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300"
              />
              Centang default saat tambah akun baru
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={creating}
              className="rounded-xl bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
            >
              {creating ? "Menyimpan..." : "Simpan Program"}
            </button>
          </div>
        </form>
      )}

      {/* Edit Modal */}
      {editing && (
        <form
          onSubmit={handleSaveEdit}
          className="rounded-2xl border border-amber-200 bg-white p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Edit Program:{" "}
              <span className="font-mono text-blue-800">{editing.code}</span>
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Program
              </label>
              <input
                type="text"
                required
                value={eName}
                onChange={(e) => setEName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Urutan Tampil
              </label>
              <input
                type="number"
                value={eOrder}
                onChange={(e) => setEOrder(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Deskripsi
            </label>
            <textarea
              rows={2}
              value={eDesc}
              onChange={(e) => setEDesc(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={eActive}
                onChange={(e) => setEActive(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300"
              />
              Status Aktif
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={eDefault}
                onChange={(e) => setEDefault(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300"
              />
              Centang default saat tambah akun baru
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={savingEdit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              {savingEdit ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      )}

      {/* Table */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <th className="py-3 px-4 font-semibold">Program</th>
                <th className="py-3 px-4 font-semibold">Kode</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold">Modul</th>
                <th className="py-3 px-4 font-semibold">Paket Soal</th>
                <th className="py-3 px-4 font-semibold">Peserta Aktif</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {programs.map((p) => {
                const isCore = p.code === "CPNS" || p.code === "PBJP";
                return (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 max-w-md">
                      <div className="flex items-center gap-2 font-semibold text-slate-900">
                        <Layers className="h-3.5 w-3.5 text-blue-700 shrink-0" />
                        <span>{p.name}</span>
                        {p.isDefault && (
                          <span className="rounded-full bg-blue-50 border border-blue-200 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                            Default
                          </span>
                        )}
                      </div>
                      {p.description && (
                        <div className="mt-0.5 text-[11px] text-slate-500 line-clamp-2">
                          {p.description}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-700">
                      {p.code}
                    </td>
                    <td className="py-3 px-4">
                      {p.isActive ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" />
                          Aktif
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          <EyeOff className="h-3 w-3" />
                          Nonaktif
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-700">
                      {p.moduleCount}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-700">
                      {p.simulationCount}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-700">
                      {p.userCount}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEdit(p)}
                          title="Edit Program"
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 hover:text-blue-700 cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        {!isCore && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(p)}
                            title="Hapus Program"
                            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-red-50 hover:text-red-700 hover:border-red-200 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmActionModal
        open={Boolean(deleteTarget)}
        tone="danger"
        title={`Hapus Program ${deleteTarget?.code ?? ""}`}
        description={
          deleteTarget
            ? `Program "${deleteTarget.name}" (${deleteTarget.code}) akan dihapus permanen. Pastikan tidak ada modul atau paket soal yang masih menggunakan program ini.`
            : ""
        }
        confirmLabel="Ya, Hapus Program"
        loading={deleting}
        onCancel={() => !deleting && setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
