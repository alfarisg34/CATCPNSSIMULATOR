import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ programId: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { programId } = await context.params;
  const existing = await prisma.program.findUnique({ where: { id: programId } });
  if (!existing) {
    return NextResponse.json(
      { error: "Program tidak ditemukan." },
      { status: 404 }
    );
  }

  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const name =
    typeof body.name === "string" && body.name.trim()
      ? body.name.trim()
      : existing.name;
  const description =
    typeof body.description === "string"
      ? body.description.trim()
      : existing.description;
  const isActive =
    typeof body.isActive === "boolean" ? body.isActive : existing.isActive;
  const isDefault =
    typeof body.isDefault === "boolean" ? body.isDefault : existing.isDefault;
  const order =
    body.order !== undefined && Number.isFinite(Number(body.order))
      ? Number(body.order)
      : existing.order;

  const updated = await prisma.program.update({
    where: { id: programId },
    data: { name, description, isActive, isDefault, order },
  });

  return NextResponse.json({
    program: {
      ...updated,
      createdAt: updated.createdAt.toISOString(),
    },
  });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ programId: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { programId } = await context.params;
  const existing = await prisma.program.findUnique({ where: { id: programId } });
  if (!existing) {
    return NextResponse.json(
      { error: "Program tidak ditemukan." },
      { status: 404 }
    );
  }

  if (existing.code === "CPNS" || existing.code === "PBJP") {
    return NextResponse.json(
      {
        error: `Program inti "${existing.code}" tidak dapat dihapus (dapat dinonaktifkan jika perlu).`,
      },
      { status: 400 }
    );
  }

  const [modCount, simCount] = await Promise.all([
    prisma.module.count({ where: { program: existing.code } }),
    prisma.simulation.count({ where: { program: existing.code } }),
  ]);

  if (modCount > 0 || simCount > 0) {
    return NextResponse.json(
      {
        error: `Program "${existing.code}" masih digunakan oleh ${modCount} modul dan ${simCount} paket soal. Pindahkan atau hapus terlebih dahulu.`,
      },
      { status: 409 }
    );
  }

  await prisma.program.delete({ where: { id: programId } });
  return NextResponse.json({ ok: true });
}
