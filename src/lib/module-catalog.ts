import { revalidateTag, unstable_cache } from "next/cache";
import { SkdCategory, TrackProgram } from "@prisma/client";
import { invalidateBankSoalCache } from "@/lib/pdf-question-bank";
import { prisma } from "@/lib/prisma";
import { buildModuleDurationMap } from "@/lib/study-time";

export interface CachedModuleItem {
  id: string;
  slug: string;
  title: string;
  program: TrackProgram;
  category: SkdCategory;
  level: number;
  parentId: string | null;
  sourceRef: string | null;
  description: string;
  order: number;
  isRestricted: boolean;
  allowedUserIds: string[];
  questionCount: number;
  childCount: number;
  ownMinutes: number;
  subtreeMinutes: number;
}

export const MODULES_CATALOG_TAG = "modules-catalog";

export const getCachedModuleCatalog = unstable_cache(
  async (): Promise<CachedModuleItem[]> => {
    const rows = await prisma.module.findMany({
      select: {
        id: true,
        slug: true,
        title: true,
        program: true,
        category: true,
        level: true,
        parentId: true,
        sourceRef: true,
        description: true,
        content: true,
        order: true,
        isRestricted: true,
        allowedUsers: {
          select: { userId: true },
        },
        _count: {
          select: {
            exampleQuestions: true,
            children: true,
          },
        },
      },
      orderBy: { order: "asc" },
    });

    const { ownMap, subtreeMap } = buildModuleDurationMap(
      rows.map((m) => ({
        id: m.id,
        slug: m.slug,
        parentId: m.parentId,
        category: m.category,
        content: m.content,
        questionCount: m._count.exampleQuestions,
      }))
    );

    return rows.map((m) => ({
      id: m.id,
      slug: m.slug,
      title: m.title,
      program: m.program,
      category: m.category,
      level: m.level,
      parentId: m.parentId,
      sourceRef: m.sourceRef,
      description: m.description,
      order: m.order,
      isRestricted: m.isRestricted,
      allowedUserIds: m.allowedUsers.map((a) => a.userId),
      questionCount: m._count.exampleQuestions,
      childCount: m._count.children,
      ownMinutes: ownMap.get(m.id) ?? 10,
      subtreeMinutes: subtreeMap.get(m.id) ?? 10,
    }));
  },
  ["modules-catalog-v2"],
  {
    revalidate: 3600,
    tags: [MODULES_CATALOG_TAG],
  }
);

export function invalidateModuleCatalogCache() {
  invalidateBankSoalCache();
  try {
    revalidateTag(MODULES_CATALOG_TAG, "max");
  } catch {
    // ignore outside request lifecycle
  }
}
