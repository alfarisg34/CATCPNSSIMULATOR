import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ moduleId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { moduleId } = await context.params;
  const body = await req.json().catch(() => ({}));
  const completed =
    typeof body?.completed === "boolean" ? body.completed : true;

  if (completed) {
    await prisma.moduleProgress.upsert({
      where: {
        userId_moduleId: {
          userId: user.userId,
          moduleId,
        },
      },
      create: {
        userId: user.userId,
        moduleId,
      },
      update: {
        completedAt: new Date(),
      },
    });
  } else {
    await prisma.moduleProgress.deleteMany({
      where: {
        userId: user.userId,
        moduleId,
      },
    });
  }

  return NextResponse.json({ completed });
}
