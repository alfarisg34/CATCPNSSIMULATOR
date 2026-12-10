"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowLeft, Globe, Lock, Pencil, Plus, Save, Search, Trash2 } from "lucide-react";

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
    setQCat("TWK");
    setQSubtopic("");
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

  function startEditQ(q: QuestionRow) {
    setEditingQ(q);
    setShowQForm(true);
    setQCat(q.category);
    setQSubtopic(q.subtopic || "");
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
        const res = await fetch(`/api/admin/questions/${editingQ.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            category: qCat,
            subtopic: qSubtopic || qCat,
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
          setFeedback({ type: "err", text: data.error || "Gagal memperbarui soal." });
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
          setFeedback({ type: "err", text: data.error || "Gagal menambah soal." });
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

  const filteredQuestions = questions.filter((q) =>
    catFilter === "ALL" ? true : q.category === catFilter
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
              </>
            )}
          </div>

          {/* Akses Peserta (Semua Akun vs Akun Tertentu) */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-800">
                Hak Akses Akun Peserta
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setIsRestricted(false)}
                  className={`inline-flex items-center gap-1 rounded-md px-3 py-1 font-semibold cursor-pointer transition ${
                    !isRestricted
                      ? "bg-blue-800 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  Semua Akun
                </button>
                <button
                  type="button"
                  onClick={() => setIsRestricted(true)}
                  className={`inline-flex items-center gap-1 rounded-md px-3 py-1 font-semibold cursor-pointer transition ${
                    isRestricted
                      ? "bg-amber-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  Khusus Akun Tertentu ({allowedUserIds.length})
                </button>
              </div>
            </div>

            {isRestricted && (
              <div className="space-y-2.5 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      placeholder="Cari nama atau username akun..."
                      className="w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3 py-1.5 text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() =>
                        setAllowedUserIds(participantUsers.map((u) => u.id))
                      }
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      Pilih Semua
                    </button>
                    <button
                      type="button"
                      onClick={() => setAllowedUserIds([])}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      Kosongkan
                    </button>
                  </div>
                </div>

                <div className="max-h-44 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {participantUsers
                    .filter((u) => {
                      const q = userSearch.trim().toLowerCase();
                      if (!q) return true;
                      return (
                        u.name.toLowerCase().includes(q) ||
                        u.username.toLowerCase().includes(q)
                      );
                    })
                    .map((u) => {
                      const checked = allowedUserIds.includes(u.id);
                      return (
                        <label
                          key={u.id}
                          className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer transition ${
                            checked
                              ? "border-blue-400 bg-blue-50 text-blue-950 font-semibold"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setAllowedUserIds((prev) =>
                                checked
                                  ? prev.filter((id) => id !== u.id)
                                  : [...prev, u.id]
                              )
                            }
                            className="h-3.5 w-3.5 rounded border-slate-300 text-blue-700"
                          />
                          <span className="truncate">
                            {u.name}{" "}
                            <span className="text-[11px] font-normal text-slate-500">
                              @{u.username}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                </div>
              </div>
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
              Tambah, edit, atau hapus butir soal TWK, TIU, dan TKP di dalam paket ini.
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
            {showQForm ? "Tutup Form Soal" : "Tambah Soal Baru"}
          </button>
        </div>

        {showQForm && (
          <form
            onSubmit={handleSaveQ}
            className="rounded-xl border border-blue-200 bg-slate-50/70 p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                {editingQ ? "Edit Butir Soal" : "Tambah Butir Soal Baru"}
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kategori
                </label>
                <select
                  value={qCat}
                  onChange={(e) => setQCat(e.target.value as SkdCat)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                >
                  <option value="TWK">TWK</option>
                  <option value="TIU">TIU</option>
                  <option value="TKP">TKP</option>
                  <option value="PBJP">PBJP</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Subtopik
                </label>
                <input
                  type="text"
                  value={qSubtopic}
                  onChange={(e) => setQSubtopic(e.target.value)}
                  placeholder="Misal: Pilar Negara / Deret Angka"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                />
              </div>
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
                    required={opt !== "E" || qCat !== "PBJP"}
                    value={val}
                    onChange={(e) => setter(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
              ))}
            </div>
            {qCat !== "TKP" ? (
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

        {/* Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCatFilter(cat);
                  setQPage(1);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  catFilter === cat
                    ? "bg-blue-800 text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {cat === "ALL" ? `Semua (${questions.length})` : cat}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500">
            Menampilkan {filteredQuestions.length} soal
          </span>
        </div>

        {/* Questions List */}
        <div className="space-y-2.5">
          {visibleQuestions.map((q, idx) => (
            <div
              key={q.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-xs"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded border px-2 py-0.5 font-bold ${
                      q.category === "TWK"
                        ? "bg-red-50 text-red-700 border-red-200"
                        : q.category === "TIU"
                          ? "bg-blue-50 text-blue-700 border-blue-200"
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
                <p className="text-slate-900 font-medium leading-relaxed">
                  {q.questionText}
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
