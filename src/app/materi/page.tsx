import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, BookOpen, Clock, HelpCircle, Lock } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  buildModuleDurationMap,
  formatStudyDuration,
} from "@/lib/study-time";
import { ModuleProgressToggle } from "@/components/ModuleProgressToggle";
import { SkdCategory } from "@prisma/client";

const CATEGORY_META: Record<
  SkdCategory,
  { badge: string; label: string; pg: string }
> = {
  TWK: {
    badge: "bg-red-50 text-red-700 border-red-200",
    label: "Tes Wawasan Kebangsaan",
    pg: "PG Umum ≥ 65 (30 Soal)",
  },
  TIU: {
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    label: "Tes Intelegensia Umum",
    pg: "PG Umum ≥ 80 (35 Soal)",
  },
  TKP: {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    label: "Tes Karakteristik Pribadi",
    pg: "PG Umum ≥ 166 (45 Soal)",
  },
};

export default async function MateriPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const { kategori } = await searchParams;
  const activeCat =
    kategori === "TWK" || kategori === "TIU" || kategori === "TKP"
      ? (kategori as SkdCategory)
      : "ALL";

  const [modules, allModulesForStats, progresses] = await Promise.all([
    prisma.module.findMany({
      where: {
        level: 1,
        ...(activeCat === "ALL" ? {} : { category: activeCat }),
      },
      include: {
        _count: { select: { exampleQuestions: true, children: true } },
      },
      orderBy: { order: "asc" },
    }),
    prisma.module.findMany({
      select: {
        id: true,
        slug: true,
        parentId: true,
        category: true,
        content: true,
        _count: { select: { exampleQuestions: true } },
      },
    }),
    prisma.moduleProgress.findMany({
      where: { userId: user.userId },
      select: { moduleId: true },
    }),
  ]);

  const allModulesCount = allModulesForStats.length;
  const completedSet = new Set(progresses.map((p) => p.moduleId));
  const completedCount = completedSet.size;
  const progressPct =
    allModulesCount > 0 ? Math.round((completedCount / allModulesCount) * 100) : 0;

  const { ownMap, subtreeMap } = buildModuleDurationMap(
    allModulesForStats.map((m) => ({
      id: m.id,
      slug: m.slug,
      parentId: m.parentId,
      category: m.category,
      content: m.content,
      questionCount: m._count.exampleQuestions,
    }))
  );

  let totalMinutes = 0;
  let completedMinutes = 0;
  for (const m of allModulesForStats) {
    const mins = ownMap.get(m.id) ?? 0;
    totalMinutes += mins;
    if (completedSet.has(m.id)) {
      completedMinutes += mins;
    }
  }
  const remainingMinutes = Math.max(0, totalMinutes - completedMinutes);

  return (
    <main className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Modul Materi SKD CPNS 2026
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Pelajari rangkuman materi resmi TWK, TIU, dan TKP beserta contoh
              soal dan pembahasan di setiap modul.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => {
              const isSelected = activeCat === cat;
              return (
                <Link
                  key={cat}
                  href={cat === "ALL" ? "/materi" : `/materi?kategori=${cat}`}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-blue-800 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {cat === "ALL" ? "Semua Materi" : cat}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Progress Belajar */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-slate-800">
              Progres Belajar Anda: {completedCount} dari {allModulesCount}{" "}
              Modul Sudah Dipelajari
            </span>
            <span className="font-bold text-emerald-700">{progressPct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
            <div className="rounded-xl bg-slate-50 px-3 py-2 border border-slate-100">
              <div className="text-[11px] text-slate-500">Total Waktu</div>
              <div className="font-bold text-slate-900">
                {formatStudyDuration(totalMinutes)}
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50/70 px-3 py-2 border border-emerald-100">
              <div className="text-[11px] text-emerald-700">
                Sudah Dipelajari
              </div>
              <div className="font-bold text-emerald-800">
                {formatStudyDuration(completedMinutes)}
              </div>
            </div>
            <div className="rounded-xl bg-blue-50/70 px-3 py-2 border border-blue-100">
              <div className="text-[11px] text-blue-700">Sisa Waktu</div>
              <div className="font-bold text-blue-900">
                {formatStudyDuration(remainingMinutes)}
              </div>
            </div>
          </div>
        </section>

        {/* Module Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((mod) => {
            const meta = CATEGORY_META[mod.category];
            const isDone = completedSet.has(mod.id);
            const estMinutes = subtreeMap.get(mod.id) ?? 10;
            return (
              <div
                key={mod.id}
                className={`group flex flex-col justify-between rounded-xl border bg-white p-5 hover:shadow-sm transition-all ${
                  isDone
                    ? "border-emerald-300 bg-emerald-50/20"
                    : "border-slate-200 hover:border-blue-300"
                }`}
              >
                <Link href={`/materi/${mod.slug}`} className="block">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-lg border px-2.5 py-0.5 text-xs font-bold ${meta.badge}`}
                    >
                      {mod.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <Clock className="h-3 w-3 text-slate-400" />
                      ~{formatStudyDuration(estMinutes)}
                    </span>
                  </div>
                  <h2 className="mt-3 text-base font-bold text-slate-900 group-hover:text-blue-800">
                    {mod.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {mod.description}
                  </p>
                </Link>

                <div className="mt-5 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <ModuleProgressToggle
                    moduleId={mod.id}
                    initialCompleted={isDone}
                    compact
                  />
                  <Link
                    href={`/materi/${mod.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    {mod._count.children > 0
                      ? `${mod._count.children} Sub-Bab · `
                      : ""}
                    {mod._count.exampleQuestions} Soal
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* SKB Coming Soon Banner */}
        <section
          id="skb"
          className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-900">
                    Modul Materi SKB (Seleksi Kompetensi Bidang)
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                    <Lock className="h-3 w-3" />
                    COMING SOON
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 max-w-2xl">
                  Materi Seleksi Kompetensi Bidang (SKB CAT BKN dan SKB Non-CAT
                  sesuai rumpun jabatan fungsional & pelaksana) sedang dalam
                  tahap penyusunan dan akan tersedia setelah tahapan SKD.
                </p>
              </div>
            </div>
          </div>
        </section>
    </main>
  );
}
