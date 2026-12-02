"use client";

import { useEffect, useState } from "react";

export function PdfViewerFrame({
  src,
  title,
  className = "w-full h-[540px] sm:h-[720px] bg-white",
}: {
  src: string;
  title: string;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-slate-50 text-xs text-slate-400`}
      >
        Memuat PDF Viewer...
      </div>
    );
  }

  return <iframe src={src} title={title} className={className} />;
}
