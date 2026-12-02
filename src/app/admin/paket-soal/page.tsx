import { redirect } from "next/navigation";
import { ClipboardCheck } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminSoalClient } from "@/components/AdminSoalClient";

export default async function AdminPaketSoalPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/");

  const simulations = await prisma.simulation.findMany({
    include: { _count: { select: { questions: true } } },
    orderBy: { createdAt: "desc" },
  });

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
              Kelola Paket Soal
            </h1>
            <p className="text-xs text-slate-500">
              Buat, ubah, publikasikan, atau hapus paket simulasi CAT serta kelola butir soal di dalamnya.
            </p>
          </div>
        </div>

        <AdminSoalClient initialSimulations={simulations} />
      </main>
    </div>
  );
}
