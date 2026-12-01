"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ListTree,
} from "lucide-react";
import { SkdCategory } from "@prisma/client";

export interface SidebarModuleItem {
  id: string;
  slug: string;
  title: string;
  category: SkdCategory;
  estimatedMinutes: number;
}

interface MateriSidebarProps {
  modules: SidebarModuleItem[];
  completedIds: string[];
}

const CATEGORIES: {
  key: SkdCategory;
  label: string;
  badgeClass: string;
}[] = [
  {
    key: "TWK",
    label: "TWK (Wawasan Kebangsaan)",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
  },
  {
    key: "TIU",
    label: "TIU (Intelegensia Umum)",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    key: "TKP",
    label: "TKP (Karakteristik Pribadi)",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
];

export function MateriSidebar({ modules, completedIds }: MateriSidebarProps) {
  const pathname = usePathname();
  const completedSet = new Set(completedIds);

  const activeSlug = pathname.startsWith("/materi/")
    ? pathname.replace("/materi/", "").split("/")[0]
    : null;
  const activeCategory =
    modules.find((m) => m.slug === activeSlug)?.category ?? "TWK";

  const [openCategories, setOpenCategories] = useState<
    Record<SkdCategory, boolean>
  >({
    TWK: activeCategory === "TWK" || !activeSlug,
    TIU: activeCategory === "TIU",
    TKP: activeCategory === "TKP",
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  function toggleCategory(cat: SkdCategory) {
    setOpenCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  }

  const sidebarContent = (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-100">
        <Link
          href="/materi"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 hover:text-blue-800"
        >
          <BookOpen className="h-4 w-4 text-blue-700" />
          Daftar Sub-Bab Materi
        </Link>
        <span className="text-[11px] font-semibold text-slate-400">
          {modules.length} Modul
        </span>
      </div>

      <div className="space-y-2">
        {CATEGORIES.map((cat) => {
          const items = modules.filter((m) => m.category === cat.key);
          const isOpen = openCategories[cat.key];
          const doneInCat = items.filter((m) => completedSet.has(m.id)).length;

          return (
            <div
              key={cat.key}
              className="rounded-xl border border-slate-200 bg-slate-50/50 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleCategory(cat.key)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-extrabold ${cat.badgeClass}`}
                  >
                    {cat.key}
                  </span>
                  <span className="truncate text-xs font-bold text-slate-800">
                    {cat.key === "TWK"
                      ? "Wawasan Kebangsaan"
                      : cat.key === "TIU"
                        ? "Intelegensia Umum"
                        : "Karakteristik Pribadi"}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] font-semibold text-slate-500">
                    {doneInCat}/{items.length}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-slate-200/80 bg-white py-1.5 px-1.5 space-y-0.5">
                  {items.map((mod) => {
                    const isActive = activeSlug === mod.slug;
                    const isDone = completedSet.has(mod.id);
                    return (
                      <Link
                        key={mod.id}
                        href={`/materi/${mod.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                          isActive
                            ? "bg-blue-50 text-blue-800 font-bold"
                            : "text-slate-700 hover:bg-slate-100 font-medium"
                        }`}
                      >
                        <span className="leading-snug">{mod.title}</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[10px] text-slate-400 font-normal">
                            ~{mod.estimatedMinutes}m
                          </span>
                          {isDone && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="lg:hidden mb-4">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="w-full flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-slate-800 shadow-xs"
        >
          <span className="inline-flex items-center gap-2">
            <ListTree className="h-4 w-4 text-blue-700" />
            Navigasi Sub-Bab Materi (TWK / TIU / TKP)
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            {sidebarContent}
          </div>
        )}
      </div>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs max-h-[calc(100vh-3rem)] overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
