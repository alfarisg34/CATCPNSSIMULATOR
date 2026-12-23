import { notFound, redirect } from "next/navigation";
import { ClipboardCheck } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { getPrograms } from "@/lib/programs";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminSoalEditClient } from "@/components/AdminSoalEditClient";

export default async function AdminEditPaketSoalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSessionUser();
  if (!session) redirect("/login");
  if (session.role !== "ADMIN") redirect("/dashboard");

  const { id } = await params;

  const [simulation, participantUsers, programOptions] = await Promise.all([
    prisma.simulation.findUnique({
      where: { id },
      include: {
        questions: { orderBy: { order: "asc" } },
        allowedUsers: { select: { userId: true } },
      },
    }),
    prisma.user.findMany({
      where: { role: "USER" },
      select: { id: true, username: true, name: true },
      orderBy: { name: "asc" },
    }),
    getPrograms(true),
  ]);

  if (!simulation) notFound();

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={session} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Edit Paket Soal ({simulation.program}) — {simulation.title}
            </h1>
            <p className="text-xs text-slate-500">
              Ubah konfigurasi paket, hak akses akun peserta, dan kelola seluruh butir soal di dalamnya.
            </p>
          </div>
        </div>

        <AdminSoalEditClient
          simulation={{
            id: simulation.id,
            program: simulation.program,
            title: simulation.title,
            description: simulation.description,
            durationMinutes: simulation.durationMinutes,
            passingGradeTwk: simulation.passingGradeTwk,
            passingGradeTiu: simulation.passingGradeTiu,
            passingGradeTkp: simulation.passingGradeTkp,
            passingGradeTotal: simulation.passingGradeTotal,
            isPublished: simulation.isPublished,
            isRestricted: simulation.isRestricted,
            allowedUserIds: simulation.allowedUsers.map((a) => a.userId),
          }}
          participantUsers={participantUsers}
          programOptions={programOptions.map((p) => ({
            code: p.code,
            name: p.name,
          }))}
          initialQuestions={simulation.questions.map((q) => ({
            ...q,
            optionScores: (q.optionScores as Record<string, number> | null) ?? null,
          }))}
        />
      </main>
    </div>
  );
}
