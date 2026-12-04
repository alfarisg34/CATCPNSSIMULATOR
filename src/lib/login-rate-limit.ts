import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export const MAX_LOGIN_ATTEMPTS = 5;
export const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 menit
export const ATTEMPT_WINDOW_MS = 15 * 60 * 1000; // Reset counter jika jeda > 15 menit

export function extractClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  return "unknown-ip";
}

export function buildRateLimitKeys(ip: string, username?: string): string[] {
  const keys = [`ip:${ip}`];
  const cleanUser = username?.trim().toLowerCase();
  if (cleanUser) {
    keys.push(`user:${cleanUser}`);
  }
  return keys;
}

export interface RateLimitStatus {
  isLocked: boolean;
  lockedUntilMs: number | null;
  retryAfterSeconds: number;
  attemptsUsed: number;
  remainingAttempts: number;
}

export async function getLoginRateLimitStatus(
  keys: string[]
): Promise<RateLimitStatus> {
  const now = Date.now();
  const rows = await prisma.loginAttemptGuard.findMany({
    where: { key: { in: keys } },
  });

  let maxLockedUntil = 0;
  let maxAttempts = 0;

  for (const row of rows) {
    if (row.lockedUntil && row.lockedUntil.getTime() > now) {
      maxLockedUntil = Math.max(maxLockedUntil, row.lockedUntil.getTime());
      maxAttempts = Math.max(maxAttempts, MAX_LOGIN_ATTEMPTS);
    } else if (now - row.windowStart.getTime() <= ATTEMPT_WINDOW_MS) {
      // Only count active window attempts when not already expired after lockout
      if (!row.lockedUntil || row.lockedUntil.getTime() <= row.windowStart.getTime()) {
        maxAttempts = Math.max(maxAttempts, row.attempts);
      }
    }
  }

  if (maxLockedUntil > now) {
    const retryAfterSeconds = Math.max(1, Math.ceil((maxLockedUntil - now) / 1000));
    return {
      isLocked: true,
      lockedUntilMs: maxLockedUntil,
      retryAfterSeconds,
      attemptsUsed: MAX_LOGIN_ATTEMPTS,
      remainingAttempts: 0,
    };
  }

  const remainingAttempts = Math.max(0, MAX_LOGIN_ATTEMPTS - maxAttempts);
  return {
    isLocked: false,
    lockedUntilMs: null,
    retryAfterSeconds: 0,
    attemptsUsed: maxAttempts,
    remainingAttempts,
  };
}

export async function recordFailedLoginAttempt(
  keys: string[]
): Promise<RateLimitStatus> {
  const now = new Date();
  const nowMs = now.getTime();

  const existingRows = await prisma.loginAttemptGuard.findMany({
    where: { key: { in: keys } },
  });
  const existingMap = new Map(existingRows.map((r) => [r.key, r]));

  let highestAttempts = 0;
  let maxLockedUntil: number | null = null;

  await Promise.all(
    keys.map((key) => {
      const existing = existingMap.get(key);
      const isWindowExpired =
        !existing ||
        nowMs - existing.windowStart.getTime() > ATTEMPT_WINDOW_MS ||
        (existing.lockedUntil !== null &&
          existing.lockedUntil.getTime() <= nowMs);

      const nextAttempts = isWindowExpired ? 1 : existing.attempts + 1;
      const nextWindowStart = isWindowExpired ? now : existing.windowStart;
      const shouldLock = nextAttempts >= MAX_LOGIN_ATTEMPTS;
      const nextLockedUntil = shouldLock
        ? new Date(nowMs + LOCKOUT_DURATION_MS)
        : null;

      highestAttempts = Math.max(highestAttempts, nextAttempts);
      if (nextLockedUntil) {
        maxLockedUntil = Math.max(maxLockedUntil ?? 0, nextLockedUntil.getTime());
      }

      return prisma.loginAttemptGuard.upsert({
        where: { key },
        create: {
          key,
          attempts: nextAttempts,
          windowStart: nextWindowStart,
          lockedUntil: nextLockedUntil,
        },
        update: {
          attempts: nextAttempts,
          windowStart: nextWindowStart,
          lockedUntil: nextLockedUntil,
        },
      });
    })
  );

  if (maxLockedUntil && maxLockedUntil > nowMs) {
    return {
      isLocked: true,
      lockedUntilMs: maxLockedUntil,
      retryAfterSeconds: Math.ceil((maxLockedUntil - nowMs) / 1000),
      attemptsUsed: MAX_LOGIN_ATTEMPTS,
      remainingAttempts: 0,
    };
  }

  const remainingAttempts = Math.max(0, MAX_LOGIN_ATTEMPTS - highestAttempts);
  return {
    isLocked: false,
    lockedUntilMs: null,
    retryAfterSeconds: 0,
    attemptsUsed: highestAttempts,
    remainingAttempts,
  };
}

export async function clearLoginRateLimit(keys: string[]): Promise<void> {
  if (keys.length === 0) return;
  await prisma.loginAttemptGuard.deleteMany({
    where: { key: { in: keys } },
  });
}
