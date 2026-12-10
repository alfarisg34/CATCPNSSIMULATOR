"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowLeft, KeyRound, Save } from "lucide-react";
import { ConfirmActionModal } from "@/components/ConfirmActionModal";

interface EditUserData {
  id: string;
  username: string;
  name: string;
  role: "USER" | "ADMIN";
  hasCpnsAccess: boolean;
  hasPbjpAccess: boolean;
  activeProgramCodes?: string[];
}

export function AdminAkunEditClient({
  user,
  programOptions = [
    { code: "CPNS", name: "Program CPNS (SKD: TWK, TIU, TKP)" },
    { code: "PBJP", name: "Program PBJP Level-1" },
  ],
  isSelf,
}: {
  user: EditUserData;
  programOptions?: Array<{ code: string; name: string }>;
  isSelf: boolean;
}) {
  const router = useRouter();
  const [username, setUsername] = useState(user.username);
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState<"USER" | "ADMIN">(user.role);
  const initialCodes =
    user.activeProgramCodes ??
    [
      ...(user.hasCpnsAccess ? ["CPNS"] : []),
      ...(user.hasPbjpAccess ? ["PBJP"] : []),
    ];
  const [programCodes, setProgramCodes] = useState<string[]>(initialCodes);
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          name,
          role,
          grantedProgramCodes:
            role === "ADMIN" ? programOptions.map((p) => p.code) : programCodes,
          hasCpnsAccess:
            role === "ADMIN" ? true : programCodes.includes("CPNS"),
          hasPbjpAccess:
            role === "ADMIN" ? true : programCodes.includes("PBJP"),
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal memperbarui akun." });
        return;
      }
      setPassword("");
      setFeedback({ type: "ok", text: "Perubahan akun berhasil disimpan." });
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <Link
        href="/admin/akun"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke Daftar Akun
      </Link>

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

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Username
          </label>
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Nama Tampilan
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Peran
          </label>
          <select
            value={role}
            disabled={isSelf}
            onChange={(e) => setRole(e.target.value as "USER" | "ADMIN")}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none disabled:bg-slate-100"
          >
            <option value="USER">USER (Peserta)</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Program yang Dapat Diakses (Multiple Choice)
          </label>
          {role === "ADMIN" ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
              Akun dengan peran <strong>ADMIN</strong> otomatis memiliki akses ke
              semua program (CPNS &amp; PBJP).
            </div>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {programOptions.map((prog) => {
                const checked = programCodes.includes(prog.code);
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
                          setProgramCodes((prev) =>
                            prev.includes(prog.code) ? prev : [...prev, prog.code]
                          );
                        } else {
                          setProgramCodes((prev) =>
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
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Password Baru (kosongkan jika tidak diubah)
          </label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password baru..."
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          {!isSelf ? (
            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 cursor-pointer"
            >
              <KeyRound className="h-3.5 w-3.5" />
              Reset ke Password Default
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Link
              href="/admin/akun"
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </div>
      </form>

      <ConfirmActionModal
        open={showResetModal}
        tone="warning"
        title={`Reset Password @${username}`}
        description={`Password akun "${name}" (@${username}) akan direset menjadi password default: catcpnssimulator.`}
        confirmLabel="Ya, Reset Password"
        requireText={user.username}
        loading={resetting}
        onCancel={() => !resetting && setShowResetModal(false)}
        onConfirm={async () => {
          setResetting(true);
          setFeedback(null);
          try {
            const res = await fetch(`/api/admin/users/${user.id}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "reset_password" }),
            });
            const data = await res.json();
            if (!res.ok) {
              setFeedback({
                type: "err",
                text: data.error || "Gagal mereset password.",
              });
              return;
            }
            setShowResetModal(false);
            setFeedback({
              type: "ok",
              text: `Password akun @${username} berhasil direset ke default (catcpnssimulator).`,
            });
          } finally {
            setResetting(false);
          }
        }}
      />
    </div>
  );
}
