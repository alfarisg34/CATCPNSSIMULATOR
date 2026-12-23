import { unstable_cache } from "next/cache";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import pdfQuestionBank from "@/lib/pdf-question-bank.json";
import { LandingPage } from "@/components/LandingPage";

const getLandingCpnsStats = unstable_cache(
  async () => {
    try {
      const [moduleCount, simulationCount] = await Promise.all([
        prisma.module.count({ where: { program: "CPNS" } }),
        prisma.simulation.count({
          where: { program: "CPNS", isPublished: true },
        }),
      ]);
      return {
        moduleCount: moduleCount || 120,
        simulationCount: simulationCount || 47,
        bankCount: Array.isArray(pdfQuestionBank)
          ? pdfQuestionBank.length
          : 2693,
      };
    } catch {
      return {
        moduleCount: 120,
        simulationCount: 47,
        bankCount: Array.isArray(pdfQuestionBank)
          ? pdfQuestionBank.length
          : 2693,
      };
    }
  },
  ["landing-cpns-stats-v1"],
  { revalidate: 3600 }
);

export default async function HomePage() {
  const [user, stats] = await Promise.all([
    getSessionUser(),
    getLandingCpnsStats(),
  ]);

  return (
    <LandingPage
      isAuthenticated={Boolean(user)}
      isAdmin={user?.role === "ADMIN"}
      stats={stats}
    />
  );
}
