import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import {
  FORMASI_PASSING_GRADES,
  OFFICIAL_SKD_RULES,
  REGULATION_REF,
} from "@/lib/scoring";
import { AppNavbar } from "@/components/AppNavbar";
import { PassingGradeChecker } from "@/components/PassingGradeChecker";

export default async function CekPassingGradePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN" && !user.allowedProgramCodes.includes("CPNS")) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <PassingGradeChecker />

        {/* Rujukan Regulasi Resmi */}
        <section className="rounded-2xl border border-blue-200 bg-blue-50/70 px-5 py-4 text-xs text-blue-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="font-bold">Dasar Hukum Resmi: </span>
            <strong>{REGULATION_REF.number}</strong> ({REGULATION_REF.date})
            tentang {REGULATION_REF.title}.
          </div>
          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-blue-800 border border-blue-200">
            100 Menit (130 Menit Netra)
          </span>
        </section>

        {/* Aturan Pembobotan Soal */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Komposisi Soal & Bobot Penilaian SKD (Total{" "}
            {OFFICIAL_SKD_RULES.TOTAL_QUESTIONS} Soal —{" "}
            {OFFICIAL_SKD_RULES.DURATION_MINUTES} Menit)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3 font-semibold">Subtes</th>
                  <th className="px-4 py-3 font-semibold">Jumlah Soal</th>
                  <th className="px-4 py-3 font-semibold">Bobot Nilai</th>
                  <th className="px-4 py-3 font-semibold">Skor Maksimal</th>
                  <th className="px-4 py-3 font-semibold">PG Umum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {OFFICIAL_SKD_RULES.TWK.label}
                  </td>
                  <td className="px-4 py-3">
                    {OFFICIAL_SKD_RULES.TWK.questionCount} soal
                  </td>
                  <td className="px-4 py-3">Benar +5, Salah 0, Kosong 0</td>
                  <td className="px-4 py-3 font-bold">
                    {OFFICIAL_SKD_RULES.TWK.maxScore}
                  </td>
                  <td className="px-4 py-3 font-bold text-blue-800">
                    {OFFICIAL_SKD_RULES.TWK.passingGradeUmum}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {OFFICIAL_SKD_RULES.TIU.label}
                  </td>
                  <td className="px-4 py-3">
                    {OFFICIAL_SKD_RULES.TIU.questionCount} soal
                  </td>
                  <td className="px-4 py-3">Benar +5, Salah 0, Kosong 0</td>
                  <td className="px-4 py-3 font-bold">
                    {OFFICIAL_SKD_RULES.TIU.maxScore}
                  </td>
                  <td className="px-4 py-3 font-bold text-blue-800">
                    {OFFICIAL_SKD_RULES.TIU.passingGradeUmum}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {OFFICIAL_SKD_RULES.TKP.label}
                  </td>
                  <td className="px-4 py-3">
                    {OFFICIAL_SKD_RULES.TKP.questionCount} soal
                  </td>
                  <td className="px-4 py-3">Skala 1 s/d 5, Kosong 0</td>
                  <td className="px-4 py-3 font-bold">
                    {OFFICIAL_SKD_RULES.TKP.maxScore}
                  </td>
                  <td className="px-4 py-3 font-bold text-blue-800">
                    {OFFICIAL_SKD_RULES.TKP.passingGradeUmum}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Target Waktu Pengerjaan Soal */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900">
              Target Waktu Pengerjaan Soal SKD
            </h2>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">
              Total 100 Menit (110 Soal)
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3 font-semibold">Subtes</th>
                  <th className="px-4 py-3 font-semibold">Jumlah Soal</th>
                  <th className="px-4 py-3 font-semibold">Alokasi Waktu</th>
                  <th className="px-4 py-3 font-semibold">Target per Soal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">TWK</td>
                  <td className="px-4 py-3">30 soal</td>
                  <td className="px-4 py-3">25 menit</td>
                  <td className="px-4 py-3 font-bold text-blue-800">50 detik</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">TIU</td>
                  <td className="px-4 py-3">35 soal</td>
                  <td className="px-4 py-3">40 menit</td>
                  <td className="px-4 py-3 font-bold text-blue-800">±68 detik</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">TKP</td>
                  <td className="px-4 py-3">45 soal</td>
                  <td className="px-4 py-3">30 menit</td>
                  <td className="px-4 py-3 font-bold text-blue-800">40 detik</td>
                </tr>
                <tr className="bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    Cek Ulang
                  </td>
                  <td className="px-4 py-3">110 soal</td>
                  <td className="px-4 py-3">5 menit</td>
                  <td className="px-4 py-3 font-medium text-slate-700">
                    Pastikan semua terisi
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Tabel Passing Grade Semua Formasi */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Nilai Ambang Batas Berdasarkan Kategori Kebutuhan
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3 font-semibold">Kategori Formasi</th>
                  <th className="px-4 py-3 font-semibold">TWK</th>
                  <th className="px-4 py-3 font-semibold">TIU</th>
                  <th className="px-4 py-3 font-semibold">TKP</th>
                  <th className="px-4 py-3 font-semibold">Kumulatif Min</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {FORMASI_PASSING_GRADES.map((f) => (
                  <tr key={f.id}>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      <div>{f.label}</div>
                      <div className="text-[11px] font-normal text-slate-500">
                        {f.description}
                      </div>
                    </td>
                    <td className="px-4 py-3">{f.pgTwk ?? "-"}</td>
                    <td className="px-4 py-3 font-bold text-blue-800">
                      {f.pgTiu ?? "Dinamis*"}
                    </td>
                    <td className="px-4 py-3">{f.pgTkp ?? "-"}</td>
                    <td className="px-4 py-3 font-bold">
                      {f.pgCumulative ?? "Nilai Terendah*"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500">
            * Khusus kebutuhan <strong>Olahragawan Berprestasi</strong>{" "}
            (Kementerian Pemuda dan Olahraga), Nilai Ambang Batas diberlakukan
            berdasarkan nilai terendah dari pelamar pada jalur tersebut.
          </p>
        </section>
      </main>
    </div>
  );
}
