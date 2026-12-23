import { PageLoadingSkeleton } from "@/components/PageLoadingSkeleton";

export default function ModuleDetailLoading() {
  return <PageLoadingSkeleton withAppShell={false} variant="detail" />;
}
