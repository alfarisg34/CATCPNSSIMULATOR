import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Clock } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { estimateStudyMinutes } from "@/lib/study-time";
import { MarkdownContent } from "@/components/MarkdownContent";
import { ExampleQuizSection } from "@/components/ExampleQuizSection";
import { ModuleProgressToggle } from "@/components/ModuleProgressToggle";

export default async function ModuleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const { slug } = await params;

  const mod = await prisma.module.findUnique({
    where: { slug },
    include: {
      exampleQuestions: {
        orderBy: { order: "asc" },
      },
    },
  });

  if (!mod) notFound();

  const [progress, allModules] = await Promise.all([
    prisma.moduleProgress.findUnique({
      where: {
        userId_moduleId: {
          userId: user.userId,
          moduleId: mod.id,
        },
      },
    }),
    prisma.module.findMany({
      orderBy: { order: "asc" },
      select: { slug: true, title: true, category: true },
    }),
  ]);

  const currentIdx = allModules.findIndex((m) => m.slug === mod.slug);
  const prevMod = currentIdx > 0 ? allModules[currentIdx - 1] : null;
  const nextMod =
    currentIdx >= 0 && currentIdx < allModules.length - 1
      ? allModules[currentIdx + 1]
      : null;

  return (
    <main className="space-y-8">
      <div>
        <Link
          href="/materi"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Daftar Materi SKD
          </Link>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-800">
                {mod.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600">
                <Clock className="h-3.5 w-3.5 text-blue-700" />
                Estimasi Belajar: ~
                {estimateStudyMinutes(
                  mod.content,
                  mod.exampleQuestions.length,
                  mod.category
                )}{" "}
                Menit
              </span>
              <h1 className="w-full mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
                {mod.title}
              </h1>
            </div>
            <ModuleProgressToggle
              moduleId={mod.id}
              initialCompleted={Boolean(progress)}
            />
          </div>
          <p className="mt-2 text-sm text-slate-600">{mod.description}</p>
        </div>

        {/* Study Content */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
            <BookOpen className="h-4 w-4 text-blue-700" />
            Rangkuman Materi
          </div>
          <MarkdownContent content={mod.content} />
        </article>

        {/* Interactive Example Questions */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Contoh Soal & Pembahasan ({mod.exampleQuestions.length} Soal)
            </h2>
            <p className="text-xs text-slate-500">
              Coba kerjakan contoh soal berikut untuk menguji pemahaman materi{" "}
              {mod.title}.
            </p>
          </div>
          <ExampleQuizSection
            category={mod.category}
            questions={mod.exampleQuestions}
          />
        </section>

        {/* Prev / Next Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200">
          {prevMod ? (
            <Link
              href={`/materi/${prevMod.slug}`}
              className="w-full sm:w-auto inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Sebelumnya: {prevMod.title}
            </Link>
          ) : (
            <div />
          )}
          {nextMod && (
            <Link
              href={`/materi/${nextMod.slug}`}
              className="w-full sm:w-auto inline-flex items-center justify-end gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-900"
            >
              Berikutnya: {nextMod.title}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
    </main>
  );
}
