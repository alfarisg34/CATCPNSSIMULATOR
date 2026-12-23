import React from "react";

const REG_PREFIX_RE =
  /(?:No\.?|Nomor|UU|PP|Perpres|Perlem|Kepmen|Permen|PMK|SE|SK|Tap|MPR|Pasal|Ayat|Keputusan|Inpres|Perda|Peraturan)\s*$/i;

const UNIT_POWER_RE = /^(km|hm|dam|dm|cm|mm|m)([23])$/;

const UNICODE_SUB_MAP: Record<string, string> = {
  "₀": "0",
  "₁": "1",
  "₂": "2",
  "₃": "3",
  "₄": "4",
  "₅": "5",
  "₆": "6",
  "₇": "7",
  "₈": "8",
  "₉": "9",
  "ₙ": "n",
  "ₚ": "p",
  "ₖ": "k",
  "ₜ": "t",
  "ᵢ": "i",
  "ⱼ": "j",
};

function decodeUnicodeSub(s: string): string {
  return [...s].map((ch) => UNICODE_SUB_MAP[ch] ?? ch).join("");
}

function StackedFraction({
  whole,
  num,
  den,
}: {
  whole?: string;
  num: string;
  den: string;
}) {
  return (
    <span className="inline-flex items-center align-middle mx-[2px]">
      {whole ? <span className="mr-[2px] font-medium">{whole}</span> : null}
      <span className="inline-flex flex-col items-center justify-center leading-none text-[0.78em] font-semibold align-middle tabular-nums">
        <span className="px-1 pb-[1.5px]">{num}</span>
        <span className="w-full border-t border-current px-1 pt-[1.5px] text-center">
          {den}
        </span>
      </span>
    </span>
  );
}

function Super({ children }: { children: React.ReactNode }) {
  return (
    <sup className="text-[0.72em] leading-none font-semibold align-super ml-[0.5px]">
      {children}
    </sup>
  );
}

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <sub className="text-[0.72em] leading-none font-semibold align-sub ml-[0.5px]">
      {children}
    </sub>
  );
}

/**
 * Find closing parenthesis index matching '(' at `openIdx`, or -1 if unbalanced.
 */
