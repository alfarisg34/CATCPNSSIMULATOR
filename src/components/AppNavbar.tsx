"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Activity,
  BookOpen,
  Calculator,
  ChevronDown,
  ClipboardCheck,
  Database,
  History,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  UserCheck,
  UserCog,
  Users,
  X,
} from "lucide-react";

interface AppNavbarProps {
  user: {
    name: string;
    username: string;
    role: "USER" | "ADMIN";
    allowedProgramCodes?: string[];
  };
  adminOnly?: boolean;
}

export function AppNavbar({ user, adminOnly = false }: AppNavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [activeProgram, setActiveProgram] = useState<string>("CPNS");
  const [programList, setProgramList] = useState<
    Array<{ code: string; name: string }>
  >([
    { code: "CPNS", name: "CPNS" },
    { code: "PBJP", name: "PBJP" },
  ]);
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({
    "/admin/modul": pathname.startsWith("/admin/modul"),
    "/admin/paket-soal": pathname.startsWith("/admin/paket-soal"),
    "/admin/soal": pathname.startsWith("/admin/soal"),
  });

  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search).get("program");
      setActiveProgram(p ? p.toUpperCase() : "CPNS");
    } catch {
      // ignore
    }
    if (pathname.startsWith("/admin/modul")) {
      setOpenDropdowns((prev) => ({ ...prev, "/admin/modul": true }));
    } else if (pathname.startsWith("/admin/paket-soal")) {
      setOpenDropdowns((prev) => ({ ...prev, "/admin/paket-soal": true }));
    } else if (pathname.startsWith("/admin/soal")) {
      setOpenDropdowns((prev) => ({ ...prev, "/admin/soal": true }));
    }
  }, [pathname]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cpns_sidebar_collapsed");
      if (saved === "true") setCollapsed(true);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function verifyActiveSession() {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        if (!cancelled && res.status === 401) {
          router.replace("/login?reason=session_replaced");
        }
      } catch {
        // ignore network hiccup
      }
    }

    const onFocus = () => {
      verifyActiveSession();
    };
    window.addEventListener("focus", onFocus);
    const intervalId = window.setInterval(verifyActiveSession, 30000);

    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
      window.clearInterval(intervalId);
    };
  }, [router]);

  function toggleCollapsed() {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("cpns_sidebar_collapsed", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  const isAdminView = adminOnly || user.role === "ADMIN";
  const hasCpns =
    user.role === "ADMIN" ||
    (user.allowedProgramCodes
      ? user.allowedProgramCodes.includes("CPNS")
      : true);
  const hasPbjp =
    user.role === "ADMIN" ||
    (user.allowedProgramCodes
      ? user.allowedProgramCodes.includes("PBJP")
      : false);
  const brandTitle = isAdminView
    ? "CAT CPNS 2026"
    : !hasCpns && hasPbjp
      ? "PBJP Level-1"
      : hasCpns && hasPbjp
        ? "CPNS & PBJP"
        : "CAT CPNS 2026";
  const brandSubtitle = isAdminView
    ? "Panel Admin"
    : !hasCpns && hasPbjp
      ? "Simulasi & Materi PBJP"
      : hasCpns && hasPbjp
        ? "Simulasi & Materi"
        : "Simulasi & Materi SKD";

  useEffect(() => {
    if (!isAdminView) return;
    let cancelled = false;
    async function loadPrograms() {
      try {
        const res = await fetch("/api/admin/programs?onlyActive=true", {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && Array.isArray(data?.programs) && data.programs.length > 0) {
          setProgramList(
            data.programs.map((p: { code: string; name: string }) => ({
              code: p.code,
              name: p.name,
            }))
          );
        }
      } catch {
        // keep fallback
      }
    }
    loadPrograms();
    const onProgramsUpdated = () => loadPrograms();
    window.addEventListener("programs-updated", onProgramsUpdated);
    return () => {
      cancelled = true;
      window.removeEventListener("programs-updated", onProgramsUpdated);
    };
  }, [isAdminView]);

  const navItems: Array<{
    href: string;
    label: string;
    icon: typeof Users;
    children?: Array<{ href: string; label: string; program: string }>;
  }> = isAdminView
    ? [
        { href: "/admin/akun", label: "Akun", icon: Users },
        { href: "/admin/program", label: "Program", icon: Layers },
        { href: "/admin/log", label: "Log", icon: Activity },
        {
          href: "/admin/modul",
          label: "Modul",
          icon: BookOpen,
          children: programList.map((p) => ({
            href: `/admin/modul?program=${encodeURIComponent(p.code)}`,
            label: `Modul ${p.code}`,
            program: p.code,
          })),
        },
        {
          href: "/admin/paket-soal",
          label: "Paket Soal",
          icon: ClipboardCheck,
          children: programList.map((p) => ({
            href: `/admin/paket-soal?program=${encodeURIComponent(p.code)}`,
            label: `Paket Soal ${p.code}`,
            program: p.code,
          })),
        },
        {
          href: "/admin/soal",
          label: "Soal",
          icon: Database,
          children: programList.map((p) => ({
            href: `/admin/soal?program=${encodeURIComponent(p.code)}`,
            label: `Soal ${p.code}`,
            program: p.code,
          })),
        },
        { href: "/changelog", label: "Changelog", icon: History },
        { href: "/profil", label: "Profil", icon: UserCog },
      ]
    : [
        { href: "/", label: "Dashboard", icon: LayoutDashboard },
        {
          href: "/materi",
          label:
            !hasCpns && hasPbjp
              ? "Materi PBJP"
              : hasCpns && hasPbjp
                ? "Materi Belajar"
                : "Materi SKD",
          icon: BookOpen,
        },
        {
          href: "/simulasi",
          label: !hasCpns && hasPbjp ? "Simulasi PBJP" : "Simulasi CAT",
          icon: ClipboardCheck,
        },
        ...(hasCpns
          ? [{ href: "/cek-pg", label: "Cek Passing Grade", icon: Calculator }]
          : []),
        { href: "/profil", label: "Profil", icon: UserCog },
      ];

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const brandBlock = (isCollapsed = false) => (
    <Link
      href={isAdminView ? "/admin/akun" : "/"}
      onClick={() => setMobileOpen(false)}
      title={brandTitle}
      className={`flex items-center gap-2.5 ${isCollapsed ? "justify-center" : ""}`}
    >
      <img
        src="/logo.png"
        alt={`Logo ${brandTitle}`}
        className="h-9 w-9 rounded-lg object-cover shadow-xs shrink-0"
      />
      {!isCollapsed && (
        <div className="leading-tight min-w-0">
          <div className="text-sm font-bold text-slate-900 truncate">
            {brandTitle}
          </div>
          <div className="text-[11px] font-medium text-slate-500 truncate">
            {brandSubtitle}
          </div>
        </div>
      )}
    </Link>
  );

  const navLinksBlock = (isCollapsed = false) => (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        if (item.children && !isCollapsed) {
          const isOpen = Boolean(openDropdowns[item.href]);
          return (
            <div key={item.href} className="space-y-1">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdowns((prev) => ({
                    ...prev,
                    [item.href]: !prev[item.href],
                  }))
                }
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-blue-50 text-blue-800 font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="ml-4 pl-3 border-l border-slate-200 space-y-1">
                  {item.children.map((sub) => {
                    const subActive = active && activeProgram === sub.program;
                    return (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => {
                          setActiveProgram(sub.program);
                          setMobileOpen(false);
                        }}
                        className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                          subActive
                            ? "bg-blue-800 text-white font-semibold"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                      >
                        <span>{sub.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center rounded-xl py-2.5 text-sm font-medium transition-colors ${
              isCollapsed ? "justify-center px-2" : "gap-2.5 px-3.5"
            } ${
              active
                ? "bg-blue-50 text-blue-800 font-semibold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span className="truncate">{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );

  const userFooterBlock = (isCollapsed = false) => (
    <div className="space-y-2.5 border-t border-slate-200 pt-4">
      <Link
        href="/profil"
        title="Pengaturan Profil"
        onClick={() => setMobileOpen(false)}
        className={`flex items-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors ${
          isCollapsed ? "justify-center p-2.5" : "gap-2.5 px-3 py-2.5"
        }`}
      >
        <UserCheck className="h-4 w-4 text-blue-700 shrink-0" />
        {!isCollapsed && (
          <>
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-slate-800">
                {user.name}
              </div>
              <div className="truncate text-[10px] text-slate-500">
                @{user.username}
              </div>
            </div>
            {user.role === "ADMIN" && (
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                ADMIN
              </span>
            )}
          </>
        )}
      </Link>

      <button
        onClick={handleLogout}
        disabled={loggingOut}
        title="Keluar"
        className={`w-full flex items-center justify-center rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors cursor-pointer disabled:opacity-50 ${
          isCollapsed ? "px-2" : "gap-2 px-3"
        }`}
      >
        <LogOut className="h-3.5 w-3.5 shrink-0" />
        {!isCollapsed && <span>Keluar</span>}
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar (< md) */}
      <header className="md:hidden sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="flex h-14 items-center justify-between px-4">
          {brandBlock(false)}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 space-y-4">
            {navLinksBlock(false)}
            {userFooterBlock(false)}
          </div>
        )}
      </header>

      {/* Desktop Left Collapsible Sidebar (>= md) */}
      <aside
        className={`hidden md:flex md:shrink-0 md:sticky md:top-0 md:h-screen md:flex-col md:justify-between border-r border-slate-200 bg-white transition-all duration-200 ${
          collapsed ? "md:w-20 p-3" : "md:w-64 p-5"
        }`}
      >
        <div className="space-y-5">
          <div
            className={`flex items-center pb-4 border-b border-slate-100 ${
              collapsed ? "flex-col gap-3" : "justify-between gap-2"
            }`}
          >
            {brandBlock(collapsed)}
            <button
              type="button"
              onClick={toggleCollapsed}
              title={collapsed ? "Perluas Sidebar" : "Kecilkan Sidebar"}
              aria-label={collapsed ? "Perluas Sidebar" : "Kecilkan Sidebar"}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer shrink-0"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          </div>
          {navLinksBlock(collapsed)}
        </div>
        {userFooterBlock(collapsed)}
      </aside>
    </>
  );
}
