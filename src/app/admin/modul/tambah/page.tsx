import { redirect } from "next/navigation";
import { BookOpen } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminModulCreateClient } from "@/components/AdminModulCreateClient";

export default async function AdminTambahModulPage() {
  const session = await getSessionUser();
  if (!session) redirect("/login");
  if (session.role !== "ADMIN") redirect("/dashboard");

  const allModules = await prisma.module.findMany({
    select: { id: true, title: true, category: true, level: true },
    orderBy: [{ category: "asc" }, { level: "asc" }, { order: "asc" }],
  });

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={session} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Tambah Modul Baru</h1>
            <p className="text-xs text-slate-500">
              Buat Bab, Sub-Bab, atau Sub-Sub-Bab baru beserta lampiran PDF Materi Belajar.
            </p>
          </div>
        </div>

        <AdminModulCreateClient allModules={allModules} />
      </main>
    </div>
  );
}
