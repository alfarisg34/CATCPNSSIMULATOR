"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { PdfViewerFrame } from "@/components/PdfViewerFrame";
import { MathText } from "@/components/MathText";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ExternalLink,
  Eye,
  FileText,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";

type SkdCat = "TWK" | "TIU" | "TKP" | "PBJP";

interface ModuleCandidate {
  id: string;
  title: string;
  category: SkdCat;
  level: number;
}

interface ExampleQRow {
  id: string;
  questionText: string;
  imageUrl: string | null;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctOption: string | null;
  optionScores: Record<string, number> | null;
  explanation: string;
  order: number;
}

interface ChildMaterialRow {
  id: string;
  title: string;
  slug: string;
  level: number;
  pdfUrls: string[];
}

export function AdminModulEditClient({
  moduleData,
  initialPdfUrls,
  defaultPdfUrls,
  childMaterials,
  allModules,
  programOptions,
  initialQuestions,
}: {
  moduleData: {
    id: string;
    slug: string;
    title: string;
    program: string;
    category: SkdCat;
    level: number;
    parentId: string | null;
    description: string;
    order: number;
    hasCustomPdf: boolean;
  };
  initialPdfUrls: string[];
  defaultPdfUrls: string[];
  childMaterials: ChildMaterialRow[];
  allModules: ModuleCandidate[];
  programOptions?: Array<{ code: string; name: string }>;
  initialQuestions: ExampleQRow[];
}) {
  const router = useRouter();
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  // 1. Info Modul
  const [title, setTitle] = useState(moduleData.title);
  const [slug, setSlug] = useState(moduleData.slug);
  const [program, setProgram] = useState<string>(moduleData.program);
  const [category, setCategory] = useState<SkdCat>(moduleData.category);
  const [level, setLevel] = useState(moduleData.level);
  const [parentId, setParentId] = useState(moduleData.parentId || "");
  const [order, setOrder] = useState(moduleData.order);
  const [description, setDescription] = useState(moduleData.description);
  const [savingInfo, setSavingInfo] = useState(false);

  // 2. Materi Belajar (PDF)
  const [pdfUrls, setPdfUrls] = useState<string[]>(initialPdfUrls);
  const [hasCustomPdf, setHasCustomPdf] = useState(moduleData.hasCustomPdf);
  const [newPdfUrl, setNewPdfUrl] = useState("");
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [savingPdf, setSavingPdf] = useState(false);
  const [previewItem, setPreviewItem] = useState<{
    url: string;
    label: string;
  } | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewItem]);

  // 3. Latihan Soal Modul
  const [questions, setQuestions] = useState<ExampleQRow[]>(initialQuestions);
  const [qPage, setQPage] = useState(1);
  const [editingQ, setEditingQ] = useState<ExampleQRow | null>(null);
  const [showQForm, setShowQForm] = useState(false);
  const [qText, setQText] = useState("");
  const [qA, setQA] = useState("");
  const [qB, setQB] = useState("");
  const [qC, setQC] = useState("");
  const [qD, setQD] = useState("");
  const [qE, setQE] = useState("");
  const [qCorrect, setQCorrect] = useState("A");
  const [qScores, setQScores] = useState<Record<string, number>>({
    A: 5,
    B: 4,
    C: 3,
    D: 2,
    E: 1,
  });
  const [qExp, setQExp] = useState("");
  const [savingQ, setSavingQ] = useState(false);

  const parentCandidates =
    level <= 1
      ? []
      : allModules.filter(
          (m) => m.category === category && m.level === level - 1 && m.id !== moduleData.id
        );

  async function handleSaveInfo(e: FormEvent) {
    e.preventDefault();
    setSavingInfo(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/modules/${moduleData.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          program,
          category,
          level,
          parentId: level > 1 ? parentId || null : null,
          order,
          description,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal menyimpan info modul." });
        return;
      }
      setFeedback({ type: "ok", text: "Informasi modul berhasil diperbarui." });
      router.refresh();
    } finally {
      setSavingInfo(false);
    }
  }

  async function handlePdfFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPdf(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload-pdf", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal mengunggah PDF." });
        return;
      }
      const next = [...pdfUrls, data.url];
      setPdfUrls(next);
      setHasCustomPdf(true);
      setFeedback({
        type: "ok",
        text: `File "${data.filename}" berhasil diunggah. Klik "Simpan Materi Belajar" untuk menerapkan.`,
      });
    } finally {
      setUploadingPdf(false);
      e.target.value = "";
    }
  }

  function addPdfUrl() {
    const trimmed = newPdfUrl.trim();
    if (!trimmed) return;
    const next = [...pdfUrls, trimmed];
    setPdfUrls(next);
    setNewPdfUrl("");
    setHasCustomPdf(true);
  }

  function movePdf(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= pdfUrls.length) return;
    const next = [...pdfUrls];
    [next[idx], next[target]] = [next[target], next[idx]];
    setPdfUrls(next);
    setHasCustomPdf(true);
  }

  function removePdf(idx: number) {
    const removed = pdfUrls[idx];
    const next = pdfUrls.filter((_, i) => i !== idx);
    setPdfUrls(next);
    setHasCustomPdf(true);
    if (previewItem?.url === removed) {
      setPreviewItem(null);
    }
  }

  async function handleSavePdf() {
    setSavingPdf(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/modules/${moduleData.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ materialPdfUrls: pdfUrls }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal menyimpan Materi PDF." });
        return;
      }
      setHasCustomPdf(true);
      setFeedback({
        type: "ok",
        text: "Materi Belajar (PDF) berhasil disimpan dan langsung aktif di halaman materi.",
      });
      router.refresh();
    } finally {
      setSavingPdf(false);
    }
  }

  async function handleResetPdfDefault() {
    if (!confirm("Kembalikan Materi Belajar PDF ke pengaturan default sistem?")) return;
    setSavingPdf(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/modules/${moduleData.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ materialPdfUrls: null }),
      });
      if (!res.ok) {
        setFeedback({ type: "err", text: "Gagal mereset Materi PDF." });
        return;
      }
      setPdfUrls(defaultPdfUrls);
      setHasCustomPdf(false);
      setPreviewItem(null);
      setFeedback({ type: "ok", text: "Materi Belajar PDF dikembalikan ke default." });
      router.refresh();
    } finally {
      setSavingPdf(false);
    }
  }

  function resetQForm() {
    setEditingQ(null);
    setQText("");
    setQA("");
    setQB("");
    setQC("");
    setQD("");
    setQE("");
    setQCorrect("A");
    setQScores({ A: 5, B: 4, C: 3, D: 2, E: 1 });
    setQExp("");
  }

  function startEditQ(q: ExampleQRow) {
    setEditingQ(q);
    setShowQForm(true);
    setQText(q.questionText);
    setQA(q.optionA);
    setQB(q.optionB);
    setQC(q.optionC);
    setQD(q.optionD);
    setQE(q.optionE);
    setQCorrect(q.correctOption || "A");
    setQScores(q.optionScores || { A: 5, B: 4, C: 3, D: 2, E: 1 });
    setQExp(q.explanation);
  }

  async function handleSaveQ(e: FormEvent) {
    e.preventDefault();
    setSavingQ(true);
    setFeedback(null);
    try {
      if (editingQ) {
        const res = await fetch(`/api/admin/module-questions/${editingQ.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            questionText: qText,
            optionA: qA,
            optionB: qB,
            optionC: qC,
            optionD: qD,
            optionE: qE,
            correctOption: category === "TKP" ? null : qCorrect,
            optionScores: category === "TKP" ? qScores : undefined,
            explanation: qExp,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setFeedback({ type: "err", text: data.error || "Gagal memperbarui soal." });
          return;
        }
        setQuestions((prev) =>
          prev.map((item) => (item.id === editingQ.id ? data.question : item))
        );
        resetQForm();
        setShowQForm(false);
        setFeedback({ type: "ok", text: "Soal latihan modul berhasil diperbarui." });
      } else {
        const res = await fetch(`/api/admin/modules/${moduleData.id}/questions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            questionText: qText,
            optionA: qA,
            optionB: qB,
            optionC: qC,
            optionD: qD,
            optionE: qE,
            correctOption: category === "TKP" ? null : qCorrect,
            optionScores: category === "TKP" ? qScores : undefined,
            explanation: qExp,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setFeedback({ type: "err", text: data.error || "Gagal menambah soal." });
          return;
        }
        setQuestions((prev) => [...prev, data.question]);
        resetQForm();
        setShowQForm(false);
        setFeedback({ type: "ok", text: "Soal latihan baru berhasil ditambahkan." });
      }
    } finally {
      setSavingQ(false);
    }
  }

  async function handleDeleteQ(qId: string) {
    if (!confirm("Hapus butir soal latihan ini?")) return;
    const res = await fetch(`/api/admin/module-questions/${qId}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      setFeedback({ type: "err", text: "Gagal menghapus soal." });
      return;
    }
    setQuestions((prev) => prev.filter((item) => item.id !== qId));
    setFeedback({ type: "ok", text: "Soal latihan berhasil dihapus." });
  }

  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(questions.length / pageSize));
  const visibleQuestions = questions.slice(
    (qPage - 1) * pageSize,
    qPage * pageSize
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/modul"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Daftar Modul
        </Link>
        <Link
          href={`/materi/${slug}`}
          target="_blank"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Lihat Halaman Materi
        </Link>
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

      {/* Section 1: Informasi Modul */}
      <form
        onSubmit={handleSaveInfo}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
      >
        <h2 className="text-base font-bold text-slate-900">1. Informasi Modul</h2>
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
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Slug URL
            </label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Program
              </label>
              <select
                value={program}
                onChange={(e) => {
                  const nextProg = e.target.value;
                  setProgram(nextProg);
                  if (nextProg === "PBJP") {
                    setCategory("PBJP");
                  } else if (category === "PBJP") {
                    setCategory("TWK");
                  }
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                {(programOptions && programOptions.length > 0
                  ? programOptions
                  : [
                      { code: "CPNS", name: "CPNS (SKD)" },
                      { code: "PBJP", name: "PBJP Level-1" },
                    ]
                ).map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.name} ({opt.code})
                  </option>
                ))}
              </select>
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
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                <option value="TWK">TWK</option>
                <option value="TIU">TIU</option>
                <option value="TKP">TKP</option>
                <option value="PBJP">PBJP</option>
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
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                <option value={1}>1 (Bab)</option>
                <option value={2}>2 (Sub-Bab)</option>
                <option value={3}>3 (Sub-Sub-Bab)</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {level > 1 && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Induk Modul
                </label>
                <select
                  value={parentId}
                  onChange={(e) => setParentId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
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
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Deskripsi
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={savingInfo}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {savingInfo ? "Menyimpan..." : "Simpan Info Modul"}
          </button>
        </div>
      </form>

      {/* Section 2: Materi Belajar (PDF) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              2. Materi Belajar (PDF Viewer)
            </h2>
            <p className="text-xs text-slate-500">
              Unggah file PDF baru atau atur daftar sumber PDF yang tampil pada halaman materi modul ini.
            </p>
          </div>
          {hasCustomPdf && (
            <button
              type="button"
              onClick={handleResetPdfDefault}
              disabled={savingPdf}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset ke Default
            </button>
          )}
        </div>

        {/* Child Module Materials (for Bab / Parent Sub-Bab) */}
        {childMaterials.length > 0 && (
          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Materi Belajar pada Sub-Modul ({childMaterials.length})
            </div>
            <div className="space-y-2">
              {childMaterials.map((child, cIdx) => (
                <div
                  key={child.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-bold text-slate-900">
                      {cIdx + 1}. {child.title}
                    </div>
                    <Link
                      href={`/admin/modul/${child.id}`}
                      title="Edit Sub-Modul ini"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  {child.pdfUrls.length === 0 ? (
                    <div className="text-[11px] text-slate-400 italic">
                      Belum ada PDF pada sub-modul ini.
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {child.pdfUrls.map((url, uIdx) => (
                        <div
                          key={`${child.id}-${uIdx}`}
                          className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 ${
                            previewItem?.url === url
                              ? "border-blue-300 bg-blue-50/50"
                              : "border-slate-200 bg-white"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <FileText className="h-3.5 w-3.5 text-blue-700 shrink-0" />
                            <span className="font-semibold text-slate-700 shrink-0">
                              Sumber {uIdx + 1}
                            </span>
                            <span className="font-mono text-[11px] text-slate-400 truncate">
                              {url}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewItem({
                                  url,
                                  label: `${child.title} — Sumber ${uIdx + 1}`,
                                })
                              }
                              title="Pratinjau PDF"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Buka di Tab Baru"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-700"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Current PDF Sources List (Direct on this module) */}
        <div className="space-y-2.5">
          {childMaterials.length > 0 && (
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 pt-2">
              PDF Tambahan Langsung di Modul Ini ({pdfUrls.length})
            </div>
          )}
          {pdfUrls.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-500 text-center">
              {childMaterials.length > 0
                ? "Tidak ada PDF tambahan langsung pada modul induk ini (materi belajar berada di sub-modul di atas)."
                : "Belum ada file PDF materi belajar pada modul ini. Silakan unggah PDF atau tambahkan URL di bawah."}
            </div>
          ) : (
            pdfUrls.map((url, idx) => (
              <div
                key={`${url}-${idx}`}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 text-xs ${
                  previewItem?.url === url
                    ? "border-blue-300 bg-blue-50/40"
                    : "border-slate-200 bg-slate-50/60"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <FileText className="h-4 w-4 text-blue-700 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-slate-800">
                      Sumber {idx + 1}
                    </div>
                    <div className="font-mono text-[11px] text-slate-500 truncate">
                      {url}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewItem({
                        url,
                        label: `${title} — Sumber ${idx + 1}`,
                      })
                    }
                    title="Pratinjau PDF"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => movePdf(idx, -1)}
                    title="Geser ke Atas"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === pdfUrls.length - 1}
                    onClick={() => movePdf(idx, 1)}
                    title="Geser ke Bawah"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removePdf(idx)}
                    title="Hapus Sumber PDF"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-red-600 hover:border-red-300 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Upload or Add URL */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-blue-300 bg-blue-50/40 px-4 py-3 text-xs font-semibold text-blue-800 hover:bg-blue-50 cursor-pointer transition">
            <Upload className="h-4 w-4" />
            {uploadingPdf ? "Mengunggah PDF..." : "Unggah File PDF Baru (Maks 15 MB)"}
            <input
              type="file"
              accept="application/pdf"
              disabled={uploadingPdf}
              onChange={handlePdfFileUpload}
              className="hidden"
            />
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newPdfUrl}
              onChange={(e) => setNewPdfUrl(e.target.value)}
              placeholder="Atau tempel URL PDF (/materi-pdfs/... atau https://...)"
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <button
              type="button"
              onClick={addPdfUrl}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Tambah URL
            </button>
          </div>
        </div>

        {/* Modal Popup Pratinjau PDF */}
        {previewItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
            onClick={() => setPreviewItem(null)}
          >
            <div
              className="flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">
                    Pratinjau Materi — {previewItem.label}
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 truncate">
                    {previewItem.url}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={previewItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Buka di Tab Baru
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    aria-label="Tutup pratinjau PDF"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="bg-slate-100 p-3 sm:p-4">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <PdfViewerFrame
                    src={`${previewItem.url}#toolbar=1&navpanes=0&view=FitH`}
                    title={`Pratinjau ${previewItem.label}`}
                    className="w-full h-[75vh] bg-white"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSavePdf}
            disabled={savingPdf}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {savingPdf ? "Menyimpan..." : "Simpan Materi Belajar"}
          </button>
        </div>
      </section>

      {/* Section 3: Latihan Soal Modul */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              3. Latihan Soal Modul ({questions.length} Soal)
            </h2>
            <p className="text-xs text-slate-500">
              Kelola butir soal latihan dan pembahasan yang tampil di bawah materi modul ini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              resetQForm();
              setShowQForm((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            {showQForm ? "Tutup Form Soal" : "Tambah Soal Latihan"}
          </button>
        </div>

        {showQForm && (
          <form
            onSubmit={handleSaveQ}
            className="rounded-xl border border-blue-200 bg-slate-50/70 p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                {editingQ ? "Edit Soal Latihan" : "Tambah Soal Latihan Baru"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  resetQForm();
                  setShowQForm(false);
                }}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Batal
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Teks Pertanyaan
              </label>
              <textarea
                rows={3}
                required
                value={qText}
                onChange={(e) => setQText(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  ["A", qA, setQA],
                  ["B", qB, setQB],
                  ["C", qC, setQC],
                  ["D", qD, setQD],
                  ["E", qE, setQE],
                ] as const
              ).map(([opt, val, setter]) => (
                <div key={opt}>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Opsi {opt}
                  </label>
                  <input
                    type="text"
                    required
                    value={val}
                    onChange={(e) => setter(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
              ))}
            </div>
            {category !== "TKP" ? (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kunci Jawaban
                </label>
                <select
                  value={qCorrect}
                  onChange={(e) => setQCorrect(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                >
                  {["A", "B", "C", "D", "E"].map((opt) => (
                    <option key={opt} value={opt}>
                      Opsi {opt}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Skor TKP per Opsi (1–5)
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {["A", "B", "C", "D", "E"].map((opt) => (
                    <div key={opt}>
                      <span className="text-[11px] font-bold text-slate-500">{opt}</span>
                      <input
                        type="number"
                        min={1}
                        max={5}
                        value={qScores[opt] ?? 1}
                        onChange={(e) =>
                          setQScores((prev) => ({
                            ...prev,
                            [opt]: Number(e.target.value),
                          }))
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pembahasan
              </label>
              <textarea
                rows={2}
                value={qExp}
                onChange={(e) => setQExp(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingQ}
                className="rounded-xl bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
              >
                {savingQ ? "Menyimpan..." : editingQ ? "Simpan Perubahan Soal" : "Simpan Soal"}
              </button>
            </div>
          </form>
        )}

        {/* Questions List */}
        <div className="space-y-2.5">
          {visibleQuestions.map((q, idx) => (
            <div
              key={q.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-xs"
            >
              <div className="space-y-1 min-w-0">
                <div className="font-bold text-slate-500">
                  Soal No. {(qPage - 1) * pageSize + idx + 1}
                  {q.correctOption ? ` · Kunci: ${q.correctOption}` : ""}
                </div>
                <p className="text-slate-900 font-medium leading-relaxed">
                  <MathText text={q.questionText} />
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => startEditQ(q)}
                  title="Edit Soal"
                  aria-label="Edit Soal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteQ(q.id)}
                  title="Hapus Soal"
                  aria-label="Hapus Soal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-red-600 hover:border-red-300 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
            <span className="text-slate-500">
              Halaman {qPage} dari {totalPages}
            </span>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setQPage(n)}
                  className={`h-7 min-w-7 rounded-lg px-2 font-bold cursor-pointer ${
                    n === qPage
                      ? "bg-blue-800 text-white"
                      : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
