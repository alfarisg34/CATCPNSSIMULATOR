import { notFound, redirect } from "next/navigation";
import { BookOpen } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { getPrograms } from "@/lib/programs";
import { prisma } from "@/lib/prisma";
import materiPdfsMap from "@/lib/materi-pdfs.json";
import { AppNavbar } from "@/components/AppNavbar";
import { AdminModulEditClient } from "@/components/AdminModulEditClient";

function resolveDefaultPdfUrls(slug: string, level: number): string[] {
  const map = materiPdfsMap as Record<string, string[]>;
  if (Array.isArray(map[slug])) return map[slug];
  if (level === 3 && Array.isArray(map["tkp-aspek-shared"])) {
    return map["tkp-aspek-shared"];
  }
  return [];
}

function resolveModulePdfUrls(mod: {
  slug: string;
  level: number;
  materialPdfUrls: unknown;
}): string[] {
  if (Array.isArray(mod.materialPdfUrls)) {
    return mod.materialPdfUrls.filter(
      (u): u is string => typeof u === "string" && u.trim().length > 0
    );
  }
  return resolveDefaultPdfUrls(mod.slug, mod.level);
}

export default async function AdminEditModulPage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const session = await getSessionUser();
  if (!session) redirect("/login");
  if (session.role !== "ADMIN") redirect("/dashboard");

  const { moduleId } = await params;

  const [mod, allModules, programOptions] = await Promise.all([
    prisma.module.findUnique({
      where: { id: moduleId },
      include: {
        exampleQuestions: { orderBy: { order: "asc" } },
        children: {
          orderBy: { order: "asc" },
          include: {
            children: {
              orderBy: { order: "asc" },
            },
          },
        },
        _count: { select: { children: true } },
      },
    }),
    prisma.module.findMany({
      select: { id: true, title: true, category: true, level: true },
      orderBy: [{ category: "asc" }, { level: "asc" }, { order: "asc" }],
    }),
    getPrograms(true),
  ]);

  if (!mod) notFound();

  const defaultPdfUrls = resolveDefaultPdfUrls(mod.slug, mod.level);
  const initialPdfUrls = Array.isArray(mod.materialPdfUrls)
    ? resolveModulePdfUrls(mod)
    : defaultPdfUrls;

  // Flatten direct children (and grandchildren for level-1 -> level-2 -> level-3 like TKP)
  const childMaterials: Array<{
    id: string;
    title: string;
    slug: string;
    level: number;
    pdfUrls: string[];
  }> = [];

  for (const child of mod.children) {
    if (child.children.length > 0) {
      const ownUrls = resolveModulePdfUrls(child);
      if (ownUrls.length > 0) {
        childMaterials.push({
          id: child.id,
          title: child.title,
          slug: child.slug,
          level: child.level,
          pdfUrls: ownUrls,
        });
      }
      for (const grand of child.children) {
        childMaterials.push({
          id: grand.id,
          title: `${child.title} → ${grand.title}`,
          slug: grand.slug,
          level: grand.level,
          pdfUrls: resolveModulePdfUrls(grand),
        });
      }
    } else {
      childMaterials.push({
        id: child.id,
        title: child.title,
        slug: child.slug,
        level: child.level,
        pdfUrls: resolveModulePdfUrls(child),
      });
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={session} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Edit Modul — {mod.title}
            </h1>
            <p className="text-xs text-slate-500">
              Kelola informasi modul, file PDF Materi Belajar, dan butir latihan soal.
            </p>
          </div>
        </div>

        <AdminModulEditClient
          moduleData={{
            id: mod.id,
            slug: mod.slug,
            title: mod.title,
            program: mod.program,
            category: mod.category,
            level: mod.level,
            parentId: mod.parentId,
            description: mod.description,
            order: mod.order,
            hasCustomPdf: Array.isArray(mod.materialPdfUrls),
          }}
          initialPdfUrls={initialPdfUrls}
          defaultPdfUrls={defaultPdfUrls}
          childMaterials={childMaterials}
          allModules={allModules}
          programOptions={programOptions.map((p) => ({
            code: p.code,
            name: p.name,
          }))}
          initialQuestions={mod.exampleQuestions.map((q) => ({
            ...q,
            optionScores: (q.optionScores as Record<string, number> | null) ?? null,
          }))}
        />
      </main>
    </div>
  );
}
