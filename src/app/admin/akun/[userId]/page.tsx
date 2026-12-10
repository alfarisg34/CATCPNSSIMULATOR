import { notFound, redirect } from "next/navigation";
import { Users } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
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
  if (session.role !== "ADMIN") redirect("/");

  const { userId } = await params;
  const targetUser = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      username: true,
      name: true,
      role: true,
      hasCpnsAccess: true,
      hasPbjpAccess: true,
    },
  });

  if (!targetUser) notFound();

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
          user={targetUser}
          isSelf={targetUser.id === session.userId}
        />
      </main>
    </div>
  );
}
