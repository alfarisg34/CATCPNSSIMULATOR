"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import { ArrowLeft, FileText, Plus, Save, Trash2, Upload } from "lucide-react";

type SkdCat = "TWK" | "TIU" | "TKP" | "PBJP";

interface ModuleCandidate {
  id: string;
  title: string;
  category: SkdCat;
  level: number;
}

export function AdminModulCreateClient({
  allModules,
}: {
  allModules: ModuleCandidate[];
}) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState<SkdCat>("TWK");
  const [level, setLevel] = useState(1);
  const [parentId, setParentId] = useState("");
  const [order, setOrder] = useState(0);
  const [description, setDescription] = useState("");

  const [pdfUrls, setPdfUrls] = useState<string[]>([]);
  const [newPdfUrl, setNewPdfUrl] = useState("");
  const [uploadingPdf, setUploadingPdf] = useState(false);

  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const parentCandidates =
    level <= 1
      ? []
      : allModules.filter((m) => m.category === category && m.level === level - 1);

  async function handlePdfUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPdf(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload-pdf", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mengunggah file PDF.");
        return;
      }
      setPdfUrls((prev) => [...prev, data.url]);
    } finally {
      setUploadingPdf(false);
      e.target.value = "";
    }
  }

  function addPdfUrl() {
    const trimmed = newPdfUrl.trim();
    if (!trimmed) return;
    setPdfUrls((prev) => [...prev, trimmed]);
    setNewPdfUrl("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setCreating(true);
    setError("");
    try {
      const res = await fetch("/api/admin/modules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          category,
          level,
          parentId: level > 1 ? parentId || null : null,
          description,
          order,
          ...(pdfUrls.length > 0 ? { materialPdfUrls: pdfUrls } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menambah modul.");
        return;
      }
      router.push(`/admin/modul/${data.module.id}`);
      router.refresh();
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <Link
        href="/admin/modul"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke Daftar Modul
      </Link>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6"
      >
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900">Informasi Modul</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Judul Modul
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Misal: Pancasila"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Slug URL (opsional)
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="otomatis jika kosong"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kategori
              </label>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value as SkdCat);
                  setParentId("");
                }}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              >
                <option value="TWK">TWK</option>
                <option value="TIU">TIU</option>
                <option value="TKP">TKP</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Level
              </label>
              <select
                value={level}
                onChange={(e) => {
                  setLevel(Number(e.target.value));
                  setParentId("");
                }}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              >
                <option value={1}>1 (Bab)</option>
                <option value={2}>2 (Sub-Bab)</option>
                <option value={3}>3 (Sub-Sub-Bab)</option>
              </select>
            </div>
            {level > 1 && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Induk Modul
                </label>
                <select
                  value={parentId}
                  onChange={(e) => setParentId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                >
                  <option value="">-- Pilih Induk --</option>
                  {parentCandidates.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Urutan
              </label>
              <input
                type="number"
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Deskripsi Singkat
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ringkasan singkat materi..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Materi Belajar (PDF) opsional saat buat */}
        <div className="border-t border-slate-200 pt-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            Materi Belajar (PDF) — Opsional
          </h2>
          {pdfUrls.length > 0 && (
            <div className="space-y-2">
              {pdfUrls.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="h-4 w-4 text-blue-700 shrink-0" />
                    <span className="font-mono text-slate-600 truncate">{url}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPdfUrls((prev) => prev.filter((_, i) => i !== idx))}
                    title="Hapus"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-blue-300 bg-blue-50/40 px-4 py-2.5 text-xs font-semibold text-blue-800 hover:bg-blue-50 cursor-pointer">
              <Upload className="h-4 w-4" />
              {uploadingPdf ? "Mengunggah PDF..." : "Unggah File PDF (Maks 15 MB)"}
              <input
                type="file"
                accept="application/pdf"
                disabled={uploadingPdf}
                onChange={handlePdfUpload}
                className="hidden"
              />
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newPdfUrl}
                onChange={(e) => setNewPdfUrl(e.target.value)}
                placeholder="Atau tempel URL PDF..."
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={addPdfUrl}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Link
            href="/admin/modul"
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={creating}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {creating ? "Menyimpan..." : "Simpan & Kelola Modul"}
          </button>
        </div>
      </form>
    </div>
  );
}
