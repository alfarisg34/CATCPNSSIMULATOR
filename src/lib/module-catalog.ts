import { cache } from "react";
import { revalidateTag, unstable_cache } from "next/cache";
import { SkdCategory } from "@prisma/client";
import { invalidateBankSoalCache } from "@/lib/pdf-question-bank";
import { prisma } from "@/lib/prisma";
import { buildModuleDurationMap } from "@/lib/study-time";

export interface CachedModuleItem {
  id: string;
  slug: string;
  title: string;
  program: string;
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

export interface CachedModuleDetail {
  id: string;
  slug: string;
  title: string;
  category: SkdCategory;
  level: number;
  description: string;
  content: string;
  materialPdfUrls: unknown;
  parent: {
    slug: string;
    title: string;
    parent: { slug: string; title: string } | null;
  } | null;
  children: Array<{
    id: string;
    slug: string;
    title: string;
    _count: { exampleQuestions: number };
  }>;
  exampleQuestions: Array<{
    id: string;
    questionText: string;
    imageUrl: string | null;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    optionE: string;
    correctOption: string | null;
    optionScores: unknown;
    explanation: string;
  }>;
}

export const getCachedModuleDetail = unstable_cache(
  async (slug: string): Promise<CachedModuleDetail | null> => {
    return prisma.module.findUnique({
      where: { slug },
      select: {
        id: true,
        slug: true,
        title: true,
        category: true,
        level: true,
        description: true,
        content: true,
        materialPdfUrls: true,
        parent: {
          select: {
            slug: true,
            title: true,
            parent: { select: { slug: true, title: true } },
          },
        },
        children: {
          orderBy: { order: "asc" },
          select: {
            id: true,
            slug: true,
            title: true,
            _count: { select: { exampleQuestions: true } },
          },
        },
        exampleQuestions: {
          orderBy: { order: "asc" },
          select: {
            id: true,
            questionText: true,
            imageUrl: true,
            optionA: true,
            optionB: true,
            optionC: true,
            optionD: true,
            optionE: true,
            correctOption: true,
            optionScores: true,
            explanation: true,
          },
        },
      },
    });
  },
  ["module-detail-v1"],
  {
    revalidate: 3600,
    tags: [MODULES_CATALOG_TAG],
  }
);

export const getUserCompletedModuleIds = cache(
  async (userId: string): Promise<string[]> => {
    const progresses = await prisma.moduleProgress.findMany({
      where: { userId },
      select: { moduleId: true },
    });
    return progresses.map((p) => p.moduleId);
  }
);
