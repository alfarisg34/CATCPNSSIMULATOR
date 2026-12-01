"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Award, BookOpen, CheckCircle2, Lock, User } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login gagal. Periksa username dan password.");
        setLoading(false);
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan jaringan. Silakan coba lagi.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
      {/* Left Hero Panel */}
      <div className="lg:w-1/2 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-100 backdrop-blur">
            <Award className="h-4 w-4 text-amber-300" />
            PERSIAPAN SELEKSI CPNS 2026
          </div>
          <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Portal Simulasi CAT & Materi SKD CPNS 2026
          </h1>
          <p className="mt-4 text-blue-100 text-base leading-relaxed max-w-xl">
            Berlatih mengerjakan soal Seleksi Kompetensi Dasar (TWK, TIU, TKP)
            dengan sistem Computer Assisted Test (CAT) sesuai standar resmi BKN
            dan aturan Passing Grade KepmenPANRB terbaru.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm">
                  Modul Materi Lengkap + Contoh Soal Interaktif
                </div>
                <div className="text-xs text-blue-200">
                  Mencakup seluruh kisi-kisi TWK, TIU, dan TKP (SKB Coming Soon).
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm">
                  Simulasi CAT Autentik dengan Timer & Penanda Ragu-Ragu
                </div>
                <div className="text-xs text-blue-200">
                  Navigasi nomor soal, tombol hapus pilihan radio button, dan
                  auto-save jawaban.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm">
                  Skoring Otomatis & Cek Ambang Batas (Passing Grade)
                </div>
                <div className="text-xs text-blue-200">
                  TWK ≥ 65, TIU ≥ 80, TKP ≥ 166 beserta pembahasan lengkap tiap
                  soal.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex items-center gap-3 text-xs text-blue-200">
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>
            Disusun mengacu pada kisi-kisi SKD CPNS & sistem penilaian resmi
            CAT BKN.
          </span>
        </div>
      </div>

      {/* Right Login Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-800 text-white font-bold text-lg shadow-sm">
              CAT
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              Masuk ke Akun Peserta
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Silakan login untuk mengakses modul materi & simulasi tes CAT
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="username"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="username"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-800 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Memverifikasi..." : "Masuk Sekarang"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
