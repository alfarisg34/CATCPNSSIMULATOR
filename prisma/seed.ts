import { runSeed } from "../src/lib/ensure-seeded";
import { prisma } from "../src/lib/prisma";

async function main() {
  console.log("Memulai seeding database Simulasi CAT CPNS 2026...");
  await runSeed();
  console.log("Seeding selesai!");
}

main()
  .catch((e) => {
    console.error("Gagal melakukan seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
