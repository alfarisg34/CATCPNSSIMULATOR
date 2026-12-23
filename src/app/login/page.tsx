"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Lock,
  MessageCircle,
  ShieldAlert,
  User,
} from "lucide-react";

const WA_ADMIN_HREF =
  "https://wa.me/6282288128811?text=" +
  encodeURIComponent("Halo min, Saya ingin nanya nanya soal CAT CPNS 2026.");

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sessionNotice, setSessionNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const [remainingAttempts, setRemainingAttempts] = useState<number | null>(
    null
  );
  const [maxAttempts, setMaxAttempts] = useState(5);
  const [lockedUntilMs, setLockedUntilMs] = useState<number | null>(null);
  const [countdownSec, setCountdownSec] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("reason") === "session_replaced") {
      setSessionNotice(
        "Sesi Anda berakhir karena akun ini baru saja login di perangkat atau browser lain. Satu akun hanya dapat digunakan oleh 1 sesi aktif."
      );
    }

    // Cek status kunci brute-force saat halaman dibuka/di-refresh
    fetch("/api/auth/login", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (typeof data.maxAttempts === "number") {
          setMaxAttempts(data.maxAttempts);
        }
        if (data.isLocked && typeof data.lockedUntilMs === "number") {
          setLockedUntilMs(data.lockedUntilMs);
          setRemainingAttempts(0);
          setError(
            `Terlalu banyak percobaan login gagal (${data.maxAttempts ?? 5}/${data.maxAttempts ?? 5}). Akses login dikunci sementara.`
          );
        } else if (
          typeof data.remainingAttempts === "number" &&
          data.remainingAttempts < (data.maxAttempts ?? 5)
        ) {
          setRemainingAttempts(data.remainingAttempts);
        }
      })
      .catch(() => {
        // ignore network hiccup on initial check
      });
  }, []);

  useEffect(() => {
    if (!lockedUntilMs) {
      setCountdownSec(0);
      return;
    }

    function updateCountdown() {
      const diff = Math.ceil((lockedUntilMs! - Date.now()) / 1000);
      if (diff <= 0) {
        setLockedUntilMs(null);
        setCountdownSec(0);
        setRemainingAttempts(maxAttempts);
        setError("");
      } else {
        setCountdownSec(diff);
      }
    }

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, [lockedUntilMs, maxAttempts]);

  const isLocked = lockedUntilMs !== null && countdownSec > 0;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isLocked) return;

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
        if (typeof data.maxAttempts === "number") {
          setMaxAttempts(data.maxAttempts);
        }
        if (typeof data.remainingAttempts === "number") {
          setRemainingAttempts(data.remainingAttempts);
        }
        if (res.status === 429 && typeof data.lockedUntilMs === "number") {
          setLockedUntilMs(data.lockedUntilMs);
          setRemainingAttempts(0);
        }
        setLoading(false);
        return;
      }
      router.push("/dashboard");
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
            <img
              src="/logo.png"
              alt="Logo CAT CPNS 2026"
              className="mx-auto h-12 w-12 rounded-xl object-cover shadow-sm"
            />
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              Masuk ke Akun Peserta
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Silakan login untuk mengakses modul materi & simulasi tes CAT
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {sessionNotice && !error && !isLocked && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800">
                {sessionNotice}
              </div>
            )}

            {isLocked ? (
              <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-800 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <ShieldAlert className="h-4 w-4 shrink-0 text-red-600" />
                  Akses Login Dikunci Sementara
                </div>
                <p className="text-xs leading-relaxed">
                  Terlalu banyak percobaan login gagal ({maxAttempts}/{maxAttempts}). Demi keamanan akun dari serangan brute force, silakan tunggu{" "}
                  <span className="font-mono font-bold text-red-900">
                    {formatCountdown(countdownSec)}
                  </span>{" "}
                  sebelum mencoba kembali.
                </p>
              </div>
            ) : (
              error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 space-y-1">
                  <p className="font-medium">{error}</p>
                  {remainingAttempts !== null &&
                    remainingAttempts > 0 &&
                    remainingAttempts < maxAttempts && (
                      <p className="text-xs font-semibold text-red-600">
                        Batas percobaan tersisa: {remainingAttempts} dari{" "}
                        {maxAttempts} kali sebelum akun dikunci 15 menit.
                      </p>
                    )}
                </div>
              )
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
                  disabled={isLocked}
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-100 disabled:text-slate-500"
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
                  disabled={isLocked}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-100 disabled:text-slate-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || isLocked}
              className="w-full rounded-xl bg-blue-800 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLocked
                ? `Terkunci (${formatCountdown(countdownSec)})`
                : loading
                  ? "Memverifikasi..."
                  : "Masuk Sekarang"}
            </button>

            <div className="pt-2 border-t border-slate-100 text-center">
              <a
                href={WA_ADMIN_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                Anda belum memiliki akun? Hubungi Admin (082288128811)
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
