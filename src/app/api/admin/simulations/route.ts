import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const description =
    typeof body?.description === "string" ? body.description.trim() : "";
  const durationMinutes = Number(body?.durationMinutes) || 100;
  const passingGradeTwk = Number(body?.passingGradeTwk) || 0;
  const passingGradeTiu = Number(body?.passingGradeTiu) || 0;
  const passingGradeTkp = Number(body?.passingGradeTkp) || 0;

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
      durationMinutes,
      passingGradeTwk,
      passingGradeTiu,
      passingGradeTkp,
      isOfficialFormat: false,
      isPublished: true,
    },
  });

  return NextResponse.json({ simulation }, { status: 201 });
}
