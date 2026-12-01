"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, KeyRound, User } from "lucide-react";

interface ProfileFormClientProps {
  initialUsername: string;
  initialName: string;
}

export function ProfileFormClient({
  initialUsername,
  initialName,
}: ProfileFormClientProps) {
  const router = useRouter();

  const [username, setUsername] = useState(initialUsername);
  const [name, setName] = useState(initialName);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  async function handleProfileSubmit(e: FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "profile", username, name }),
      });
      const data = await res.json();
      if (!res.ok) {
        setProfileMsg({
          type: "err",
          text: data.error || "Gagal memperbarui profil.",
        });
      } else {
        setProfileMsg({
          type: "ok",
          text: "Username dan nama berhasil diperbarui.",
        });
        router.refresh();
      }
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(e: FormEvent) {
    e.preventDefault();
    setPasswordMsg(null);
    if (newPassword !== confirmPassword) {
      setPasswordMsg({
        type: "err",
        text: "Konfirmasi password baru tidak cocok.",
      });
      return;
    }

    setSavingPassword(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "password",
          currentPassword,
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPasswordMsg({
          type: "err",
          text: data.error || "Gagal mengubah password.",
        });
      } else {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setPasswordMsg({
          type: "ok",
          text: "Password berhasil diperbarui.",
        });
      }
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Form Edit Username & Nama */}
      <form
        onSubmit={handleProfileSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center gap-2">
          <User className="h-5 w-5 text-blue-700" />
          <h2 className="text-base font-bold text-slate-900">
            Edit Username & Nama
          </h2>
        </div>

        {profileMsg && (
          <div
            className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2 ${
              profileMsg.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {profileMsg.type === "ok" && <CheckCircle2 className="h-4 w-4" />}
            {profileMsg.text}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Username
          </label>
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
          <p className="mt-1 text-[11px] text-slate-400">
            Tanpa spasi. Digunakan untuk login.
          </p>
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
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={savingProfile}
          className="rounded-xl bg-blue-800 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-900 cursor-pointer disabled:opacity-60"
        >
          {savingProfile ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </form>

      {/* Form Ubah Password */}
      <form
        onSubmit={handlePasswordSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-amber-600" />
          <h2 className="text-base font-bold text-slate-900">Ubah Password</h2>
        </div>

        {passwordMsg && (
          <div
            className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2 ${
              passwordMsg.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {passwordMsg.type === "ok" && <CheckCircle2 className="h-4 w-4" />}
            {passwordMsg.text}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Password Lama
          </label>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Masukkan password saat ini"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Password Baru
          </label>
          <input
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimal 6 karakter"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Konfirmasi Password Baru
          </label>
          <input
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Ulangi password baru"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={savingPassword}
          className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer disabled:opacity-60"
        >
          {savingPassword ? "Memperbarui..." : "Ubah Password"}
        </button>
      </form>
    </div>
  );
}
