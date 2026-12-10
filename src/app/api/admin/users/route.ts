import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, hashPassword } from "@/lib/auth";
import { invalidateModuleCatalogCache } from "@/lib/module-catalog";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const username =
    typeof body?.username === "string" ? body.username.trim() : "";
  const name =
    typeof body?.name === "string" && body.name.trim()
      ? body.name.trim()
      : username;

  if (!username) {
    return NextResponse.json(
      { error: "Username wajib diisi." },
      { status: 400 }
    );
  }

  if (/\s/.test(username)) {
    return NextResponse.json(
      { error: "Username tidak boleh mengandung spasi." },
      { status: 400 }
    );
  }

  const existing = await prisma.user.findFirst({
    where: { username: { equals: username, mode: "insensitive" } },
  });

  if (existing) {
    return NextResponse.json(
      { error: `Username "${username}" sudah terdaftar.` },
      { status: 409 }
    );
  }

  const role = body?.role === "ADMIN" ? "ADMIN" : "USER";
  const grantedCodes: string[] = Array.isArray(body?.grantedProgramCodes)
    ? body.grantedProgramCodes
        .filter((c: unknown): c is string => typeof c === "string")
        .map((c: string) => c.trim().toUpperCase())
    : [
        ...(body?.grantCpnsAccess !== false ? ["CPNS"] : []),
        ...(body?.grantPbjpAccess ? ["PBJP"] : []),
      ];
  const grantCpnsAccess = grantedCodes.includes("CPNS");
  const grantPbjpAccess = grantedCodes.includes("PBJP");
  const rawPassword =
    typeof body?.password === "string" && body.password.trim()
      ? body.password.trim()
      : "catcpnssimulator";

  const matchedPrograms =
    role === "USER" && grantedCodes.length > 0
      ? await prisma.program.findMany({
          where: { code: { in: grantedCodes } },
          select: { id: true, code: true },
        })
      : [];

  const created = await prisma.user.create({
    data: {
      username,
      name,
      passwordHash: await hashPassword(rawPassword),
      role,
      hasCpnsAccess: role === "ADMIN" ? true : grantCpnsAccess,
      hasPbjpAccess: role === "ADMIN" ? true : grantPbjpAccess,
      ...(matchedPrograms.length > 0
        ? {
            programAccesses: {
              create: matchedPrograms.map((p) => ({ programId: p.id })),
            },
          }
        : {}),
    },
    select: {
      id: true,
      username: true,
      name: true,
      role: true,
      hasCpnsAccess: true,
      hasPbjpAccess: true,
      createdAt: true,
    },
  });

  return NextResponse.json(
    {
      user: {
        ...created,
        hasCpnsAccess: role === "ADMIN" || created.hasCpnsAccess,
        hasPbjpAccess: role === "ADMIN" || created.hasPbjpAccess,
        activeProgramCodes:
          role === "ADMIN" ? ["CPNS", "PBJP"] : grantedCodes,
        pbjpModuleCount: 0,
        pbjpSimulationCount: 0,
      },
    },
    { status: 201 }
  );

  return NextResponse.json({ user: created }, { status: 201 });
}
