import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Layers,
  Target,
} from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { getCachedModuleCatalog } from "@/lib/module-catalog";
import {
  buildVisibleSimulationsWhere,
  filterVisibleModules,
} from "@/lib/simulation-access";
import { resolveSimulationsForModule } from "@/lib/module-simulations";
import { prisma } from "@/lib/prisma";
import { formatStudyDuration } from "@/lib/study-time";
import materiPdfsMap from "@/lib/materi-pdfs.json";
import { ExampleQuizSection } from "@/components/ExampleQuizSection";
import { ModuleProgressToggle } from "@/components/ModuleProgressToggle";
import { PdfViewerFrame } from "@/components/PdfViewerFrame";
import { StartSimulationButton } from "@/components/StartSimulationButton";

export default async function ModuleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const { slug } = await params;

  const [allCatalog, mod] = await Promise.all([
    getCachedModuleCatalog(),
    prisma.module.findUnique({
      where: { slug },
      select: {
        id: true,
        slug: true,
        title: true,
        category: true,
        level: true,
        description: true,
        content: true,
        materialPdfUrls: true,
        parent: {
          select: {
            slug: true,
            title: true,
            parent: { select: { slug: true, title: true } },
          },
        },
        children: {
          orderBy: { order: "asc" },
          select: {
            id: true,
            slug: true,
            title: true,
            _count: { select: { exampleQuestions: true } },
          },
        },
        exampleQuestions: {
          orderBy: { order: "asc" },
        },
      },
    }),
  ]);

  const catalog = filterVisibleModules(allCatalog, user.userId, user.role, user.hasCpnsAccess, user.hasPbjpAccess, user.allowedProgramCodes);

  if (!mod || !catalog.some((m) => m.id === mod.id)) notFound();

  const [progress, linkedSimsRaw] = await Promise.all([
    prisma.moduleProgress.findUnique({
      where: {
        userId_moduleId: {
          userId: user.userId,
          moduleId: mod.id,
        },
      },
      select: { moduleId: true },
    }),
    (() => {
      const linkInfo = resolveSimulationsForModule({
        slug: mod.slug,
        parentSlug: mod.parent?.slug ?? null,
        rootSlug: mod.parent?.parent?.slug ?? null,
      });
      if (linkInfo.simulationSlugs.length === 0) {
        return Promise.resolve([]);
      }
      return prisma.simulation.findMany({
        where: {
          AND: [
            buildVisibleSimulationsWhere(
              user.userId,
              user.role,
              user.hasCpnsAccess,
              user.hasPbjpAccess,
              user.allowedProgramCodes
            ),
            { slug: { in: linkInfo.simulationSlugs } },
          ],
        },
        select: {
          id: true,
          slug: true,
          title: true,
          description: true,
          program: true,
          durationMinutes: true,
          passingGradeTwk: true,
          passingGradeTiu: true,
          passingGradeTkp: true,
          passingGradeTotal: true,
          _count: { select: { questions: true } },
        },
        orderBy: { createdAt: "asc" },
      });
    })(),
  ]);

  const linkMeta = resolveSimulationsForModule({
    slug: mod.slug,
    parentSlug: mod.parent?.slug ?? null,
    rootSlug: mod.parent?.parent?.slug ?? null,
  });

  const linkedSimIds = linkedSimsRaw.map((s) => s.id);
  const [linkedInProgress, linkedCompletedStats] =
    linkedSimIds.length > 0
      ? await Promise.all([
          prisma.simulationAttempt.findMany({
            where: {
              userId: user.userId,
              simulationId: { in: linkedSimIds },
              status: "IN_PROGRESS",
            },
            select: { simulationId: true },
          }),
          prisma.simulationAttempt.groupBy({
            by: ["simulationId"],
            where: {
              userId: user.userId,
              simulationId: { in: linkedSimIds },
              status: "COMPLETED",
            },
            _max: { totalScore: true },
            _count: { _all: true },
          }),
        ])
      : [[], []];

  const inProgressSimSet = new Set(linkedInProgress.map((a) => a.simulationId));
  const simStatMap = new Map(
    linkedCompletedStats.map((s) => [
      s.simulationId,
      { maxScore: s._max.totalScore, attemptCount: s._count._all },
    ])
  );

  const subtreeMap = new Map(catalog.map((m) => [m.id, m.subtreeMinutes]));
  const allSiblings = catalog
    .filter((m) => m.level === mod.level && m.category === mod.category)
    .map((m) => ({ slug: m.slug, title: m.title }));

  const currentIdx = allSiblings.findIndex((m) => m.slug === mod.slug);
  const prevMod = currentIdx > 0 ? allSiblings[currentIdx - 1] : null;
  const nextMod =
    currentIdx >= 0 && currentIdx < allSiblings.length - 1
      ? allSiblings[currentIdx + 1]
      : null;

  const estMinutes = subtreeMap.get(mod.id) ?? 10;

  return (
    <main className="space-y-8">
      <div>
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/materi" className="text-blue-700 hover:underline">
            Materi SKD
          </Link>
          {mod.parent?.parent && (
            <>
              <span>/</span>
              <Link
                href={`/materi/${mod.parent.parent.slug}`}
                className="text-blue-700 hover:underline"
              >
                {mod.parent.parent.title}
              </Link>
            </>
          )}
          {mod.parent && (
            <>
              <span>/</span>
              <Link
                href={`/materi/${mod.parent.slug}`}
                className="text-blue-700 hover:underline"
              >
                {mod.parent.title}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-slate-700">{mod.title}</span>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-800">
              {mod.category} ·{" "}
              {mod.level === 1
                ? "Bab"
                : mod.level === 2
                  ? "Sub-Bab"
                  : "Sub-Sub-Bab"}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600">
              <Clock className="h-3.5 w-3.5 text-blue-700" />
              Estimasi Belajar: ~{formatStudyDuration(estMinutes)}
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

      {/* Sub-Bab / Sub-Sub-Bab Cards if present */}
      {mod.children.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Layers className="h-4 w-4 text-blue-700" />
            <span>
              Daftar {mod.level === 1 ? "Sub-Bab" : "Sub-Sub-Bab"} (
              {mod.children.length})
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mod.children.map((child, i) => {
              const childEst = subtreeMap.get(child.id) ?? 10;
              return (
                <Link
                  key={child.id}
                  href={`/materi/${child.slug}`}
                  className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 hover:border-blue-300 hover:bg-blue-50/40 transition-all"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 group-hover:text-blue-800">
                      {i + 1}. {child.title}
                    </div>
                    <div className="mt-1.5 flex items-center gap-2 text-[11px] font-semibold text-blue-700">
                      <span>{child._count.exampleQuestions} Soal</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">
                        ~{formatStudyDuration(childEst, true)}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-700 shrink-0 mt-0.5" />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* PDF Materi Viewer (untuk modul leaf atau modul yang memiliki materialPdfUrls kustom) */}
      {(() => {
        const customUrls = Array.isArray(mod.materialPdfUrls)
          ? (mod.materialPdfUrls as unknown[]).filter(
              (u): u is string => typeof u === "string" && u.trim().length > 0
            )
          : null;
        if (mod.children.length > 0 && (!customUrls || customUrls.length === 0)) {
          return null;
        }
        const pdfKey = mod.level === 3 ? "tkp-aspek-shared" : mod.slug;
        const pdfUrls =
          customUrls !== null
            ? customUrls
            : (materiPdfsMap as Record<string, string[]>)[pdfKey] ?? [
                `/materi-pdfs/${pdfKey}.pdf`,
              ];
        if (pdfUrls.length === 0) {
          if (!mod.content.trim()) return null;
          return (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-800">
                <BookOpen className="h-4 w-4 text-blue-700" />
                Ringkasan Materi Resmi (KepmenPANRB No. 674 Tahun 2026)
              </div>
              <div className="text-sm leading-relaxed text-slate-800 whitespace-pre-line">
                {mod.content}
              </div>
            </section>
          );
        }
        const hasMultipleSources = pdfUrls.length > 1;

        return (
          <div className="space-y-6">
            {pdfUrls.map((pdfUrl, index) => (
              <section
                key={`${pdfUrl}-${index}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <BookOpen className="h-4 w-4 text-blue-700" />
                    {hasMultipleSources
                      ? `Materi Belajar — Sumber ${index + 1}`
                      : "Materi Belajar"}
                  </div>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Buka di Tab Baru
                  </a>
                </div>
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <PdfViewerFrame
                    src={`${pdfUrl}#toolbar=1&navpanes=0&view=FitH`}
                    title={
                      hasMultipleSources
                        ? `Materi ${mod.title} - Sumber ${index + 1}`
                        : `Materi ${mod.title}`
                    }
                    className="w-full h-[540px] sm:h-[720px] bg-white"
                  />
                </div>
                <p className="mt-2.5 text-xs text-slate-500">
                  Jika tampilan PDF tidak muncul di browser seluler, silakan klik tombol{" "}
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 hover:underline"
                  >
                    Buka di Tab Baru
                  </a>
                  .
                </p>
              </section>
            ))}
          </div>
        );
      })()}

      {/* Simulasi CAT Fokus Modul / Bab */}
      {linkedSimsRaw.length > 0 && (
        <section className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/70 via-white to-slate-50 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-800">
                <Target className="h-3.5 w-3.5" />
                UJI PEMAHAMAN MODE CAT
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                {linkMeta.isFromParent
                  ? `Simulasi CAT Fokus Bab: ${linkMeta.linkedModuleTitle}`
                  : `Simulasi CAT Fokus — ${mod.title}`}
              </h2>
              <p className="text-xs text-slate-600">
                {linkMeta.isFromParent
                  ? `Kerjakan paket simulasi CAT resmi untuk menguji penguasaan Bab ${linkMeta.linkedModuleTitle} dengan timer & analisis skor.`
                  : "Kerjakan paket simulasi CAT khusus topik ini lengkap dengan batas waktu, navigasi soal, dan evaluasi skor."}
              </p>
            </div>
            <Link
              href="/simulasi?tab=fokus"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 hover:underline"
            >
              Semua Simulasi Fokus
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {linkedSimsRaw.map((sim) => {
              const st = simStatMap.get(sim.id);
              const qCount = sim._count.questions;
              const pgLabel =
                sim.program === "PBJP" || sim.passingGradeTotal !== null
                  ? `PG ${sim.passingGradeTotal ?? Math.round(qCount * 5 * 0.65)}`
                  : [
                      sim.passingGradeTwk > 0 ? `PG TWK ${sim.passingGradeTwk}` : null,
                      sim.passingGradeTiu > 0 ? `PG TIU ${sim.passingGradeTiu}` : null,
                      sim.passingGradeTkp > 0 ? `PG TKP ${sim.passingGradeTkp}` : null,
                    ]
                      .filter(Boolean)
                      .join(" · ");

              return (
                <div
                  key={sim.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="text-sm font-bold text-slate-900">
                      {sim.title}
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {sim.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-slate-700">
                        <ClipboardCheck className="h-3.5 w-3.5 text-blue-700" />
                        {qCount} Soal
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-slate-700">
                        <Clock className="h-3.5 w-3.5 text-blue-700" />
                        {sim.durationMinutes > 0
                          ? `${sim.durationMinutes} Menit`
                          : "Tanpa Waktu"}
                      </span>
                      {pgLabel && (
                        <span className="rounded-md bg-blue-50 px-2 py-0.5 text-blue-700">
                          {pgLabel}
                        </span>
                      )}
                      {st && st.attemptCount > 0 && (
                        <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-emerald-700">
                          Terbaik: {st.maxScore ?? 0} ({st.attemptCount}x)
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="shrink-0">
                    <StartSimulationButton
                      simulationId={sim.id}
                      hasInProgress={inProgressSimSet.has(sim.id)}
                      label={
                        inProgressSimSet.has(sim.id)
                          ? undefined
                          : st && st.attemptCount > 0
                            ? "Ulangi Simulasi"
                            : "Mulai Simulasi"
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Interactive Example Questions */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Contoh Soal & Pembahasan ({mod.exampleQuestions.length} Soal)
          </h2>
          <p className="text-xs text-slate-500">
            Kerjakan contoh soal berikut untuk menguji pemahaman pada{" "}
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
