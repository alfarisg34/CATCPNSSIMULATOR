import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";

export default async function AdminRootPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/dashboard");
  redirect("/admin/akun");
}
