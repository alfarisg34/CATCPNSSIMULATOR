"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { PlusCircle, UserPlus } from "lucide-react";

interface SimulationOption {
  id: string;
  title: string;
  durationMinutes: number;
  _count: { questions: number };
}

export function AdminDashboardClient({
  simulations,
}: {
  simulations: SimulationOption[];
}) {
  const router = useRouter();

  // Create Simulation Form
  const [simTitle, setSimTitle] = useState("");
  const [simDesc, setSimDesc] = useState("");
  const [simDuration, setSimDuration] = useState(30);
  const [pgTwk, setPgTwk] = useState(25);
  const [pgTiu, setPgTiu] = useState(25);
  const [pgTkp, setPgTkp] = useState(38);
  const [creatingSim, setCreatingSim] = useState(false);

  // Add Question Form
  const [targetSimId, setTargetSimId] = useState(simulations[0]?.id ?? "");
  const [qCat, setQCat] = useState<"TWK" | "TIU" | "TKP">("TWK");
  const [qSubtopic, setQSubtopic] = useState("");
  const [qText, setQText] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [optE, setOptE] = useState("");
  const [correctOpt, setCorrectOpt] = useState("A");
  const [explanation, setExplanation] = useState("");
  const [addingQ, setAddingQ] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Add User Form
  const [newUsername, setNewUsername] = useState("");
  const [newName, setNewName] = useState("");
  const [addingUser, setAddingUser] = useState(false);

  async function handleAddUser(e: FormEvent) {
    e.preventDefault();
    setAddingUser(true);
    setFeedback("");
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: newUsername,
          name: newName,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setNewUsername("");
        setNewName("");
        setFeedback(
          `Akun "${data.user.username}" berhasil ditambahkan (password default: catcpnssimulator).`
        );
        router.refresh();
      } else {
        setErrorMsg(data.error || "Gagal menambahkan akun.");
      }
    } finally {
      setAddingUser(false);
    }
  }

  async function handleCreateSimulation(e: FormEvent) {
    e.preventDefault();
    setCreatingSim(true);
    setFeedback("");
    try {
      const res = await fetch("/api/admin/simulations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: simTitle,
          description: simDesc,
          durationMinutes: simDuration,
          passingGradeTwk: pgTwk,
          passingGradeTiu: pgTiu,
          passingGradeTkp: pgTkp,
        }),
      });
      if (res.ok) {
        setSimTitle("");
        setSimDesc("");
        setFeedback("Paket simulasi baru berhasil dibuat.");
        router.refresh();
      } else {
        const d = await res.json();
        setFeedback(d.error || "Gagal membuat simulasi.");
      }
    } finally {
      setCreatingSim(false);
    }
  }

  async function handleAddQuestion(e: FormEvent) {
    e.preventDefault();
    if (!targetSimId) return;
    setAddingQ(true);
    setFeedback("");
    try {
      const res = await fetch(`/api/admin/simulations/${targetSimId}/questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: qCat,
          subtopic: qSubtopic || qCat,
          questionText: qText,
          optionA: optA,
          optionB: optB,
          optionC: optC,
          optionD: optD,
          optionE: optE,
          correctOption: qCat === "TKP" ? null : correctOpt,
          optionScores:
            qCat === "TKP" ? { A: 5, B: 4, C: 3, D: 2, E: 1 } : undefined,
          explanation,
        }),
      });
      if (res.ok) {
        setQText("");
        setOptA("");
        setOptB("");
        setOptC("");
        setOptD("");
        setOptE("");
        setExplanation("");
        setFeedback("Soal baru berhasil ditambahkan ke simulasi.");
        router.refresh();
      } else {
        const d = await res.json();
        setFeedback(d.error || "Gagal menambahkan soal.");
      }
    } finally {
      setAddingQ(false);
    }
  }

  return (
    <div className="space-y-6">
      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          {feedback}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          {errorMsg}
        </div>
      )}

      {/* Form Tambah Akun Peserta */}
      <form
        onSubmit={handleAddUser}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-blue-700" />
            <h2 className="text-base font-bold text-slate-900">
              Tambah Akun Peserta Baru
            </h2>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-800">
            Password Default: <code>catcpnssimulator</code>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Username <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              placeholder="Contoh: budisantoso"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Nama Lengkap (Opsional)
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Jika kosong, mengikuti username"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={addingUser}
              className="w-full sm:w-auto rounded-xl bg-blue-800 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-900 cursor-pointer disabled:opacity-60"
            >
              {addingUser ? "Menyimpan..." : "Tambah Akun"}
            </button>
          </div>
        </div>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Buat Simulasi Baru */}
        <form
          onSubmit={handleCreateSimulation}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-blue-700" />
            <h2 className="text-base font-bold text-slate-900">
              Buat Paket Simulasi CAT Baru
            </h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Judul Simulasi
            </label>
            <input
              type="text"
              required
              value={simTitle}
              onChange={(e) => setSimTitle(e.target.value)}
              placeholder="Contoh: Tryout Akbar SKD CPNS 2026 Seri 2"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Deskripsi
            </label>
            <textarea
              required
              rows={2}
              value={simDesc}
              onChange={(e) => setSimDesc(e.target.value)}
              placeholder="Deskripsi singkat cakupan soal & target peserta"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Durasi (Menit)
              </label>
              <input
                type="number"
                min={5}
                value={simDuration}
                onChange={(e) => setSimDuration(Number(e.target.value) || 30)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                PG TWK
              </label>
              <input
                type="number"
                min={0}
                value={pgTwk}
                onChange={(e) => setPgTwk(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                PG TIU
              </label>
              <input
                type="number"
                min={0}
                value={pgTiu}
                onChange={(e) => setPgTiu(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                PG TKP
              </label>
              <input
                type="number"
                min={0}
                value={pgTkp}
                onChange={(e) => setPgTkp(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={creatingSim}
            className="rounded-xl bg-blue-800 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-900 cursor-pointer disabled:opacity-60"
          >
            {creatingSim ? "Menyimpan..." : "Simpan Paket Simulasi"}
          </button>
        </form>

        {/* Form Tambah Soal */}
        <form
          onSubmit={handleAddQuestion}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3"
        >
          <div className="flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-emerald-700" />
            <h2 className="text-base font-bold text-slate-900">
              Tambah Soal ke Simulasi
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Pilih Paket Simulasi
              </label>
              <select
                value={targetSimId}
                onChange={(e) => setTargetSimId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              >
                {simulations.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title} ({s._count.questions} soal)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Kategori
              </label>
              <select
                value={qCat}
                onChange={(e) =>
                  setQCat(e.target.value as "TWK" | "TIU" | "TKP")
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              >
                <option value="TWK">TWK</option>
                <option value="TIU">TIU</option>
                <option value="TKP">TKP</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Subtopik
              </label>
              <input
                type="text"
                value={qSubtopic}
                onChange={(e) => setQSubtopic(e.target.value)}
                placeholder="Misal: Pilar Negara / Deret"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            {qCat !== "TKP" && (
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Kunci Jawaban
                </label>
                <select
                  value={correctOpt}
                  onChange={(e) => setCorrectOpt(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                >
                  {["A", "B", "C", "D", "E"].map((k) => (
                    <option key={k} value={k}>
                      Opsi {k}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Pertanyaan
            </label>
            <textarea
              required
              rows={2}
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              required
              placeholder="Opsi A"
              value={optA}
              onChange={(e) => setOptA(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
            />
            <input
              required
              placeholder="Opsi B"
              value={optB}
              onChange={(e) => setOptB(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
            />
            <input
              required
              placeholder="Opsi C"
              value={optC}
              onChange={(e) => setOptC(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
            />
            <input
              required
              placeholder="Opsi D"
              value={optD}
              onChange={(e) => setOptD(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
            />
            <input
              required
              placeholder="Opsi E"
              value={optE}
              onChange={(e) => setOptE(e.target.value)}
              className="sm:col-span-2 rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Pembahasan
            </label>
            <textarea
              required
              rows={2}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
          </div>

          <button
            type="submit"
            disabled={addingQ}
            className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
          >
            {addingQ ? "Menambahkan..." : "Tambahkan Soal"}
          </button>
        </form>
      </div>
    </div>
  );
}
