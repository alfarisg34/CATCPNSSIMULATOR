import { redirect } from "next/navigation";
import { ClipboardCheck } from "lucide-react";
import { TrackProgram } from "@prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminSoalClient } from "@/components/AdminSoalClient";

export const dynamic = "force-dynamic";

export default async function AdminPaketSoalPage({
  searchParams,
}: {
  searchParams: Promise<{ program?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/");

  const { program } = await searchParams;
  const activeProgram: TrackProgram = program === "PBJP" ? "PBJP" : "CPNS";

  const [simulations, participantUsers] = await Promise.all([
    prisma.simulation.findMany({
      where: { program: activeProgram },
      include: {
        _count: { select: { questions: true, allowedUsers: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.findMany({
      where: { role: "USER" },
      select: { id: true, username: true, name: true },
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Kelola Paket Soal — {activeProgram}
            </h1>
            <p className="text-xs text-slate-500">
              {activeProgram === "PBJP"
                ? "Kelola paket latihan modul (20 soal) dan paket gabungan (100 soal) PBJP serta hak akses akun peserta."
                : "Buat, ubah, publikasikan, atur akses akun, atau hapus paket simulasi CAT serta kelola butir soal di dalamnya."}
            </p>
          </div>
        </div>

        <AdminSoalClient
          key={activeProgram}
          program={activeProgram}
          initialSimulations={simulations}
          participantUsers={participantUsers}
        />
      </main>
    </div>
  );
}