function findMatchingParen(text: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < text.length; i++) {
    if (text[i] === "(") depth++;
    else if (text[i] === ")") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Find closing brace index matching '{' at `openIdx`, or -1 if unbalanced.
 */
function findMatchingBrace(text: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Render inline LaTeX math (content inside `$...$`) cleanly using HTML/Tailwind math primitives.
 */
function renderLatexExpr(expr: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let buf = "";

  const flush = () => {
    if (buf) {
      nodes.push(
        buf
          .replace(/<=/g, "≤")
          .replace(/>=/g, "≥")
          .replace(/!=/g, "≠")
          .replace(/\s-\s/g, " − ")
      );
      buf = "";
    }
  };

  while (i < expr.length) {
    const ch = expr[i];

    // LaTeX commands
    if (ch === "\\") {
      const rest = expr.slice(i + 1);
      if (rest.startsWith("frac") && expr[i + 5] === "{") {
        const numEnd = findMatchingBrace(expr, i + 5);
        if (numEnd !== -1 && expr[numEnd + 1] === "{") {
          const denEnd = findMatchingBrace(expr, numEnd + 1);
          if (denEnd !== -1) {
            flush();
            const num = expr.slice(i + 6, numEnd);
            const den = expr.slice(numEnd + 2, denEnd);
            nodes.push(
              <StackedFraction
                key={`${keyPrefix}-f-${i}`}
                num={num}
                den={den}
              />
            );
            i = denEnd + 1;
            continue;
          }
        }
      }

      if (rest.startsWith("sqrt") && expr[i + 5] === "{") {
        const end = findMatchingBrace(expr, i + 5);
        if (end !== -1) {
          flush();
          const inner = expr.slice(i + 6, end);
          nodes.push(
            <span
              key={`${keyPrefix}-r-${i}`}
              className="inline-flex items-baseline whitespace-nowrap mx-0.5"
            >
              <span aria-hidden="true" className="mr-[1px]">
                √
              </span>
              <span className="border-t border-current px-0.5 leading-[1.15]">
                {renderLatexExpr(inner, `${keyPrefix}-ri-${i}`)}
              </span>
            </span>
          );
          i = end + 1;
          continue;
        }
      }

      const cmdMatch = rest.match(/^(times|div|cdot|pm|leq|le|geq|ge|neq|approx|pi|alpha|beta|theta|deg|circ)\b/);
      if (cmdMatch) {
        const map: Record<string, string> = {
          times: "×",
          div: "÷",
          cdot: "·",
          pm: "±",
          leq: "≤",
          le: "≤",
          geq: "≥",
          ge: "≥",
          neq: "≠",
          approx: "≈",
          pi: "π",
          alpha: "α",
          beta: "β",
          theta: "θ",
          deg: "°",
          circ: "°",
        };
        buf += map[cmdMatch[1]] ?? cmdMatch[1];
        i += 1 + cmdMatch[1].length;
        continue;
      }

      if (rest.startsWith("text{")) {
        const end = findMatchingBrace(expr, i + 5);
        if (end !== -1) {
          buf += expr.slice(i + 6, end);
          i = end + 1;
          continue;
        }
      }
    }

    // Superscript ^
    if (ch === "^" && i + 1 < expr.length) {
      if (expr[i + 1] === "{") {
        const end = findMatchingBrace(expr, i + 1);
        if (end !== -1) {
          flush();
          nodes.push(
            <Super key={`${keyPrefix}-sup-${i}`}>
              {renderLatexExpr(expr.slice(i + 2, end), `${keyPrefix}-se-${i}`)}
            </Super>
          );
          i = end + 1;
          continue;
        }
      } else if (expr[i + 1] === "(") {
        const end = findMatchingParen(expr, i + 1);
        if (end !== -1) {
          flush();
          nodes.push(
            <Super key={`${keyPrefix}-sup-${i}`}>
              {expr.slice(i + 2, end)}
            </Super>
          );
          i = end + 1;
          continue;
        }
      } else {
        const simpleExp = expr.slice(i + 1).match(/^(-?\d+|[a-zA-Z])/);
        if (simpleExp) {
          flush();
          nodes.push(
            <Super key={`${keyPrefix}-sup-${i}`}>{simpleExp[1]}</Super>
          );
          i += 1 + simpleExp[1].length;
          continue;
        }
      }
    }

    // Subscript _
    if (ch === "_" && i + 1 < expr.length) {
      if (expr[i + 1] === "{") {
        const end = findMatchingBrace(expr, i + 1);
        if (end !== -1) {
          flush();
          nodes.push(
            <Sub key={`${keyPrefix}-sub-${i}`}>
              {expr.slice(i + 2, end)}
            </Sub>
          );
          i = end + 1;
          continue;
        }
      } else {
        const simpleSub = expr.slice(i + 1).match(/^([a-zA-Z0-9]+)/);
        if (simpleSub) {
          flush();
          nodes.push(
            <Sub key={`${keyPrefix}-sub-${i}`}>{simpleSub[1]}</Sub>
          );
          i += 1 + simpleSub[1].length;
          continue;
        }
      }
    }

    buf += ch;
    i++;
  }

  flush();
  return nodes;
}

/**
 * Format plain text segment (non-LaTeX) with proper mathematical notation:
 * - Stacked fractions: `2 1/2`, `1/2`, `2/3` (skipping dates, 4-digit regulation years, `UU No. 3/2002`, `40/0`)
 * - Superscript powers: `cm2`, `m3`, `dm3`, `x2`, `a2`, `(6 x 31)2`, `(0,064)^(1/3)`, Unicode `²` / `³`
 * - Square roots with overline: `√(12,5² - 3,5²)`, `√144`
 * - Operators: `<=` -> `≤`, `>=` -> `≥`, `!=` -> `≠`, arithmetic ` x ` -> ` × `
 */
function formatMathSegment(rawText: string, keyPrefix: string): React.ReactNode[] {
  const text = rawText
    .replace(/<=/g, "≤")
    .replace(/>=/g, "≥")
    .replace(/!=/g, "≠")
    .replace(
      /(?<=\d|\)|(?:cm|mm|dm|km|m)[23]?|alas|panjang|lebar)\s+x\s+(?=\d|\(|alas|tinggi|lebar|sisi|Rp)/g,
      " × "
    );

  const nodes: React.ReactNode[] = [];
  let idx = 0;

  const pushPlain = (raw: string) => {
    if (!raw) return;
    nodes.push(raw);
  };

  // Master tokenizer scanning left-to-right
  // Group indices:
  // [1],[2],[3]: mixed fraction `2 1/2`
  // [4],[5]: parenthesized fraction `(a + b) / (c - d)`
  // [6],[7]: parenthesized-num fraction `(a × b) / c`
  // [8],[9]: simple/spaced fraction `15/3` or `15 / 3`
  // [10],[11]: braced subscript `U_{12}`
  // [12],[13]: underscore subscript `U_12`, `U_n`, `S_15`
  // [14],[15]: Unicode subscript `U₁₂`, `Uₙ`, `S₁₅`
  const tokenRe =
    /(?:√(?:\(|(?:\d+(?:[.,]\d+)?))|(?:\)|\d+(?:[.,]\d+)?|[a-zA-Z])\^(?:\{[^}]+\}|\([^)]+\)|-?\d+(?:[.,]\d+)?|[a-zA-Z])|(?<![\d.,])(\d{1,3})\s+(\d{1,2})\/([1-9]\d{0,2})(?![\d/.,])|\(([^()\n]{1,36})\)\s*\/\s*\(([^()\n]{1,36})\)|\(([^()\n]{1,36})\)\s*\/\s*([1-9]\d{0,3})(?![A-Za-z0-9/.,])|(?<![A-Za-z0-9/.,])(\d{1,4})\s*\/\s*([1-9]\d{0,3})(?![A-Za-z0-9/.,])|(?<![A-Za-z0-9_])([A-Za-z])_\{([^}]+)\}|(?<![A-Za-z0-9_])([A-Za-z])_([A-Za-z0-9]{1,4})(?![A-Za-z0-9_])|(?<![A-Za-z0-9])([A-Za-z])([₀-₉ₙₚₖₜᵢⱼ]+)|\b(?:km|hm|dam|dm|cm|mm|m)[23]\b|\)[23](?![0-9])|(?<![A-Za-z0-9])[a-z][23](?![A-Za-z0-9])|(?<=[=+\-−(×·])[XYZPQ][23](?=[=+\-−)×·\s])|[²³])/g;

  let match: RegExpExecArray | null;
  while ((match = tokenRe.exec(text)) !== null) {
    const start = match.index;
    const token = match[0];

    // Push preceding plain text
    if (start > idx) {
      pushPlain(text.slice(idx, start));
    }

    // 1. Square root √(...) or √number
    if (token.startsWith("√")) {
      if (token === "√(") {
        const closeIdx = findMatchingParen(text, start + 1);
        if (closeIdx !== -1) {
          const inner = text.slice(start + 2, closeIdx);
          nodes.push(
            <span
              key={`${keyPrefix}-sqrt-${start}`}
              className="inline-flex items-baseline whitespace-nowrap"
            >
              <span aria-hidden="true" className="mr-[1px]">
                √
              </span>
              <span className="border-t border-current px-0.5 leading-[1.15]">
                {formatMathSegment(inner, `${keyPrefix}-sqin-${start}`)}
              </span>
            </span>
          );
          idx = closeIdx + 1;
          tokenRe.lastIndex = idx;
          continue;
        }
      } else {
        const radicand = token.slice(1);
        nodes.push(
          <span
            key={`${keyPrefix}-sqrt-${start}`}
            className="inline-flex items-baseline whitespace-nowrap"
          >
            <span aria-hidden="true" className="mr-[1px]">
              √
            </span>
            <span className="border-t border-current px-0.5 leading-[1.15]">
              {radicand}
            </span>
          </span>
        );
        idx = start + token.length;
        continue;
      }
    }

    // 2. Caret power: base^(exp) | base^{exp} | base^exp
    if (token.includes("^")) {
      const caretAt = token.indexOf("^");
      const base = token.slice(0, caretAt);
      let exp = token.slice(caretAt + 1);
      if (
        (exp.startsWith("{") && exp.endsWith("}")) ||
        (exp.startsWith("(") && exp.endsWith(")"))
      ) {
        exp = exp.slice(1, -1);
      }
      nodes.push(
        <React.Fragment key={`${keyPrefix}-pow-${start}`}>
          {base}
          <Super>{exp}</Super>
        </React.Fragment>
      );
      idx = start + token.length;
      continue;
    }

    // 3. Mixed fraction: `2 1/2`
    if (match[1] !== undefined && match[2] !== undefined && match[3] !== undefined) {
      const prefix = text.slice(Math.max(0, start - 24), start);
      if (REG_PREFIX_RE.test(prefix)) {
        pushPlain(token);
      } else {
        nodes.push(
          <StackedFraction
            key={`${keyPrefix}-mfrac-${start}`}
            whole={match[1]}
            num={match[2]}
            den={match[3]}
          />
        );
      }
      idx = start + token.length;
      continue;
    }

    // 4a. Parenthesized numerator & denominator: `(23 − 14) / (7 − 4)`
    if (match[4] !== undefined && match[5] !== undefined) {
      if (/[0-9+\-−×·]/.test(match[4]) && /[0-9+\-−×·]/.test(match[5])) {
        nodes.push(
          <StackedFraction
            key={`${keyPrefix}-pfrac-${start}`}
            num={match[4].trim()}
            den={match[5].trim()}
          />
        );
      } else {
        pushPlain(token);
      }
      idx = start + token.length;
      continue;
    }

    // 4b. Parenthesized numerator over integer: `(56 × 45) / 35`
    if (match[6] !== undefined && match[7] !== undefined) {
      if (/[0-9+\-−×·]/.test(match[6])) {
        nodes.push(
          <StackedFraction
            key={`${keyPrefix}-pnfrac-${start}`}
            num={match[6].trim()}
            den={match[7].trim()}
          />
        );
      } else {
        pushPlain(token);
      }
      idx = start + token.length;
      continue;
    }

    // 4c. Simple or spaced fraction: `1/2`, `15 / 3`, `36/27`
    if (match[8] !== undefined && match[9] !== undefined) {
      const prefix = text.slice(Math.max(0, start - 24), start);
      const isTimeRatioLike = token.replace(/\s+/g, "") === "24/7";
      const isFollowedBySlash = /^\s*\//.test(text.slice(start + token.length));
      if (REG_PREFIX_RE.test(prefix) || isTimeRatioLike || isFollowedBySlash) {
        pushPlain(token);
      } else {
        nodes.push(
          <StackedFraction
            key={`${keyPrefix}-frac-${start}`}
            num={match[8].trim()}
            den={match[9].trim()}
          />
        );
      }
      idx = start + token.length;
      continue;
    }

    // 5a. Subscripts: `U_{12}`, `U_12`, `U_n`, `S_15`
    const subBase = match[10] ?? match[12];
    const subText = match[11] ?? match[13];
    if (subBase !== undefined && subText !== undefined) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-sub-${start}`}>
          <span className="font-semibold">{subBase}</span>
          <Sub>{subText}</Sub>
        </React.Fragment>
      );
      idx = start + token.length;
      continue;
    }

    // 5b. Unicode subscripts: `U₁₂`, `Uₙ`, `S₁₅`
    if (match[14] !== undefined && match[15] !== undefined) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-usub-${start}`}>
          <span className="font-semibold">{match[14]}</span>
          <Sub>{decodeUnicodeSub(match[15])}</Sub>
        </React.Fragment>
      );
      idx = start + token.length;
      continue;
    }

    // 5. Unit powers: `cm2`, `m3`, `dm3`
    const unitMatch = token.match(UNIT_POWER_RE);
    if (unitMatch) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-unit-${start}`}>
          {unitMatch[1]}
          <Super>{unitMatch[2]}</Super>
        </React.Fragment>
      );
      idx = start + token.length;
      continue;
    }

    // 6. Parenthesized power: `)2`, `)3`
    if (token.startsWith(")")) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-ppow-${start}`}>
          {")"}
          <Super>{token.slice(1)}</Super>
        </React.Fragment>
      );
      idx = start + token.length;
      continue;
    }

    // 7. Unicode superscripts `²` / `³` normalized to crisp <sup>
    if (token === "²" || token === "³") {
      nodes.push(
        <Super key={`${keyPrefix}-usup-${start}`}>
          {token === "²" ? "2" : "3"}
        </Super>
      );
      idx = start + token.length;
      continue;
    }

    // 8. Variable power: `a2`, `b2`, `x2`, `y2`, `q2`
    if (/^[a-zA-Z][23]$/.test(token)) {
      const restAfter = text.slice(start + token.length);
      const prevBefore = text.slice(Math.max(0, start - 6), start);
      // Skip deret multiplier notation like `x2 x2 x2`
      if (
        token.startsWith("x") &&
        (/^\s+x[23]\b/.test(restAfter) || /\bx[23]\s+$/.test(prevBefore))
      ) {
        pushPlain(token);
      } else {
        nodes.push(
          <React.Fragment key={`${keyPrefix}-vpow-${start}`}>
            {token[0]}
            <Super>{token[1]}</Super>
          </React.Fragment>
        );
      }
      idx = start + token.length;
      continue;
    }

    pushPlain(token);
    idx = start + token.length;
  }

  if (idx < text.length) {
    pushPlain(text.slice(idx));
  }

  return nodes;
}

/**
 * Render plain text or inline `$...$` LaTeX with proper mathematical notation
 * (superscript powers like `cm²` / `x²`, stacked fractions like `2 ½`, and square roots).
 */
export function MathText({ text }: { text: string }) {
  if (!text) return null;

  // Detect optional inline `$...$` LaTeX segments (must not start/end with whitespace inside $, avoiding `$100`)
  const parts = text.split(/(\$(?!\s)[^$\n]+?(?<!\s)\$)/g);
  if (parts.length === 1) {
    return <>{formatMathSegment(text, "m")}</>;
  }

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
          const inner = part.slice(1, -1);
          // Guard against two currency amounts on the same line (e.g. "$100 and $200")
          if (/^\d/.test(inner) && !/[\\^_{}=+\-*/]/.test(inner)) {
            return <React.Fragment key={i}>{formatMathSegment(part, `p${i}`)}</React.Fragment>;
          }
          return (
            <React.Fragment key={i}>
              {renderLatexExpr(inner, `lx${i}`)}
            </React.Fragment>
          );
        }
        return (
          <React.Fragment key={i}>
            {formatMathSegment(part, `p${i}`)}
          </React.Fragment>
        );
      })}
    </>
  );
}
