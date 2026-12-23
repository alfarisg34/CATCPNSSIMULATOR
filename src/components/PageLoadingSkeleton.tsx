export function PageLoadingSkeleton({
  withAppShell = true,
  variant = "cards",
}: {
  withAppShell?: boolean;
  variant?: "dashboard" | "cards" | "detail" | "form";
}) {
  const mainBody = (
    <div className="space-y-6 animate-pulse">
      {variant === "dashboard" ? (
        <>
          <div className="h-36 rounded-2xl bg-slate-200" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 rounded-xl bg-white border border-slate-200 p-5 space-y-3">
                <div className="h-3 w-24 rounded bg-slate-200" />
                <div className="h-7 w-20 rounded bg-slate-200" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-40 rounded-xl bg-white border border-slate-200" />
            ))}
          </div>
        </>
      ) : variant === "detail" ? (
        <>
          <div className="space-y-3">
            <div className="h-3 w-48 rounded bg-slate-200" />
            <div className="h-8 w-80 max-w-full rounded-lg bg-slate-200" />
            <div className="h-4 w-full max-w-2xl rounded bg-slate-200" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-16 rounded-xl bg-slate-100" />
            ))}
          </div>
          <div className="h-80 rounded-2xl border border-slate-200 bg-white" />
        </>
      ) : variant === "form" ? (
        <>
          <div className="space-y-2">
            <div className="h-7 w-56 rounded-lg bg-slate-200" />
            <div className="h-4 w-80 max-w-full rounded bg-slate-200" />
          </div>
          <div className="h-72 rounded-2xl border border-slate-200 bg-white" />
        </>
      ) : (
        <>
          <div className="h-20 rounded-2xl border border-slate-200 bg-white" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-44 rounded-2xl border border-slate-200 bg-white" />
            ))}
          </div>
        </>
      )}
    </div>
  );

  if (!withAppShell) {
    return mainBody;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <div className="md:hidden h-14 border-b border-slate-200 bg-white" />
      <aside className="hidden md:flex md:w-64 md:shrink-0 border-r border-slate-200 bg-white p-5 flex-col justify-between">
        <div className="space-y-5 animate-pulse">
          <div className="h-10 rounded-xl bg-slate-100" />
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-9 rounded-xl bg-slate-100" />
            ))}
          </div>
        </div>
        <div className="h-16 rounded-xl bg-slate-100 animate-pulse" />
      </aside>
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {mainBody}
      </main>
    </div>
  );
}
