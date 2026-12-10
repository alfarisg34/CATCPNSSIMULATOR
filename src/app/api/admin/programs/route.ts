import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { ensureDefaultPrograms } from "@/lib/programs";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const onlyActive = req.nextUrl.searchParams.get("onlyActive") === "true";

  await ensureDefaultPrograms();
  const [programs, modCounts, simCounts] = await Promise.all([
    prisma.program.findMany({
      where: onlyActive ? { isActive: true } : undefined,
      include: { _count: { select: { userAccesses: true } } },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    }),
    prisma.module.groupBy({
      by: ["program"],
      _count: { _all: true },
    }),
    prisma.simulation.groupBy({
      by: ["program"],
      _count: { _all: true },
    }),
  ]);

  const modMap = new Map(modCounts.map((m) => [m.program, m._count._all]));
  const simMap = new Map(simCounts.map((s) => [s.program, s._count._all]));

  return NextResponse.json({
    programs: programs.map((p) => ({
      id: p.id,
      code: p.code,
      name: p.name,
      description: p.description,
      isActive: p.isActive,
      isDefault: p.isDefault,
      order: p.order,
      createdAt: p.createdAt.toISOString(),
      moduleCount: modMap.get(p.code) ?? 0,
      simulationCount: simMap.get(p.code) ?? 0,
      userCount: p._count.userAccesses,
    })),
  });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const rawCode =
    typeof body?.code === "string"
      ? body.code
          .trim()
          .toUpperCase()
          .replace(/[^A-Z0-9_-]+/g, "_")
          .replace(/^_+|_+$/g, "")
      : "";
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const description =
    typeof body?.description === "string" ? body.description.trim() : "";
  const isActive = body?.isActive !== undefined ? Boolean(body.isActive) : true;
  const isDefault = Boolean(body?.isDefault);
  const order = Number.isFinite(Number(body?.order)) ? Number(body.order) : 0;

  if (!rawCode || rawCode.length < 2 || rawCode.length > 24) {
    return NextResponse.json(
      { error: "Kode program harus 2–24 karakter (huruf kapital, angka, _ atau -)." },
      { status: 400 }
    );
  }
  if (!name) {
    return NextResponse.json(
      { error: "Nama program wajib diisi." },
      { status: 400 }
    );
  }

  const existing = await prisma.program.findUnique({ where: { code: rawCode } });
  if (existing) {
    return NextResponse.json(
      { error: `Kode program "${rawCode}" sudah terdaftar.` },
      { status: 409 }
    );
  }

  const created = await prisma.program.create({
    data: {
      code: rawCode,
      name,
      description,
      isActive,
      isDefault,
      order,
    },
  });

  return NextResponse.json(
    {
      program: {
        ...created,
        createdAt: created.createdAt.toISOString(),
        moduleCount: 0,
        simulationCount: 0,
        userCount: 0,
      },
    },
    { status: 201 }
  );
}
