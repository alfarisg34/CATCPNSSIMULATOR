import { NextRequest, NextResponse } from "next/server";
import { SkdCategory, TrackProgram } from "@prisma/client";
import { getSessionUser } from "@/lib/auth";
import { invalidateModuleCatalogCache } from "@/lib/module-catalog";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const description =
    typeof body?.description === "string" ? body.description.trim() : "";
  const category = body?.category as SkdCategory;
  const program: TrackProgram =
    body?.program === "PBJP" || category === "PBJP" ? "PBJP" : "CPNS";
  const level = Number(body?.level) || 1;
  const parentId =
    typeof body?.parentId === "string" && body.parentId.trim()
      ? body.parentId.trim()
      : null;
  const order = Number(body?.order) || 0;

  if (!title || !["TWK", "TIU", "TKP", "PBJP"].includes(category)) {
    return NextResponse.json(
      { error: "Judul dan kategori (TWK/TIU/TKP/PBJP) wajib diisi." },
      { status: 400 }
    );
  }

  let slug =
    typeof body?.slug === "string" && body.slug.trim()
      ? body.slug
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, "-")
          .replace(/(^-|-$)/g, "")
      : `${category.toLowerCase()}-${title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "")}`;

  const existing = await prisma.module.findUnique({ where: { slug } });
  if (existing) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  const materialPdfUrls = Array.isArray(body?.materialPdfUrls)
    ? body.materialPdfUrls
        .filter((u: unknown): u is string => typeof u === "string" && u.trim().length > 0)
        .map((u: string) => u.trim())
    : undefined;

  const created = await prisma.module.create({
    data: {
      slug,
      title,
      program,
      category,
      level: Math.min(3, Math.max(1, level)),
      parentId: level > 1 ? parentId : null,
      description: description || `Materi ${title}`,
      content: "",
      order,
      ...(materialPdfUrls ? { materialPdfUrls } : {}),
    },
    include: {
      parent: { select: { id: true, title: true } },
      _count: { select: { children: true, exampleQuestions: true } },
    },
  });

  invalidateModuleCatalogCache();
  return NextResponse.json({ module: created }, { status: 201 });
}
