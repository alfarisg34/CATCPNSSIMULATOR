import { redirect } from "next/navigation";
import { Layers } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { ensureDefaultPrograms } from "@/lib/programs";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import {
  AdminProgramClient,
  type AdminProgramRow,
} from "@/components/AdminProgramClient";

export const dynamic = "force-dynamic";

export default async function AdminProgramPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/dashboard");

  await ensureDefaultPrograms();

  const [programs, modCounts, simCounts, cpnsUsersCount, pbjpUsersCount] =
    await Promise.all([
      prisma.program.findMany({
        include: { _count: { select: { userAccesses: true } } },
        orderBy: [{ order: "asc" }, { createdAt: "asc" }],
      }),
      prisma.module.groupBy({
        by: ["program"],
        _count: { _all: true },
      }),
      prisma.simulation.groupBy({
        by: ["program"],
        _count: { _all: true },
      }),
      prisma.user.count({ where: { role: "USER", hasCpnsAccess: true } }),
      prisma.user.count({ where: { role: "USER", hasPbjpAccess: true } }),
    ]);

  const modMap = new Map(modCounts.map((m) => [m.program, m._count._all]));
  const simMap = new Map(simCounts.map((s) => [s.program, s._count._all]));

  const rows: AdminProgramRow[] = programs.map((p) => ({
    id: p.id,
    code: p.code,
    name: p.name,
    description: p.description,
    isActive: p.isActive,
    isDefault: p.isDefault,
    order: p.order,
    createdAt: p.createdAt.toISOString(),
    moduleCount: modMap.get(p.code) ?? 0,
    simulationCount: simMap.get(p.code) ?? 0,
    userCount:
      p.code === "CPNS"
        ? cpnsUsersCount
        : p.code === "PBJP"
          ? pbjpUsersCount
          : p._count.userAccesses,
  }));

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Kelola Program Belajar
            </h1>
            <p className="text-xs text-slate-500">
              Tambah, ubah, aktifkan/nonaktifkan, atau hapus program belajar
              (CPNS, PBJP, atau program baru lainnya).
            </p>
          </div>
        </div>

        <AdminProgramClient initialPrograms={rows} />
      </main>
    </div>
  );
}
