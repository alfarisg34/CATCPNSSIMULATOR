import { Loader2 } from "lucide-react";

export default function CatExamLoading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 px-4">
      <div className="rounded-2xl border border-slate-200 bg-white px-8 py-7 shadow-sm flex flex-col items-center gap-3 text-center max-w-sm w-full">
        <Loader2 className="h-8 w-8 animate-spin text-blue-700" />
        <div>
          <div className="text-sm font-bold text-slate-900">
            Menyiapkan Lembar Ujian...
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Timer baru mulai berjalan setelah seluruh soal tampil di layar Anda.
          </p>
        </div>
      </div>
    </div>
  );
}
