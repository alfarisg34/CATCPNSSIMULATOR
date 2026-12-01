import { redirect } from "next/navigation";
import { CheckCircle2, ShieldCheck, Users, XCircle } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/");

  const [usersList, moduleCount, simulations, recentAttempts] =
    await Promise.all([
      prisma.user.findMany({
        select: {
          id: true,
          username: true,
          name: true,
          role: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.module.count(),
      prisma.simulation.findMany({
        include: { _count: { select: { questions: true } } },
        orderBy: { createdAt: "desc" },
      }),
      prisma.simulationAttempt.findMany({
        where: { status: "COMPLETED" },
        include: {
          user: { select: { name: true, username: true } },
          simulation: { select: { title: true } },
        },
        orderBy: { completedAt: "desc" },
        take: 15,
      }),
    ]);

  const userCount = usersList.length;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Panel Administrator CAT CPNS 2026
            </h1>
            <p className="text-xs text-slate-500">
              Kelola paket simulasi CAT, tambah bank soal, dan pantau hasil
              tryout peserta.
            </p>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>TOTAL AKUN TERDAFTAR</span>
              <Users className="h-4 w-4 text-blue-700" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900">
              {userCount}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">
              MODUL MATERI SKD
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900">
              {moduleCount} Modul
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">
              PAKET SIMULASI CAT
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900">
              {simulations.length} Paket
            </div>
          </div>
        </div>

        {/* Management Forms */}
        <AdminDashboardClient simulations={simulations} />

        {/* Daftar Akun Terdaftar */}
        <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Daftar Akun Terdaftar ({usersList.length})
            </h2>
            <span className="text-xs text-slate-500">
              Password default akun baru: <code>catcpnssimulator</code>
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase">
                <tr>
                  <th className="px-5 py-3 font-semibold">Username</th>
                  <th className="px-4 py-3 font-semibold">Nama</th>
                  <th className="px-4 py-3 font-semibold">Role</th>
                  <th className="px-5 py-3 font-semibold">Dibuat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {usersList.map((u) => (
                  <tr key={u.id}>
                    <td className="px-5 py-3 font-semibold text-slate-900">
                      {u.username}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{u.name}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          u.role === "ADMIN"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {new Intl.DateTimeFormat("id-ID", {
                        dateStyle: "medium",
                      }).format(u.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Monitoring Hasil Peserta */}
        <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-base font-bold text-slate-900">
              Monitoring Hasil Simulasi Peserta
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase">
                <tr>
                  <th className="px-5 py-3 font-semibold">Peserta</th>
                  <th className="px-4 py-3 font-semibold">Paket Simulasi</th>
                  <th className="px-4 py-3 font-semibold">TWK</th>
                  <th className="px-4 py-3 font-semibold">TIU</th>
                  <th className="px-4 py-3 font-semibold">TKP</th>
                  <th className="px-4 py-3 font-semibold">Total</th>
                  <th className="px-5 py-3 font-semibold">Status PG</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentAttempts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-6 text-center text-slate-500"
                    >
                      Belum ada peserta yang menyelesaikan simulasi.
                    </td>
                  </tr>
                ) : (
                  recentAttempts.map((a) => (
                    <tr key={a.id}>
                      <td className="px-5 py-3 font-semibold text-slate-900">
                        {a.user.name}{" "}
                        <span className="font-normal text-slate-400">
                          (@{a.user.username})
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {a.simulation.title}
                      </td>
                      <td className="px-4 py-3">{a.twkScore ?? 0}</td>
                      <td className="px-4 py-3">{a.tiuScore ?? 0}</td>
                      <td className="px-4 py-3">{a.tkpScore ?? 0}</td>
                      <td className="px-4 py-3 font-bold">
                        {a.totalScore ?? 0}
                      </td>
                      <td className="px-5 py-3">
                        {a.passed ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Lulus
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 font-semibold text-red-700">
                            <XCircle className="h-3.5 w-3.5" />
                            Belum Lulus
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
