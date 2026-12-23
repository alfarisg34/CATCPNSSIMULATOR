import { notFound, redirect } from "next/navigation";
import { Users } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { getPrograms } from "@/lib/programs";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminAkunEditClient } from "@/components/AdminAkunEditClient";

export const dynamic = "force-dynamic";

export default async function AdminEditAkunPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const session = await getSessionUser();
  if (!session) redirect("/login");
  if (session.role !== "ADMIN") redirect("/dashboard");

  const { userId } = await params;
  const [targetUser, programs] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        name: true,
        role: true,
        hasCpnsAccess: true,
        hasPbjpAccess: true,
        programAccesses: {
          select: { program: { select: { code: true } } },
        },
      },
    }),
    getPrograms(true),
  ]);

  if (!targetUser) notFound();

  const codeSet = new Set<string>(
    targetUser.programAccesses.map((pa) => pa.program.code)
  );
  if (targetUser.hasCpnsAccess) codeSet.add("CPNS");
  if (targetUser.hasPbjpAccess) codeSet.add("PBJP");

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={session} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Edit Akun @{targetUser.username}
            </h1>
            <p className="text-xs text-slate-500">
              Perbarui data akun, peran, atau reset password pengguna.
            </p>
          </div>
        </div>

        <AdminAkunEditClient
          user={{
            id: targetUser.id,
            username: targetUser.username,
            name: targetUser.name,
            role: targetUser.role,
            hasCpnsAccess: targetUser.hasCpnsAccess,
            hasPbjpAccess: targetUser.hasPbjpAccess,
            activeProgramCodes: Array.from(codeSet),
          }}
          programOptions={programs.map((p) => ({
            code: p.code,
            name: p.name,
          }))}
          isSelf={targetUser.id === session.userId}
        />
      </main>
    </div>
  );
}
