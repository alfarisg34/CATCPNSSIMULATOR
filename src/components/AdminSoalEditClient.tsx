"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, ChevronDown, Globe, Loader2, Lock, Pencil, Plus, Save, Search, Trash2, X } from "lucide-react";
import { CPNS_TAXONOMY } from "@/lib/cpns-taxonomy";
import { MathText } from "@/components/MathText";

type SkdCat = "TWK" | "TIU" | "TKP" | "PBJP";

interface ParticipantUserOption {
  id: string;
  username: string;
  name: string;
}

interface QuestionRow {
  id: string;
  category: SkdCat;
  subtopic: string | null;
  subCategory?: string | null;
  subSubCategory?: string | null;
  questionText: string;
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

export function AdminSoalEditClient({
  simulation,
  participantUsers,
  programOptions,
  initialQuestions,
}: {
  simulation: {
    id: string;
    program: string;
    title: string;
    description: string;
    durationMinutes: number;
    passingGradeTwk: number;
    passingGradeTiu: number;
    passingGradeTkp: number;
    passingGradeTotal: number | null;
    isPublished: boolean;
    isRestricted: boolean;
    allowedUserIds: string[];
  };
  participantUsers: ParticipantUserOption[];
  programOptions?: Array<{ code: string; name: string }>;
  initialQuestions: QuestionRow[];
}) {
  const router = useRouter();
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  // Paket info
  const [program, setProgram] = useState<string>(simulation.program);
  const [title, setTitle] = useState(simulation.title);
  const [description, setDescription] = useState(simulation.description);
  const [durationMinutes, setDurationMinutes] = useState(simulation.durationMinutes);
  const [pgTwk, setPgTwk] = useState(simulation.passingGradeTwk);
  const [pgTiu, setPgTiu] = useState(simulation.passingGradeTiu);
  const [pgTkp, setPgTkp] = useState(simulation.passingGradeTkp);
  const [pgTotal, setPgTotal] = useState<number>(
    simulation.passingGradeTotal ?? 80
  );
  const [isPublished, setIsPublished] = useState(simulation.isPublished);
  const [isRestricted, setIsRestricted] = useState(simulation.isRestricted);
  const [allowedUserIds, setAllowedUserIds] = useState<string[]>(
    simulation.allowedUserIds
  );
  const [userSearch, setUserSearch] = useState("");
  const [savingSim, setSavingSim] = useState(false);

  // Butir Soal
  const [questions, setQuestions] = useState<QuestionRow[]>(initialQuestions);
  const [catFilter, setCatFilter] = useState<"ALL" | SkdCat>("ALL");
  const [qPage, setQPage] = useState(1);
  const [showQForm, setShowQForm] = useState(false);
  const [editingQ, setEditingQ] = useState<QuestionRow | null>(null);
  const [qCat, setQCat] = useState<SkdCat>(
    simulation.program === "PBJP" ? "PBJP" : "TWK"
  );
  const [qSubtopic, setQSubtopic] = useState("");
  const [qSubCategory, setQSubCategory] = useState("");
  const [qSubSubCategory, setQSubSubCategory] = useState("");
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
  const [qModalError, setQModalError] = useState<string | null>(null);
  const [openOptionsMap, setOpenOptionsMap] = useState<Record<string, boolean>>({});
  const [openExpMap, setOpenExpMap] = useState<Record<string, boolean>>({});

  async function handleSaveSim(e: FormEvent) {
    e.preventDefault();
    setSavingSim(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/simulations/${simulation.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          program,
          title,
          description,
          durationMinutes,
          passingGradeTwk: pgTwk,
          passingGradeTiu: pgTiu,
          passingGradeTkp: pgTkp,
          passingGradeTotal: program === "PBJP" ? pgTotal : null,
          isPublished,
          isRestricted,
          allowedUserIds,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal memperbarui paket." });
        return;
      }
      setFeedback({ type: "ok", text: "Informasi paket soal berhasil disimpan." });
      router.refresh();
    } finally {
      setSavingSim(false);
    }
  }

  function resetQForm() {
    setEditingQ(null);
    const defaultCat: SkdCat =
      program === "PBJP"
        ? "PBJP"
        : presentCategories.length === 1
          ? presentCategories[0]
          : "TWK";
    setQCat(defaultCat);
    setQSubtopic("");
    setQSubCategory("");
    setQSubSubCategory("");
    setQText("");
    setQA("");
    setQB("");
    setQC("");
    setQD("");
    setQE("");
    setQCorrect("A");
    setQScores({ A: 5, B: 4, C: 3, D: 2, E: 1 });
    setQExp("");
    setQModalError(null);
  }

  function closeQModal() {
    if (savingQ) return;
    resetQForm();
    setShowQForm(false);
  }

  useEffect(() => {
    if (!showQForm) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !savingQ) {
        resetQForm();
        setShowQForm(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showQForm, savingQ]);

  function startEditQ(q: QuestionRow) {
    setEditingQ(q);
    setQModalError(null);
    setShowQForm(true);
    setQCat(q.category);
    setQSubtopic(q.subtopic || "");
    setQSubCategory(q.subCategory || "");
    setQSubSubCategory(q.subSubCategory || "");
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
    setQModalError(null);
    try {
      if (editingQ) {
        const res = await fetch(`/api/admin/questions/${editingQ.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            category: qCat,
            subtopic: qSubtopic || qCat,
            subCategory: qSubCategory || null,
            subSubCategory: qSubSubCategory || null,
            questionText: qText,
            optionA: qA,
            optionB: qB,
            optionC: qC,
            optionD: qD,
            optionE: qE,
            correctOption: qCat === "TKP" ? null : qCorrect,
            optionScores: qCat === "TKP" ? qScores : undefined,
            explanation: qExp,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setQModalError(data.error || "Gagal memperbarui soal.");
          return;
        }
        setQuestions((prev) =>
          prev.map((item) => (item.id === editingQ.id ? data.question : item))
        );
        resetQForm();
        setShowQForm(false);
        setFeedback({ type: "ok", text: "Butir soal berhasil diperbarui." });
      } else {
        const res = await fetch(`/api/admin/simulations/${simulation.id}/questions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            category: qCat,
            subtopic: qSubtopic || qCat,
            subCategory: qSubCategory || null,
            subSubCategory: qSubSubCategory || null,
            questionText: qText,
            optionA: qA,
            optionB: qB,
            optionC: qC,
            optionD: qD,
            optionE: qE,
            correctOption: qCat === "TKP" ? null : qCorrect,
            optionScores: qCat === "TKP" ? qScores : undefined,
            explanation: qExp,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setQModalError(data.error || "Gagal menambah soal.");
          return;
        }
        setQuestions((prev) => [...prev, data.question]);
        resetQForm();
        setShowQForm(false);
        setFeedback({ type: "ok", text: "Butir soal baru berhasil ditambahkan." });
      }
    } finally {
      setSavingQ(false);
    }
  }

  async function handleDeleteQ(qId: string) {
    if (!confirm("Hapus butir soal ini?")) return;
    const res = await fetch(`/api/admin/questions/${qId}`, { method: "DELETE" });
    if (!res.ok) {
      setFeedback({ type: "err", text: "Gagal menghapus soal." });
      return;
    }
    setQuestions((prev) => prev.filter((item) => item.id !== qId));
    setFeedback({ type: "ok", text: "Butir soal berhasil dihapus." });
  }

  const ALL_CATEGORIES: SkdCat[] = ["TWK", "TIU", "TKP", "PBJP"];
  const categoryCounts = questions.reduce<Record<SkdCat, number>>(
    (acc, q) => {
      acc[q.category] = (acc[q.category] ?? 0) + 1;
      return acc;
    },
    { TWK: 0, TIU: 0, TKP: 0, PBJP: 0 }
  );
  const presentCategories = ALL_CATEGORIES.filter(
    (cat) => categoryCounts[cat] > 0
  );
  const effectiveCatFilter: "ALL" | SkdCat =
    catFilter === "ALL" || categoryCounts[catFilter] > 0 ? catFilter : "ALL";

  const showPgTwk =
    program !== "PBJP" && (presentCategories.length === 0 || categoryCounts.TWK > 0);
  const showPgTiu =
    program !== "PBJP" && (presentCategories.length === 0 || categoryCounts.TIU > 0);
  const showPgTkp =
    program !== "PBJP" && (presentCategories.length === 0 || categoryCounts.TKP > 0);

  const modalCategories: SkdCat[] = (() => {
    const base: SkdCat[] =
      program === "PBJP" ? ["PBJP"] : ["TWK", "TIU", "TKP"];
    if (editingQ && !base.includes(editingQ.category)) {
      return [...base, editingQ.category];
    }
    return base;
  })();

  const filteredQuestions = questions.filter((q) =>
    effectiveCatFilter === "ALL" ? true : q.category === effectiveCatFilter
  );
  const pageSize = 15;
  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / pageSize));
  const safePage = Math.min(qPage, totalPages);
  const visibleQuestions = filteredQuestions.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  return (
    <div className="space-y-8">
      <Link
        href="/admin/paket-soal"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke Daftar Paket Soal
      </Link>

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

      {/* Section 1: Informasi Paket Soal */}
      <form
        onSubmit={handleSaveSim}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
      >
        <h2 className="text-base font-bold text-slate-900">
          1. Informasi Paket Simulasi
        </h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Judul Paket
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
                Program
              </label>
              <select
                value={program}
                onChange={(e) => setProgram(e.target.value)}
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
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Deskripsi
            </label>
            <textarea
              rows={2}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Durasi (Menit)
              </label>
              <input
                type="number"
                min={0}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            {program === "PBJP" ? (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  PG Total (PBJP)
                </label>
                <input
                  type="number"
                  value={pgTotal}
                  onChange={(e) => setPgTotal(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            ) : (
              <>
                {showPgTwk && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      PG TWK
                    </label>
                    <input
                      type="number"
                      value={pgTwk}
                      onChange={(e) => setPgTwk(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                )}
                {showPgTiu && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      PG TIU
                    </label>
                    <input
                      type="number"
                      value={pgTiu}
                      onChange={(e) => setPgTiu(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                )}
                {showPgTkp && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      PG TKP
                    </label>
                    <input
                      type="number"
                      value={pgTkp}
                      onChange={(e) => setPgTkp(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                )}
              </>
            )}
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="rounded border-slate-300"
            />
            Publikasikan Paket (Tampil untuk Peserta)
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={savingSim}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {savingSim ? "Menyimpan..." : "Simpan Info Paket"}
          </button>
        </div>
      </form>

      {/* Section 2: Butir Soal */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              2. Daftar Butir Soal ({questions.length} Soal)
            </h2>
            <p className="text-xs text-slate-500">
              Tambah, edit, atau hapus butir soal{" "}
              {presentCategories.length > 0
                ? presentCategories.join(", ")
                : program === "PBJP"
                  ? "PBJP"
                  : "TWK, TIU, dan TKP"}{" "}
              di dalam paket ini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              resetQForm();
              setShowQForm(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Soal Baru
          </button>
        </div>

        {showQForm && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-question-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeQModal();
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
          >
            <div className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
              <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-4">
                <div className="min-w-0">
                  <h2 id="modal-question-title" className="text-base font-bold text-slate-900 truncate">
                    {editingQ ? "Edit Butir Soal" : "Tambah Butir Soal Baru"}
                  </h2>
                  <p className="text-xs text-slate-500 truncate">
                    {editingQ ? (
                      <>
                        {editingQ.category} · {editingQ.subtopic || editingQ.category} ·{" "}
                        <span className="font-mono">{editingQ.id}</span>
                      </>
                    ) : (
                      simulation.title
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeQModal}
                  disabled={savingQ}
                  aria-label="Tutup modal edit soal"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSaveQ} className="p-6 space-y-4">
                <div
                  className={`grid grid-cols-1 ${qCat !== "TKP" ? "sm:grid-cols-3" : "sm:grid-cols-2"} gap-3`}
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Kategori
                    </label>
                    <select
                      value={qCat}
                      onChange={(e) => setQCat(e.target.value as SkdCat)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                    >
                      {modalCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {qCat !== "TKP" && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Kunci Jawaban
                      </label>
                      <select
                        value={qCorrect}
                        onChange={(e) => setQCorrect(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                      >
                        {["A", "B", "C", "D", "E"].map((opt) => (
                          <option key={opt} value={opt}>
                            Opsi {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Subtopik
                    </label>
                    <input
                      type="text"
                      value={qSubtopic}
                      onChange={(e) => setQSubtopic(e.target.value)}
                      placeholder="Misal: Pilar Negara / Deret Angka"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                {(qCat === "TWK" || qCat === "TIU" || qCat === "TKP") && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Sub Kategori
                      </label>
                      <select
                        value={qSubCategory}
                        onChange={(e) => {
                          const nextSub = e.target.value;
                          setQSubCategory(nextSub);
                          const node = CPNS_TAXONOMY[qCat].find(
                            (n) => n.subCategory === nextSub
                          );
                          if (node && node.subSubCategories.length > 0) {
                            setQSubSubCategory(node.subSubCategories[0]);
                          }
                        }}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                      >
                        <option value="">— Pilih Sub Kategori —</option>
                        {CPNS_TAXONOMY[qCat].map((node) => (
                          <option key={node.subCategory} value={node.subCategory}>
                            {node.subCategory}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Sub-Sub Kategori
                      </label>
                      <select
                        value={qSubSubCategory}
                        onChange={(e) => setQSubSubCategory(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                      >
                        <option value="">— Pilih Sub-Sub Kategori —</option>
                        {(
                          CPNS_TAXONOMY[qCat].find(
                            (n) => n.subCategory === qSubCategory
                          )?.subSubCategories ?? []
                        ).map((sub2) => (
                          <option key={sub2} value={sub2}>
                            {sub2}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Teks Pertanyaan
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={qText}
                    onChange={(e) => setQText(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-slate-700">
                    Pilihan Jawaban (A–E)
                  </p>
                  {(
                    [
                      ["A", qA, setQA],
                      ["B", qB, setQB],
                      ["C", qC, setQC],
                      ["D", qD, setQD],
                      ["E", qE, setQE],
                    ] as const
                  ).map(([opt, val, setter]) => (
                    <div key={opt} className="flex items-start gap-2">
                      <span className="mt-2 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-200 text-xs font-bold text-slate-700">
                        {opt}
                      </span>
                      <textarea
                        rows={2}
                        required={opt !== "E" || qCat !== "PBJP"}
                        value={val}
                        onChange={(e) => setter(e.target.value)}
                        className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                      />
                      {qCat === "TKP" && (
                        <div className="shrink-0 w-20">
                          <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                            Skor
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={5}
                            required
                            value={qScores[opt] ?? 1}
                            onChange={(e) =>
                              setQScores((prev) => ({
                                ...prev,
                                [opt]: Number(e.target.value),
                              }))
                            }
                            className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pembahasan
                  </label>
                  <textarea
                    rows={4}
                    value={qExp}
                    onChange={(e) => setQExp(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {qModalError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                    {qModalError}
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={savingQ}
                    onClick={closeQModal}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={savingQ}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-5 py-2 text-xs font-bold text-white hover:bg-blue-900 disabled:opacity-60 cursor-pointer"
                  >
                    {savingQ ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Menyimpan...
                      </>
                    ) : (
                      <>
                        <Save className="h-3.5 w-3.5" />
                        {editingQ ? "Simpan Perubahan Soal" : "Simpan Soal"}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {(["ALL", ...presentCategories] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCatFilter(cat);
                  setQPage(1);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  effectiveCatFilter === cat
                    ? "bg-blue-800 text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {cat === "ALL"
                  ? `Semua (${questions.length})`
                  : `${cat} (${categoryCounts[cat]})`}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500">
            Menampilkan {filteredQuestions.length} soal
          </span>
        </div>

        {/* Questions List */}
        <div className="space-y-2.5">
          {visibleQuestions.map((q, idx) => {
            const options: {
              key: "A" | "B" | "C" | "D" | "E";
              text: string;
            }[] = (
              [
                { key: "A", text: q.optionA },
                { key: "B", text: q.optionB },
                { key: "C", text: q.optionC },
                { key: "D", text: q.optionD },
                { key: "E", text: q.optionE },
              ] as const
            ).filter((o) => o.key !== "E" || o.text.trim().length > 0);
            const bestKey =
              q.correctOption ??
              (q.optionScores
                ? (Object.entries(q.optionScores).sort(
                    (a, b) => b[1] - a[1]
                  )[0]?.[0] as "A" | "B" | "C" | "D" | "E" | undefined) ?? null
                : null);

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded border px-2 py-0.5 font-bold ${
                          q.category === "TWK"
                            ? "bg-red-50 text-red-700 border-red-200"
                            : q.category === "TIU"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : q.category === "PBJP"
                                ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                                : "bg-emerald-50 text-emerald-700 border-emerald-200"
                        }`}
                      >
                        {q.category}
                      </span>
                      <span className="font-semibold text-slate-500">
                        No. {(safePage - 1) * pageSize + idx + 1} · {q.subtopic || q.category}
                        {q.correctOption ? ` · Kunci: ${q.correctOption}` : ""}
                      </span>
                    </div>
                    {(q.subCategory || q.subSubCategory) && (
                      <div className="flex flex-wrap items-center gap-1">
                        {q.subCategory && (
                          <span className="rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-800">
                            {q.subCategory}
                          </span>
                        )}
                        {q.subSubCategory && (
                          <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-medium text-slate-700">
                            {q.subSubCategory}
                          </span>
                        )}
                      </div>
                    )}
                    <p className="text-slate-900 font-medium leading-relaxed whitespace-pre-line">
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

                {/* Toggle Bar: Pilihan Ganda & Pembahasan */}
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenOptionsMap((prev) => ({
                        ...prev,
                        [q.id]: !prev[q.id],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      openOptionsMap[q.id]
                        ? "border-blue-300 bg-blue-50 text-blue-800"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        openOptionsMap[q.id] ? "rotate-180" : ""
                      }`}
                    />
                    Pilihan Ganda &amp; Jawaban Benar
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenExpMap((prev) => ({
                        ...prev,
                        [q.id]: !prev[q.id],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      openExpMap[q.id]
                        ? "border-blue-300 bg-blue-50 text-blue-800"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        openExpMap[q.id] ? "rotate-180" : ""
                      }`}
                    />
                    Pembahasan
                  </button>
                </div>

                {/* Pilihan Ganda (Dropdown/Toggle) */}
                {openOptionsMap[q.id] && (
                  <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Pilihan Ganda
                      </p>
                      {bestKey ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {q.category === "TKP" && q.optionScores
                            ? `Poin Tertinggi: ${bestKey} (Skor ${q.optionScores[bestKey]})`
                            : `Jawaban Benar: ${bestKey}`}
                        </span>
                      ) : (
                        <span className="text-[11px] italic text-slate-400">
                          Kunci jawaban belum tersedia
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-1.5">
                      {options.map((opt) => {
                        const isCorrect = bestKey === opt.key;
                        const score = q.optionScores?.[opt.key];
                        return (
                          <div
                            key={opt.key}
                            className={`flex items-start justify-between gap-3 rounded-xl border px-3 py-2 text-xs ${
                              isCorrect
                                ? "border-emerald-300 bg-emerald-50/70 text-emerald-950 font-semibold"
                                : "border-slate-200 bg-slate-50/50 text-slate-700"
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <span
                                className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold ${
                                  isCorrect
                                    ? "bg-emerald-700 text-white"
                                    : "bg-slate-200 text-slate-700"
                                }`}
                              >
                                {opt.key}
                              </span>
                              <span className="leading-relaxed">
                                {opt.text ? (
                                  <MathText text={opt.text} />
                                ) : (
                                  <em className="text-slate-400">(kosong)</em>
                                )}
                              </span>
                            </div>
                            {q.category === "TKP" && typeof score === "number" && (
                              <span
                                className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                                  score === 5
                                    ? "bg-emerald-700 text-white"
                                    : "bg-slate-200 text-slate-700"
                                }`}
                              >
                                Skor {score}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Pembahasan (Dropdown/Toggle) */}
                {openExpMap[q.id] && (
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Pembahasan
                    </p>
                    <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line">
                      {q.explanation ? (
                        <MathText text={q.explanation} />
                      ) : (
                        "Pembahasan tidak tersedia."
                      )}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
            <span className="text-slate-500">
              Halaman {safePage} dari {totalPages}
            </span>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setQPage(n)}
                  className={`h-7 min-w-7 rounded-lg px-2 font-bold cursor-pointer ${
                    n === safePage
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
