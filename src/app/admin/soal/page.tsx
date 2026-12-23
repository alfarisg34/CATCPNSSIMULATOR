import { redirect } from "next/navigation";
import Link from "next/link";
import { Database } from "lucide-react";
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
  if (user.role !== "ADMIN") redirect("/dashboard");

  const { program } = await searchParams;
  const activeProgram =
    typeof program === "string" && program.trim()
      ? program.trim().toUpperCase()
      : "CPNS";

  const isKnownBank = activeProgram === "CPNS" || activeProgram === "PBJP";
  const initialData = isKnownBank
    ? await queryBankSoalPage({
        program: activeProgram,
        status: "ALL",
        category: "ALL",
        source: "ALL",
        target: "ALL",
        search: "",
        page: 1,
        pageSize: 15,
      })
    : null;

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
              {activeProgram === "PBJP" && initialData
                ? `Bank Soal PBJP Level-1 (${initialData.summary.total} Soal)`
                : activeProgram === "CPNS"
                  ? "Bank Soal PDF CPNS (TWK, TIU, TKP)"
                  : `Bank Soal — ${activeProgram}`}
            </h1>
            <p className="text-xs text-slate-500">
              {activeProgram === "PBJP" && initialData
                ? `Inventaris ${initialData.summary.total} soal unik PBJP Level-1 (modul, rekap, cheatsheet, dan try out 100 soal) beserta status penggunaan, reviu, dan edit soal.`
                : activeProgram === "CPNS"
                  ? "Inventaris seluruh soal dari buku referensi PDF, lengkap dengan status penggunaan di Modul maupun Paket Soal, pilihan ganda, jawaban benar, dan pembahasan."
                  : `Kelola butir soal untuk program ${activeProgram} langsung melalui Paket Soal atau Modul.`}
            </p>
          </div>
        </div>

        {initialData && isKnownBank ? (
          <AdminBankSoalClient
            key={activeProgram}
            program={activeProgram}
            initialData={initialData}
          />
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs space-y-3">
            <div className="text-sm font-semibold text-slate-800">
              Belum ada Bank Soal PDF statis untuk program {activeProgram}.
            </div>
            <p className="text-xs text-slate-500 max-w-lg mx-auto">
              Untuk program baru, Anda dapat membuat Paket Soal atau Modul terlebih dahulu lalu menambahkan butir soal secara langsung di dalamnya.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <Link
                href={`/admin/paket-soal?program=${encodeURIComponent(activeProgram)}`}
                className="rounded-xl bg-blue-800 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900"
              >
                Kelola Paket Soal {activeProgram}
              </Link>
              <Link
                href={`/admin/modul?program=${encodeURIComponent(activeProgram)}`}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Kelola Modul {activeProgram}
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
