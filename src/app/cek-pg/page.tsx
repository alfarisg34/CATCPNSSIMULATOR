import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { FORMASI_PASSING_GRADES, OFFICIAL_SKD_RULES } from "@/lib/scoring";
import { AppNavbar } from "@/components/AppNavbar";
import { PassingGradeChecker } from "@/components/PassingGradeChecker";

export default async function CekPassingGradePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AppNavbar user={user} />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Aturan Skoring & Cek Passing Grade SKD CPNS 2026
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Mengacu pada standar resmi KepmenPANRB tentang Nilai Ambang Batas
            Seleksi Kompetensi Dasar Pengadaan PNS.
          </p>
        </div>

        <PassingGradeChecker />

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
                      {f.label}
                    </td>
                    <td className="px-4 py-3">{f.pgTwk ?? "-"}</td>
                    <td className="px-4 py-3 font-bold text-blue-800">
                      {f.pgTiu}
                    </td>
                    <td className="px-4 py-3">{f.pgTkp ?? "-"}</td>
                    <td className="px-4 py-3 font-bold">{f.pgCumulative}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
