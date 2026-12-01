import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { finalizeAttempt } from "@/lib/grade-attempt";

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ attemptId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { attemptId } = await context.params;
  const attempt = await prisma.simulationAttempt.findUnique({
    where: { id: attemptId },
  });

  if (!attempt || attempt.userId !== user.userId) {
    return NextResponse.json(
      { error: "Sesi ujian tidak ditemukan." },
      { status: 404 }
    );
  }

  const completed = await finalizeAttempt(attemptId);
  return NextResponse.json({ attempt: completed });
}
