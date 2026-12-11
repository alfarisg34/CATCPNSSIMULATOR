import { redirect } from "next/navigation";
import { BookOpen, Lock } from "lucide-react";
import { SkdCategory } from "@prisma/client";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getCachedModuleCatalog } from "@/lib/module-catalog";
import { filterVisibleModules } from "@/lib/simulation-access";
import { MateriCatalogClient } from "@/components/MateriCatalogClient";

export default async function MateriPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const { kategori } = await searchParams;
  const activeCat =
    kategori === "TWK" ||
    kategori === "TIU" ||
    kategori === "TKP" ||
    kategori === "PBJP"
      ? (kategori as SkdCategory)
      : "ALL";

  const [allCatalog, progresses] = await Promise.all([
    getCachedModuleCatalog(),
    prisma.moduleProgress.findMany({
      where: { userId: user.userId },
      select: { moduleId: true },
    }),
  ]);

  const catalog = filterVisibleModules(allCatalog, user.userId, user.role, user.hasCpnsAccess, user.hasPbjpAccess, user.allowedProgramCodes);

  const completedIds = progresses.map((p) => p.moduleId);
  const completedSet = new Set(completedIds);

  let totalMinutes = 0;
  let completedMinutes = 0;
  for (const m of catalog) {
    totalMinutes += m.ownMinutes;
    if (completedSet.has(m.id)) {
      completedMinutes += m.ownMinutes;
    }
  }

  const levelOneModules = catalog
    .filter((m) => m.level === 1)
    .map((m) => ({
      id: m.id,
      slug: m.slug,
      title: m.title,
      category: m.category,
      description: m.description,
      childCount: m.childCount,
      questionCount: m.questionCount,
      subtreeMinutes: m.subtreeMinutes,
    }));

  const hasCpnsAccess =
    user.role === "ADMIN" || user.allowedProgramCodes.includes("CPNS");
  const hasPbjpAccess =
    user.role === "ADMIN" || user.allowedProgramCodes.includes("PBJP");

  return (
    <main className="space-y-6">
      <MateriCatalogClient
        levelOneModules={levelOneModules}
        initialCategory={activeCat}
        completedIds={completedIds}
        allModulesCount={catalog.length}
        totalMinutes={totalMinutes}
        completedMinutes={completedMinutes}
        hasCpnsAccess={hasCpnsAccess}
        hasPbjpAccess={hasPbjpAccess}
      />

      {/* SKB Coming Soon Banner (Khusus Program CPNS) */}
      {hasCpnsAccess && (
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
                sesuai rumpun jabatan fungsional &amp; pelaksana) sedang dalam
                tahap penyusunan dan akan tersedia setelah tahapan SKD.
              </p>
            </div>
          </div>
        </div>
      </section>
      )}
    </main>
  );
}
