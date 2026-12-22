import React from "react";
import { MathText } from "./MathText";

function formatInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-slate-900">
          <MathText text={part.slice(2, -2)} />
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={i} className="italic">
          <MathText text={part.slice(1, -1)} />
        </em>
      );
    }
    return <MathText key={i} text={part} />;
  });
}

export function MarkdownContent({ content }: { content: string }) {
  const lines = content.split("\n");

  return (
    <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
      {lines.map((rawLine, idx) => {
        const leadingSpaces = rawLine.length - rawLine.trimStart().length;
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
          const padClass =
            leadingSpaces >= 4
              ? "pl-10"
              : leadingSpaces >= 2
                ? "pl-6"
                : "pl-2";
          return (
            <div key={idx} className={`flex items-start gap-2.5 ${padClass}`}>
              <span
                className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${
                  leadingSpaces >= 2 ? "bg-slate-400" : "bg-blue-700"
                }`}
              />
              <span>{formatInline(line.slice(2))}</span>
            </div>
          );
        }

        const numberedMatch = line.match(/^(\d+)\.\s+(.*)$/);
        if (numberedMatch) {
          const padClass = leadingSpaces >= 2 ? "pl-8" : "pl-2 pt-1";
          return (
            <div key={idx} className={`flex items-start gap-2.5 ${padClass}`}>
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
            <div key={idx} className="flex items-start gap-2 pl-5 pt-0.5">
              <span className="font-bold text-slate-800 shrink-0">
                {alphaMatch[1]}.
              </span>
              <span>{formatInline(alphaMatch[2])}</span>
            </div>
          );
        }

        const pPadClass = leadingSpaces >= 2 ? "pl-6" : "";
        return (
          <p key={idx} className={pPadClass}>
            {formatInline(line)}
          </p>
        );
      })}
    </div>
  );
}
