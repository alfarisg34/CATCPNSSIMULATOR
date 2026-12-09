"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  Clock,
  LogIn,
  PlayCircle,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";

export interface WindowStats {
  logins: number;
  simulations: number;
  modules: number;
  total: number;
}

export interface UserUsageRow {
  id: string;
  username: string;
  name: string;
  role: "USER" | "ADMIN";
  lastLoginAt: string | null;
  lastActiveAt: string | null;
  createdAt: string;
  w3: WindowStats;
  w7: WindowStats;
  w30: WindowStats;
  isActive3d: boolean;
  isActive7d: boolean;
  isActive30d: boolean;
}

export interface ActivityFeedItem {
  id: string;
  userId: string;
  username: string;
  name: string;
  role: "USER" | "ADMIN";
  type: "LOGIN" | "SIMULATION_START" | "SIMULATION_SUBMIT" | "MODULE_COMPLETE";
  detail: string | null;
  ipAddress: string | null;
  createdAt: string;
}

function formatDateTimeWib(iso: string): string {
  return (
    new Date(iso).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
    }) + " WIB"
  );
}

function formatRelative(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  if (diffMs < 60_000) return "Baru saja";
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 60) return `${mins} menit lalu`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} hari lalu`;
  const months = Math.floor(days / 30);
  return `${months} bulan lalu`;
}

function ActivityBadge({ type }: { type: ActivityFeedItem["type"] }) {
  switch (type) {
    case "LOGIN":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[11px] font-semibold text-blue-800">
          <LogIn className="h-3 w-3" />
          Login
        </span>
      );
    case "SIMULATION_START":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
          <PlayCircle className="h-3 w-3" />
          Mulai Simulasi
        </span>
      );
    case "SIMULATION_SUBMIT":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
          <CheckCircle2 className="h-3 w-3" />
          Selesai Simulasi
        </span>
      );
    case "MODULE_COMPLETE":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 border border-purple-200 px-2.5 py-0.5 text-[11px] font-semibold text-purple-800">
          <BookOpenCheck className="h-3 w-3" />
          Selesai Modul
        </span>
      );
  }
}

function WindowCell({ stats, active }: { stats: WindowStats; active: boolean }) {
  return (
    <div className="space-y-0.5">
      <div className="flex items-center gap-1.5">
        <span
          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold ${
            stats.total > 0
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : active
                ? "bg-blue-50 text-blue-800 border border-blue-200"
                : "bg-slate-100 text-slate-500"
          }`}
        >
          {stats.total > 0
            ? `${stats.total} aktivitas`
            : active
              ? "Aktif"
              : "0"}
        </span>
      </div>
      {stats.total > 0 && (
        <div className="text-[10px] text-slate-500">
          {stats.logins} login · {stats.simulations} sim · {stats.modules} modul
        </div>
      )}
    </div>
  );
}

