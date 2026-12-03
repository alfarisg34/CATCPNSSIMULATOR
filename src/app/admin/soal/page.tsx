import { redirect } from "next/navigation";
import { Database } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminBankSoalClient } from "@/components/AdminBankSoalClient";
import pdfQuestionBankRaw from "@/lib/pdf-question-bank.json";
import {
  matchPdfQuestionsWithDb,
  type PdfBankQuestion,
} from "@/lib/pdf-question-bank";

export const dynamic = "force-dynamic";

export default async function AdminBankSoalPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/");

  const pdfQuestions = Array.isArray(pdfQuestionBankRaw)
    ? (pdfQuestionBankRaw as PdfBankQuestion[])
    : [];

  const [moduleQuestions, simulationQuestions, counts] = await Promise.all([
    prisma.exampleQuestion.findMany({
      select: {
        id: true,
        questionText: true,
        module: {
          select: {
            id: true,
            title: true,
            category: true,
          },
        },
      },
    }),
    prisma.simulationQuestion.findMany({
      select: {
        id: true,
        category: true,
        questionText: true,
        simulation: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    }),
    Promise.all([prisma.module.count(), prisma.simulation.count()]),
  ]);

  const enrichedQuestions = matchPdfQuestionsWithDb(
    pdfQuestions,
    moduleQuestions.map((q) => ({
      id: q.id,
      category: q.module.category,
      questionText: q.questionText,
      moduleId: q.module.id,
      moduleTitle: q.module.title,
    })),
    simulationQuestions.map((q) => ({
      id: q.id,
      category: q.category,
      questionText: q.questionText,
      simulationId: q.simulation.id,
      simulationTitle: q.simulation.title,
    }))
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <Database className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Bank Soal PDF (TWK, TIU, TKP)
            </h1>
            <p className="text-xs text-slate-500">
              Inventaris seluruh soal dari buku referensi PDF, lengkap dengan status penggunaan di Modul maupun Paket Soal, pilihan ganda, jawaban benar, dan pembahasan.
            </p>
          </div>
        </div>

        <AdminBankSoalClient
          questions={enrichedQuestions}
          dbStats={{
            moduleQuestionsCount: moduleQuestions.length,
            simulationQuestionsCount: simulationQuestions.length,
            modulesCount: counts[0],
            simulationsCount: counts[1],
          }}
        />
      </main>
    </div>
  );
}
