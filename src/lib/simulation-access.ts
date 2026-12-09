import { Prisma, Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export function buildVisibleSimulationsWhere(
  userId: string,
  role: Role
): Prisma.SimulationWhereInput {
  if (role === "ADMIN") {
    return { isPublished: true };
  }
  return {
    isPublished: true,
    OR: [
      { isRestricted: false },
      { allowedUsers: { some: { userId } } },
    ],
  };
}

export async function canUserAccessSimulation(
  simulationId: string,
  userId: string,
  role: Role
): Promise<{ allowed: boolean; exists: boolean; isPublished: boolean }> {
  const sim = await prisma.simulation.findUnique({
    where: { id: simulationId },
    select: {
      id: true,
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
  if (!sim.isRestricted) {
    return { allowed: true, exists: true, isPublished: true };
  }
  return {
    allowed: sim.allowedUsers.length > 0,
    exists: true,
    isPublished: true,
  };
}

export async function canUserAccessModule(
  moduleId: string,
  userId: string,
  role: Role
): Promise<boolean> {
  if (role === "ADMIN") return true;
  const mod = await prisma.module.findUnique({
    where: { id: moduleId },
    select: {
      isRestricted: true,
      allowedUsers: {
        where: { userId },
        select: { id: true },
        take: 1,
      },
    },
  });
  if (!mod) return false;
  if (!mod.isRestricted) return true;
  return mod.allowedUsers.length > 0;
}

export function filterVisibleModules<
  T extends { isRestricted: boolean; allowedUserIds: string[] }
>(modules: T[], userId: string, role: Role): T[] {
  if (role === "ADMIN") return modules;
  return modules.filter(
    (m) => !m.isRestricted || m.allowedUserIds.includes(userId)
  );
}
