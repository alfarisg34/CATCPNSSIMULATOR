import { prisma } from "./prisma";
import { hashPassword } from "./auth";
import { UNIFIED_TWK_MODULES } from "../../prisma/seed-data/modules-unified-twk";
import { UNIFIED_TIU_TKP_MODULES } from "../../prisma/seed-data/modules-unified-tiu-tkp";
import { getTwentyExampleQuestions } from "../../prisma/seed-data/expand-module-examples";
import { SEED_SIMULATIONS } from "../../prisma/seed-data/simulations";

let seedPromise: Promise<void> | null = null;

export async function runSeed() {
  // 1. Seed Users (nenisrahmawulandari & admin)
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

  // 2. Seed Unified Non-Overlapping Modules + 20 Example Questions each
  const unifiedModules = [...UNIFIED_TWK_MODULES, ...UNIFIED_TIU_TKP_MODULES];
  const unifiedSlugs = unifiedModules.map((m) => m.slug);

  // Hapus modul lama yang tumpang tindih agar hanya ada 24 modul terpadu
  await prisma.module.deleteMany({
    where: { slug: { notIn: unifiedSlugs } },
  });

  for (const mod of unifiedModules) {
    const twentyQuestions = getTwentyExampleQuestions(mod);
    const existingMod = await prisma.module.findUnique({
      where: { slug: mod.slug },
    });
    if (!existingMod) {
      await prisma.module.create({
        data: {
          slug: mod.slug,
          title: mod.title,
          category: mod.category,
          description: mod.description,
          content: mod.content,
          order: mod.order,
          exampleQuestions: {
            create: twentyQuestions.map((q, idx) => ({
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
    } else {
      await prisma.module.update({
        where: { id: existingMod.id },
        data: {
          title: mod.title,
          description: mod.description,
          content: mod.content,
          order: mod.order,
        },
      });
      const existingCount = await prisma.exampleQuestion.count({
        where: { moduleId: existingMod.id },
      });
      if (existingCount < twentyQuestions.length) {
        const missing = twentyQuestions.slice(existingCount);
        await prisma.exampleQuestion.createMany({
          data: missing.map((q, idx) => ({
            moduleId: existingMod.id,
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
            order: existingCount + idx + 1,
          })),
        });
      }
    }
  }

  // 3. Seed CAT Simulations + Questions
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

export async function ensureSeeded() {
  const userCount = await prisma.user.count();
  if (userCount > 0) return;

  if (!seedPromise) {
    seedPromise = runSeed().finally(() => {
      seedPromise = null;
    });
  }
  await seedPromise;
}
