import { redirect } from "next/navigation";
import { Activity } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminLogClient, type UserUsageRow, type ActivityFeedItem } from "@/components/AdminLogClient";

export const dynamic = "force-dynamic";

interface WindowStats {
  logins: number;
  simulations: number;
  modules: number;
  total: number;
}

function emptyWindow(): WindowStats {
  return { logins: 0, simulations: 0, modules: 0, total: 0 };
}

export default async function AdminLogPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/dashboard");

  const now = new Date();
  const d3 = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
  const d7 = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const d30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [users, loginLogs30d, attempts30d, modules30d, recentLogs] =
    await Promise.all([
      prisma.user.findMany({
        select: {
          id: true,
          username: true,
          name: true,
          role: true,
          lastLoginAt: true,
          lastActiveAt: true,
          createdAt: true,
        },
        orderBy: [{ lastActiveAt: "desc" }, { createdAt: "desc" }],
      }),
      prisma.userActivityLog.findMany({
        where: { type: "LOGIN", createdAt: { gte: d30 } },
        select: { userId: true, createdAt: true },
      }),
      prisma.simulationAttempt.findMany({
        where: { startedAt: { gte: d30 } },
        select: { userId: true, startedAt: true },
      }),
      prisma.moduleProgress.findMany({
        where: { completedAt: { gte: d30 } },
        select: { userId: true, completedAt: true },
      }),
      prisma.userActivityLog.findMany({
        orderBy: { createdAt: "desc" },
        take: 100,
        include: {
          user: {
            select: {
              username: true,
              name: true,
              role: true,
            },
          },
        },
      }),
    ]);

  const statsMap = new Map<
    string,
    { w3: WindowStats; w7: WindowStats; w30: WindowStats }
  >();

  for (const u of users) {
    statsMap.set(u.id, {
      w3: emptyWindow(),
      w7: emptyWindow(),
      w30: emptyWindow(),
    });
  }

  const addEvent = (
    userId: string,
    at: Date,
    field: "logins" | "simulations" | "modules"
  ) => {
    const entry = statsMap.get(userId);
    if (!entry) return;
    entry.w30[field] += 1;
    entry.w30.total += 1;
    if (at >= d7) {
      entry.w7[field] += 1;
      entry.w7.total += 1;
    }
    if (at >= d3) {
      entry.w3[field] += 1;
      entry.w3.total += 1;
    }
  };

  for (const row of loginLogs30d) {
    addEvent(row.userId, row.createdAt, "logins");
  }
  for (const row of attempts30d) {
    addEvent(row.userId, row.startedAt, "simulations");
  }
  for (const row of modules30d) {
    addEvent(row.userId, row.completedAt, "modules");
  }

  const userRows: UserUsageRow[] = users.map((u) => {
    const st = statsMap.get(u.id) ?? {
      w3: emptyWindow(),
      w7: emptyWindow(),
      w30: emptyWindow(),
    };
    const isActive3d =
      st.w3.total > 0 || (u.lastActiveAt != null && u.lastActiveAt >= d3);
    const isActive7d =
      st.w7.total > 0 || (u.lastActiveAt != null && u.lastActiveAt >= d7);
    const isActive30d =
      st.w30.total > 0 || (u.lastActiveAt != null && u.lastActiveAt >= d30);

    return {
      id: u.id,
      username: u.username,
      name: u.name,
      role: u.role,
      lastLoginAt: u.lastLoginAt ? u.lastLoginAt.toISOString() : null,
      lastActiveAt: u.lastActiveAt ? u.lastActiveAt.toISOString() : null,
      createdAt: u.createdAt.toISOString(),
      w3: st.w3,
      w7: st.w7,
      w30: st.w30,
      isActive3d,
      isActive7d,
      isActive30d,
    };
  });

  const feedItems: ActivityFeedItem[] = recentLogs.map((l) => ({
    id: l.id,
    userId: l.userId,
    username: l.user.username,
    name: l.user.name,
    role: l.user.role,
    type: l.type,
    detail: l.detail,
    ipAddress: l.ipAddress,
    createdAt: l.createdAt.toISOString(),
  }));

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Log Aktivitas User
            </h1>
            <p className="text-xs text-slate-500">
              Pantau waktu login terakhir serta ringkasan penggunaan 3 hari, 7
              hari, dan 1 bulan terakhir.
            </p>
          </div>
        </div>

        <AdminLogClient users={userRows} feed={feedItems} />
      </main>
    </div>
  );
}
