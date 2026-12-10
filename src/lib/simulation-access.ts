import { Prisma, Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export function buildVisibleSimulationsWhere(
  userId: string,
  role: Role,
  hasCpnsAccess = true,
  hasPbjpAccess = false,
  allowedProgramCodes?: string[]
): Prisma.SimulationWhereInput {
  if (role === "ADMIN") {
    return { isPublished: true };
  }
  if (allowedProgramCodes) {
    return {
      isPublished: true,
      program:
        allowedProgramCodes.length > 0
          ? { in: allowedProgramCodes }
          : { in: ["__NONE__"] },
      OR: [
        { isRestricted: false },
        { allowedUsers: { some: { userId } } },
      ],
    };
  }
  const blockedPrograms: string[] = [];
  if (!hasCpnsAccess) blockedPrograms.push("CPNS");
  if (!hasPbjpAccess) blockedPrograms.push("PBJP");
  return {
    isPublished: true,
    ...(blockedPrograms.length > 0
      ? { program: { notIn: blockedPrograms } }
      : {}),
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
  hasCpnsAccess = true,
  hasPbjpAccess = false,
  allowedProgramCodes?: string[]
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
  if (allowedProgramCodes) {
    if (!allowedProgramCodes.includes(sim.program)) {
      return { allowed: false, exists: true, isPublished: true };
    }
  } else if (
    (sim.program === "CPNS" && !hasCpnsAccess) ||
    (sim.program === "PBJP" && !hasPbjpAccess)
  ) {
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
    program: string;
    isRestricted: boolean;
    allowedUserIds: string[];
  }
>(
  modules: T[],
  userId: string,
  role: Role,
  hasCpnsAccess = true,
  hasPbjpAccess = false,
  allowedProgramCodes?: string[]
): T[] {
  if (role === "ADMIN") return modules;
  return modules.filter((m) => {
    if (allowedProgramCodes) {
      if (!allowedProgramCodes.includes(m.program)) return false;
    } else {
      if (m.program === "CPNS" && !hasCpnsAccess) return false;
      if (m.program === "PBJP" && !hasPbjpAccess) return false;
    }
    return !m.isRestricted || m.allowedUserIds.includes(userId);
  });
}
