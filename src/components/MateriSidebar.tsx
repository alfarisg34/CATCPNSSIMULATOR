"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { formatStudyDuration } from "@/lib/study-time";
import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ListTree,
} from "lucide-react";
import { SkdCategory } from "@prisma/client";

export interface SidebarModuleItem {
  id: string;
  slug: string;
  title: string;
  category: SkdCategory;
  level: number;
  parentId: string | null;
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
    label: "Wawasan Kebangsaan",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
  },
  {
    key: "TIU",
    label: "Intelegensia Umum",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    key: "TKP",
    label: "Karakteristik Pribadi",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    key: "PBJP",
    label: "Pelatihan PBJP Level-1",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
];

export function MateriSidebar({ modules, completedIds }: MateriSidebarProps) {
  const pathname = usePathname();
  const completedSet = new Set(completedIds);

  const activeSlug = pathname.startsWith("/materi/")
    ? pathname.replace("/materi/", "").split("/")[0]
    : null;
  const activeMod = modules.find((m) => m.slug === activeSlug) ?? null;
  const activeCategory = activeMod?.category ?? "TWK";

  // Find ancestor IDs of activeMod so its parent dropdowns start expanded
  const initialExpandedNodes: Record<string, boolean> = {};
  if (activeMod) {
    initialExpandedNodes[activeMod.id] = true;
    if (activeMod.parentId) {
      initialExpandedNodes[activeMod.parentId] = true;
      const grandParent = modules.find((m) => m.id === activeMod.parentId);
      if (grandParent?.parentId) {
        initialExpandedNodes[grandParent.parentId] = true;
      }
    }
  }

  const [openCategories, setOpenCategories] = useState<
    Record<SkdCategory, boolean>
  >({
    TWK: activeCategory === "TWK" || !activeSlug,
    TIU: activeCategory === "TIU",
    TKP: activeCategory === "TKP",
    PBJP: activeCategory === "PBJP",
  });

  const [openNodes, setOpenNodes] =
    useState<Record<string, boolean>>(initialExpandedNodes);
  const [mobileOpen, setMobileOpen] = useState(false);

  function toggleCategory(cat: SkdCategory) {
    setOpenCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  }

  function toggleNode(id: string) {
    setOpenNodes((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const childrenMap = new Map<string, SidebarModuleItem[]>();
  for (const m of modules) {
    if (m.parentId) {
      const arr = childrenMap.get(m.parentId) ?? [];
      arr.push(m);
      childrenMap.set(m.parentId, arr);
    }
  }

  const sidebarContent = (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-100">
        <Link
          href="/materi"
          prefetch={false}
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 hover:text-blue-800"
        >
          <BookOpen className="h-4 w-4 text-blue-700" />
          Daftar Bab & Sub-Bab
        </Link>
        <span className="text-[11px] font-semibold text-slate-400">
          {modules.length} Materi
        </span>
      </div>

      <div className="space-y-2">
        {CATEGORIES.filter((cat) =>
          modules.some((m) => m.category === cat.key)
        ).map((cat) => {
          const babs = modules.filter(
            (m) => m.category === cat.key && m.level === 1
          );
          const allInCat = modules.filter((m) => m.category === cat.key);
          const isOpen = openCategories[cat.key];
          const doneInCat = allInCat.filter((m) =>
            completedSet.has(m.id)
          ).length;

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
                    {cat.label}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] font-semibold text-slate-500">
                    {doneInCat}/{allInCat.length}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-slate-200/80 bg-white py-1.5 px-1.5 space-y-1">
                  {babs.map((bab) => {
                    const subBabs = childrenMap.get(bab.id) ?? [];
                    const babOpen = Boolean(openNodes[bab.id]);
                    const babActive = activeSlug === bab.slug;
                    const babDone = completedSet.has(bab.id);

                    return (
                      <div key={bab.id} className="space-y-0.5">
                        <div className="flex items-center gap-1">
                          {subBabs.length > 0 ? (
                            <button
                              type="button"
                              onClick={() => toggleNode(bab.id)}
                              aria-label={`Toggle ${bab.title}`}
                              className="p-1 rounded hover:bg-slate-100 text-slate-400 cursor-pointer shrink-0"
                            >
                              {babOpen ? (
                                <ChevronDown className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronRight className="h-3.5 w-3.5" />
                              )}
                            </button>
                          ) : (
                            <span className="w-5 shrink-0" />
                          )}
                          <Link
                            href={`/materi/${bab.slug}`}
                            prefetch={false}
                            onClick={() => setMobileOpen(false)}
                            className={`flex-1 flex items-center justify-between gap-1.5 rounded-lg px-2 py-1.5 text-xs transition-colors ${
                              babActive
                                ? "bg-blue-50 text-blue-800 font-bold"
                                : "text-slate-800 hover:bg-slate-100 font-semibold"
                            }`}
                          >
                            <span className="leading-snug">{bab.title}</span>
                            <div className="flex items-center gap-1 shrink-0">
                              <span className="text-[10px] text-slate-400 font-normal">
                                ~{formatStudyDuration(bab.estimatedMinutes, true)}
                              </span>
                              {babDone && (
                                <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                              )}
                            </div>
                          </Link>
                        </div>

                        {/* Level 2: Sub-Babs */}
                        {babOpen && subBabs.length > 0 && (
                          <div className="ml-4 pl-2 border-l border-slate-200 space-y-0.5">
                            {subBabs.map((sub) => {
                              const subSubBabs = childrenMap.get(sub.id) ?? [];
                              const subOpen = Boolean(openNodes[sub.id]);
                              const subActive = activeSlug === sub.slug;
                              const subDone = completedSet.has(sub.id);

                              return (
                                <div key={sub.id} className="space-y-0.5">
                                  <div className="flex items-center gap-0.5">
                                    {subSubBabs.length > 0 && (
                                      <button
                                        type="button"
                                        onClick={() => toggleNode(sub.id)}
                                        aria-label={`Toggle ${sub.title}`}
                                        className="p-1 rounded hover:bg-slate-100 text-slate-400 cursor-pointer shrink-0"
                                      >
                                        {subOpen ? (
                                          <ChevronDown className="h-3 w-3" />
                                        ) : (
                                          <ChevronRight className="h-3 w-3" />
                                        )}
                                      </button>
                                    )}
                                    <Link
                                      href={`/materi/${sub.slug}`}
                                      prefetch={false}
                                      onClick={() => setMobileOpen(false)}
                                      className={`flex-1 flex items-center justify-between gap-1.5 rounded-lg px-2 py-1.5 text-[11px] transition-colors ${
                                        subActive
                                          ? "bg-blue-50 text-blue-800 font-bold"
                                          : "text-slate-600 hover:bg-slate-100 font-medium"
                                      }`}
                                    >
                                      <span className="leading-snug">
                                        {sub.title}
                                      </span>
                                      <div className="flex items-center gap-1 shrink-0">
                                        <span className="text-[10px] text-slate-400 font-normal">
                                          ~{formatStudyDuration(sub.estimatedMinutes, true)}
                                        </span>
                                        {subDone && (
                                          <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                                        )}
                                      </div>
                                    </Link>
                                  </div>

                                  {/* Level 3: Sub-Sub-Babs (e.g. Aspek-Aspek TKP) */}
                                  {subOpen && subSubBabs.length > 0 && (
                                    <div className="ml-4 pl-2 border-l border-emerald-200 space-y-0.5">
                                      {subSubBabs.map((ss) => {
                                        const ssActive = activeSlug === ss.slug;
                                        const ssDone = completedSet.has(ss.id);
                                        return (
                                          <Link
                                            key={ss.id}
                                            href={`/materi/${ss.slug}`}
                                            prefetch={false}
                                            onClick={() => setMobileOpen(false)}
                                            className={`flex items-center justify-between gap-1 rounded-lg px-2 py-1 text-[11px] transition-colors ${
                                              ssActive
                                                ? "bg-emerald-50 text-emerald-800 font-bold"
                                                : "text-slate-500 hover:bg-slate-100 font-normal"
                                            }`}
                                          >
                                            <span className="leading-snug">
                                              {ss.title}
                                            </span>
                                            {ssDone && (
                                              <CheckCircle2 className="h-3 w-3 text-emerald-600 shrink-0" />
                                            )}
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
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
            Navigasi Bab & Sub-Bab Materi (
            {CATEGORIES.filter((cat) =>
              modules.some((m) => m.category === cat.key)
            )
              .map((c) => c.key)
              .join(" / ") || "Materi"}
            )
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
      <aside className="hidden lg:block w-80 shrink-0">
        <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs max-h-[calc(100vh-3rem)] overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
