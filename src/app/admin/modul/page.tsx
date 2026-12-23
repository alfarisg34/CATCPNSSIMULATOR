import { redirect } from "next/navigation";
import { BookOpen } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminModulClient } from "@/components/AdminModulClient";

export const dynamic = "force-dynamic";

export default async function AdminModulPage({
  searchParams,
}: {
  searchParams: Promise<{ program?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/dashboard");

  const { program } = await searchParams;
  const activeProgram =
    typeof program === "string" && program.trim()
      ? program.trim().toUpperCase()
      : "CPNS";

  const modules = await prisma.module.findMany({
    where: { program: activeProgram },
    select: {
      id: true,
      slug: true,
      title: true,
      category: true,
      level: true,
      parentId: true,
      description: true,
      order: true,
      parent: { select: { id: true, title: true } },
      _count: { select: { children: true, exampleQuestions: true } },
    },
    orderBy: [{ category: "asc" }, { level: "asc" }, { order: "asc" }],
  });

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Kelola Modul — {activeProgram}
            </h1>
            <p className="text-xs text-slate-500">
              {activeProgram === "CPNS"
                ? "Tambah, ubah struktur Bab/Sub-Bab/Sub-Sub-Bab, atau hapus modul materi SKD."
                : `Kelola modul materi untuk program ${activeProgram}.`}
            </p>
          </div>
        </div>

        <AdminModulClient
          key={activeProgram}
          initialModules={modules}
          program={activeProgram}
        />
      </main>
    </div>
  );
}
