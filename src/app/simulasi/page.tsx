import { redirect } from "next/navigation";
import { ClipboardCheck, Clock, ShieldAlert } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { StartSimulationButton } from "@/components/StartSimulationButton";

export default async function SimulasiListPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const [simulations, inProgressAttempts] = await Promise.all([
    prisma.simulation.findMany({
      where: { isPublished: true },
      include: {
        _count: { select: { questions: true } },
        questions: { select: { category: true } },
      },
      orderBy: [{ isOfficialFormat: "desc" }, { createdAt: "asc" }],
    }),
    prisma.simulationAttempt.findMany({
      where: { userId: user.userId, status: "IN_PROGRESS" },
      select: { simulationId: true },
    }),
  ]);

  const inProgressSet = new Set(inProgressAttempts.map((a) => a.simulationId));

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AppNavbar user={user} />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Simulasi Tes CAT CPNS 2026
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pilih paket simulasi CAT di bawah ini. Setiap simulasi dilengkapi
            timer hitung mundur, navigasi nomor soal, tombol hapus pilihan, dan
            penanda soal ragu-ragu.
          </p>
        </div>

        {/* Aturan Singkat */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 flex items-start gap-3 text-xs text-blue-900">
          <ShieldAlert className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold">Aturan Skoring Resmi SKD CPNS:</div>
            <p>
              <strong>TWK & TIU:</strong> Benar +5, Salah 0, Kosong 0.{" "}
              <strong>TKP:</strong> Skala nilai 1 s/d 5 per pilihan, Kosong 0.{" "}
              <strong>Ambang Batas (Passing Grade) Umum:</strong> TWK ≥ 65, TIU
              ≥ 80, TKP ≥ 166.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {simulations.map((sim) => {
            const twkCount = sim.questions.filter(
              (q) => q.category === "TWK"
            ).length;
            const tiuCount = sim.questions.filter(
              (q) => q.category === "TIU"
            ).length;
            const tkpCount = sim.questions.filter(
              (q) => q.category === "TKP"
            ).length;

            return (
              <div
                key={sim.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    {sim.isOfficialFormat ? (
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-[11px] font-bold text-blue-800">
                        STANDAR RESMI BKN
                      </span>
                    ) : sim.durationMinutes <= 0 ? (
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
                        LATIHAN BEBAS (TANPA WAKTU)
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">
                        PAKET LATIHAN
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                      <Clock className="h-4 w-4 text-blue-700" />
                      {sim.durationMinutes > 0
                        ? `${sim.durationMinutes} Menit`
                        : "Tanpa Waktu"}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-slate-900">
                    {sim.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {sim.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700">
                      <ClipboardCheck className="h-3.5 w-3.5 text-blue-700" />
                      Total {sim._count.questions} Soal
                    </span>
                    {twkCount > 0 && (
                      <span className="rounded-lg bg-red-50 px-2.5 py-1 text-red-700">
                        TWK: {twkCount} (PG {sim.passingGradeTwk})
                      </span>
                    )}
                    {tiuCount > 0 && (
                      <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-blue-700">
                        TIU: {tiuCount} (PG {sim.passingGradeTiu})
                      </span>
                    )}
                    {tkpCount > 0 && (
                      <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-700">
                        TKP: {tkpCount} (PG {sim.passingGradeTkp})
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-end">
                  <StartSimulationButton
                    simulationId={sim.id}
                    hasInProgress={inProgressSet.has(sim.id)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
