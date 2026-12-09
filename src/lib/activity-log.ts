import { ActivityType } from "@prisma/client";
import { prisma } from "@/lib/prisma";

interface RecordActivityInput {
  userId: string;
  type: ActivityType;
  detail?: string | null;
  ipAddress?: string | null;
}

/**
 * Mencatat aktivitas user ke UserActivityLog dan memperbarui lastActiveAt.
 * Dibuat non-blocking/resilient agar tidak menggagalkan alur utama bila log gagal.
 */
export async function recordUserActivity({
  userId,
  type,
  detail = null,
  ipAddress = null,
}: RecordActivityInput): Promise<void> {
  try {
    const now = new Date();
    await prisma.$transaction([
      prisma.userActivityLog.create({
        data: {
          userId,
          type,
          detail,
          ipAddress,
        },
      }),
      prisma.user.update({
        where: { id: userId },
        data: {
          lastActiveAt: now,
          ...(type === "LOGIN" ? { lastLoginAt: now } : {}),
        },
      }),
    ]);
  } catch (err) {
    console.error("[activity-log] Gagal mencatat aktivitas user:", err);
  }
}
