"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { Check, CheckCircle2, Copy, KeyRound, Loader2, Lock, MoreVertical, Pencil, Plus, Save, Search, ShieldCheck, Trash2, UserCheck, X } from "lucide-react";
import { ConfirmActionModal } from "@/components/ConfirmActionModal";

interface AdminUserRow {
  id: string;
  username: string;
  name: string;
  role: "USER" | "ADMIN";
  createdAt: string;
  hasCpnsAccess?: boolean;
  hasPbjpAccess?: boolean;
  activeProgramCodes?: string[];
  pbjpModuleCount?: number;
  pbjpSimulationCount?: number;
}

interface ProgramOption {
  code: string;
  name: string;
  isDefault: boolean;
}

export function AdminAkunClient({
  currentUserId,
  initialUsers,
  programOptions = [
    { code: "CPNS", name: "Program CPNS (SKD: TWK, TIU, TKP)", isDefault: true },
    { code: "PBJP", name: "Program PBJP Level-1", isDefault: false },
  ],
}: {
  currentUserId: string;
  initialUsers: AdminUserRow[];
  programOptions?: ProgramOption[];
  totalPbjpModules?: number;
  totalPbjpSimulations?: number;
}) {
  const [users, setUsers] = useState<AdminUserRow[]>(initialUsers);
  const [roleFilter, setRoleFilter] = useState<"ALL" | "USER" | "ADMIN">("ALL");
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );
  const defaultCodes = programOptions.filter((p) => p.isDefault).map((p) => p.code);

  // Create form
  const [showCreate, setShowCreate] = useState(false);
  const [cUsername, setCUsername] = useState("");
  const [cName, setCName] = useState("");
  const [cRole, setCRole] = useState<"USER" | "ADMIN">("USER");
  const [cProgramCodes, setCProgramCodes] = useState<string[]>(
    defaultCodes.length > 0 ? defaultCodes : ["CPNS"]
  );
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  function closeCreateModal() {
    if (creating) return;
    setCreateError("");
    setShowCreate(false);
  }

  useEffect(() => {
    if (!showCreate) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !creating) {
        setCreateError("");
        setShowCreate(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showCreate, creating]);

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
      setCreateError(
        `Username "${trimmedCUsername}" sudah terdaftar. Gunakan username lain.`
      );
      return;
    }
    setCreating(true);
    setCreateError("");
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: cUsername,
          name: cName,
          role: cRole,
          grantedProgramCodes: cRole === "USER" ? cProgramCodes : programOptions.map((p) => p.code),
          grantCpnsAccess: cRole === "USER" && cProgramCodes.includes("CPNS"),
          grantPbjpAccess: cRole === "USER" && cProgramCodes.includes("PBJP"),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCreateError(data.error || "Gagal menambah akun.");
        return;
      }
      setUsers((prev) => [data.user, ...prev]);
      setCUsername("");
      setCName("");
      setCRole("USER");
      setCProgramCodes(defaultCodes.length > 0 ? defaultCodes : ["CPNS"]);
      setCreateError("");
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
  const [openMenu, setOpenMenu] = useState<{
    user: AdminUserRow;
    top: number;
    left: number;
    openUp: boolean;
  } | null>(null);
  const [copiedUserId, setCopiedUserId] = useState<string | null>(null);

  useEffect(() => {
    if (!openMenu) return;
    function close() {
      setOpenMenu(null);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    window.addEventListener("mousedown", close);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", close, true);
    return () => {
      window.removeEventListener("mousedown", close);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", close, true);
    };
  }, [openMenu]);

  async function handleCopyCredentials(u: AdminUserRow) {
    const text = `https://catcpnssimulator.vercel.app/\nUsername : ${u.username}\nPassword : catcpnssimulator`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedUserId(u.id);
    setOpenMenu(null);
    setFeedback({
      type: "ok",
      text: `Info login @${u.username} berhasil disalin ke clipboard.`,
    });
    setTimeout(() => {
      setCopiedUserId((prev) => (prev === u.id ? null : prev));
    }, 2000);
  }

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
          onClick={() => {
            setCreateError("");
            setShowCreate(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-900 cursor-pointer self-start md:self-auto"
        >
          <Plus className="h-4 w-4" />
          Tambah Akun
        </button>
      </div>

      {/* Create Form Modal */}
      {showCreate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-create-account-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCreateModal();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
        >
          <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-4">
              <div className="min-w-0">
                <h2
                  id="modal-create-account-title"
                  className="text-base font-bold text-slate-900 truncate"
                >
                  Tambah Akun Baru
                </h2>
                <p className="text-xs text-slate-500 truncate">
                  Password awal akun baru otomatis diset ke{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700">
                    catcpnssimulator
                  </code>
                </p>
              </div>
              <button
                type="button"
                onClick={closeCreateModal}
                disabled={creating}
                aria-label="Tutup modal tambah akun"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    required
                    autoFocus
                    value={cUsername}
                    onChange={(e) => setCUsername(e.target.value)}
                    placeholder="misal: budi2026"
                    className={`w-full rounded-xl border bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none ${
                      isDuplicateUsername
                        ? "border-red-400 focus:border-red-500"
                        : "border-slate-200 focus:border-blue-500"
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
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Peran
                </label>
                <select
                  value={cRole}
                  onChange={(e) => setCRole(e.target.value as "USER" | "ADMIN")}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                >
                  <option value="USER">USER (Peserta)</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>

              {cRole === "USER" && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-700">
                    Program yang Dapat Diakses (Multiple Choice)
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {programOptions.map((prog) => {
                      const checked = cProgramCodes.includes(prog.code);
                      return (
                        <label
                          key={prog.code}
                          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer transition ${
                            checked
                              ? prog.code === "CPNS"
                                ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                                : "border-slate-900 bg-slate-900 text-white"
                              : "border-slate-200 bg-slate-50 text-slate-600"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setCProgramCodes((prev) =>
                                  prev.includes(prog.code) ? prev : [...prev, prog.code]
                                );
                              } else {
                                setCProgramCodes((prev) =>
                                  prev.filter((c) => c !== prog.code)
                                );
                              }
                            }}
                            className="h-3.5 w-3.5 rounded border-slate-300 text-blue-700"
                          />
                          <span>{prog.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {createError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                  {createError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  disabled={creating}
                  onClick={closeCreateModal}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={creating || isDuplicateUsername}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-5 py-2 text-xs font-bold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
                >
                  {creating ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      Simpan Akun
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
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
                        {(() => {
                          const codes =
                            u.activeProgramCodes ??
                            [
                              ...(u.hasCpnsAccess ?? true ? ["CPNS"] : []),
                              ...(u.hasPbjpAccess ? ["PBJP"] : []),
                            ];
                          if (codes.length === 0) {
                            return (
                              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-medium text-slate-400">
                                <Lock className="h-3 w-3" />
                                Tidak ada program aktif
                              </span>
                            );
                          }
                          return codes.map((code) => (
                            <span
                              key={code}
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                                code === "CPNS"
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                  : code === "PBJP"
                                    ? "border-slate-900 bg-slate-900 text-white"
                                    : "border-blue-200 bg-blue-50 text-blue-800"
                              }`}
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              {code}: Aktif
                            </span>
                          ));
                        })()}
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
                      <button
                        type="button"
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          if (openMenu?.user.id === u.id) {
                            setOpenMenu(null);
                            return;
                          }
                          const rect = e.currentTarget.getBoundingClientRect();
                          const menuWidth = 208;
                          const openUp = window.innerHeight - rect.bottom < 120;
                          setOpenMenu({
                            user: u,
                            top: openUp ? rect.top - 6 : rect.bottom + 6,
                            left: Math.max(8, rect.right - menuWidth),
                            openUp,
                          });
                        }}
                        title="Aksi Lainnya"
                        aria-label={`Menu aksi lainnya ${u.username}`}
                        aria-expanded={openMenu?.user.id === u.id}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100 cursor-pointer transition"
                      >
                        <MoreVertical className="h-3.5 w-3.5" />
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

      {openMenu && (
        <div
          onMouseDown={(e) => e.stopPropagation()}
          style={{
            position: "fixed",
            top: openMenu.top,
            left: openMenu.left,
            width: 208,
            transform: openMenu.openUp ? "translateY(-100%)" : undefined,
          }}
          className="z-50 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg text-xs"
        >
          <button
            type="button"
            onClick={() => handleCopyCredentials(openMenu.user)}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left font-medium text-slate-700 hover:bg-slate-50 cursor-pointer transition"
          >
            {copiedUserId === openMenu.user.id ? (
              <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-blue-700 shrink-0" />
            )}
            <span>Salin Info Login</span>
          </button>
          <button
            type="button"
            disabled={openMenu.user.id === currentUserId}
            onClick={() => {
              const targetUser = openMenu.user;
              setOpenMenu(null);
              setConfirmAction({ type: "reset", user: targetUser });
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left font-medium text-amber-700 hover:bg-amber-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
          >
            <KeyRound className="h-3.5 w-3.5 shrink-0" />
            <span>Reset Password</span>
          </button>
        </div>
      )}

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
