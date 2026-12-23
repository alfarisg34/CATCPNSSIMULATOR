import { revalidateTag, unstable_cache } from "next/cache";
import { Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface CachedSimulationItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  program: string;
  durationMinutes: number;
  isOfficialFormat: boolean;
  isRestricted: boolean;
  passingGradeTwk: number;
  passingGradeTiu: number;
  passingGradeTkp: number;
  passingGradeTotal: number | null;
  allowedUserIds: string[];
  totalQuestions: number;
  twkCount: number;
  tiuCount: number;
  tkpCount: number;
  pbjpCount: number;
}

export const SIMULATIONS_CATALOG_TAG = "simulations-catalog";

export const getCachedSimulationCatalog = unstable_cache(
  async (): Promise<CachedSimulationItem[]> => {
    const [simulations, questionCategoryCounts] = await Promise.all([
      prisma.simulation.findMany({
        where: { isPublished: true },
        select: {
          id: true,
          slug: true,
          title: true,
          description: true,
          program: true,
          durationMinutes: true,
          isOfficialFormat: true,
          isRestricted: true,
          passingGradeTwk: true,
          passingGradeTiu: true,
          passingGradeTkp: true,
          passingGradeTotal: true,
          allowedUsers: { select: { userId: true } },
          _count: { select: { questions: true } },
        },
        orderBy: { createdAt: "asc" },
      }),
      prisma.simulationQuestion.groupBy({
        by: ["simulationId", "category"],
        _count: { _all: true },
      }),
    ]);

    const catCountMap = new Map<
      string,
      { TWK: number; TIU: number; TKP: number; PBJP: number }
    >();
    for (const row of questionCategoryCounts) {
      const cur = catCountMap.get(row.simulationId) ?? {
        TWK: 0,
        TIU: 0,
        TKP: 0,
        PBJP: 0,
      };
      cur[row.category] = row._count._all;
      catCountMap.set(row.simulationId, cur);
    }

    return simulations.map((sim) => {
      const counts = catCountMap.get(sim.id) ?? {
        TWK: 0,
        TIU: 0,
        TKP: 0,
        PBJP: 0,
      };
      return {
        id: sim.id,
        slug: sim.slug,
        title: sim.title,
        description: sim.description,
        program: sim.program,
        durationMinutes: sim.durationMinutes,
        isOfficialFormat: sim.isOfficialFormat,
        isRestricted: sim.isRestricted,
        passingGradeTwk: sim.passingGradeTwk,
        passingGradeTiu: sim.passingGradeTiu,
        passingGradeTkp: sim.passingGradeTkp,
        passingGradeTotal: sim.passingGradeTotal,
        allowedUserIds: sim.allowedUsers.map((u) => u.userId),
        totalQuestions: sim._count.questions,
        twkCount: counts.TWK,
        tiuCount: counts.TIU,
        tkpCount: counts.TKP,
        pbjpCount: counts.PBJP,
      };
    });
  },
  ["simulations-catalog-v1"],
  {
    revalidate: 3600,
    tags: [SIMULATIONS_CATALOG_TAG],
  }
);

export function filterVisibleSimulations(
  simulations: CachedSimulationItem[],
  userId: string,
  role: Role,
  hasCpnsAccess = true,
  hasPbjpAccess = false,
  allowedProgramCodes?: string[]
): CachedSimulationItem[] {
  if (role === "ADMIN") {
    return simulations;
  }

  return simulations.filter((sim) => {
    if (allowedProgramCodes) {
      if (!allowedProgramCodes.includes(sim.program)) {
        return false;
      }
    } else if (
      (sim.program === "CPNS" && !hasCpnsAccess) ||
      (sim.program === "PBJP" && !hasPbjpAccess)
    ) {
      return false;
    }

    if (!sim.isRestricted) return true;
    return sim.allowedUserIds.includes(userId);
  });
}

export function invalidateSimulationCatalogCache() {
  try {
    revalidateTag(SIMULATIONS_CATALOG_TAG, "max");
  } catch {
    // ignore outside request lifecycle
  }
}
