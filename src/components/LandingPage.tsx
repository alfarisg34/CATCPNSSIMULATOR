"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  HelpCircle,
  LogIn,
  MessageCircle,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

export interface LandingPageProps {
  isAuthenticated: boolean;
  isAdmin: boolean;
  stats: {
    moduleCount: number;
    simulationCount: number;
    bankCount: number;
  };
}

const WHATSAPP_NUMBER = "6282288128811";
const WHATSAPP_DISPLAY = "082288128811";
const WHATSAPP_MESSAGE =
  "Halo min, Saya ingin nanya nanya soal CAT CPNS 2026.";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

const NAV_ITEMS = [
  { id: "kurikulum", label: "Kurikulum SKD" },
  { id: "fitur", label: "Fitur Unggulan" },
  { id: "alur", label: "Cara Belajar" },
  { id: "paket", label: "Paket Simulasi" },
  { id: "uji-coba", label: "Uji Coba" },
  { id: "faq", label: "FAQ" },
] as const;

type NavSectionId = (typeof NAV_ITEMS)[number]["id"];

export function LandingPage({
  isAuthenticated,
  isAdmin,
  stats,
}: LandingPageProps) {
  const dashboardHref = isAdmin ? "/admin/akun" : "/dashboard";
  const formattedBank = stats.bankCount.toLocaleString("id-ID");

  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);
  const manualTargetRef = useRef<{ id: NavSectionId; untilMs: number } | null>(null);

  useEffect(() => {
    let rafId = 0;

    function detectActiveSection() {
      const manual = manualTargetRef.current;
      if (manual && Date.now() < manual.untilMs) {
        const targetEl = document.getElementById(manual.id);
        const rect = targetEl?.getBoundingClientRect();
        if (rect && rect.top <= 160 && rect.bottom > 100) {
          manualTargetRef.current = null;
        } else {
          return;
        }
      }

      const triggerY = 160;
      let nextActive: NavSectionId | null = null;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > 100) {
          nextActive = item.id;
        }
      }
      setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
    }

    function onScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        detectActiveSection();
      });
    }

    // Sinkronkan bila URL dibuka dengan hash
    const initialHash = window.location.hash.replace(/^#/, "");
    if (NAV_ITEMS.some((i) => i.id === initialHash)) {
      setActiveSection(initialHash as NavSectionId);
    } else {
      detectActiveSection();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  function handleSectionScroll(
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId
  ) {
    e.preventDefault();
    setActiveSection(sectionId);
    manualTargetRef.current = { id: sectionId, untilMs: Date.now() + 900 };
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  }

  function handleLogoClick(e: MouseEvent<HTMLAnchorElement>) {
    if (window.location.pathname === "/") {
      e.preventDefault();
      manualTargetRef.current = null;
      setActiveSection(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Sticky Public Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16">
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 shrink-0"
          >
            <img
              src="/logo.png"
              alt="Logo CAT CPNS 2026"
              className="h-9 w-9 rounded-lg object-cover shadow-xs"
            />
            <div className="leading-tight">
              <div className="text-sm font-extrabold text-slate-900">
                CAT CPNS 2026
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Simulasi &amp; Materi SKD Resmi
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1.5 text-xs font-semibold">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => handleSectionScroll(e, item.id)}
                  className={`rounded-lg px-3 py-1.5 transition-all cursor-pointer ${
                    isActive
                      ? "bg-blue-50 text-blue-800 font-bold ring-1 ring-blue-200/80"
                      : "text-slate-600 hover:text-blue-800 hover:bg-slate-100/70"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Hubungi Admin
            </a>
            <Link
              href={isAuthenticated ? dashboardHref : "/login"}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-900 transition-colors"
            >
              <LogIn className="h-3.5 w-3.5" />
              {isAuthenticated ? "Buka Dashboard" : "Masuk Akun"}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-blue-50/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-800">
                  <Award className="h-4 w-4 text-blue-700" />
                  MENGACU KEPMENPANRB NO. 674 TAHUN 2026
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-900 leading-[1.13]">
                  Taklukkan SKD CPNS 2026 dengan{" "}
                  <span className="text-blue-800">
                    Materi PDF Terstruktur
                  </span>{" "}
                  &amp; Simulasi CAT Standar BKN
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  Persiapan lengkap TWK, TIU, dan TKP dalam satu platform:
                  pelajari modul PDF per sub-bab, kuasai pola soal terbaru
                  2024–2026, uji kecepatan di simulasi CAT fokus maupun tryout
                  110 soal, hingga pantau kelulusan Passing Grade otomatis.
                </p>

                {/* Primary & WhatsApp CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-0.5">
                  <Link
                    href={isAuthenticated ? dashboardHref : "/login"}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-blue-800 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-blue-900 transition-colors shrink-0"
                  >
                    <LogIn className="h-4 w-4 shrink-0" />
                    {isAuthenticated ? "Masuk ke Dashboard" : "Masuk & Mulai Simulasi"}
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>

                  <a
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>
                      Anda belum memiliki akun? Hubungi Admin ({WHATSAPP_DISPLAY})
                    </span>
                  </a>
                </div>

                {/* Live Verified CPNS Metrics */}
                <div className="grid grid-cols-3 gap-3 pt-2 max-w-xl">
                  <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
                    <div className="text-xl sm:text-2xl font-extrabold text-blue-800 tabular-nums">
                      {stats.moduleCount}
                    </div>
                    <div className="mt-0.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                      Modul Belajar SKD
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
                    <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums">
                      {stats.simulationCount}
                    </div>
                    <div className="mt-0.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                      Paket Simulasi CAT
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
                    <div className="text-xl sm:text-2xl font-extrabold text-emerald-700 tabular-nums">
                      {formattedBank}+
                    </div>
                    <div className="mt-0.5 text-[11px] sm:text-xs font-semibold text-slate-600">
                      Bank Soal Terkurasi
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Mockup Preview of CAT Interface */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-lg space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="whitespace-nowrap shrink-0 rounded-md bg-blue-100 px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-blue-800">
                        TIU • NO. 42 / 110
                      </span>
                      <span className="whitespace-nowrap shrink-0 rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-amber-800 inline-flex items-center gap-1">
                        <Flag className="h-3 w-3 shrink-0" /> Ragu-ragu
                      </span>
                    </div>
                    <div className="whitespace-nowrap shrink-0 ml-auto inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 sm:px-3 py-1 font-mono text-[11px] sm:text-xs font-bold text-white">
                      <Clock className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      01:28:45
                    </div>
                  </div>

                  {/* Mini Table Sample Question Preview */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                      Perhatikan tabel barisan aritmatika di bawah ini. Selisih
                      suku ke-73 dan suku ke-79 barisan tersebut adalah ....
                    </p>
                    <div className="overflow-hidden rounded-xl border border-slate-200 max-w-[230px]">
                      <table className="w-full text-center text-xs">
                        <thead>
                          <tr className="bg-blue-900 text-white font-bold">
                            <th className="py-1.5 px-3 border-r border-blue-800">
                              Suku ke-
                            </th>
                            <th className="py-1.5 px-3">Nilai</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 font-semibold text-slate-700">
                          <tr className="bg-white">
                            <td className="py-1 border-r border-slate-200">2</td>
                            <td className="py-1">19</td>
                          </tr>
                          <tr className="bg-slate-50">
                            <td className="py-1 border-r border-slate-200">5</td>
                            <td className="py-1">34</td>
                          </tr>
                          <tr className="bg-white">
                            <td className="py-1 border-r border-slate-200">8</td>
                            <td className="py-1">49</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="grid grid-cols-5 gap-1.5 text-[11px] sm:text-xs font-semibold">
                      {[
                        { k: "A", v: "24", active: false },
                        { k: "B", v: "30", active: true },
                        { k: "C", v: "27", active: false },
                        { k: "D", v: "33", active: false },
                        { k: "E", v: "36", active: false },
                      ].map((opt) => (
                        <div
                          key={opt.k}
                          className={`whitespace-nowrap rounded-lg border px-1 sm:px-2 py-1.5 text-center ${
                            opt.active
                              ? "border-blue-600 bg-blue-50 text-blue-800 font-bold"
                              : "border-slate-200 bg-slate-50 text-slate-600"
                          }`}
                        >
                          {opt.k}. {opt.v}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Passing Grade Indicator Footer */}
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900 leading-snug">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Evaluasi Passing Grade 5 Jalur Otomatis</span>
                    </div>
                    <span className="whitespace-nowrap shrink-0 rounded-full bg-emerald-600 px-2.5 py-1 text-[10px] font-bold text-white leading-none">
                      SKD BKN
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Kurikulum SKD Section */}
        <section
          id="kurikulum"
          className="scroll-mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-8"
        >
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Kurikulum Terstruktur 3 Tingkat
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Cakupan Lengkap Materi &amp; Soal SKD CPNS 2026
            </h2>
            <p className="text-sm text-slate-600">
              Disusun berjenjang dari Bab, Sub-Bab, hingga Sub-Sub-Bab lengkap
              dengan materi PDF, contoh soal pembahasan, serta paket CAT fokus per
              Bab.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* TWK */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-extrabold text-red-700">
                  TWK
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  30 Soal • PG Umum 65
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Tes Wawasan Kebangsaan
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mencakup 12 Bab lengkap dengan penanda <em>Empat Konsensus</em>,{" "}
                <em>Kisi-Kisi Inti 2026</em>, dan <em>Pengayaan</em>:
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                  <span>Pancasila, UUD 1945 &amp; Konstitusi, NKRI, Bhinneka Tunggal Ika</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                  <span>Nasionalisme, Integritas Nasional, Bela Negara, Bahasa Indonesia</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                  <span>Demokrasi Indonesia, HAM, Geopolitik, &amp; Peristiwa Sejarah</span>
                </li>
              </ul>
            </div>

            {/* TIU */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-extrabold text-blue-700">
                  TIU
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  35 Soal • PG Umum 80
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Tes Intelegensia Umum
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mencakup 5 Bab utama plus modul pola soal terbaru SKD 2024–2026:
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Verbal &amp; Penalaran Induktif, Logis (Silogisme), Analitis</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    Numerikal, Perbandingan Kuantitatif,{" "}
                    <strong>Deret Aritmatika Tabel</strong>,{" "}
                    <strong>Kesetaraan Operasi</strong> &amp;{" "}
                    <strong>Pembagian Setara</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Figural 2D/3D (SVG jernih) &amp; Penalaran Matriks 3&times;3</span>
                </li>
              </ul>
            </div>

            {/* TKP */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700">
                  TKP
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  45 Soal • PG Umum 166
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Tes Karakteristik Pribadi
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Penilaian skala bobot 1–5 per opsi dengan cakupan studi kasus
                ASN modern:
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Pendalaman 16 Aspek TKP (Pelayanan Publik, Jejaring Kerja, TIK, Profesionalisme, Sosial Budaya)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Materi khusus <strong>Anti Radikalisme</strong> sesuai kisi-kisi 2026</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Strategi menjawab soal HOTS bertipe skenario kantor &amp; publik</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Fitur Unggulan */}
        <section
          id="fitur"
          className="scroll-mt-8 border-y border-slate-200 bg-white py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Keunggulan Platform
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Dirancang Khusus untuk Efektivitas Belajar Peserta
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  icon: ClipboardCheck,
                  color: "bg-blue-50 text-blue-700",
                  title: "Simulasi CAT Rasa Ujian BKN",
                  desc: "Mode berbatas waktu (110 soal / 100 menit) dengan timer sinkron akurat saat soal dimuat, tombol Tandai Ragu-ragu, serta opsi Latihan Bebas Tanpa Waktu.",
                },
                {
                  icon: Target,
                  color: "bg-indigo-50 text-indigo-700",
                  title: "Tryout Lengkap & Fokus per Bab",
                  desc: "Tersedia tab terpisah antara Tryout Standar BKN dan Simulasi Fokus Bab/Sub-Bab yang juga tertaut langsung di setiap halaman modul materi.",
                },
                {
                  icon: BookOpen,
                  color: "bg-sky-50 text-sky-700",
                  title: "Materi PDF Bawaan & Estimasi Waktu",
                  desc: "Baca materi PDF per sub-bab tanpa perlu mengunduh manual, lengkap dengan estimasi durasi belajar serta pelacakan progres modul selesai.",
                },
                {
                  icon: Calculator,
                  color: "bg-emerald-50 text-emerald-700",
                  title: "Cek Passing Grade 5 Jalur Kebutuhan",
                  desc: "Kalkulator interaktif & evaluasi otomatis kelulusan untuk jalur Umum, Cum Laude/Diaspora, Disabilitas, Putra/Putri Papua, dan Olahragawan Berprestasi.",
                },
                {
                  icon: TrendingUp,
                  color: "bg-amber-50 text-amber-700",
                  title: "Riwayat Skor & Pembahasan Lengkap",
                  desc: "Pantau skor tertinggi/terendah sepanjang waktu, filter status lulus di dashboard, dan pelajari pembahasan rinci serta format rumus matematika yang rapi.",
                },
                {
                  icon: Smartphone,
                  color: "bg-purple-50 text-purple-700",
                  title: "Installable di Ponsel (PWA) & Jeda Aman",
                  desc: "Dapat di-install ke layar utama Android/iOS, serta waktu ujian otomatis terjeda apabila peserta keluar sementara dari sesi simulasi.",
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 space-y-3"
                  >
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${feat.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Cara Belajar 4 Langkah */}
        <section
          id="alur"
          className="scroll-mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-8"
        >
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Alur Belajar Efektif
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              4 Langkah Terarah Menuju Skor SKD Maksimal
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: "01",
                title: "Pelajari Materi PDF",
                desc: "Pahami konsep inti per sub-bab dengan ringkasan visual, trik cepat, dan daftar jebakan soal.",
              },
              {
                step: "02",
                title: "Latihan Contoh Soal",
                desc: "Uji pemahaman awal lewat contoh soal modul per nomor lengkap dengan pembahasan langsung.",
              },
              {
                step: "03",
                title: "Simulasi CAT Fokus Bab",
                desc: "Latih kecepatan tiap Bab/Sub-Bab (seperti Deret Tabel, Kesetaraan Operasi, & Pembagian Setara).",
              },
              {
                step: "04",
                title: "Tryout BKN & Evaluasi PG",
                desc: "Kerjakan paket lengkap 110 soal dalam 100 menit dan cek kelulusan Passing Grade per jalur.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5"
              >
                <span className="inline-flex rounded-lg bg-blue-800 px-2.5 py-1 text-xs font-extrabold text-white">
                  LANGKAH {item.step}
                </span>
                <h3 className="text-sm font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cuplikan Paket Simulasi Populer (Khusus CPNS) */}
        <section
          id="paket"
          className="scroll-mt-8 border-y border-slate-200 bg-white py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Cuplikan Paket Simulasi
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Pilihan Paket Latihan CAT CPNS 2026
                </h2>
              </div>
              <Link
                href={isAuthenticated ? "/simulasi" : "/login"}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-800 hover:underline"
              >
                Lihat seluruh {stats.simulationCount} paket CPNS
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  badge: "STANDAR RESMI BKN",
                  badgeClass: "bg-blue-100 text-blue-800",
                  title: "Simulasi CAT SKD CPNS 2026 (Paket 1–3)",
                  meta: "110 Soal • 100 Menit",
                  desc: "Komposisi resmi 30 TWK, 35 TIU, dan 45 TKP lengkap dengan evaluasi kelulusan semua jalur kebutuhan KepmenPANRB No. 674/2026.",
                },
                {
                  badge: "UPDATE POLA 2026",
                  badgeClass: "bg-amber-100 text-amber-800",
                  title: "Simulasi Fokus TIU Numerikal & Bab SKD",
                  meta: "15–25 Soal • Terarah",
                  desc: "Paket fokus khusus Bab TWK/TIU serta update TIU terbaru: Deret Aritmatika Model Tabel, Kesetaraan Operasi, & Pembagian Setara.",
                },
                {
                  badge: "TANPA BATAS WAKTU",
                  badgeClass: "bg-emerald-100 text-emerald-800",
                  title: "Latihan Bebas SKD, TWK, TIU & TKP",
                  meta: "30–110 Soal • Fleksibel",
                  desc: "Belajar santai tanpa tekanan timer untuk membedah pola soal, mencatat skor dasar, dan mempelajari pembahasan mendalam.",
                },
              ].map((pkg) => (
                <div
                  key={pkg.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${pkg.badgeClass}`}
                      >
                        {pkg.badge}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {pkg.meta}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {pkg.desc}
                    </p>
                  </div>
                  <Link
                    href={isAuthenticated ? "/simulasi" : "/login"}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-800 hover:underline pt-1"
                  >
                    {isAuthenticated ? "Buka Katalog Simulasi" : "Masuk untuk Mulai"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Uji Coba Live CAT Section */}
        <section
          id="uji-coba"
          className="scroll-mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14"
        >
          <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50/70 p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-extrabold text-blue-800">
                  <Play className="h-3.5 w-3.5 fill-blue-800" />
                  UJI COBA LIVE CAT GRATIS (TANPA LOGIN)
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Rasakan Langsung Sistem Ujian CAT dengan Waktu
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  Coba langsung pengalaman mengerjakan soal di antarmuka CAT
                  standar BKN dengan timer hitung mundur 20 menit. Terdiri dari{" "}
                  <strong>20 soal campuran terbaik &amp; variatif</strong>{" "}
                  pilihan sistem, lengkap dengan grid navigasi, tanda ragu-ragu,
                  skor otomatis, dan pembahasan rinci.
                </p>

                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-red-800">
                    6 Soal TWK (Pancasila, UUD, NKRI, Bhinneka, Integritas, Bahasa)
                  </span>
                  <span className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
                    7 Soal TIU (Induktif, Logis, Analitis, Deret Tabel, Kesetaraan, Pembagian, Matriks SVG)
                  </span>
                  <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
                    7 Soal TKP (7 Aspek Berbeda + Anti Radikalisme)
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-stretch sm:items-end lg:items-stretch gap-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <ClipboardCheck className="h-4 w-4 text-blue-700" />
                      20 Soal Variatif
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-blue-700" />
                      20 Menit
                    </span>
                  </div>
                  <Link
                    href="/uji-coba"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-blue-900 transition-colors"
                  >
                    <Play className="h-4 w-4 fill-white" />
                    Mulai Uji Coba
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <p className="text-[11px] text-center text-slate-500">
                    Langsung masuk mode Live CAT &bull; Skor &amp; pembahasan tampil otomatis
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section
          id="faq"
          className="scroll-mt-8 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
              <HelpCircle className="h-3.5 w-3.5" />
              Pertanyaan Umum
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Hal yang Sering Ditanyakan
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "Bagaimana cara mendapatkan akun untuk mulai belajar?",
                a: `Pembuatan dan aktivasi akun dilakukan oleh Admin. Silakan klik tombol "Anda belum memiliki akun? Hubungi Admin (${WHATSAPP_DISPLAY})" untuk menanyakan informasi akses melalui WhatsApp.`,
              },
              {
                q: "Apakah materi dan nilai ambang batas sudah sesuai aturan 2026?",
                a: "Ya. Struktur materi, modul kisi-kisi terbaru, dan kalkulator/evaluasi Passing Grade sudah mengacu pada KepmenPANRB Nomor 674 Tahun 2026 (Kebutuhan Umum, Cum Laude/Diaspora, Disabilitas, Putra/Putri Papua, dan Olahragawan Berprestasi).",
              },
              {
                q: "Apa bedanya Contoh Soal di Modul dengan Simulasi CAT?",
                a: "Contoh Soal di modul ditujukan untuk belajar santai per nomor dan langsung melihat pembahasan. Sedangkan Simulasi CAT menggunakan antarmuka ujian sesungguhnya dengan batas waktu, penanda ragu-ragu, riwayat skor, dan evaluasi Passing Grade.",
              },
              {
                q: "Apakah bisa diakses dari HP dan bagaimana jika keluar saat simulasi berlangsung?",
                a: "Bisa. Tampilan sudah responsif untuk ponsel dan dapat di-install ke layar utama (PWA). Jika peserta keluar dari simulasi berbatas waktu, sisa waktu otomatis terjeda hingga Anda melanjutkan ujian kembali.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-1.5"
              >
                <h3 className="text-sm font-bold text-slate-900">{item.q}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
          <div className="rounded-3xl bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 p-8 sm:p-10 text-white shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-blue-100">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                SIAP TEMBUS PASSING GRADE SKD CPNS 2026
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Mulai Persiapan CAT CPNS 2026 Anda Hari Ini
              </h2>
              <p className="text-sm text-blue-100 leading-relaxed">
                Sudah memiliki akun peserta? Masuk sekarang untuk langsung
                mengakses seluruh modul belajar dan paket simulasi CAT. Belum
                memiliki akun? Hubungi Admin via WhatsApp.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                href={isAuthenticated ? dashboardHref : "/login"}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-900 shadow-sm hover:bg-blue-50 transition-colors"
              >
                <LogIn className="h-4 w-4" />
                {isAuthenticated ? "Buka Dashboard" : "Masuk ke Halaman Login"}
              </Link>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-300/60 bg-emerald-600 px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                Anda belum memiliki akun? Hubungi Admin ({WHATSAPP_DISPLAY})
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-700">
            <ShieldCheck className="h-4 w-4 text-blue-700" />
            <span>CAT CPNS 2026 — Platform Belajar &amp; Simulasi SKD BKN</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-700 hover:underline"
            >
              WhatsApp Admin: {WHATSAPP_DISPLAY}
            </a>
            <Link
              href={isAuthenticated ? dashboardHref : "/login"}
              className="font-semibold text-blue-700 hover:underline"
            >
              {isAuthenticated ? "Dashboard" : "Masuk Akun"}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
