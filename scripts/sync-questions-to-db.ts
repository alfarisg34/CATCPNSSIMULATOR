import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";
import { SEED_SIMULATIONS } from "../prisma/seed-data/simulations";

const prisma = new PrismaClient();

async function main() {
  // 1. Bulk update ExampleQuestion from curriculum.json
  const curriculum = JSON.parse(
    fs.readFileSync(
      path.join(process.cwd(), "prisma/seed-data/curriculum.json"),
      "utf8"
    )
  ) as Array<{
    slug: string;
    exampleQuestions: Array<{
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
    }>;
  }>;

  const dbModules = await prisma.module.findMany({
    select: { id: true, slug: true },
  });
  const slugToModId = new Map(dbModules.map((m) => [m.slug, m.id]));

  const exRows: Array<{
    moduleId: string;
    order: number;
    questionText: string;
    imageUrl: string | null;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    optionE: string;
    correctOption: string | null;
    optionScores: Record<string, number> | null;
    explanation: string;
  }> = [];

  for (const mod of curriculum) {
    const moduleId = slugToModId.get(mod.slug);
    if (!moduleId) continue;
    mod.exampleQuestions.forEach((q, idx) => {
      exRows.push({
        moduleId,
        order: idx + 1,
        questionText: q.questionText,
        imageUrl: q.imageUrl ?? null,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        optionE: q.optionE,
        correctOption: q.correctOption ?? null,
        optionScores: q.optionScores ?? null,
        explanation: q.explanation,
      });
    });
  }

  // Batch in chunks of 500 via jsonb_to_recordset
  for (let i = 0; i < exRows.length; i += 500) {
    const chunk = exRows.slice(i, i + 500);
    await prisma.$executeRawUnsafe(
      `UPDATE "ExampleQuestion" AS eq
       SET "questionText" = v."questionText",
           "imageUrl" = v."imageUrl",
           "optionA" = v."optionA",
           "optionB" = v."optionB",
           "optionC" = v."optionC",
           "optionD" = v."optionD",
           "optionE" = v."optionE",
           "correctOption" = v."correctOption",
           "optionScores" = v."optionScores",
           "explanation" = v."explanation"
       FROM jsonb_to_recordset($1::jsonb) AS v(
         "moduleId" text,
         "order" int,
         "questionText" text,
         "imageUrl" text,
         "optionA" text,
         "optionB" text,
         "optionC" text,
         "optionD" text,
         "optionE" text,
         "correctOption" text,
         "optionScores" jsonb,
         "explanation" text
       )
       WHERE eq."moduleId" = v."moduleId" AND eq."order" = v."order"`,
      JSON.stringify(chunk)
    );
  }
  console.log("Bulk synced ExampleQuestions:", exRows.length);

  // 2. Bulk update SimulationQuestion from SEED_SIMULATIONS
  const dbSims = await prisma.simulation.findMany({
    select: { id: true, slug: true },
  });
  const slugToSimId = new Map(dbSims.map((s) => [s.slug, s.id]));

  const simRows: Array<{
    simulationId: string;
    order: number;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    optionE: string;
    correctOption: string | null;
    optionScores: Record<string, number> | null;
    explanation: string;
  }> = [];

  for (const sim of SEED_SIMULATIONS) {
    const simulationId = slugToSimId.get(sim.slug);
    if (!simulationId) continue;
    sim.questions.forEach((q, idx) => {
      simRows.push({
        simulationId,
        order: idx + 1,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        optionE: q.optionE,
        correctOption: q.correctOption ?? null,
        optionScores: q.optionScores ?? null,
        explanation: q.explanation,
      });
    });
  }

  await prisma.$executeRawUnsafe(
    `UPDATE "SimulationQuestion" AS sq
     SET "optionA" = v."optionA",
         "optionB" = v."optionB",
         "optionC" = v."optionC",
         "optionD" = v."optionD",
         "optionE" = v."optionE",
         "correctOption" = v."correctOption",
         "optionScores" = v."optionScores",
         "explanation" = v."explanation"
     FROM jsonb_to_recordset($1::jsonb) AS v(
       "simulationId" text,
       "order" int,
       "optionA" text,
       "optionB" text,
       "optionC" text,
       "optionD" text,
       "optionE" text,
       "correctOption" text,
       "optionScores" jsonb,
       "explanation" text
     )
     WHERE sq."simulationId" = v."simulationId" AND sq."order" = v."order"`,
    JSON.stringify(simRows)
  );
  console.log("Bulk synced SimulationQuestions:", simRows.length);

  await prisma.$disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
