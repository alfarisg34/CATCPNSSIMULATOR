import fs from "node:fs";
import path from "node:path";
import { SkdCategory } from "@prisma/client";
import { prisma } from "./prisma";
import { hashPassword } from "./auth";

interface CurriculumQuestion {
  questionText: string;
  imageUrl?: string | null;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctOption?: string | null;
  optionScores?: Record<string, number> | null;
  explanation: string;
}

interface CurriculumModule {
  slug: string;
  title: string;
  category: SkdCategory;
  level: number;
  parentSlug: string | null;
  sourceRef: string | null;
  description: string;
  content: string;
  order: number;
  exampleQuestions: CurriculumQuestion[];
}

let seedPromise: Promise<void> | null = null;

export async function runSeed() {
  // 1. Seed Users
  const existingUser = await prisma.user.findUnique({
    where: { username: "nenisrahmawulandari" },
  });
  if (!existingUser) {
    await prisma.user.create({
      data: {
        username: "nenisrahmawulandari",
        name: "Nenis Rahma Wulandari",
        passwordHash: await hashPassword("nenis123"),
        role: "USER",
      },
    });
  }

  const existingUser2 = await prisma.user.findUnique({
    where: { username: "alfarisidnanghilmana" },
  });
  if (!existingUser2) {
    await prisma.user.create({
      data: {
        username: "alfarisidnanghilmana",
        name: "Alfarisi Dnan Ghilmana",
        passwordHash: await hashPassword("alfari123"),
        role: "USER",
      },
    });
  }

  const existingAdmin = await prisma.user.findUnique({
    where: { username: "admin" },
  });
  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        username: "admin",
        name: "Administrator CPNS",
        passwordHash: await hashPassword("admin123"),
        role: "ADMIN",
      },
    });
  }

  // 2. Seed 3-Level Hierarchical Modules + 3,555 Unique Example Questions
  const curriculumPath = path.join(
    process.cwd(),
    "prisma",
    "seed-data",
    "curriculum.json"
  );
  const curriculum: CurriculumModule[] = JSON.parse(
    fs.readFileSync(curriculumPath, "utf-8")
  );

  const [modCount, eqCount] = await Promise.all([
    prisma.module.count(),
    prisma.exampleQuestion.count(),
  ]);

  if (modCount !== curriculum.length || eqCount < 3500) {
    await prisma.module.deleteMany({});

    const slugToId = new Map<string, string>();

    for (const targetLevel of [1, 2, 3]) {
      const levelMods = curriculum.filter((m) => m.level === targetLevel);
      for (const mod of levelMods) {
        const parentId = mod.parentSlug
          ? (slugToId.get(mod.parentSlug) ?? null)
          : null;
        const created = await prisma.module.create({
          data: {
            slug: mod.slug,
            title: mod.title,
            category: mod.category,
            level: mod.level,
            parentId,
            sourceRef: mod.sourceRef,
            description: mod.description,
            content: mod.content,
            order: mod.order,
          },
          select: { id: true },
        });
        slugToId.set(mod.slug, created.id);
      }
    }

    const allQuestions = curriculum.flatMap((mod) => {
      const moduleId = slugToId.get(mod.slug)!;
      return mod.exampleQuestions.map((q, idx) => ({
        moduleId,
        questionText: q.questionText,
        imageUrl: q.imageUrl ?? null,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        optionE: q.optionE,
        correctOption: q.correctOption ?? null,
        optionScores: q.optionScores ?? undefined,
        explanation: q.explanation,
        order: idx + 1,
      }));
    });

    const chunkSize = 500;
    for (let i = 0; i < allQuestions.length; i += chunkSize) {
      await prisma.exampleQuestion.createMany({
        data: allQuestions.slice(i, i + chunkSize),
      });
    }
  }

  // 2b. Ensure KepmenPANRB No. 674 Tahun 2026 modules exist
  const { KEPMENPANRB_2026_MODULES } = await import(
    "../../prisma/seed-data/kepmenpanrb-2026-modules"
  );
  for (const mod26 of KEPMENPANRB_2026_MODULES) {
    const existing = await prisma.module.findUnique({
      where: { slug: mod26.slug },
      select: { id: true },
    });
    if (!existing) {
      const parent = await prisma.module.findUnique({
        where: { slug: mod26.parentSlug },
        select: { id: true },
      });
      await prisma.module.create({
        data: {
          slug: mod26.slug,
          title: mod26.title,
          category: mod26.category,
          level: mod26.level,
          parentId: parent?.id ?? null,
          sourceRef: mod26.sourceRef,
          description: mod26.description,
          content: mod26.content,
          order: mod26.order,
          materialPdfUrls: mod26.materialPdfUrls,
          exampleQuestions: {
            create: mod26.exampleQuestions.map((q, idx) => ({
              questionText: q.questionText,
              imageUrl: q.imageUrl ?? null,
              optionA: q.optionA,
              optionB: q.optionB,
              optionC: q.optionC,
              optionD: q.optionD,
              optionE: q.optionE,
              correctOption: q.correctOption ?? null,
              optionScores: q.optionScores ?? undefined,
              explanation: q.explanation,
              order: idx + 1,
            })),
          },
        },
      });
    }
  }

  // 3. Seed CAT Simulations + Questions
  const { SEED_SIMULATIONS } = await import(
    "../../prisma/seed-data/simulations"
  );
  for (const sim of SEED_SIMULATIONS) {
    const existingSim = await prisma.simulation.findUnique({
      where: { slug: sim.slug },
    });
    if (!existingSim) {
      await prisma.simulation.create({
        data: {
          slug: sim.slug,
          title: sim.title,
          description: sim.description,
          durationMinutes: sim.durationMinutes,
          isOfficialFormat: sim.isOfficialFormat,
          passingGradeTwk: sim.passingGradeTwk,
          passingGradeTiu: sim.passingGradeTiu,
          passingGradeTkp: sim.passingGradeTkp,
          isPublished: true,
          questions: {
            create: sim.questions.map((q, idx) => ({
              category: q.category,
              subtopic: q.subtopic,
              questionText: q.questionText,
              imageUrl: q.imageUrl ?? null,
              optionA: q.optionA,
              optionB: q.optionB,
              optionC: q.optionC,
              optionD: q.optionD,
              optionE: q.optionE,
              correctOption: q.correctOption ?? null,
              optionScores: q.optionScores ?? undefined,
              explanation: q.explanation,
              order: idx + 1,
            })),
          },
        },
      });
    }
  }
}

const globalSeedState = globalThis as typeof globalThis & {
  __cpnsSeededVerified?: boolean;
};

export async function ensureSeeded() {
  if (globalSeedState.__cpnsSeededVerified) return;

  const userCount = await prisma.user.count();
  if (userCount > 0) {
    globalSeedState.__cpnsSeededVerified = true;
    return;
  }

  if (!seedPromise) {
    seedPromise = runSeed()
      .then(() => {
        globalSeedState.__cpnsSeededVerified = true;
      })
      .finally(() => {
        seedPromise = null;
      });
  }
  await seedPromise;
}
