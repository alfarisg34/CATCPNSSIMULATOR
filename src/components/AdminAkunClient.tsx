"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { CheckCircle2, KeyRound, Loader2, Lock, Pencil, Plus, Search, ShieldCheck, Trash2, UserCheck } from "lucide-react";
import { ConfirmActionModal } from "@/components/ConfirmActionModal";

interface AdminUserRow {
  id: string;
  username: string;
  name: string;
  role: "USER" | "ADMIN";
  createdAt: string;
  hasCpnsAccess?: boolean;
  hasPbjpAccess?: boolean;
  pbjpModuleCount?: number;
  pbjpSimulationCount?: number;
}

export function AdminAkunClient({
  currentUserId,
  initialUsers,
  totalPbjpModules = 0,
  totalPbjpSimulations = 0,
}: {
  currentUserId: string;
  initialUsers: AdminUserRow[];
  totalPbjpModules?: number;
  totalPbjpSimulations?: number;
}) {
  const [users, setUsers] = useState<AdminUserRow[]>(initialUsers);
  const [roleFilter, setRoleFilter] = useState<"ALL" | "USER" | "ADMIN">("ALL");
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );
  const [togglingCpnsId, setTogglingCpnsId] = useState<string | null>(null);
  const [togglingPbjpId, setTogglingPbjpId] = useState<string | null>(null);

  // Create form
  const [showCreate, setShowCreate] = useState(false);
  const [cUsername, setCUsername] = useState("");
  const [cName, setCName] = useState("");
  const [cRole, setCRole] = useState<"USER" | "ADMIN">("USER");
  const [cCpnsAccess, setCCpnsAccess] = useState(true);
  const [cPbjpAccess, setCPbjpAccess] = useState(false);
  const [creating, setCreating] = useState(false);

  const filtered = users.filter((u) => {
    if (roleFilter !== "ALL" && u.role !== roleFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) ||
      u.username.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q)
    );
  });

  const totalAdmin = users.filter((u) => u.role === "ADMIN").length;
  const totalUser = users.filter((u) => u.role === "USER").length;

  const trimmedCUsername = cUsername.trim();
  const isDuplicateUsername =
    trimmedCUsername.length > 0 &&
    users.some(
      (u) => u.username.toLowerCase() === trimmedCUsername.toLowerCase()
    );

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (isDuplicateUsername) {
      setFeedback({
        type: "err",
        text: `Username "${trimmedCUsername}" sudah terdaftar. Gunakan username lain.`,
      });
      return;
    }
    setCreating(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: cUsername,
          name: cName,
          role: cRole,
          grantCpnsAccess: cRole === "USER" && cCpnsAccess,
          grantPbjpAccess: cRole === "USER" && cPbjpAccess,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal menambah akun." });
        return;
      }
      setUsers((prev) => [data.user, ...prev]);
      setCUsername("");
      setCName("");
      setCRole("USER");
      setCCpnsAccess(true);
      setCPbjpAccess(false);
      setShowCreate(false);
      setFeedback({
        type: "ok",
        text: `Akun @${data.user.username} berhasil ditambahkan (password default: catcpnssimulator).`,
      });
    } finally {
      setCreating(false);
    }
  }

  const [confirmAction, setConfirmAction] = useState<{
    type: "reset" | "delete";
    user: AdminUserRow;
  } | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  async function executeConfirmAction() {
    if (!confirmAction) return;
    setConfirmLoading(true);
    setFeedback(null);
    const { type, user: u } = confirmAction;
    try {
      if (type === "reset") {
        const res = await fetch(`/api/admin/users/${u.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "reset_password" }),
        });
        const data = await res.json();
        if (!res.ok) {
          setFeedback({ type: "err", text: data.error || "Gagal mereset password." });
          return;
        }
        setConfirmAction(null);
        setFeedback({
          type: "ok",
          text: `Password akun @${u.username} berhasil direset ke default (catcpnssimulator).`,
        });
      } else {
        const res = await fetch(`/api/admin/users/${u.id}`, { method: "DELETE" });
        const data = await res.json();
        if (!res.ok) {
          setFeedback({ type: "err", text: data.error || "Gagal menghapus akun." });
          return;
        }
        setUsers((prev) => prev.filter((item) => item.id !== u.id));
        setConfirmAction(null);
        setFeedback({ type: "ok", text: `Akun @${u.username} berhasil dihapus.` });
      }
    } finally {
      setConfirmLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Total Akun</div>
          <div className="mt-1 text-2xl font-bold text-slate-900">{users.length}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Peserta (USER)</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">{totalUser}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Administrator</div>
          <div className="mt-1 text-2xl font-bold text-amber-700">{totalAdmin}</div>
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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["ALL", "USER", "ADMIN"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                roleFilter === r
                  ? "bg-blue-800 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {r === "ALL"
                ? `Semua (${users.length})`
                : r === "USER"
                  ? `USER (${totalUser})`
                  : `ADMIN (${totalAdmin})`}
            </button>
          ))}
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama atau username..."
              className="rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-900 cursor-pointer self-start md:self-auto"
        >
          <Plus className="h-4 w-4" />
          {showCreate ? "Tutup Form" : "Tambah Akun"}
        </button>
      </div>

      {/* Create Form */}
      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-blue-200 bg-white p-6 shadow-xs space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900">Tambah Akun Baru</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Username
              </label>
              <input
                type="text"
                required
                value={cUsername}
                onChange={(e) => setCUsername(e.target.value)}
                placeholder="misal: budi2026"
                className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none ${
                  isDuplicateUsername
                    ? "border-red-400 focus:border-red-500"
                    : "border-slate-200 focus:border-blue-600"
                }`}
              />
              {isDuplicateUsername && (
                <p className="mt-1 text-[11px] font-semibold text-red-600">
                  Username &ldquo;{trimmedCUsername}&rdquo; sudah digunakan.
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Tampilan
              </label>
              <input
                type="text"
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                placeholder="Nama lengkap"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Peran
              </label>
              <select
                value={cRole}
                onChange={(e) => setCRole(e.target.value as "USER" | "ADMIN")}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              >
                <option value="USER">USER (Peserta)</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>
          </div>
          {cRole === "USER" && (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700">
                Program yang Dapat Diakses (Multiple Choice)
              </div>
              <div className="flex flex-wrap gap-2.5">
                <label
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer transition ${
                    cCpnsAccess
                      ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-slate-50 text-slate-600"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={cCpnsAccess}
                    onChange={(e) => setCCpnsAccess(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-700"
                  />
                  <span>Program CPNS (SKD: TWK, TIU, TKP)</span>
                </label>
                {(totalPbjpModules > 0 || totalPbjpSimulations > 0) && (
                  <label
                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer transition ${
                      cPbjpAccess
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={cPbjpAccess}
                      onChange={(e) => setCPbjpAccess(e.target.checked)}
                      className="h-3.5 w-3.5 rounded border-slate-300 text-blue-700"
                    />
                    <span>
                      Program PBJP Level-1 ({totalPbjpModules} modul &amp;{" "}
                      {totalPbjpSimulations} paket soal)
                    </span>
                  </label>
                )}
              </div>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-500">
              Password awal akun baru otomatis diset ke{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700">
                catcpnssimulator
              </code>
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={creating || isDuplicateUsername}
                className="rounded-xl bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
              >
                {creating ? "Menyimpan..." : "Simpan Akun"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Users Table */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <th className="py-3 px-4 font-semibold">Nama Tampilan</th>
                <th className="py-3 px-4 font-semibold">Username</th>
                <th className="py-3 px-4 font-semibold">Peran</th>
                <th className="py-3 px-4 font-semibold">Akses Program</th>
                <th className="py-3 px-4 font-semibold">Terdaftar</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-semibold text-slate-900">
                    {u.name}
                    {u.id === currentUserId && (
                      <span className="ml-2 rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-800">
                        Anda
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-slate-600 font-mono">@{u.username}</td>
                  <td className="py-3 px-4">
                    {u.role === "ADMIN" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        <ShieldCheck className="h-3 w-3" />
                        ADMIN
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                        <UserCheck className="h-3 w-3" />
                        USER
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {u.role === "ADMIN" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        Semua Program
                      </span>
                    ) : (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          disabled={togglingCpnsId === u.id}
                          onClick={async () => {
                            const currentCpns = u.hasCpnsAccess ?? true;
                            const nextEnabled = !currentCpns;
                            setTogglingCpnsId(u.id);
                            setFeedback(null);
                            try {
                              const res = await fetch(`/api/admin/users/${u.id}`, {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  action: "set_cpns_access",
                                  enabled: nextEnabled,
                                }),
                              });
                              const json = await res.json();
                              if (!res.ok) {
                                setFeedback({
                                  type: "err",
                                  text: json.error || "Gagal memperbarui akses CPNS.",
                                });
                                return;
                              }
                              setUsers((prev) =>
                                prev.map((row) =>
                                  row.id === u.id
                                    ? { ...row, hasCpnsAccess: json.hasCpnsAccess }
                                    : row
                                )
                              );
                              setFeedback({
                                type: "ok",
                                text: nextEnabled
                                  ? `Akses Program CPNS untuk @${u.username} diaktifkan.`
                                  : `Akses Program CPNS untuk @${u.username} dinonaktifkan.`,
                              });
                            } finally {
                              setTogglingCpnsId(null);
                            }
                          }}
                          title="Klik untuk mengaktifkan/menonaktifkan akses modul & paket soal CPNS"
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold transition cursor-pointer disabled:opacity-50 ${
                            (u.hasCpnsAccess ?? true)
                              ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                              : "border-slate-200 bg-white text-slate-500 hover:border-slate-400 hover:text-slate-800"
                          }`}
                        >
                          {togglingCpnsId === u.id ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (u.hasCpnsAccess ?? true) ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <Lock className="h-3 w-3" />
                          )}
                          CPNS: {(u.hasCpnsAccess ?? true) ? "Aktif" : "Nonaktif"}
                        </button>
                        <button
                          type="button"
                          disabled={togglingPbjpId === u.id}
                          onClick={async () => {
                            const nextEnabled = !u.hasPbjpAccess;
                            setTogglingPbjpId(u.id);
                            setFeedback(null);
                            try {
                              const res = await fetch(`/api/admin/users/${u.id}`, {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  action: "set_pbjp_access",
                                  enabled: nextEnabled,
                                }),
                              });
                              const json = await res.json();
                              if (!res.ok) {
                                setFeedback({
                                  type: "err",
                                  text: json.error || "Gagal memperbarui akses PBJP.",
                                });
                                return;
                              }
                              setUsers((prev) =>
                                prev.map((row) =>
                                  row.id === u.id
                                    ? {
                                        ...row,
                                        hasPbjpAccess: json.hasPbjpAccess,
                                        pbjpModuleCount: json.pbjpModuleCount,
                                        pbjpSimulationCount: json.pbjpSimulationCount,
                                      }
                                    : row
                                )
                              );
                              setFeedback({
                                type: "ok",
                                text: nextEnabled
                                  ? `Akses Program PBJP untuk @${u.username} diaktifkan (${json.pbjpModuleCount} modul & ${json.pbjpSimulationCount} paket soal).`
                                  : `Akses Program PBJP untuk @${u.username} dinonaktifkan (hanya CPNS).`,
                              });
                            } finally {
                              setTogglingPbjpId(null);
                            }
                          }}
                          title="Klik untuk mengaktifkan/menonaktifkan akses modul & paket soal PBJP"
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold transition cursor-pointer disabled:opacity-50 ${
                            u.hasPbjpAccess
                              ? "border-slate-900 bg-slate-900 text-white hover:bg-slate-800"
                              : "border-slate-200 bg-white text-slate-500 hover:border-slate-400 hover:text-slate-800"
                          }`}
                        >
                          {togglingPbjpId === u.id ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : u.hasPbjpAccess ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <Lock className="h-3 w-3" />
                          )}
                          PBJP: {u.hasPbjpAccess ? "Aktif" : "Nonaktif"}
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4 text-slate-500">
                    {new Date(u.createdAt).toLocaleDateString("id-ID", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={u.id === currentUserId}
                        onClick={() => setConfirmAction({ type: "reset", user: u })}
                        title="Reset Password ke Default"
                        aria-label={`Reset password ${u.username}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-amber-700 hover:border-amber-300 hover:bg-amber-50 disabled:opacity-40 cursor-pointer transition"
                      >
                        <KeyRound className="h-3.5 w-3.5" />
                      </button>
                      <Link
                        href={`/admin/akun/${u.id}`}
                        title="Edit Akun"
                        aria-label={`Edit ${u.username}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        disabled={u.id === currentUserId}
                        onClick={() => setConfirmAction({ type: "delete", user: u })}
                        title="Hapus Akun"
                        aria-label={`Hapus ${u.username}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-red-600 hover:border-red-300 hover:bg-red-50 disabled:opacity-40 cursor-pointer transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    Tidak ada akun yang cocok dengan pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmActionModal
        open={Boolean(confirmAction)}
        tone={confirmAction?.type === "reset" ? "warning" : "danger"}
        title={
          confirmAction?.type === "reset"
            ? `Reset Password @${confirmAction.user.username}`
            : `Hapus Akun @${confirmAction?.user.username ?? ""}`
        }
        description={
          confirmAction?.type === "reset"
            ? `Password akun "${confirmAction.user.name}" (@${confirmAction.user.username}) akan diubah kembali menjadi password default: catcpnssimulator.`
            : `Akun "${confirmAction?.user.name}" (@${confirmAction?.user.username}) beserta seluruh riwayat ujian dan progres materinya akan dihapus permanen.`
        }
        confirmLabel={
          confirmAction?.type === "reset" ? "Ya, Reset Password" : "Ya, Hapus Akun"
        }
        requireText={confirmAction?.user.username}
        loading={confirmLoading}
        onCancel={() => !confirmLoading && setConfirmAction(null)}
        onConfirm={executeConfirmAction}
      />
    </div>
  );
}
