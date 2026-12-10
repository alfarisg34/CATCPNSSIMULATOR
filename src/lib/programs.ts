import { prisma } from "@/lib/prisma";

const gProg = globalThis as typeof globalThis & {
  __cpnsProgramsSeeded?: boolean;
};

const DEFAULT_PROGRAMS = [
  {
    code: "CPNS",
    name: "CPNS (SKD: TWK, TIU, TKP)",
    description:
      "Program persiapan Seleksi Kompetensi Dasar (SKD) CPNS meliputi materi & simulasi TWK, TIU, dan TKP.",
    isActive: true,
    isDefault: true,
    order: 1,
  },
  {
    code: "PBJP",
    name: "PBJP Level-1",
    description:
      "Program pelatihan dan uji kompetensi Pengadaan Barang/Jasa Pemerintah (PBJP) Level-1.",
    isActive: true,
    isDefault: false,
    order: 2,
  },
];

export async function ensureDefaultPrograms(): Promise<void> {
  if (gProg.__cpnsProgramsSeeded) return;
  const count = await prisma.program.count();
  if (count === 0) {
    for (const p of DEFAULT_PROGRAMS) {
      await prisma.program.upsert({
        where: { code: p.code },
        create: p,
        update: {},
      });
    }
  }
  gProg.__cpnsProgramsSeeded = true;
}

export async function getPrograms(onlyActive = false) {
  await ensureDefaultPrograms();
  return prisma.program.findMany({
    where: onlyActive ? { isActive: true } : undefined,
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
  });
}
