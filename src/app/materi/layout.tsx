import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { MateriSidebar } from "@/components/MateriSidebar";
import { buildModuleDurationMap } from "@/lib/study-time";

export default async function MateriLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const [rawModules, progresses] = await Promise.all([
    prisma.module.findMany({
      select: {
        id: true,
        slug: true,
        title: true,
        category: true,
        level: true,
        parentId: true,
        content: true,
        _count: { select: { exampleQuestions: true } },
      },
      orderBy: { order: "asc" },
    }),
    prisma.moduleProgress.findMany({
      where: { userId: user.userId },
      select: { moduleId: true },
    }),
  ]);

  const { subtreeMap } = buildModuleDurationMap(
    rawModules.map((m) => ({
      id: m.id,
      slug: m.slug,
      parentId: m.parentId,
      category: m.category,
      content: m.content,
      questionCount: m._count.exampleQuestions,
    }))
  );

  const modules = rawModules.map((m) => ({
    id: m.id,
    slug: m.slug,
    title: m.title,
    category: m.category,
    level: m.level,
    parentId: m.parentId,
    estimatedMinutes: subtreeMap.get(m.id) ?? 10,
  }));

  const completedIds = progresses.map((p) => p.moduleId);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} />

      <div className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          <MateriSidebar modules={modules} completedIds={completedIds} />
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
