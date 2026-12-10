import { redirect } from "next/navigation";
import { Database } from "lucide-react";
import { TrackProgram } from "@prisma/client";
import { getSessionUser } from "@/lib/auth";
import { queryBankSoalPage } from "@/lib/bank-soal-server";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminBankSoalClient } from "@/components/AdminBankSoalClient";

export const dynamic = "force-dynamic";

export default async function AdminBankSoalPage({
  searchParams,
}: {
  searchParams: Promise<{ program?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/");

  const { program } = await searchParams;
  const activeProgram: TrackProgram = program === "PBJP" ? "PBJP" : "CPNS";

  const initialData = await queryBankSoalPage({
    program: activeProgram,
    status: "ALL",
    category: "ALL",
    source: "ALL",
    target: "ALL",
    search: "",
    page: 1,
    pageSize: 15,
  });

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <Database className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {activeProgram === "PBJP"
                ? `Bank Soal PBJP Level-1 (${initialData.summary.total} Soal)`
                : "Bank Soal PDF CPNS (TWK, TIU, TKP)"}
            </h1>
            <p className="text-xs text-slate-500">
              {activeProgram === "PBJP"
                ? `Inventaris ${initialData.summary.total} soal unik PBJP Level-1 (modul, rekap, cheatsheet, dan try out 100 soal) beserta status penggunaan, reviu, dan edit soal.`
                : "Inventaris seluruh soal dari buku referensi PDF, lengkap dengan status penggunaan di Modul maupun Paket Soal, pilihan ganda, jawaban benar, dan pembahasan."}
            </p>
          </div>
        </div>

        <AdminBankSoalClient
          key={activeProgram}
          program={activeProgram}
          initialData={initialData}
        />
      </main>
    </div>
  );
}
