import { redirect } from "next/navigation";
import { SkdCategory } from "@prisma/client";
import { getSessionUser } from "@/lib/auth";
import {
  getCachedModuleCatalog,
  getUserCompletedModuleIds,
} from "@/lib/module-catalog";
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

  const [allCatalog, completedIds] = await Promise.all([
    getCachedModuleCatalog(),
    getUserCompletedModuleIds(user.userId),
  ]);

  const catalog = filterVisibleModules(allCatalog, user.userId, user.role, user.hasCpnsAccess, user.hasPbjpAccess, user.allowedProgramCodes);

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
    </main>
  );
}
