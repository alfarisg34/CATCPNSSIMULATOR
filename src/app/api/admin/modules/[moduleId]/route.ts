import { NextRequest, NextResponse } from "next/server";
import { Prisma, SkdCategory } from "@prisma/client";
import { getSessionUser } from "@/lib/auth";
import { invalidateModuleCatalogCache } from "@/lib/module-catalog";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ moduleId: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { moduleId } = await context.params;
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const existing = await prisma.module.findUnique({ where: { id: moduleId } });
  if (!existing) {
    return NextResponse.json({ error: "Modul tidak ditemukan." }, { status: 404 });
  }

  const title =
    typeof body.title === "string" && body.title.trim()
      ? body.title.trim()
      : existing.title;
  const slug =
    typeof body.slug === "string" && body.slug.trim()
      ? body.slug
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, "-")
          .replace(/(^-|-$)/g, "")
      : existing.slug;
  const category = ["TWK", "TIU", "TKP", "PBJP"].includes(body.category)
    ? (body.category as SkdCategory)
    : existing.category;
  const program: string =
    typeof body.program === "string" && body.program.trim()
      ? body.program.trim().toUpperCase()
      : existing.program;
  const level =
    body.level !== undefined
      ? Math.min(3, Math.max(1, Number(body.level) || 1))
      : existing.level;
  const parentId =
    level === 1
      ? null
      : typeof body.parentId === "string" && body.parentId.trim()
        ? body.parentId.trim()
        : null;
  const description =
    typeof body.description === "string"
      ? body.description.trim()
      : existing.description;
  const order =
    body.order !== undefined ? Number(body.order) || 0 : existing.order;

  if (parentId === moduleId) {
    return NextResponse.json(
      { error: "Modul tidak dapat menjadi induk bagi dirinya sendiri." },
      { status: 400 }
    );
  }

  if (slug !== existing.slug) {
    const taken = await prisma.module.findUnique({ where: { slug } });
    if (taken) {
      return NextResponse.json(
        { error: `Slug "${slug}" sudah digunakan modul lain.` },
        { status: 409 }
      );
    }
  }

  const materialPdfUrlsUpdate =
    body.materialPdfUrls === null
      ? { materialPdfUrls: Prisma.JsonNull }
      : Array.isArray(body.materialPdfUrls)
        ? {
            materialPdfUrls: body.materialPdfUrls
              .filter((u: unknown): u is string => typeof u === "string" && u.trim().length > 0)
              .map((u: string) => u.trim()),
          }
        : {};

  const updated = await prisma.module.update({
    where: { id: moduleId },
    data: {
      title,
      slug,
      program,
      category,
      level,
      parentId,
      description,
      order,
      ...materialPdfUrlsUpdate,
    },
    include: {
      parent: { select: { id: true, title: true } },
      _count: { select: { children: true, exampleQuestions: true } },
    },
  });

  invalidateModuleCatalogCache();
  return NextResponse.json({ module: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ moduleId: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { moduleId } = await context.params;
  await prisma.module.delete({ where: { id: moduleId } });
  invalidateModuleCatalogCache();
  return NextResponse.json({ ok: true });
}
