import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

function stripGrasindoBlurb(text) {
  if (!text) return text;
  return text
    .replace(/\s*CPNS\s*\(Calon Pegawai Negeri Sipil\)\s*dan PPPK[\s\S]*$/i, "")
    .replace(/\s*A\.\s*Memutuskan untuk mencoba lomba lari yang lebih mudah[\s\S]*$/i, "")
    .trim();
}

const FIXED_TKP18 = {
  questionText:
    "Tugas Anda berhasil terselesaikan sebelum tenggat waktu dan mendapat apresiasi yang baik dari pimpinan, lantas apa sikap Anda selanjutnya?",
  optionC:
    "Berkonsultasi dengan atasan untuk apa yang bisa Anda lakukan selanjutnya setelah ini.",
  optionScores: { A: 1, B: 3, C: 5, D: 2, E: 4 },
  explanation:
    "Soal ini menguji kerendahan hati, pengendalian diri saat mendapat pujian, dan profesionalisme kerja. Opsi C (poin 5) menunjukkan sikap rendah hati sekaligus proaktif mencari kontribusi kerja berikutnya. Opsi E (poin 4) tetap bersikap tenang tanpa tinggi hati. Opsi B (poin 3) sekadar bersantai, sedangkan D (poin 2) bersikap pamer dan A (poin 1) justru memerintah atasan demi pengakuan pribadi.",
};

async function main() {
  // 1. Find & fix Grasindo blurbs / lomba lari glue / apresiaisi in ExampleQuestion & SimulationQuestion
  const exBlurbs = await prisma.exampleQuestion.findMany({
    where: {
      OR: [
        { explanation: { contains: "Grasindo Publisher" } },
        { explanation: { contains: "Harga P. Jawa" } },
        { explanation: { contains: "mencoba lomba lari" } },
      ],
    },
  });
  let exFixed = 0;
  for (const q of exBlurbs) {
    const cleaned = stripGrasindoBlurb(q.explanation);
    if (cleaned !== q.explanation) {
      await prisma.exampleQuestion.update({ where: { id: q.id }, data: { explanation: cleaned } });
      exFixed++;
    }
  }

  const simBlurbs = await prisma.simulationQuestion.findMany({
    where: {
      OR: [
        { explanation: { contains: "Grasindo Publisher" } },
        { explanation: { contains: "Harga P. Jawa" } },
        { explanation: { contains: "mencoba lomba lari" } },
      ],
    },
  });
  let simFixed = 0;
  for (const q of simBlurbs) {
    const cleaned = stripGrasindoBlurb(q.explanation);
    if (cleaned !== q.explanation) {
      await prisma.simulationQuestion.update({ where: { id: q.id }, data: { explanation: cleaned } });
      simFixed++;
    }
  }

  // 2. Fix TKP #18 ("apresiaisi" / A=5, D=4, C=3) across ExampleQuestion & SimulationQuestion
  const tkp18Ex = await prisma.exampleQuestion.updateMany({
    where: { questionText: { contains: "berhasil terselesaikan sebelum tenggat waktu" } },
    data: FIXED_TKP18,
  });
  const tkp18Sim = await prisma.simulationQuestion.updateMany({
    where: { questionText: { contains: "berhasil terselesaikan sebelum tenggat waktu" } },
    data: FIXED_TKP18,
  });

  // 3. Clean pdf-question-bank.json
  const bankPath = path.resolve("src/lib/pdf-question-bank.json");
  const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
  let bankFixed = 0;
  for (const q of bank) {
    let dirty = false;
    if (q.explanation) {
      const cleaned = stripGrasindoBlurb(q.explanation);
      if (cleaned !== q.explanation) {
        q.explanation = cleaned;
        dirty = true;
      }
    }
    if ((q.questionText || "").includes("berhasil terselesaikan sebelum tenggat waktu")) {
      q.questionText = FIXED_TKP18.questionText;
      q.optionC = FIXED_TKP18.optionC;
      q.optionScores = FIXED_TKP18.optionScores;
      q.explanation = FIXED_TKP18.explanation;
      dirty = true;
    }
    if (dirty) bankFixed++;
  }
  fs.writeFileSync(bankPath, JSON.stringify(bank, null, 2), "utf8");

  // 4. Clean curriculum.json
  const currPath = path.resolve("prisma/seed-data/curriculum.json");
  const curr = JSON.parse(fs.readFileSync(currPath, "utf8"));
  let currFixed = 0;
  for (const mod of curr) {
    for (const q of mod.exampleQuestions ?? []) {
      let dirty = false;
      if (q.explanation) {
        const cleaned = stripGrasindoBlurb(q.explanation);
        if (cleaned !== q.explanation) {
          q.explanation = cleaned;
          dirty = true;
        }
      }
      if ((q.questionText || "").includes("berhasil terselesaikan sebelum tenggat waktu")) {
        q.questionText = FIXED_TKP18.questionText;
        q.optionC = FIXED_TKP18.optionC;
        q.optionScores = FIXED_TKP18.optionScores;
        q.explanation = FIXED_TKP18.explanation;
        dirty = true;
      }
      if (dirty) currFixed++;
    }
  }
  fs.writeFileSync(currPath, JSON.stringify(curr, null, 2), "utf8");

  console.log({
    exBlurbsCleaned: exFixed,
    simBlurbsCleaned: simFixed,
    tkp18ExUpdated: tkp18Ex.count,
    tkp18SimUpdated: tkp18Sim.count,
    bankFixed,
    currFixed,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
