"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  Calculator,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";

interface AppNavbarProps {
  user: {
    name: string;
    username: string;
    role: "USER" | "ADMIN";
  };
  adminOnly?: boolean;
}

export function AppNavbar({ user, adminOnly = false }: AppNavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navItems = adminOnly
    ? [{ href: "/admin", label: "Panel Admin", icon: ShieldCheck }]
    : [
        { href: "/", label: "Dashboard", icon: LayoutDashboard },
        { href: "/materi", label: "Materi SKD", icon: BookOpen },
        { href: "/simulasi", label: "Simulasi CAT", icon: ClipboardCheck },
        { href: "/cek-pg", label: "Cek Passing Grade", icon: Calculator },
        ...(user.role === "ADMIN"
          ? [{ href: "/admin", label: "Panel Admin", icon: ShieldCheck }]
          : []),
      ];

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const brandBlock = (
    <Link
      href="/"
      onClick={() => setMobileOpen(false)}
      className="flex items-center gap-2.5"
    >
      <img
        src="/logo.png"
        alt="Logo CAT CPNS 2026"
        className="h-9 w-9 rounded-lg object-cover shadow-xs shrink-0"
      />
      <div className="leading-tight">
        <div className="text-sm font-bold text-slate-900">CAT CPNS 2026</div>
        <div className="text-[11px] font-medium text-slate-500">
          Simulasi & Materi SKD
        </div>
      </div>
    </Link>
  );

  const navLinksBlock = (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-blue-50 text-blue-800 font-semibold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  const userFooterBlock = (
    <div className="space-y-2.5 border-t border-slate-200 pt-4">
      <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
        <UserCheck className="h-4 w-4 text-blue-700 shrink-0" />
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
      </div>

      <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors cursor-pointer disabled:opacity-50"
      >
        <LogOut className="h-3.5 w-3.5" />
        Keluar
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar (< md) */}
      <header className="md:hidden sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="flex h-14 items-center justify-between px-4">
          {brandBlock}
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
            {navLinksBlock}
            {userFooterBlock}
          </div>
        )}
      </header>

      {/* Desktop Left Sidebar (>= md) */}
      <aside className="hidden md:flex md:w-64 md:shrink-0 md:sticky md:top-0 md:h-screen md:flex-col md:justify-between border-r border-slate-200 bg-white p-5">
        <div className="space-y-6">
          <div className="pb-4 border-b border-slate-100">{brandBlock}</div>
          {navLinksBlock}
        </div>
        {userFooterBlock}
      </aside>
    </>
  );
}
