import React from "react";

function formatInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

export function MarkdownContent({ content }: { content: string }) {
  const lines = content.split("\n");

  return (
    <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (line === "---") {
          return <hr key={idx} className="my-5 border-slate-200" />;
        }

        if (line.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="pt-3 text-base font-bold text-slate-900"
            >
              {formatInline(line.slice(4))}
            </h3>
          );
        }

        if (line.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="pt-2 text-lg font-bold text-blue-900 border-b border-slate-100 pb-1.5"
            >
              {formatInline(line.slice(3))}
            </h2>
          );
        }

        if (line.startsWith("- ")) {
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-2">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-700 shrink-0" />
              <span>{formatInline(line.slice(2))}</span>
            </div>
          );
        }

        const numberedMatch = line.match(/^(\d+)\.\s+(.*)$/);
        if (numberedMatch) {
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-2 pt-1">
              <span className="font-bold text-blue-800 shrink-0">
                {numberedMatch[1]}.
              </span>
              <span>{formatInline(numberedMatch[2])}</span>
            </div>
          );
        }

        const alphaMatch = line.match(/^([a-g])\.\s+(.*)$/);
        if (alphaMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-6">
              <span className="font-semibold text-slate-700 shrink-0">
                {alphaMatch[1]}.
              </span>
              <span>{formatInline(alphaMatch[2])}</span>
            </div>
          );
        }

        return <p key={idx}>{formatInline(line)}</p>;
      })}
    </div>
  );
}
