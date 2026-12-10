import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, hashPassword } from "@/lib/auth";
import { clearLoginRateLimit } from "@/lib/login-rate-limit";
import { invalidateModuleCatalogCache } from "@/lib/module-catalog";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { userId } = await context.params;
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { id: userId } });
  if (!existing) {
    return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 404 });
  }

  if (body.action === "reset_password") {
    const updated = await prisma.user.update({
      where: { id: userId },
      data: { passwordHash: await hashPassword("catcpnssimulator") },
      select: {
        id: true,
        username: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
    await clearLoginRateLimit([`user:${updated.username.toLowerCase()}`]);
    return NextResponse.json({ user: updated });
  }

  if (body.action === "set_pbjp_access") {
    const enabled = Boolean(body.enabled);
    await prisma.user.update({
      where: { id: userId },
      data: { hasPbjpAccess: enabled },
    });

    return NextResponse.json({
      ok: true,
      hasPbjpAccess: enabled,
    });
  }

  if (body.action === "set_cpns_access") {
    const enabled = Boolean(body.enabled);
    await prisma.user.update({
      where: { id: userId },
      data: { hasCpnsAccess: enabled },
    });

    return NextResponse.json({
      ok: true,
      hasCpnsAccess: enabled,
    });
  }

  const username =
    typeof body.username === "string" ? body.username.trim() : existing.username;
  const name =
    typeof body.name === "string" && body.name.trim()
      ? body.name.trim()
      : existing.name;
  const role =
    body.role === "ADMIN" || body.role === "USER" ? body.role : existing.role;

  if (!username || /\s/.test(username)) {
    return NextResponse.json(
      { error: "Username wajib diisi dan tidak boleh mengandung spasi." },
      { status: 400 }
    );
  }

  if (username.toLowerCase() !== existing.username.toLowerCase()) {
    const taken = await prisma.user.findFirst({
      where: {
        username: { equals: username, mode: "insensitive" },
        NOT: { id: userId },
      },
    });
    if (taken) {
      return NextResponse.json(
        { error: `Username "${username}" sudah digunakan akun lain.` },
        { status: 409 }
      );
    }
  }

  const passwordRaw =
    typeof body.password === "string" ? body.password.trim() : "";
  const hasGrantedList = Array.isArray(body.grantedProgramCodes);
  const grantedCodes: string[] = hasGrantedList
    ? body.grantedProgramCodes
        .filter((c: unknown): c is string => typeof c === "string")
        .map((c: string) => c.trim().toUpperCase())
    : [];
  const hasCpnsAccess =
    role === "ADMIN"
      ? true
      : hasGrantedList
        ? grantedCodes.includes("CPNS")
        : typeof body.hasCpnsAccess === "boolean"
          ? body.hasCpnsAccess
          : existing.hasCpnsAccess;
  const hasPbjpAccess =
    role === "ADMIN"
      ? true
      : hasGrantedList
        ? grantedCodes.includes("PBJP")
        : typeof body.hasPbjpAccess === "boolean"
          ? body.hasPbjpAccess
          : existing.hasPbjpAccess;

  const updated = await prisma.$transaction(async (tx) => {
    const userRow = await tx.user.update({
      where: { id: userId },
      data: {
        username,
        name,
        role,
        hasCpnsAccess,
        hasPbjpAccess,
        ...(passwordRaw ? { passwordHash: await hashPassword(passwordRaw) } : {}),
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

    if (hasGrantedList) {
      await tx.userProgramAccess.deleteMany({ where: { userId } });
      if (role === "USER" && grantedCodes.length > 0) {
        const matched = await tx.program.findMany({
          where: { code: { in: grantedCodes } },
          select: { id: true },
        });
        if (matched.length > 0) {
          await tx.userProgramAccess.createMany({
            data: matched.map((p) => ({ userId, programId: p.id })),
            skipDuplicates: true,
          });
        }
      }
    }

    return userRow;
  });

  return NextResponse.json({ user: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { userId } = await context.params;
  if (userId === session.userId) {
    return NextResponse.json(
      { error: "Tidak dapat menghapus akun Anda sendiri yang sedang aktif." },
      { status: 400 }
    );
  }

  await prisma.user.delete({ where: { id: userId } });
  return NextResponse.json({ ok: true });
}
