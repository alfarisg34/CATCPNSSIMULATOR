import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Lock,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { getCachedModuleCatalog } from "@/lib/module-catalog";
import {
  buildVisibleSimulationsWhere,
  filterVisibleModules,
} from "@/lib/simulation-access";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { StartSimulationButton } from "@/components/StartSimulationButton";

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role === "ADMIN") {
    redirect("/admin/akun");
  }

  const [allModules, simulations, attempts] = await Promise.all([
    getCachedModuleCatalog(),
    prisma.simulation.findMany({
      where: buildVisibleSimulationsWhere(
        user.userId,
        user.role,
        user.hasCpnsAccess,
        user.hasPbjpAccess,
        user.allowedProgramCodes
      ),
      select: {
        id: true,
        title: true,
        description: true,
        program: true,
        durationMinutes: true,
        isOfficialFormat: true,
        passingGradeTwk: true,
        passingGradeTiu: true,
        passingGradeTkp: true,
        _count: { select: { questions: true } },
      },
      orderBy: [{ isOfficialFormat: "desc" }, { createdAt: "asc" }],
    }),
    prisma.simulationAttempt.findMany({
      where: { userId: user.userId },
      select: {
        id: true,
        simulationId: true,
        status: true,
        startedAt: true,
        twkScore: true,
        tiuScore: true,
        tkpScore: true,
        totalScore: true,
        passed: true,
        simulation: { select: { title: true } },
      },
      orderBy: { startedAt: "desc" },
      take: 10,
    }),
  ]);

  const modules = filterVisibleModules(
    allModules,
    user.userId,
    user.role,
    user.hasCpnsAccess,
    user.hasPbjpAccess,
    user.allowedProgramCodes
  );

  const visibleSimIds = new Set(simulations.map((s) => s.id));
  const visibleAttempts = attempts.filter((a) => visibleSimIds.has(a.simulationId));

  const completedAttempts = visibleAttempts.filter(
    (a) => a.status === "COMPLETED"
  );
  const bestScore = completedAttempts.reduce(
    (max, a) => Math.max(max, a.totalScore ?? 0),
    0
  );
  const inProgressMap = new Map(
    attempts
      .filter((a) => a.status === "IN_PROGRESS")
      .map((a) => [a.simulationId, a.id])
  );

  const hasCpns = user.allowedProgramCodes.includes("CPNS");
  const hasPbjp = user.allowedProgramCodes.includes("PBJP");

  const twkModules = modules.filter((m) => m.category === "TWK");
  const tiuModules = modules.filter((m) => m.category === "TIU");
  const tkpModules = modules.filter((m) => m.category === "TKP");
  const pbjpModules = modules.filter(
    (m) => m.program === "PBJP" || m.category === "PBJP"
  );
  const pbjpRootModules = pbjpModules.filter((m) => m.level === 1);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Hero Banner */}
        <section className="rounded-2xl bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-800 p-6 sm:p-8 text-white shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-blue-100">
                <Award className="h-3.5 w-3.5 text-amber-300" />
                {!hasCpns && hasPbjp
                  ? "Pelatihan Kompetensi PBJP Level-1"
                  : hasCpns && hasPbjp
                    ? "Platform Belajar SKD CPNS & PBJP Level-1"
                    : "Seleksi Kompetensi Dasar (SKD) CPNS 2026"}
              </span>
              <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight">
                Selamat Datang, {user.name}
              </h1>
              <p className="mt-1.5 text-sm text-blue-100 max-w-2xl">
                {!hasCpns && hasPbjp
                  ? "Pelajari modul Pengadaan Barang/Jasa Pemerintah (PBJP) Level-1 lengkap dengan latihan soal, lalu uji kesiapanmu melalui paket tryout berstandar LKPP."
                  : "Pelajari materi lengkap dengan contoh soal, lalu uji kesiapanmu menggunakan Simulasi CAT dengan timer dan penilaian Passing Grade otomatis."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={!hasCpns && hasPbjp ? "/materi?kategori=PBJP" : "/materi"}
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/25 transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                {!hasCpns && hasPbjp ? "Buka Materi PBJP" : "Buka Materi"}
              </Link>
              <Link
                href={!hasCpns && hasPbjp ? "/simulasi?kategori=PBJP" : "/simulasi"}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-900 hover:bg-amber-300 transition-colors shadow-sm"
              >
                <ClipboardCheck className="h-4 w-4" />
                {!hasCpns && hasPbjp ? "Mulai Simulasi PBJP" : "Mulai Simulasi CAT"}
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>{!hasCpns && hasPbjp ? "MODUL MATERI PBJP" : "MODUL MATERI"}</span>
              <BookOpen className="h-4 w-4 text-blue-700" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900">
              {modules.length} Modul
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {!hasCpns && hasPbjp
                ? "Materi PBJP Level-1 + Contoh Soal"
                : hasCpns && hasPbjp
                  ? "TWK, TIU, TKP & PBJP Level-1"
                  : "TWK, TIU, TKP + Contoh Soal"}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>PAKET SIMULASI</span>
              <ClipboardCheck className="h-4 w-4 text-indigo-700" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900">
              {simulations.length} Paket
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {!hasCpns && hasPbjp
                ? "Paket Tryout & Latihan PBJP"
                : "Termasuk Tryout Resmi 110 Soal"}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>TRYOUT SELESAI</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900">
              {completedAttempts.length} Kali
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Riwayat tersimpan di database
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>SKOR TERTINGGI</span>
              <TrendingUp className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900">
              {bestScore > 0 ? bestScore : "-"}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {!hasCpns && hasPbjp
                ? "Ambang Batas Kelulusan: 80%"
                : "Maksimal SKD Resmi: 550"}
            </div>
          </div>
        </section>

        {/* Materi SKD + SKB Coming Soon (Khusus akun dengan akses CPNS) */}
        {hasCpns && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Modul Materi CPNS 2026
              </h2>
              <p className="text-xs text-slate-500">
                Kisi-kisi resmi SKD beserta contoh soal dan pembahasan
                interaktif
              </p>
            </div>
            <Link
              href="/materi"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900"
            >
              Lihat Semua Modul <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/materi?kategori=TWK"
              className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">
                  TWK
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {twkModules.length} Modul
                </span>
              </div>
              <h3 className="mt-3 font-bold text-slate-900 group-hover:text-blue-800">
                Tes Wawasan Kebangsaan
              </h3>
              <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                Nasionalisme, Integritas, Bela Negara, Pilar Negara, dan Bahasa
                Indonesia.
              </p>
              <div className="mt-4 text-[11px] font-semibold text-slate-600">
                PG Umum: ≥ 65 (30 Soal)
              </div>
            </Link>

            <Link
              href="/materi?kategori=TIU"
              className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                  TIU
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {tiuModules.length} Modul
                </span>
              </div>
              <h3 className="mt-3 font-bold text-slate-900 group-hover:text-blue-800">
                Tes Intelegensia Umum
              </h3>
              <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                Kemampuan Verbal, Numerik (Deret, Hitung, Cerita), dan Figural.
              </p>
              <div className="mt-4 text-[11px] font-semibold text-slate-600">
                PG Umum: ≥ 80 (35 Soal)
              </div>
            </Link>

            <Link
              href="/materi?kategori=TKP"
              className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                  TKP
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {tkpModules.length} Modul
                </span>
              </div>
              <h3 className="mt-3 font-bold text-slate-900 group-hover:text-blue-800">
                Tes Karakteristik Pribadi
              </h3>
              <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK,
                Profesionalisme, Anti-Radikalisme.
              </p>
              <div className="mt-4 text-[11px] font-semibold text-slate-600">
                PG Umum: ≥ 166 (45 Soal)
              </div>
            </Link>

            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-100/70 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700">
                    SKB
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                    <Lock className="h-3 w-3" />
                    COMING SOON
                  </span>
                </div>
                <h3 className="mt-3 font-bold text-slate-700">
                  Seleksi Kompetensi Bidang
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Modul SKB CAT BKN & SKB Non-CAT sesuai formasi jabatan sedang
                  dalam tahap penyusunan.
                </p>
              </div>
              <div className="mt-4 text-[11px] font-semibold text-slate-500">
                Segera Hadir 2026
              </div>
            </div>
          </div>
        </section>
        )}

        {/* Modul Materi PBJP (Untuk akun dengan akses PBJP) */}
        {hasPbjp && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Modul Materi PBJP Level-1
                </h2>
                <p className="text-xs text-slate-500">
                  Modul Pengadaan Barang/Jasa Pemerintah (LKPP) beserta latihan soal
                </p>
              </div>
              <Link
                href="/materi?kategori=PBJP"
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
              >
                Lihat Semua Modul PBJP <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(pbjpRootModules.length > 0 ? pbjpRootModules : pbjpModules)
                .slice(0, 6)
                .map((mod) => (
                  <Link
                    key={mod.id}
                    href={`/materi/${mod.slug}`}
                    className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-indigo-300 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                        PBJP
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {mod.questionCount} Contoh Soal
                      </span>
                    </div>
                    <h3 className="mt-3 font-bold text-slate-900 group-hover:text-indigo-800 line-clamp-2">
                      {mod.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                      {mod.description}
                    </p>
                  </Link>
                ))}
            </div>
          </section>
        )}

        {/* Simulasi CAT Unggulan */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {!hasCpns && hasPbjp
                  ? "Daftar Simulasi Tryout PBJP Level-1"
                  : "Daftar Simulasi Tes CAT"}
              </h2>
              <p className="text-xs text-slate-500">
                {!hasCpns && hasPbjp
                  ? "Pilih paket tryout lengkap atau latihan fokus per modul PBJP Level-1"
                  : "Pilih paket simulasi penuh 110 soal atau latihan fokus per subtes"}
              </p>
            </div>
            <Link
              href="/simulasi"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900"
            >
              Semua Simulasi <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {simulations.slice(0, 6).map((sim) => {
              const hasInProgress = inProgressMap.has(sim.id);
              return (
                <div
                  key={sim.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      {sim.isOfficialFormat && sim.program === "CPNS" ? (
                        <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-800">
                          STANDAR RESMI BKN
                        </span>
                      ) : sim.durationMinutes <= 0 ? (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                          TANPA WAKTU
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                          LATIHAN TERARAH
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Clock className="h-3.5 w-3.5" />
                        {sim.durationMinutes > 0
                          ? `${sim.durationMinutes} Menit`
                          : "Tanpa Waktu"}
                      </span>
                    </div>
                    <h3 className="mt-3 font-bold text-slate-900 text-sm leading-snug">
                      {sim.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
                      {sim.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-600">
                      {sim._count.questions} Soal
                    </span>
                    <StartSimulationButton
                      simulationId={sim.id}
                      hasInProgress={hasInProgress}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Riwayat Ujian Terakhir */}
        {visibleAttempts.length > 0 && (
          <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-200 px-5 py-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Riwayat Simulasi Terakhir
              </h2>
              {hasCpns && (
                <Link
                  href="/cek-pg"
                  className="text-xs font-semibold text-blue-700 hover:underline"
                >
                  Cek Aturan Passing Grade
                </Link>
              )}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 uppercase">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Paket Simulasi</th>
                    {hasCpns && (
                      <>
                        <th className="px-4 py-3 font-semibold">TWK</th>
                        <th className="px-4 py-3 font-semibold">TIU</th>
                        <th className="px-4 py-3 font-semibold">TKP</th>
                      </>
                    )}
                    <th className="px-4 py-3 font-semibold">Total</th>
                    <th className="px-4 py-3 font-semibold">Status PG</th>
                    <th className="px-5 py-3 font-semibold text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleAttempts.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3.5 font-medium text-slate-900">
                        {a.simulation.title}
                      </td>
                      {hasCpns && (
                        <>
                          <td className="px-4 py-3.5">{a.twkScore ?? "-"}</td>
                          <td className="px-4 py-3.5">{a.tiuScore ?? "-"}</td>
                          <td className="px-4 py-3.5">{a.tkpScore ?? "-"}</td>
                        </>
                      )}
                      <td className="px-4 py-3.5 font-bold text-slate-900">
                        {a.totalScore ?? "-"}
                      </td>
                      <td className="px-4 py-3.5">
                        {a.status === "IN_PROGRESS" ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">
                            Sedang Berlangsung
                          </span>
                        ) : a.passed ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Lulus PG
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 font-semibold text-red-700">
                            <XCircle className="h-3.5 w-3.5" />
                            Belum Lulus PG
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {a.status === "IN_PROGRESS" ? (
                          <Link
                            href={`/simulasi/ujian/${a.id}`}
                            className="font-semibold text-blue-700 hover:underline"
                          >
                            Lanjutkan
                          </Link>
                        ) : (
                          <Link
                            href={`/simulasi/hasil/${a.id}`}
                            className="font-semibold text-blue-700 hover:underline"
                          >
                            Lihat Pembahasan
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
