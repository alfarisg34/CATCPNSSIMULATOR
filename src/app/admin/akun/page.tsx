import { redirect } from "next/navigation";
import { Users } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { getPrograms } from "@/lib/programs";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminAkunClient } from "@/components/AdminAkunClient";

export default async function AdminAkunPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/dashboard");

  const [users, programs, totalPbjpModules, totalPbjpSimulations] =
    await Promise.all([
      prisma.user.findMany({
        select: {
          id: true,
          username: true,
          name: true,
          role: true,
          hasCpnsAccess: true,
          hasPbjpAccess: true,
          createdAt: true,
          programAccesses: {
            select: { program: { select: { code: true } } },
          },
          _count: {
            select: {
              moduleAccesses: { where: { module: { program: "PBJP" } } },
              simulationAccesses: { where: { simulation: { program: "PBJP" } } },
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      getPrograms(true),
      prisma.module.count({ where: { program: "PBJP" } }),
      prisma.simulation.count({ where: { program: "PBJP" } }),
    ]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Kelola Akun</h1>
            <p className="text-xs text-slate-500">
              Tambah, ubah, atur peran, kelola akses program (CPNS &amp; PBJP), reset password, atau hapus akun.
            </p>
          </div>
        </div>

        <AdminAkunClient
          currentUserId={user.userId}
          programOptions={programs.map((p) => ({
            code: p.code,
            name: p.name,
            isDefault: p.isDefault,
          }))}
          totalPbjpModules={totalPbjpModules}
          totalPbjpSimulations={totalPbjpSimulations}
          initialUsers={users.map((u) => {
            const codeSet = new Set<string>(
              u.programAccesses.map((pa) => pa.program.code)
            );
            if (u.hasCpnsAccess) codeSet.add("CPNS");
            if (u.hasPbjpAccess) codeSet.add("PBJP");
            return {
              id: u.id,
              username: u.username,
              name: u.name,
              role: u.role,
              createdAt: u.createdAt.toISOString(),
              hasCpnsAccess: u.role === "ADMIN" || u.hasCpnsAccess,
              hasPbjpAccess: u.role === "ADMIN" || u.hasPbjpAccess,
              activeProgramCodes: Array.from(codeSet),
              pbjpModuleCount: u._count.moduleAccesses,
              pbjpSimulationCount: u._count.simulationAccesses,
            };
          })}
        />
      </main>
    </div>
  );
}
