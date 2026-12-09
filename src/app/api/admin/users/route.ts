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
  const grantCpnsAccess =
    body?.grantCpnsAccess !== undefined ? Boolean(body.grantCpnsAccess) : true;
  const grantPbjpAccess = Boolean(body?.grantPbjpAccess);
  const rawPassword =
    typeof body?.password === "string" && body.password.trim()
      ? body.password.trim()
      : "catcpnssimulator";

  const [pbjpMods, pbjpSims] =
    grantPbjpAccess && role === "USER"
      ? await Promise.all([
          prisma.module.findMany({
            where: { program: "PBJP", isRestricted: true },
            select: { id: true },
          }),
          prisma.simulation.findMany({
            where: { program: "PBJP", isRestricted: true },
            select: { id: true },
          }),
        ])
      : [[], []];

  const created = await prisma.user.create({
    data: {
      username,
      name,
      passwordHash: await hashPassword(rawPassword),
      role,
      hasCpnsAccess: role === "ADMIN" ? true : grantCpnsAccess,
      ...(pbjpMods.length > 0
        ? {
            moduleAccesses: {
              create: pbjpMods.map((m) => ({ moduleId: m.id })),
            },
          }
        : {}),
      ...(pbjpSims.length > 0
        ? {
            simulationAccesses: {
              create: pbjpSims.map((s) => ({ simulationId: s.id })),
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
      createdAt: true,
    },
  });

  if (pbjpMods.length > 0) {
    invalidateModuleCatalogCache();
  }

  return NextResponse.json(
    {
      user: {
        ...created,
        hasCpnsAccess: role === "ADMIN" || created.hasCpnsAccess,
        hasPbjpAccess: role === "ADMIN" || grantPbjpAccess,
        pbjpModuleCount: pbjpMods.length,
        pbjpSimulationCount: pbjpSims.length,
      },
    },
    { status: 201 }
  );

  return NextResponse.json({ user: created }, { status: 201 });
}
