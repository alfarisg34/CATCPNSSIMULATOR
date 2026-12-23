import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import { ensureSeeded } from "@/lib/ensure-seeded";
import {
  MAX_LOGIN_ATTEMPTS,
  buildRateLimitKeys,
  clearLoginRateLimit,
  extractClientIp,
  getLoginRateLimitStatus,
  recordFailedLoginAttempt,
} from "@/lib/login-rate-limit";

function formatLockDuration(seconds: number): string {
  const mins = Math.ceil(seconds / 60);
  if (mins >= 2) return `${mins} menit`;
  return `${seconds} detik`;
}

export async function GET(req: NextRequest) {
  try {
    const ip = extractClientIp(req);
    const status = await getLoginRateLimitStatus(buildRateLimitKeys(ip));
    return NextResponse.json({
      isLocked: status.isLocked,
      lockedUntilMs: status.lockedUntilMs,
      retryAfterSeconds: status.retryAfterSeconds,
      remainingAttempts: status.remainingAttempts,
      maxAttempts: MAX_LOGIN_ATTEMPTS,
    });
  } catch {
    return NextResponse.json({
      isLocked: false,
      lockedUntilMs: null,
      retryAfterSeconds: 0,
      remainingAttempts: MAX_LOGIN_ATTEMPTS,
      maxAttempts: MAX_LOGIN_ATTEMPTS,
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const username =
      typeof body?.username === "string" ? body.username.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username dan password wajib diisi." },
        { status: 400 }
      );
    }

    const ip = extractClientIp(req);
    const keys = buildRateLimitKeys(ip, username);

    const [currentLimit, initialUser] = await Promise.all([
      getLoginRateLimitStatus(keys),
      prisma.user.findUnique({ where: { username } }),
    ]);
    if (currentLimit.isLocked) {
      return NextResponse.json(
        {
          error: `Terlalu banyak percobaan login gagal (${MAX_LOGIN_ATTEMPTS}/${MAX_LOGIN_ATTEMPTS}). Silakan tunggu ${formatLockDuration(
            currentLimit.retryAfterSeconds
          )} sebelum mencoba lagi.`,
          lockedUntilMs: currentLimit.lockedUntilMs,
          retryAfterSeconds: currentLimit.retryAfterSeconds,
          remainingAttempts: 0,
          maxAttempts: MAX_LOGIN_ATTEMPTS,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(currentLimit.retryAfterSeconds),
          },
        }
      );
    }

    let user = initialUser;
    if (!user) {
      await ensureSeeded();
      user = await prisma.user.findUnique({
        where: { username },
      });
    }

    const valid = user
      ? await verifyPassword(password, user.passwordHash)
      : false;

    if (!user || !valid) {
      const failed = await recordFailedLoginAttempt(keys);
      if (failed.isLocked) {
        return NextResponse.json(
          {
            error: `Terlalu banyak percobaan login gagal (${MAX_LOGIN_ATTEMPTS}/${MAX_LOGIN_ATTEMPTS}). Akses login dikunci sementara selama ${formatLockDuration(
              failed.retryAfterSeconds
            )}.`,
            lockedUntilMs: failed.lockedUntilMs,
            retryAfterSeconds: failed.retryAfterSeconds,
            remainingAttempts: 0,
            maxAttempts: MAX_LOGIN_ATTEMPTS,
          },
          {
            status: 429,
            headers: {
              "Retry-After": String(failed.retryAfterSeconds),
            },
          }
        );
      }

      return NextResponse.json(
        {
          error: `Username atau password salah. Sisa percobaan login: ${failed.remainingAttempts} dari ${MAX_LOGIN_ATTEMPTS}.`,
          remainingAttempts: failed.remainingAttempts,
          maxAttempts: MAX_LOGIN_ATTEMPTS,
          lockedUntilMs: null,
          retryAfterSeconds: 0,
        },
        { status: 401 }
      );
    }

    if (currentLimit.attemptsUsed > 0) {
      await clearLoginRateLimit(keys);
    }

    const sessionId = randomUUID();
    const now = new Date();
    await prisma.$transaction([
      prisma.user.update({
        where: { id: user.id },
        data: {
          activeSessionId: sessionId,
          lastLoginAt: now,
          lastActiveAt: now,
        },
      }),
      prisma.userActivityLog.create({
        data: {
          userId: user.id,
          type: "LOGIN",
          detail: "Login berhasil",
          ipAddress: ip,
        },
      }),
    ]);

    const token = await signSessionToken({
      userId: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
      sessionId,
    });

    const response = NextResponse.json({
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
      },
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 hari
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      {
        error:
          "Gagal terhubung ke database. Pastikan DATABASE_URL (Neon) sudah dikonfigurasi.",
      },
      { status: 500 }
    );
  }
}
