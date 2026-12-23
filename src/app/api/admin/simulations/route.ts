import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { invalidateSimulationCatalogCache } from "@/lib/simulation-catalog";

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const description =
    typeof body?.description === "string" ? body.description.trim() : "";
  const program: string =
    typeof body?.program === "string" && body.program.trim()
      ? body.program.trim().toUpperCase()
      : "CPNS";
  const durationMinutes =
    body?.durationMinutes === 0 ? 0 : Number(body?.durationMinutes) || 100;
  const passingGradeTwk = Number(body?.passingGradeTwk) || 0;
  const passingGradeTiu = Number(body?.passingGradeTiu) || 0;
  const passingGradeTkp = Number(body?.passingGradeTkp) || 0;
  const passingGradeTotal =
    body?.passingGradeTotal !== undefined && body?.passingGradeTotal !== null
      ? Number(body.passingGradeTotal) || 0
      : null;
  const isRestricted = Boolean(body?.isRestricted);
  const allowedUserIds = Array.isArray(body?.allowedUserIds)
    ? body.allowedUserIds.filter((id: unknown): id is string => typeof id === "string" && id.trim().length > 0)
    : [];

  if (!title || !description) {
    return NextResponse.json(
      { error: "Judul dan deskripsi simulasi wajib diisi." },
      { status: 400 }
    );
  }

  const slugBase = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const slug = `${slugBase}-${Date.now().toString(36)}`;

  const simulation = await prisma.simulation.create({
    data: {
      slug,
      title,
      description,
      program,
      durationMinutes,
      passingGradeTwk,
      passingGradeTiu,
      passingGradeTkp,
      passingGradeTotal,
      isOfficialFormat: false,
      isRestricted,
      isPublished: true,
      ...(isRestricted && allowedUserIds.length > 0
        ? {
            allowedUsers: {
              create: allowedUserIds.map((uid: string) => ({ userId: uid })),
            },
          }
        : {}),
    },
    include: {
      _count: { select: { questions: true, allowedUsers: true } },
    },
  });

  invalidateSimulationCatalogCache();
  return NextResponse.json({ simulation }, { status: 201 });
}
