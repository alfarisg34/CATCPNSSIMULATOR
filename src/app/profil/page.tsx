import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { ProfileFormClient } from "@/components/ProfileFormClient";

export default async function ProfilPage() {
  const session = await getSessionUser();
  if (!session) redirect("/login");

  const dbUser = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { username: true, name: true, role: true },
  });

  if (!dbUser) redirect("/login");

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={session} adminOnly={session.role === "ADMIN"} />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pengaturan Profil</h1>
          <p className="mt-1 text-sm text-slate-600">
            Kelola username, nama tampilan, dan ubah password akun Anda.
          </p>
        </div>

        <ProfileFormClient
          initialUsername={dbUser.username}
          initialName={dbUser.name}
        />
      </main>
    </div>
  );
}
