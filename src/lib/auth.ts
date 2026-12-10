import { cache } from "react";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const SESSION_COOKIE_NAME = "cpns_cat_session";

function getJwtSecret(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ||
    "dev-only-cpns-2026-secret-key-please-set-jwt-secret-in-vercel";
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  userId: string;
  username: string;
  name: string;
  role: Role;
  sessionId: string;
  hasCpnsAccess?: boolean;
  hasPbjpAccess?: boolean;
  allowedProgramCodes?: string[];
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function signSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecret());
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (
      typeof payload.userId === "string" &&
      typeof payload.username === "string" &&
      typeof payload.name === "string" &&
      typeof payload.sessionId === "string" &&
      (payload.role === "USER" || payload.role === "ADMIN")
    ) {
      return {
        userId: payload.userId,
        username: payload.username,
        name: payload.name,
        role: payload.role,
        sessionId: payload.sessionId,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export const getSessionUser = cache(
  async (): Promise<
    | (SessionPayload & {
        hasCpnsAccess: boolean;
        hasPbjpAccess: boolean;
        allowedProgramCodes: string[];
      })
    | null
  > => {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;
    const verified = await verifySessionToken(token);
    if (!verified) return null;

    const dbUser = await prisma.user.findUnique({
      where: { id: verified.userId },
      select: {
        id: true,
        username: true,
        name: true,
        role: true,
        hasCpnsAccess: true,
        hasPbjpAccess: true,
        activeSessionId: true,
        lastActiveAt: true,
        programAccesses: {
          select: { program: { select: { code: true } } },
        },
      },
    });
    if (
      !dbUser ||
      !dbUser.activeSessionId ||
      dbUser.activeSessionId !== verified.sessionId
    ) {
      return null;
    }

    const nowMs = Date.now();
    if (
      !dbUser.lastActiveAt ||
      nowMs - dbUser.lastActiveAt.getTime() > 5 * 60 * 1000
    ) {
      prisma.user
        .update({
          where: { id: dbUser.id },
          data: { lastActiveAt: new Date(nowMs) },
        })
        .catch(() => {});
    }

    const codeSet = new Set<string>(
      dbUser.programAccesses.map((pa) => pa.program.code)
    );
    if (dbUser.hasCpnsAccess) codeSet.add("CPNS");
    if (dbUser.hasPbjpAccess) codeSet.add("PBJP");

    return {
      userId: dbUser.id,
      username: dbUser.username,
      name: dbUser.name,
      role: dbUser.role,
      hasCpnsAccess: dbUser.hasCpnsAccess,
      hasPbjpAccess: dbUser.hasPbjpAccess,
      allowedProgramCodes: Array.from(codeSet),
      sessionId: verified.sessionId,
    };
  }
);
