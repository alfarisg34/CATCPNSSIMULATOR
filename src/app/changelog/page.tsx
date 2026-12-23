import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { AppNavbar } from "@/components/AppNavbar";
import { CHANGELOG_RELEASES } from "@/lib/changelog";
import { ChangelogTimelineClient } from "@/components/ChangelogTimelineClient";

export default async function ChangelogPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/dashboard");

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <AppNavbar user={user} adminOnly />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <ChangelogTimelineClient
          releases={CHANGELOG_RELEASES}
          isAdmin
        />
      </main>
    </div>
  );
}
