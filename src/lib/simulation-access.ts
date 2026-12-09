import { Prisma, Role, TrackProgram } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export function buildVisibleSimulationsWhere(
  userId: string,
  role: Role,
  hasCpnsAccess = true
): Prisma.SimulationWhereInput {
  if (role === "ADMIN") {
    return { isPublished: true };
  }
  return {
    isPublished: true,
    ...(hasCpnsAccess ? {} : { NOT: { program: "CPNS" } }),
    OR: [
      { isRestricted: false },
      { allowedUsers: { some: { userId } } },
    ],
  };
}

export async function canUserAccessSimulation(
  simulationId: string,
  userId: string,
  role: Role,
  hasCpnsAccess = true
): Promise<{ allowed: boolean; exists: boolean; isPublished: boolean }> {
  const sim = await prisma.simulation.findUnique({
    where: { id: simulationId },
    select: {
      id: true,
      program: true,
      isPublished: true,
      isRestricted: true,
      allowedUsers: {
        where: { userId },
        select: { id: true },
        take: 1,
      },
    },
  });

  if (!sim) {
    return { allowed: false, exists: false, isPublished: false };
  }
  if (role === "ADMIN") {
    return { allowed: true, exists: true, isPublished: sim.isPublished };
  }
  if (!sim.isPublished) {
    return { allowed: false, exists: true, isPublished: false };
  }
  if (sim.program === "CPNS" && !hasCpnsAccess) {
    return { allowed: false, exists: true, isPublished: true };
  }
  if (!sim.isRestricted) {
    return { allowed: true, exists: true, isPublished: true };
  }
  return {
    allowed: sim.allowedUsers.length > 0,
    exists: true,
    isPublished: true,
  };
}

export function filterVisibleModules<
  T extends {
    program: TrackProgram;
    isRestricted: boolean;
    allowedUserIds: string[];
  }
>(modules: T[], userId: string, role: Role, hasCpnsAccess = true): T[] {
  if (role === "ADMIN") return modules;
  return modules.filter((m) => {
    if (m.program === "CPNS" && !hasCpnsAccess) return false;
    return !m.isRestricted || m.allowedUserIds.includes(userId);
  });
}
