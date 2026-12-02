import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, hashPassword } from "@/lib/auth";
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
  const rawPassword =
    typeof body?.password === "string" && body.password.trim()
      ? body.password.trim()
      : "catcpnssimulator";

  const created = await prisma.user.create({
    data: {
      username,
      name,
      passwordHash: await hashPassword(rawPassword),
      role,
    },
    select: {
      id: true,
      username: true,
      name: true,
      role: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ user: created }, { status: 201 });
}