export function AdminLogClient({
  users,
  feed,
}: {
  users: UserUsageRow[];
  feed: ActivityFeedItem[];
}) {
  const [tab, setTab] = useState<"usage" | "feed">("usage");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"ALL" | "USER" | "ADMIN">("ALL");
  const [windowFilter, setWindowFilter] = useState<
    "ALL" | "3D" | "7D" | "30D" | "NEVER_LOGIN"
  >("ALL");
  const [typeFilter, setTypeFilter] = useState<
    "ALL" | ActivityFeedItem["type"]
  >("ALL");

  const summary = useMemo(() => {
    const neverLoggedIn = users.filter((u) => !u.lastLoginAt).length;
    const active3d = users.filter((u) => u.isActive3d).length;
    const active7d = users.filter((u) => u.isActive7d).length;
    const active30d = users.filter((u) => u.isActive30d).length;
    const total3d = users.reduce((acc, u) => acc + u.w3.total, 0);
    const total7d = users.reduce((acc, u) => acc + u.w7.total, 0);
    const total30d = users.reduce((acc, u) => acc + u.w30.total, 0);
    return {
      totalUsers: users.length,
      loggedInCount: users.length - neverLoggedIn,
      active3d,
      active7d,
      active30d,
      total3d,
      total7d,
      total30d,
    };
  }, [users]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== "ALL" && u.role !== roleFilter) return false;
      if (windowFilter === "3D" && !u.isActive3d) return false;
      if (windowFilter === "7D" && !u.isActive7d) return false;
      if (windowFilter === "30D" && !u.isActive30d) return false;
      if (windowFilter === "NEVER_LOGIN" && u.lastLoginAt) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q)
      );
    });
  }, [users, roleFilter, windowFilter, search]);

  const filteredFeed = useMemo(() => {
    const q = search.trim().toLowerCase();
    return feed.filter((item) => {
      if (roleFilter !== "ALL" && item.role !== roleFilter) return false;
      if (typeFilter !== "ALL" && item.type !== typeFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.username.toLowerCase().includes(q) ||
        (item.detail?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [feed, roleFilter, typeFilter, search]);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Tercatat Pernah Login</span>
            <Users className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-slate-900">
            {summary.loggedInCount}{" "}
            <span className="text-sm font-normal text-slate-500">
              / {summary.totalUsers} akun
            </span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Terhitung sejak pelacakan login aktif
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Penggunaan 3 Hari Terakhir</span>
            <Clock className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-blue-800">
            {summary.active3d}{" "}
            <span className="text-sm font-normal text-slate-500">user aktif</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            {summary.total3d} total aktivitas tercatat
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Penggunaan 7 Hari Terakhir</span>
            <CalendarDays className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-emerald-700">
            {summary.active7d}{" "}
            <span className="text-sm font-normal text-slate-500">user aktif</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            {summary.total7d} total aktivitas tercatat
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Penggunaan 1 Bulan (30 Hari)</span>
            <Activity className="h-4 w-4 text-purple-600" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-purple-700">
            {summary.active30d}{" "}
            <span className="text-sm font-normal text-slate-500">user aktif</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            {summary.total30d} total aktivitas tercatat
          </div>
        </div>
      </div>

      {/* Tabs & Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("usage")}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === "usage"
                ? "bg-blue-800 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            Ringkasan per User ({filteredUsers.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("feed")}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === "feed"
                ? "bg-blue-800 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            Riwayat Log Terbaru ({filteredFeed.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={roleFilter}
            onChange={(e) =>
              setRoleFilter(e.target.value as "ALL" | "USER" | "ADMIN")
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
          >
            <option value="ALL">Semua Peran</option>
            <option value="USER">USER (Peserta)</option>
            <option value="ADMIN">ADMIN</option>
          </select>

          {tab === "usage" ? (
            <select
              value={windowFilter}
              onChange={(e) =>
                setWindowFilter(
                  e.target.value as "ALL" | "3D" | "7D" | "30D" | "NEVER_LOGIN"
                )
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
            >
              <option value="ALL">Semua Periode</option>
              <option value="3D">Aktif 3 Hari Terakhir</option>
              <option value="7D">Aktif 7 Hari Terakhir</option>
              <option value="30D">Aktif 1 Bulan Terakhir</option>
              <option value="NEVER_LOGIN">Belum Tercatat Login</option>
            </select>
          ) : (
            <select
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(
                  e.target.value as "ALL" | ActivityFeedItem["type"]
                )
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
            >
              <option value="ALL">Semua Aktivitas</option>
              <option value="LOGIN">Login</option>
              <option value="SIMULATION_START">Mulai Simulasi</option>
              <option value="SIMULATION_SUBMIT">Selesai Simulasi</option>
              <option value="MODULE_COMPLETE">Selesai Modul</option>
            </select>
          )}

          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama atau username..."
              className="w-56 rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      {tab === "usage" ? (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="py-3 px-4 font-semibold">Akun</th>
                  <th className="py-3 px-4 font-semibold">Terakhir Login</th>
                  <th className="py-3 px-4 font-semibold">Terakhir Aktif</th>
                  <th className="py-3 px-4 font-semibold">3 Hari Terakhir</th>
                  <th className="py-3 px-4 font-semibold">7 Hari Terakhir</th>
                  <th className="py-3 px-4 font-semibold">1 Bulan Terakhir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{u.name}</div>
                      <div className="mt-0.5 flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-slate-500">
                          @{u.username}
                        </span>
                        {u.role === "ADMIN" ? (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                            <ShieldCheck className="h-2.5 w-2.5" />
                            ADMIN
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                            <UserCheck className="h-2.5 w-2.5" />
                            USER
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {u.lastLoginAt ? (
                        <div>
                          <div className="font-semibold text-slate-800">
                            {formatRelative(u.lastLoginAt)}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {formatDateTimeWib(u.lastLoginAt)}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400">Belum tercatat</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {u.lastActiveAt ? (
                        <div>
                          <div className="font-semibold text-slate-800">
                            {formatRelative(u.lastActiveAt)}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {formatDateTimeWib(u.lastActiveAt)}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400">Belum tercatat</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <WindowCell stats={u.w3} active={u.isActive3d} />
                    </td>
                    <td className="py-3 px-4">
                      <WindowCell stats={u.w7} active={u.isActive7d} />
                    </td>
                    <td className="py-3 px-4">
                      <WindowCell stats={u.w30} active={u.isActive30d} />
                    </td>
                  </tr>
                ))}
                {filteredUsers.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-10 text-center text-slate-400"
                    >
                      Tidak ada user yang sesuai filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="py-3 px-4 font-semibold">Waktu</th>
                  <th className="py-3 px-4 font-semibold">User</th>
                  <th className="py-3 px-4 font-semibold">Aktivitas</th>
                  <th className="py-3 px-4 font-semibold">Keterangan</th>
                  <th className="py-3 px-4 font-semibold">IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredFeed.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="font-semibold text-slate-800">
                        {formatRelative(item.createdAt)}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {formatDateTimeWib(item.createdAt)}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">
                        {item.name}
                      </div>
                      <div className="font-mono text-[11px] text-slate-500">
                        @{item.username}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <ActivityBadge type={item.type} />
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {item.detail || "-"}
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-500">
                      {item.ipAddress || "-"}
                    </td>
                  </tr>
                ))}
                {filteredFeed.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 text-center text-slate-400"
                    >
                      Belum ada catatan aktivitas yang sesuai filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
