"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { ConfirmActionModal } from "@/components/ConfirmActionModal";

type SkdCat = "TWK" | "TIU" | "TKP" | "PBJP";

interface AdminModuleRow {
  id: string;
  slug: string;
  title: string;
  category: SkdCat;
  level: number;
  parentId: string | null;
  description: string;
  order: number;
  parent: { id: string; title: string } | null;
  _count: { children: number; exampleQuestions: number };
}

const CAT_BADGE: Record<SkdCat, string> = {
  TWK: "bg-red-50 text-red-700 border-red-200",
  TIU: "bg-blue-50 text-blue-700 border-blue-200",
  TKP: "bg-emerald-50 text-emerald-700 border-emerald-200",
  PBJP: "bg-indigo-50 text-indigo-700 border-indigo-200",
};

export function AdminModulClient({
  initialModules,
  program = "CPNS",
}: {
  initialModules: AdminModuleRow[];
  program?: "CPNS" | "PBJP";
}) {
  const [modules, setModules] = useState<AdminModuleRow[]>(initialModules);
  const [catFilter, setCatFilter] = useState<"ALL" | SkdCat>("ALL");
  const [search, setSearch] = useState("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  // Build parent -> children map
  const { roots, childrenMap } = useMemo(() => {
    const byId = new Map(modules.map((m) => [m.id, m]));
    const cMap = new Map<string, AdminModuleRow[]>();
    const rootList: AdminModuleRow[] = [];

    const sorted = [...modules].sort((a, b) => a.order - b.order);
    for (const m of sorted) {
      if (m.parentId && byId.has(m.parentId)) {
        const list = cMap.get(m.parentId) ?? [];
        list.push(m);
        cMap.set(m.parentId, list);
      } else {
        rootList.push(m);
      }
    }
    return { roots: rootList, childrenMap: cMap };
  }, [modules]);

  const q = search.trim().toLowerCase();

  // Check if a module or any of its descendants matches filter & search
  const matchesSubtree = useMemo(() => {
    const cache = new Map<string, boolean>();
    const check = (m: AdminModuleRow): boolean => {
      if (cache.has(m.id)) return cache.get(m.id)!;
      const catOk = catFilter === "ALL" || m.category === catFilter;
      const textOk =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.slug.toLowerCase().includes(q);
      const selfMatches = catOk && textOk;
      const kids = childrenMap.get(m.id) ?? [];
      const anyChildMatches = kids.some((k) => check(k));
      const res = selfMatches || anyChildMatches;
      cache.set(m.id, res);
      return res;
    };
    return check;
  }, [catFilter, q, childrenMap]);

  const visibleRoots = roots.filter((r) => matchesSubtree(r));

  function toggleOpen(id: string) {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function expandAll() {
    const next: Record<string, boolean> = {};
    for (const m of modules) {
      if ((childrenMap.get(m.id)?.length ?? 0) > 0) {
        next[m.id] = true;
      }
    }
    setOpenIds(next);
  }

  function collapseAll() {
    setOpenIds({});
  }

  const [pendingDelete, setPendingDelete] = useState<AdminModuleRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function executeDelete() {
    if (!pendingDelete) return;
    const m = pendingDelete;
    setDeleting(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/modules/${m.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setFeedback({ type: "err", text: data.error || "Gagal menghapus modul." });
        return;
      }
      const toRemove = new Set<string>([m.id]);
      let changed = true;
      while (changed) {
        changed = false;
        for (const item of modules) {
          if (item.parentId && toRemove.has(item.parentId) && !toRemove.has(item.id)) {
            toRemove.add(item.id);
            changed = true;
          }
        }
      }
      setModules((prev) => prev.filter((item) => !toRemove.has(item.id)));
      setPendingDelete(null);
      setFeedback({ type: "ok", text: `Modul "${m.title}" berhasil dihapus.` });
    } finally {
      setDeleting(false);
    }
  }

  const countByCat = (cat: SkdCat) =>
    modules.filter((m) => m.category === cat).length;

  function renderTreeRows(m: AdminModuleRow, depth = 0): React.ReactNode {
    if (!matchesSubtree(m)) return null;
    const allKids = childrenMap.get(m.id) ?? [];
    const visibleKids = allKids.filter((k) => matchesSubtree(k));
    const hasKids = allKids.length > 0;
    const isExpanded = q.length > 0 ? visibleKids.length > 0 : Boolean(openIds[m.id]);

    const indentPx = depth * 28;

    return (
      <Fragment key={m.id}>
        <tr
          className={`transition-colors ${
            depth === 0
              ? "bg-white hover:bg-slate-50/90"
              : depth === 1
                ? "bg-slate-50/60 hover:bg-slate-100/70"
                : "bg-emerald-50/20 hover:bg-emerald-50/40"
          }`}
        >
          <td className="py-3 px-4">
            <div
              className="flex items-center gap-2"
              style={{ paddingLeft: `${indentPx}px` }}
            >
              {hasKids ? (
                <button
                  type="button"
                  onClick={() => toggleOpen(m.id)}
                  aria-label={isExpanded ? `Tutup ${m.title}` : `Buka ${m.title}`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 cursor-pointer shrink-0 transition"
                >
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
              ) : (
                <span className="inline-block w-7 shrink-0 text-center text-slate-300">
                  •
                </span>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {hasKids ? (
                    <button
                      type="button"
                      onClick={() => toggleOpen(m.id)}
                      className="text-left font-semibold text-slate-900 hover:text-blue-800 cursor-pointer"
                    >
                      {m.title}
                    </button>
                  ) : (
                    <span className="font-semibold text-slate-900">{m.title}</span>
                  )}
                  {hasKids && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                      {allKids.length} {m.level === 1 ? "Sub-Bab" : "Sub-Sub-Bab"}
                    </span>
                  )}
                </div>
                <div className="text-[11px] font-mono text-slate-400">{m.slug}</div>
              </div>
            </div>
          </td>
          <td className="py-3 px-4">
            <span
              className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${CAT_BADGE[m.category]}`}
            >
              {m.category}
            </span>
          </td>
          <td className="py-3 px-4 text-slate-600 font-medium">
            {m.level === 1 ? "Bab" : m.level === 2 ? "Sub-Bab" : "Sub-Sub-Bab"}
          </td>
          <td className="py-3 px-4 text-right font-semibold text-slate-700">
            {m._count.exampleQuestions}
          </td>
          <td className="py-3 px-4 text-right">
            <div className="inline-flex items-center gap-1.5">
              <Link
                href={`/admin/modul/${m.id}`}
                title="Edit Modul & Materi PDF"
                aria-label={`Edit ${m.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition"
              >
                <Pencil className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setPendingDelete(m)}
                title="Hapus Modul"
                aria-label={`Hapus ${m.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-red-600 hover:border-red-300 hover:bg-red-50 cursor-pointer transition"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </td>
        </tr>
        {isExpanded && visibleKids.map((child) => renderTreeRows(child, depth + 1))}
      </Fragment>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Total Modul</div>
          <div className="mt-1 text-2xl font-bold text-slate-900">{modules.length}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Modul TWK</div>
          <div className="mt-1 text-2xl font-bold text-red-700">{countByCat("TWK")}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Modul TIU</div>
          <div className="mt-1 text-2xl font-bold text-blue-700">{countByCat("TIU")}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs text-slate-500">Modul TKP</div>
          <div className="mt-1 text-2xl font-bold text-emerald-700">{countByCat("TKP")}</div>
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs font-medium ${
            feedback.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                catFilter === cat
                  ? "bg-blue-800 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {cat === "ALL" ? "Semua" : cat}
            </button>
          ))}
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul atau slug..."
              className="rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs focus:border-blue-600 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={expandAll}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Buka Semua
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Tutup Semua
          </button>
        </div>

        <Link
          href="/admin/modul/tambah"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-900 self-start lg:self-auto"
        >
          <Plus className="h-4 w-4" />
          Tambah Modul
        </Link>
      </div>

      {/* Hierarchical Dropdown Table */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <th className="py-3 px-4 font-semibold">
                  Hierarki Modul (Klik Bab untuk Buka Sub-Bab)
                </th>
                <th className="py-3 px-4 font-semibold">Kategori</th>
                <th className="py-3 px-4 font-semibold">Level</th>
                <th className="py-3 px-4 font-semibold text-right">Soal</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleRoots.map((root) => renderTreeRows(root, 0))}
              {visibleRoots.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">
                    Tidak ada modul yang cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmActionModal
        open={Boolean(pendingDelete)}
        tone="danger"
        title={`Hapus Modul "${pendingDelete?.title ?? ""}"`}
        description={
          (childrenMap.get(pendingDelete?.id ?? "")?.length ??
            pendingDelete?._count.children ??
            0) > 0
            ? `Modul "${pendingDelete?.title}" beserta seluruh sub-modul dan latihan soal di bawahnya akan dihapus permanen.`
            : `Modul "${pendingDelete?.title}" beserta latihan soal di dalamnya akan dihapus permanen.`
        }
        confirmLabel="Ya, Hapus Modul"
        requireText="HAPUS"
        loading={deleting}
        onCancel={() => !deleting && setPendingDelete(null)}
        onConfirm={executeDelete}
      />
    </div>
  );
}
