import { NextRequest, NextResponse } from "next/server";
import {
  getSessionUser,
  hashPassword,
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const dbUser = await prisma.user.findUnique({
    where: { id: session.userId },
  });

  if (!dbUser) {
    return NextResponse.json(
      { error: "Akun tidak ditemukan." },
      { status: 404 }
    );
  }

  const mode = body.mode as "profile" | "password";

  if (mode === "profile") {
    const newUsername =
      typeof body.username === "string" ? body.username.trim() : "";
    const newName =
      typeof body.name === "string" && body.name.trim()
        ? body.name.trim()
        : newUsername;

    if (!newUsername) {
      return NextResponse.json(
        { error: "Username tidak boleh kosong." },
        { status: 400 }
      );
    }
    if (/\s/.test(newUsername)) {
      return NextResponse.json(
        { error: "Username tidak boleh mengandung spasi." },
        { status: 400 }
      );
    }

    if (newUsername !== dbUser.username) {
      const taken = await prisma.user.findUnique({
        where: { username: newUsername },
      });
      if (taken) {
        return NextResponse.json(
          { error: `Username "${newUsername}" sudah digunakan akun lain.` },
          { status: 409 }
        );
      }
    }

    const updated = await prisma.user.update({
      where: { id: dbUser.id },
      data: {
        username: newUsername,
        name: newName,
      },
    });

    const token = await signSessionToken({
      userId: updated.id,
      username: updated.username,
      name: updated.name,
      role: updated.role,
    });

    const response = NextResponse.json({
      user: {
        username: updated.username,
        name: updated.name,
      },
    });
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  }

  if (mode === "password") {
    const currentPassword =
      typeof body.currentPassword === "string" ? body.currentPassword : "";
    const newPassword =
      typeof body.newPassword === "string" ? body.newPassword : "";

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { error: "Password lama dan password baru wajib diisi." },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "Password baru minimal 6 karakter." },
        { status: 400 }
      );
    }

    const valid = await verifyPassword(currentPassword, dbUser.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: "Password lama tidak sesuai." },
        { status: 400 }
      );
    }

    await prisma.user.update({
      where: { id: dbUser.id },
      data: {
        passwordHash: await hashPassword(newPassword),
      },
    });

    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Mode tidak dikenali." }, { status: 400 });
}
