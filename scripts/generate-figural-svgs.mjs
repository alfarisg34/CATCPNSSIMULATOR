import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "public", "soal-images", "figural");
const OUT_JSON = path.join(process.cwd(), "prisma", "seed-data", "curated-tiu-figural.json");
fs.mkdirSync(OUT_DIR, { recursive: true });

// ============================================================================
// Helper Primitives SVG
// ============================================================================
const C_DARK = "#0f172a";
const C_BLUE = "#1d4ed8";
const C_SOFT_BLUE = "#eff6ff";
const C_SLATE = "#cbd5e1";
const C_BG = "#f8fafc";

function svgWrap(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" rx="12" fill="${C_BG}"/>
  ${body}
</svg>\n`;
}

function drawPolygonPoints(cx, cy, sides, r, rotDeg = -90) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const rad = ((rotDeg + (360 * i) / sides) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function drawArrow(cx, cy, len, angleDeg, color = C_DARK, sw = 2.8) {
  return `<g transform="translate(${cx},${cy}) rotate(${angleDeg})">
    <line x1="0" y1="${len * 0.45}" x2="0" y2="${-len * 0.45}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>
    <polygon points="0,${-len * 0.55} -6,${-len * 0.25} 6,${-len * 0.25}" fill="${color}"/>
  </g>`;
}

function optionRow5(items, yTop = 160, tileW = 114, tileH = 110, gap = 16) {
  const totalW = 5 * tileW + 4 * gap;
  const x0 = (680 - totalW) / 2;
  const letters = ["A", "B", "C", "D", "E"];
  return items
    .map((drawFn, idx) => {
      const x = x0 + idx * (tileW + gap);
      const cx = x + tileW / 2;
      const cy = yTop + tileH / 2 + 8;
      return `<rect x="${x}" y="${yTop}" width="${tileW}" height="${tileH}" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      <text x="${x + 12}" y="${yTop + 21}" font-family="sans-serif" font-size="13" font-weight="700" fill="${C_BLUE}">${letters[idx]}</text>
      ${drawFn(cx, cy)}`;
    })
    .join("\n  ");
}

function topSequenceRow(steps, hasArrow = true) {
  // steps = array of 4 or 5 drawFns; last is null meaning '?'
  const n = steps.length;
  const boxW = n === 4 ? 120 : 98;
  const boxH = 104;
  const gap = n === 4 ? 26 : 16;
  const totalW = n * boxW + (n - 1) * gap;
  const x0 = (680 - totalW) / 2;
  const yTop = 22;
  return steps
    .map((drawFn, idx) => {
      const x = x0 + idx * (boxW + gap);
      const cx = x + boxW / 2;
      const cy = yTop + boxH / 2 + 5;
      const isQ = drawFn === null;
      const box = `<rect x="${x}" y="${yTop}" width="${boxW}" height="${boxH}" rx="10" fill="${isQ ? C_SOFT_BLUE : "#ffffff"}" stroke="${isQ ? C_BLUE : C_SLATE}" stroke-width="${isQ ? 2 : 1.6}" ${isQ ? 'stroke-dasharray="5 3"' : ""}/>
      <text x="${x + boxW - 14}" y="${yTop + 18}" font-family="sans-serif" font-size="11" font-weight="700" fill="#64748b">${isQ ? "?" : idx + 1}</text>
      ${isQ ? `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="700" fill="${C_BLUE}">?</text>` : drawFn(cx, cy)}`;
      const arrow =
        hasArrow && idx < n - 1
          ? `<text x="${x + boxW + gap / 2}" y="${yTop + boxH / 2 + 6}" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="#64748b">→</text>`
          : "";
      return box + arrow;
    })
    .join("\n  ");
}

// ============================================================================
// 1. KLASIFIKASI GAMBAR (5 soal)
// ============================================================================
function buildKlasifikasi() {
  const qs = [];

  // Q1: 4 rotasi F-shape asimetris, 1 pencerminan (Opsi D)
  {
    const drawAsym = (rot, mirror) => (cx, cy) => {
      const sc = mirror ? "scale(-1, 1)" : "";
      return `<g transform="translate(${cx},${cy}) rotate(${rot}) ${sc}">
        <path d="M-12,20 L-12,-20 L14,-20 L14,-10 L-2,-10 L-2,-2 L8,-2 L8,7 L-2,7 L-2,20 Z" fill="${C_DARK}"/>
        <circle cx="10" cy="14" r="5" fill="${C_BLUE}"/>
      </g>`;
    };
    const svg = svgWrap(
      680,
      168,
      optionRow5(
        [drawAsym(0, false), drawAsym(90, false), drawAsym(180, false), drawAsym(90, true), drawAsym(270, false)],
        28,
        114,
        112,
        16
      )
    );
    const fn = "mod-tiu-fig-klasifikasi-q1.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-klasifikasi",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Klasifikasi / Perbedaan Gambar",
      questionText: "Perhatikan lima gambar berikut. Empat gambar dihasilkan dari rotasi bangun yang identik, sedangkan satu gambar berbeda karena merupakan hasil pencerminan. Gambar manakah yang berbeda?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "D",
      explanation: "Gambar A, B, C, dan E adalah bangun huruf F beserta titik biru yang hanya dirotasi searah/berlawanan jarum jam (0°, 90°, 180°, 270°). Gambar D mengalami pencerminan sehingga posisi cabang horizontal berlawanan orientasi saat diputar kembali."
    });
  }

  // Q2: Jumlah titik = jumlah sisi poligon (kecuali C: pentagon 5 sisi tetapi hanya 4 titik)
  {
    const polyDots = (sides, dotCount) => (cx, cy) => {
      const poly = `<polygon points="${drawPolygonPoints(cx, cy, sides, 34)}" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>`;
      let dots = "";
      for (let i = 0; i < dotCount; i++) {
        const a = ((-90 + (360 * i) / dotCount) * Math.PI) / 180;
        const dx = cx + 13 * Math.cos(a);
        const dy = cy + 13 * Math.sin(a);
        dots += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="3.2" fill="${C_DARK}"/>`;
      }
      return poly + dots;
    };
    const svg = svgWrap(
      680,
      168,
      optionRow5(
        [polyDots(3, 3), polyDots(4, 4), polyDots(5, 4), polyDots(6, 6), polyDots(8, 8)],
        28,
        114,
        112,
        16
      )
    );
    const fn = "mod-tiu-fig-klasifikasi-q2.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-klasifikasi",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Klasifikasi / Perbedaan Gambar",
      questionText: "Tentukan satu gambar yang tidak mengikuti pola aturan jumlah titik dan jumlah sisi bangun sebagaimana keempat gambar lainnya!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "C",
      explanation: "Pada gambar A (segitiga = 3 titik), B (segiempat = 4 titik), D (segienam = 6 titik), dan E (segidelapan = 8 titik), jumlah titik di dalam sama persis dengan jumlah sisi poligonnya. Pada gambar C, segilima (5 sisi) hanya berisi 4 titik."
    });
  }

  // Q3: 4 gambar memiliki dua bentuk saling bersilangan/beririsan, 1 bentuk terpisah/di dalam tanpa memotong (Opsi B)
  {
    const pairShape = (overlap) => (cx, cy) => {
      if (overlap === "sep") {
        return `<rect x="${cx - 32}" y="${cy - 18}" width="26" height="26" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>
          <circle cx="${cx + 18}" cy="${cy + 4}" r="14" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>`;
      }
      if (overlap === "c1") {
        return `<circle cx="${cx - 10}" cy="${cy}" r="17" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>
          <circle cx="${cx + 10}" cy="${cy}" r="17" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>`;
      }
      if (overlap === "c2") {
        return `<rect x="${cx - 24}" y="${cy - 18}" width="30" height="30" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>
          <polygon points="${drawPolygonPoints(cx + 10, cy + 4, 3, 20)}" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>`;
      }
      if (overlap === "c3") {
        return `<polygon points="${drawPolygonPoints(cx - 8, cy, 4, 22, 45)}" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>
          <circle cx="${cx + 12}" cy="${cy}" r="16" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>`;
      }
      return `<polygon points="${drawPolygonPoints(cx - 8, cy + 2, 5, 22)}" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>
        <rect x="${cx - 2}" y="${cy - 16}" width="28" height="28" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>`;
    };
    const svg = svgWrap(
      680,
      168,
      optionRow5([pairShape("c1"), pairShape("sep"), pairShape("c2"), pairShape("c3"), pairShape("c4")], 28, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-klasifikasi-q3.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-klasifikasi",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Klasifikasi / Perbedaan Gambar",
      questionText: "Pilihlah satu gambar yang memiliki karakteristik hubungan antarbangun berbeda dibandingkan empat gambar lainnya!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "B",
      explanation: "Pada gambar A, C, D, dan E kedua bangun datar saling berpotongan (beririsan). Hanya pada gambar B persegi dan lingkaran berada dalam posisi terpisah tanpa beririsan."
    });
  }

  // Q4: 4 panah berputar searah jarum jam (CW) sepanjang tepi kotak, 1 berlawanan arah (Opsi E)
  {
    const cwBox = (baseRot, reverse) => (cx, cy) => {
      const a = reverse ? -90 : 90;
      return `<g transform="translate(${cx},${cy}) rotate(${baseRot})">
        <rect x="-26" y="-26" width="52" height="52" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
        <circle cx="-18" cy="-18" r="5" fill="${C_BLUE}"/>
        ${drawArrow(0, -18, 22, a, C_DARK, 2.5)}
      </g>`;
    };
    const svg = svgWrap(
      680,
      168,
      optionRow5([cwBox(0, false), cwBox(90, false), cwBox(180, false), cwBox(270, false), cwBox(0, true)], 28, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-klasifikasi-q4.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-klasifikasi",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Klasifikasi / Perbedaan Gambar",
      questionText: "Manakah gambar yang menyimpang dari aturan arah panah relatif terhadap posisi titik biru?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "E",
      explanation: "Pada gambar A, B, C, dan D, panah selalu mengarah menjauhi titik biru mengikuti arah putaran searah jarum jam (menuju sisi berikutnya). Pada gambar E, panah justru mengarah balik menembak ke arah titik biru (berlawanan arah jarum jam)."
    });
  }

  // Q5: Lingkaran dibagi 4 sektor, 4 gambar memiliki tepat 2 sektor diarsir berhadapan, 1 bersebelahan (Opsi A)
  {
    const quadCircle = (shadedIndices) => (cx, cy) => {
      const r = 32;
      const paths = [
        `M0,0 L0,-${r} A${r},${r} 0 0,1 ${r},0 Z`,
        `M0,0 L${r},0 A${r},${r} 0 0,1 0,${r} Z`,
        `M0,0 L0,${r} A${r},${r} 0 0,1 -${r},0 Z`,
        `M0,0 L-${r},0 A${r},${r} 0 0,1 0,-${r} Z`,
      ];
      return `<g transform="translate(${cx},${cy})">
        ${paths.map((p, i) => `<path d="${p}" fill="${shadedIndices.includes(i) ? C_DARK : "#ffffff"}" stroke="${C_DARK}" stroke-width="2"/>`).join("")}
      </g>`;
    };
    const svg = svgWrap(
      680,
      168,
      optionRow5([quadCircle([0, 1]), quadCircle([0, 2]), quadCircle([1, 3]), quadCircle([2, 0]), quadCircle([3, 1])], 28, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-klasifikasi-q5.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-klasifikasi",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Klasifikasi / Perbedaan Gambar",
      questionText: "Dari kelima lingkaran bersektor empat berikut, tentukan satu gambar yang posisi bagian terarsirnya berbeda aturan!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "A",
      explanation: "Pada gambar B, C, D, dan E dua sektor yang terarsir gelap selalu terletak saling berhadapan secara diagonal. Hanya pada gambar A dua sektor terarsir terletak bersebelahan langsung membentuk setengah lingkaran."
    });
  }

  return qs;
}

// ============================================================================
// 2. SERI / DERET GAMBAR (5 soal)
// ============================================================================
function buildSeri() {
  const qs = [];

  // Q1: Rotasi +45 deg CW + titik bertambah 1..5 (Jawaban: B -> 180 deg + 5 titik)
  {
    const fig = (rotDeg, dots) => (cx, cy) => {
      let d = "";
      for (let i = 0; i < dots; i++) {
        d += `<circle cx="${cx - 24 + i * 11}" cy="${cy + 28}" r="3.2" fill="${C_BLUE}"/>`;
      }
      return `${drawArrow(cx, cy - 6, 36, rotDeg, C_DARK, 2.8)}${d}`;
    };
    const svg = svgWrap(
      680,
      290,
      topSequenceRow([fig(0, 1), fig(45, 2), fig(90, 3), fig(135, 4), null], true) +
        "\n" +
        optionRow5([fig(180, 4), fig(180, 5), fig(225, 5), fig(135, 5), fig(90, 5)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-seri-q1.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-seri",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Seri / Deret Gambar",
      questionText: "Tentukan gambar ke-5 yang paling tepat untuk melanjutkan deret perubahan arah panah dan jumlah titik biru berikut!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "B",
      explanation: "Setiap langkah, panah berotasi 45° searah jarum jam (0° → 45° → 90° → 135° → 180° mengarah tepat ke bawah), dan jumlah titik biru bertambah satu setiap langkah (1 → 2 → 3 → 4 → 5). Pola ini dipenuhi oleh Gambar B."
    });
  }

  // Q2: Persegi kecil bergerak searah jarum jam di sudut TL(0)->TR(1)->BR(2)->BL(3)->TL(0) & warna hitam/putih bergantian (Step 5: TL hitam -> Opsi C)
  {
    const cornerBox = (pos, black) => (cx, cy) => {
      const coords = [
        [-20, -20],
        [4, -20],
        [4, 4],
        [-20, 4],
      ];
      const [dx, dy] = coords[pos % 4];
      return `<rect x="${cx - 28}" y="${cy - 28}" width="56" height="56" fill="none" stroke="${C_DARK}" stroke-width="2"/>
        <line x1="${cx - 28}" y1="${cy}" x2="${cx + 28}" y2="${cy}" stroke="#cbd5e1" stroke-width="1.2"/>
        <line x1="${cx}" y1="${cy - 28}" x2="${cx}" y2="${cy + 28}" stroke="#cbd5e1" stroke-width="1.2"/>
        <rect x="${cx + dx}" y="${cy + dy}" width="16" height="16" fill="${black ? C_DARK : "#ffffff"}" stroke="${C_DARK}" stroke-width="2.2"/>`;
    };
    const svg = svgWrap(
      680,
      290,
      topSequenceRow([cornerBox(0, true), cornerBox(1, false), cornerBox(2, true), cornerBox(3, false), null], true) +
        "\n" +
        optionRow5([cornerBox(1, true), cornerBox(0, false), cornerBox(0, true), cornerBox(3, true), cornerBox(2, false)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-seri-q2.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-seri",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Seri / Deret Gambar",
      questionText: "Perhatikan pergerakan dan perubahan warna persegi kecil di dalam kisi 2×2. Gambar mana yang melanjutkan pola deret?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "C",
      explanation: "Persegi kecil berpindah mengelilingi kuadran searah jarum jam: kiri atas (1) → kanan atas (2) → kanan bawah (3) → kiri bawah (4) → kembali ke kiri atas (5). Warnanya selalu bergantian: hitam, putih, hitam, putih, hitam. Jadi pada langkah ke-5 persegi berada di kiri atas berwarna hitam (Gambar C)."
    });
  }

  // Q3: Jumlah sisi poligon bertambah 3->4->5->6->7(atau 8) -> pakai 3,4,5,6,8? Bukan, 3,4,5,6,7 lebih rapi + titik tengah berkurang 4->3->2->1->0? Atau lingkaran dalam bertambah 1..5 -> lebih bagus 3,4,5,6,7 sisi dengan garis tengah bergantian!
  // Let's use 3,4,5,6 -> step 5: heptagon (7 sides) with 1 dot inside (dots: 5 -> 4 -> 3 -> 2 -> 1). Very visible! (Answer: A)
  {
    const fig = (sides, dots) => (cx, cy) => {
      const poly = `<polygon points="${drawPolygonPoints(cx, cy, sides, 32)}" fill="none" stroke="${C_DARK}" stroke-width="2.2"/>`;
      let ds = "";
      for (let i = 0; i < dots; i++) {
        ds += `<circle cx="${cx - ((dots - 1) * 5) + i * 10}" cy="${cy}" r="3" fill="${C_BLUE}"/>`;
      }
      return poly + ds;
    };
    const svg = svgWrap(
      680,
      290,
      topSequenceRow([fig(3, 5), fig(4, 4), fig(5, 3), fig(6, 2), null], true) +
        "\n" +
        optionRow5([fig(7, 1), fig(7, 2), fig(6, 1), fig(8, 1), fig(5, 1)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-seri-q3.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-seri",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Seri / Deret Gambar",
      questionText: "Berdasarkan pola perubahan jumlah sisi bangun datar dan titik biru di dalamnya, gambar yang tepat menggantikan tanda tanya adalah...",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "A",
      explanation: "Jumlah sisi poligon bertambah satu tiap langkah: 3 (segitiga) → 4 (segiempat) → 5 (segilima) → 6 (segienam) → 7 (segitujuh). Bersamaan itu, jumlah titik biru berkurang satu: 5 → 4 → 3 → 2 → 1. Opsi A memiliki bangun bersisi 7 (segitujuh) dengan 1 titik biru."
    });
  }

  // Q4: Dua bentuk bergerak di atas lintasan garis atas & bawah: lingkaran hitam kanan+1 langkah (0,1,2,3 -> 4? pakai 4 posisi: 0,1,2,3) -> better 8-step ring!
  // Ring 8 posisi (step 0..7): Lingkaran hitam di p = 0,1,2,3 -> step 5: p=4 (bawah)! Segitiga biru bergerak CCW loncat 2 posisi: 0 -> 6 -> 4 -> 2 -> step 5: p=0 (atas)! (Answer: D)
  {
    const ring = (dotPos, triPos) => (cx, cy) => {
      const r = 26;
      const pt = (p) => {
        const rad = ((-90 + p * 45) * Math.PI) / 180;
        return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
      };
      const [dx, dy] = pt(dotPos);
      const [tx, ty] = pt(triPos);
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
        <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="5.5" fill="${C_DARK}"/>
        <polygon points="${drawPolygonPoints(tx, ty, 3, 6.5)}" fill="${C_BLUE}"/>`;
    };
    const svg = svgWrap(
      680,
      290,
      topSequenceRow([ring(0, 4), ring(1, 2), ring(2, 0), ring(3, 6), null], true) +
        "\n" +
        optionRow5([ring(4, 2), ring(5, 4), ring(3, 4), ring(4, 4), ring(4, 6)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-seri-q4.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-seri",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Seri / Deret Gambar",
      questionText: "Pada lintasan lingkaran, titik hitam dan segitiga biru berpindah dengan aturan kecepatan berbeda. Tentukan posisi keduanya pada langkah ke-5!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "D",
      explanation: "Titik hitam bergerak 45° (1/8 lingkaran) searah jarum jam setiap langkah: atas → kanan-atas → kanan → kanan-bawah → tepat di BAWAH. Segitiga biru bergerak 90° (1/4 lingkaran) berlawanan arah jarum jam: bawah → kanan → atas → kiri → kembali ke BAWAH. Keduanya bertemu tepat di posisi bawah pada Gambar D."
    });
  }

  // Q5: Penambahan segmen jari-jari simetris 1 -> 2 -> 3 -> 4 -> 5 + kotak pusat bertukar polos/gelap (Answer: E)
  {
    const spokes = (n, darkCenter) => (cx, cy) => {
      let lines = "";
      for (let i = 0; i < n; i++) {
        const a = ((-90 + i * 45) * Math.PI) / 180;
        lines += `<line x1="${cx}" y1="${cy}" x2="${(cx + 30 * Math.cos(a)).toFixed(1)}" y2="${(cy + 30 * Math.sin(a)).toFixed(1)}" stroke="${C_DARK}" stroke-width="2.4" stroke-linecap="round"/>`;
      }
      return `${lines}<circle cx="${cx}" cy="${cy}" r="9" fill="${darkCenter ? C_DARK : "#ffffff"}" stroke="${C_DARK}" stroke-width="2.2"/>`;
    };
    const svg = svgWrap(
      680,
      290,
      topSequenceRow([spokes(1, true), spokes(2, false), spokes(3, true), spokes(4, false), null], true) +
        "\n" +
        optionRow5([spokes(5, false), spokes(4, true), spokes(6, true), spokes(5, false), spokes(5, true)], 158, 114, 112, 16)
    );
    // Note option A & D duplicate above! Let's make D = spokes(6, false) so all 5 options are strictly distinct!
    const svgFixed = svgWrap(
      680,
      290,
      topSequenceRow([spokes(1, true), spokes(2, false), spokes(3, true), spokes(4, false), null], true) +
        "\n" +
        optionRow5([spokes(5, false), spokes(4, true), spokes(6, true), spokes(6, false), spokes(5, true)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-seri-q5.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svgFixed, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-seri",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Seri / Deret Gambar",
      questionText: "Tentukan gambar ke-5 berdasarkan penambahan ruas garis radial dan perubahan warna lingkaran pusat!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "E",
      explanation: "Setiap langkah bertambah satu garis radial searah jarum jam sebesar 45° (1 → 2 → 3 → 4 → 5 garis dari arah jam 12 ke jam 6), sementara lingkaran pusat bertukar warna hitam-putih-hitam-putih-hitam. Hanya Gambar E yang memiliki 5 garis radial dengan pusat berwarna hitam."
    });
  }

  return qs;
}

// ============================================================================
// 3. ANALOGI GAMBAR (5 soal)
// ============================================================================
function buildAnalogi() {
  const qs = [];

  function drawAnalogyTop(draw1, draw2, draw3) {
    return `<rect x="20" y="20" width="124" height="106" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      ${draw1(82, 73)}
      <text x="163" y="79" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="${C_BLUE}">→</text>
      <rect x="182" y="20" width="124" height="106" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      ${draw2(244, 73)}
      <text x="340" y="80" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="${C_DARK}">::</text>
      <rect x="374" y="20" width="124" height="106" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      ${draw3(436, 73)}
      <text x="517" y="79" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="${C_BLUE}">→</text>
      <rect x="536" y="20" width="124" height="106" rx="10" fill="${C_SOFT_BLUE}" stroke="${C_BLUE}" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="598" y="82" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="700" fill="${C_BLUE}">?</text>`;
  }

  // Q1: Pertukaran luar-dalam + invers warna (Segitiga hitam dlm Persegi putih -> Persegi hitam dlm Segitiga putih :: Segienam hitam dlm Lingkaran putih -> Lingkaran hitam dlm Segienam putih) (Answer: C)
  {
    const nested = (outer, inner, innerFill = C_DARK, outerFill = "#ffffff") => (cx, cy) => {
      const drawS = (type, r, fill) => {
        if (type === "sq") return `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" fill="${fill}" stroke="${C_DARK}" stroke-width="2.2"/>`;
        if (type === "tri") return `<polygon points="${drawPolygonPoints(cx, cy + (r > 20 ? 6 : 3), 3, r * 1.15)}" fill="${fill}" stroke="${C_DARK}" stroke-width="2.2"/>`;
        if (type === "hex") return `<polygon points="${drawPolygonPoints(cx, cy, 6, r)}" fill="${fill}" stroke="${C_DARK}" stroke-width="2.2"/>`;
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${C_DARK}" stroke-width="2.2"/>`;
      };
      return drawS(outer, 30, outerFill) + drawS(inner, 14, innerFill);
    };
    const svg = svgWrap(
      680,
      290,
      drawAnalogyTop(nested("sq", "tri"), nested("tri", "sq"), nested("cir", "hex")) +
        "\n" +
        optionRow5(
          [
            nested("cir", "hex", "#ffffff", C_DARK),
            nested("hex", "cir", "#ffffff"),
            nested("hex", "cir", C_DARK),
            nested("sq", "hex", C_DARK),
            nested("hex", "tri", C_DARK),
          ],
          158,
          114,
          112,
          16
        )
    );
    const fn = "mod-tiu-fig-analogi-q1.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-analogi",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Analogi Gambar",
      questionText: "Tentukan gambar yang memiliki hubungan analogi paling tepat untuk mengisi tanda tanya berdasarkan pasangan gambar sebelah kiri!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "C",
      explanation: "Pada pasangan pertama, bangun luar (persegi putih) bertukar posisi menjadi bangun dalam berwarna hitam, sementara bangun dalam (segitiga hitam) berubah menjadi bangun luar berwarna putih. Menerapkan aturan serupa pada lingkaran putih berisi segienam hitam menghasilkan segienam putih berisi lingkaran hitam (Gambar C)."
    });
  }

  // Q2: Pencerminan horizontal (flip X) + warna titik bertukar putih/biru (Answer: B)
  {
    const flag = (flip, dotBlue) => (cx, cy) => {
      const s = flip ? "scale(-1,1)" : "";
      return `<g transform="translate(${cx},${cy}) ${s}">
        <line x1="-18" y1="-26" x2="-18" y2="28" stroke="${C_DARK}" stroke-width="3" stroke-linecap="round"/>
        <polygon points="-18,-26 22,-12 -18,2" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>
        <circle cx="0" cy="18" r="6" fill="${dotBlue ? C_BLUE : "#ffffff"}" stroke="${C_DARK}" stroke-width="2"/>
      </g>`;
    };
    const svg = svgWrap(
      680,
      290,
      drawAnalogyTop(flag(false, false), flag(true, true), (cx, cy) => {
        return `<g transform="translate(${cx},${cy})">
          <path d="M-20,24 L-20,-24 L14,-24 L-4,-8 L14,8 L-20,8" fill="none" stroke="${C_DARK}" stroke-width="2.6"/>
          <circle cx="14" cy="20" r="6" fill="${C_BLUE}" stroke="${C_DARK}" stroke-width="2"/>
        </g>`;
      }) +
        "\n" +
        optionRow5(
          [
            (cx, cy) => `<g transform="translate(${cx},${cy})">
              <path d="M-20,24 L-20,-24 L14,-24 L-4,-8 L14,8 L-20,8" fill="none" stroke="${C_DARK}" stroke-width="2.6"/>
              <circle cx="14" cy="20" r="6" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/>
            </g>`,
            (cx, cy) => `<g transform="translate(${cx},${cy}) scale(-1,1)">
              <path d="M-20,24 L-20,-24 L14,-24 L-4,-8 L14,8 L-20,8" fill="none" stroke="${C_DARK}" stroke-width="2.6"/>
              <circle cx="14" cy="20" r="6" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/>
            </g>`,
            (cx, cy) => `<g transform="translate(${cx},${cy}) scale(-1,1)">
              <path d="M-20,24 L-20,-24 L14,-24 L-4,-8 L14,8 L-20,8" fill="none" stroke="${C_DARK}" stroke-width="2.6"/>
              <circle cx="14" cy="20" r="6" fill="${C_BLUE}" stroke="${C_DARK}" stroke-width="2"/>
            </g>`,
            (cx, cy) => `<g transform="translate(${cx},${cy}) scale(1,-1)">
              <path d="M-20,24 L-20,-24 L14,-24 L-4,-8 L14,8 L-20,8" fill="none" stroke="${C_DARK}" stroke-width="2.6"/>
              <circle cx="14" cy="20" r="6" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/>
            </g>`,
            (cx, cy) => `<g transform="translate(${cx},${cy}) rotate(90)">
              <path d="M-20,24 L-20,-24 L14,-24 L-4,-8 L14,8 L-20,8" fill="none" stroke="${C_DARK}" stroke-width="2.6"/>
              <circle cx="14" cy="20" r="6" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/>
            </g>`,
          ],
          158,
          114,
          112,
          16
        )
    );
    const fn = "mod-tiu-fig-analogi-q2.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-analogi",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Analogi Gambar",
      questionText: "Tentukan bangun hasil transformasi yang tepat untuk mengisi tanda tanya mengikuti analogi pasangan pertama!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "B",
      explanation: "Transformasi dari gambar 1 ke gambar 2 adalah pencerminan horizontal (kiri-kanan terbalik) sekaligus membalik warna lingkaran (putih menjadi biru, sehingga biru menjadi putih). Penerapan pada gambar ketiga menghasilkan Gambar B."
    });
  }

  // Q3: Penambahan 1 sisi pada poligon & dibelah dua dengan garis vertikal (Segitiga->Persegi dibelah :: Segilima->Segienam dibelah) (Answer: D)
  {
    const fig = (sides, split) => (cx, cy) => {
      return `<polygon points="${drawPolygonPoints(cx, cy, sides, 28)}" fill="none" stroke="${C_DARK}" stroke-width="2.4"/>
        ${split ? `<line x1="${cx}" y1="${cy - 28}" x2="${cx}" y2="${cy + 28}" stroke="${C_BLUE}" stroke-width="2.2"/>` : ""}`;
    };
    const svg = svgWrap(
      680,
      290,
      drawAnalogyTop(fig(3, false), fig(4, true), fig(5, false)) +
        "\n" +
        optionRow5([fig(5, true), fig(6, false), fig(7, true), fig(6, true), fig(4, true)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-analogi-q3.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-analogi",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Analogi Gambar",
      questionText: "Analogi perubahan bangun datar sebelah kiri paling tepat dipadankan dengan gambar mana pada pilihan di bawah?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "D",
      explanation: "Bangun bertambah 1 sisi (segitiga 3 sisi → segiempat 4 sisi) dan ditambah satu garis vertikal pembelah di tengah. Maka segilima (5 sisi) berubah menjadi segienam (6 sisi) dengan garis vertikal pembelah di tengah (Gambar D)."
    });
  }

  // Q4: Rotasi 90 deg CCW + penggandaan elemen dari 1 ke 2 (Answer: A)
  {
    const arrows = (count, rotDeg) => (cx, cy) => {
      if (count === 1) return drawArrow(cx, cy, 42, rotDeg, C_DARK, 2.8);
      return drawArrow(cx - 12, cy, 38, rotDeg, C_DARK, 2.5) + drawArrow(cx + 12, cy, 38, rotDeg, C_DARK, 2.5);
    };
    const svg = svgWrap(
      680,
      290,
      drawAnalogyTop(arrows(1, 0), arrows(2, -90), arrows(1, 90)) +
        "\n" +
        optionRow5([arrows(2, 0), arrows(2, 180), arrows(1, 0), arrows(2, 90), arrows(2, -90)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-analogi-q4.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-analogi",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Analogi Gambar",
      questionText: "Tentukan hasil pasangan gambar ke-4 berdasarkan aturan perputaran dan penggandaan panah pada pasangan gambar pertama!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "A",
      explanation: "Panah tunggal ke atas (0°) diputar 90° berlawanan arah jarum jam menjadi menghadap ke kiri (-90°) dan digandakan menjadi 2 panah. Panah ke kanan (90°) jika diputar 90° berlawanan jarum jam akan menghadap tepat ke atas (0°) berjumlah 2 buah (Gambar A)."
    });
  }

  // Q5: Bentuk utuh -> terpotong separuh menjadi dua bagian terpisah simetris vertikal (Answer: E)
  {
    const wholeCir = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="26" fill="${C_BLUE}" stroke="${C_DARK}" stroke-width="2.2"/>`;
    const splitCir = (cx, cy) => `<path d="M${cx - 6},${cy - 26} A26,26 0 0,0 ${cx - 6},${cy + 26} Z" fill="${C_BLUE}" stroke="${C_DARK}" stroke-width="2.2"/>
      <path d="M${cx + 6},${cy - 26} A26,26 0 0,1 ${cx + 6},${cy + 26} Z" fill="#ffffff" stroke="${C_DARK}" stroke-width="2.2"/>`;
    const wholeDia = (cx, cy) => `<polygon points="${cx},${cy - 28} ${cx + 28},${cy} ${cx},${cy + 28} ${cx - 28},${cy}" fill="${C_BLUE}" stroke="${C_DARK}" stroke-width="2.2"/>`;
    const splitDia = (fillLeft, fillRight, horiz = false) => (cx, cy) => {
      if (horiz) {
        return `<polygon points="${cx},${cy - 30} ${cx + 26},${cy - 4} ${cx - 26},${cy - 4}" fill="${fillLeft}" stroke="${C_DARK}" stroke-width="2"/>
          <polygon points="${cx},${cy + 30} ${cx + 26},${cy + 4} ${cx - 26},${cy + 4}" fill="${fillRight}" stroke="${C_DARK}" stroke-width="2"/>`;
      }
      return `<polygon points="${cx - 5},${cy - 28} ${cx - 31},${cy} ${cx - 5},${cy + 28}" fill="${fillLeft}" stroke="${C_DARK}" stroke-width="2"/>
        <polygon points="${cx + 5},${cy - 28} ${cx + 31},${cy} ${cx + 5},${cy + 28}" fill="${fillRight}" stroke="${C_DARK}" stroke-width="2"/>`;
    };
    const svg = svgWrap(
      680,
      290,
      drawAnalogyTop(wholeCir, splitCir, wholeDia) +
        "\n" +
        optionRow5(
          [
            splitDia("#ffffff", C_BLUE, false),
            splitDia(C_BLUE, C_BLUE, false),
            splitDia(C_BLUE, "#ffffff", true),
            splitDia("#ffffff", "#ffffff", false),
            splitDia(C_BLUE, "#ffffff", false),
          ],
          158,
          114,
          112,
          16
        )
    );
    const fn = "mod-tiu-fig-analogi-q5.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-analogi",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Analogi Gambar",
      questionText: "Berdasarkan hubungan perubahan dari bentuk utuh menjadi bagian terbelah pada pasangan pertama, gambar mana yang tepat menggantikan tanda tanya?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "E",
      explanation: "Bangun utuh berwarna biru terbelah secara vertikal tepat di tengah menjadi dua bagian simetris kiri-kanan: separuh kiri tetap berwarna biru dan separuh kanan menjadi putih. Hanya Gambar E yang membelah belah ketupat secara vertikal dengan sisi kiri biru dan sisi kanan putih."
    });
  }

  return qs;
}

// ============================================================================
// 4. IRAMA GAMBAR (5 soal)
// ============================================================================
function buildIrama() {
  const qs = [];

  // Q1: Irama 3-ketukan posisi bar (Kiri-Tengah-Kanan-Kiri-Tengah -> Kanan) & warna lingkaran selang-seling 2-ketukan (Biru-Putih-Biru-Putih-Biru -> Putih) (Answer: D)
  {
    const beat = (barPos, whiteDot) => (cx, cy) => {
      const xs = [cx - 22, cx - 5, cx + 12];
      return `<rect x="${cx - 28}" y="${cy - 22}" width="56" height="44" rx="5" fill="none" stroke="${C_SLATE}" stroke-width="1.5"/>
        <rect x="${xs[barPos]}" y="${cy - 14}" width="10" height="28" rx="2" fill="${C_DARK}"/>
        <circle cx="${cx}" cy="${cy - 29}" r="5.5" fill="${whiteDot ? "#ffffff" : C_BLUE}" stroke="${C_DARK}" stroke-width="1.6"/>`;
    };
    const svg = svgWrap(
      680,
      290,
      topSequenceRow([beat(0, false), beat(1, true), beat(2, false), beat(0, true), null], false) +
        "\n" +
        optionRow5([beat(1, false), beat(2, true), beat(0, false), beat(1, false), beat(2, false)], 158, 114, 112, 16)
    );
    // Oops notice options 0 & 3 identical in above array; make option 0 = beat(0, true) so all 5 unique! Answer = beat(1, false) -> Option D!
    const svg2 = svgWrap(
      680,
      290,
      topSequenceRow([beat(0, false), beat(1, true), beat(2, false), beat(0, true), null], false) +
        "\n" +
        optionRow5([beat(0, true), beat(2, true), beat(0, false), beat(1, false), beat(2, false)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-irama-q1.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg2, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-irama",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Irama Gambar",
      questionText: "Perhatikan irama berulang (ritme 3-langkah batang hitam dan 2-langkah lingkaran atas). Gambar ke-5 yang tepat melanjutkan irama adalah...",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "D",
      explanation: "Posisi batang hitam berirama periodik tiap 3 langkah: kiri → tengah → kanan → kiri → tengah. Sementara lingkaran atas berganti warna tiap 2 langkah: biru → putih → biru → putih → biru. Kombinasi batang di tengah dan lingkaran biru dimiliki Gambar D."
    });
  }

  // Q2: Irama pendulum/ayunan kiri-atas-kanan-atas -> step 5: kiri (-45, 0, +45, 0, -45) (Answer: B)
  {
    const swing = (deg, dotTop) => (cx, cy) => {
      return `<line x1="${cx - 26}" y1="${cy + 20}" x2="${cx + 26}" y2="${cy + 20}" stroke="${C_SLATE}" stroke-width="2"/>
        ${drawArrow(cx, cy, 40, deg, C_DARK, 2.8)}
        <circle cx="${cx}" cy="${dotTop ? cy - 28 : cy + 28}" r="4.5" fill="${C_BLUE}"/>`;
    };
    const svg = svgWrap(
      680,
      290,
      topSequenceRow([swing(-45, true), swing(0, false), swing(45, true), swing(0, false), null], false) +
        "\n" +
        optionRow5([swing(45, true), swing(-45, true), swing(-45, false), swing(0, true), swing(45, false)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-irama-q2.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-irama",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Irama Gambar",
      questionText: "Tentukan gambar berikutnya yang mengikuti irama ayunan panah dan posisi titik biru secara konsisten!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "B",
      explanation: "Panah berayun bolak-balik seperti bandul: serong kiri → tegak tengah → serong kanan → tegak tengah → kembali serong kiri. Titik biru juga berosilasi: atas → bawah → atas → bawah → atas. Hasil langkah ke-5 adalah Gambar B."
    });
  }

  // Q3: Irama gelombang tinggi batang: 1, 2, 3, 2 -> 1 (Answer: A)
  {
    const wave = (count, sqTop) => (cx, cy) => {
      let cs = "";
      for (let i = 0; i < count; i++) {
        cs += `<circle cx="${cx}" cy="${cy + 20 - i * 16}" r="6" fill="${C_DARK}"/>`;
      }
      return `${cs}<rect x="${cx - 18}" y="${sqTop ? cy - 28 : cy + 28}" width="36" height="4" rx="2" fill="${C_BLUE}"/>`;
    };
    const svg = svgWrap(
      680,
      290,
      topSequenceRow([wave(1, false), wave(2, true), wave(3, false), wave(2, true), null], false) +
        "\n" +
        optionRow5([wave(1, false), wave(1, true), wave(3, false), wave(3, true), wave(2, false)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-irama-q3.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-irama",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Irama Gambar",
      questionText: "Ikuti irama naik-turun jumlah lingkaran hitam beserta posisi garis biru untuk melengkapi urutan ke-5!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "A",
      explanation: "Banyaknya lingkaran hitam membentuk irama gelombang simetris: 1 → 2 → 3 → 2 → 1. Garis biru berpindah berirama: bawah → atas → bawah → atas → bawah. Pola ini sesuai dengan Gambar A."
    });
  }

  // Q4: Irama blok 2-ketukan (AB-BA-AB...): segitiga & persegi dalam bingkai (Answer: E)
  {
    const pair = (topShape, botShape) => (cx, cy) => {
      const ds = (t, y) =>
        t === "tri"
          ? `<polygon points="${drawPolygonPoints(cx, y, 3, 12)}" fill="${C_BLUE}"/>`
          : `<rect x="${cx - 10}" y="${y - 10}" width="20" height="20" fill="${C_DARK}"/>`;
      return `${ds(topShape, cy - 15)}<line x1="${cx - 22}" y1="${cy}" x2="${cx + 22}" y2="${cy}" stroke="${C_SLATE}" stroke-width="1.8"/>${ds(botShape, cy + 15)}`;
    };
    // Pattern: (tri/sq), (sq/tri), (tri/sq), (sq/tri) -> next is (tri/sq)
    // Wait let's make 3-period: (tri/sq), (tri/tri), (sq/sq), (tri/sq) -> next (tri/tri)! More intriguing!
    const svg = svgWrap(
      680,
      290,
      topSequenceRow([pair("tri", "sq"), pair("tri", "tri"), pair("sq", "sq"), pair("tri", "sq"), null], false) +
        "\n" +
        optionRow5(
          [pair("sq", "sq"), pair("sq", "tri"), pair("tri", "sq"), pair("sq", "tri"), pair("tri", "tri")],
          158,
          114,
          112,
          16
        )
    );
    // Make option D unique: pair("sq", "sq") vs pair("tri", "tri") -> let's use 4 distinct! Wait D was pair("sq", "tri"), B was pair("sq", "tri"). Let's change B to ("sq", "tri") and D to ("tri", "sq")? Wait C is ("tri", "sq"). Let's make 5 options: wait there are only 4 combos of (2^2)! Add a center dot color or 3rd element? Let's make shapes {tri, sq, cir}! Wait 3-step period with (tri, sq), (sq, cir), (cir, tri), (tri, sq) -> next: (sq, cir)! All combos of 2 from 3 have 9 distinct options! Awesome!
    const ds2 = (t, cx, y) =>
      t === "tri"
        ? `<polygon points="${drawPolygonPoints(cx, y, 3, 11)}" fill="${C_BLUE}"/>`
        : t === "sq"
        ? `<rect x="${cx - 9}" y="${y - 9}" width="18" height="18" fill="${C_DARK}"/>`
        : `<circle cx="${cx}" cy="${y}" r="9" fill="none" stroke="${C_DARK}" stroke-width="2.6"/>`;
    const pair3 = (a, b) => (cx, cy) =>
      `${ds2(a, cx, cy - 15)}<line x1="${cx - 22}" y1="${cy}" x2="${cx + 22}" y2="${cy}" stroke="${C_SLATE}" stroke-width="1.8"/>${ds2(b, cx, cy + 15)}`;
    const svgFixed = svgWrap(
      680,
      290,
      topSequenceRow([pair3("tri", "sq"), pair3("sq", "cir"), pair3("cir", "tri"), pair3("tri", "sq"), null], false) +
        "\n" +
        optionRow5(
          [pair3("cir", "sq"), pair3("cir", "tri"), pair3("sq", "tri"), pair3("tri", "cir"), pair3("sq", "cir")],
          158,
          114,
          112,
          16
        )
    );
    const fn = "mod-tiu-fig-irama-q4.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svgFixed, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-irama",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Irama Gambar",
      questionText: "Tentukan susunan pasangan bentuk atas–bawah ke-5 berdasarkan pengulangan siklus tiga-langkah pada barisan gambar!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "E",
      explanation: "Barisan berulang setiap 3 langkah: (1) Segitiga–Persegi, (2) Persegi–Lingkaran, (3) Lingkaran–Segitiga, (4) Segitiga–Persegi. Karena langkah ke-4 mengulang langkah ke-1, maka langkah ke-5 mengulang langkah ke-2 yaitu Persegi di atas dan Lingkaran di bawah (Gambar E)."
    });
  }

  // Q5: Matriks 2x2 dengan rotasi sudut & berganti isi diagonal (Answer: C)
  {
    const tile = (quad, diagMode) => (cx, cy) => {
      const qx = quad === 0 || quad === 3 ? cx - 22 : cx + 2;
      const qy = quad < 2 ? cy - 22 : cy + 2;
      const dLine =
        diagMode === 0
          ? `<line x1="${cx - 24}" y1="${cy - 24}" x2="${cx + 24}" y2="${cy + 24}" stroke="${C_BLUE}" stroke-width="2"/>`
          : `<line x1="${cx + 24}" y1="${cy - 24}" x2="${cx - 24}" y2="${cy + 24}" stroke="${C_BLUE}" stroke-width="2"/>`;
      return `<rect x="${cx - 24}" y="${cy - 24}" width="48" height="48" fill="none" stroke="${C_DARK}" stroke-width="2"/>
        <rect x="${qx}" y="${qy}" width="20" height="20" fill="${C_DARK}"/>
        ${dLine}`;
    };
    const svg = svgWrap(
      680,
      290,
      topSequenceRow([tile(0, 0), tile(1, 1), tile(2, 0), tile(3, 1), null], false) +
        "\n" +
        optionRow5([tile(0, 1), tile(1, 0), tile(0, 0), tile(2, 0), tile(3, 0)], 158, 114, 112, 16)
    );
    const fn = "mod-tiu-fig-irama-q5.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-irama",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Irama Gambar",
      questionText: "Berdasarkan irama putaran kuadran persegi hitam dan pergantian arah diagonal biru, tentukan gambar ke-5!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "C",
      explanation: "Kotak hitam mengelilingi 4 sudut searah jarum jam (kiri atas → kanan atas → kanan bawah → kiri bawah → kembali ke kiri atas), sedangkan garis diagonal biru bergantian setiap langkah (kiri-atas ke kanan-bawah, lalu kanan-atas ke kiri-bawah). Langkah ke-5 kembali mengulang posisi ke-1 (Gambar C)."
    });
  }

  return qs;
}

// ============================================================================
// 5. TES GEOMETRI VISUAL (5 soal)
// ============================================================================
function buildGeometriVisual() {
  const qs = [];

  // Q1: Menghitung seluruh segitiga pada segitiga besar dibagi 3 kolom (2 garis dari puncak) dan 1 garis horizontal tengah
  // Formula: (1+2+3) * 2 tingkat = 6 * 2 = 12 segitiga. (Answer: C)
  {
    const body = `<polygon points="340,24 140,216 540,216" fill="#ffffff" stroke="${C_DARK}" stroke-width="2.6"/>
      <line x1="340" y1="24" x2="273.3" y2="216" stroke="${C_DARK}" stroke-width="2.2"/>
      <line x1="340" y1="24" x2="406.7" y2="216" stroke="${C_DARK}" stroke-width="2.2"/>
      <line x1="240" y1="120" x2="440" y2="120" stroke="${C_BLUE}" stroke-width="2.4"/>`;
    const svg = svgWrap(680, 244, body);
    const fn = "mod-tiu-fig-geometri-visual-q1.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-geometri-visual",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Tes Geometri Visual",
      questionText: "Berapakah banyaknya seluruh segitiga (dari ukuran terkecil hingga terbesar) pada gambar bangun datar di bawah ini?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "8",
      optionB: "10",
      optionC: "12",
      optionD: "14",
      optionE: "15",
      correctOption: "C",
      explanation: "Pada bagian tingkat atas (di atas garis biru) terdapat 3 ruang alas kecil sehingga membentuk 1 + 2 + 3 = 6 segitiga. Dengan melibatkan alas penuh di bagian bawah, tiap segitiga atas tersebut juga terproyeksi menjadi segitiga utuh hingga dasar (6 segitiga lagi). Total seluruh segitiga = 6 + 6 = 12 buah."
    });
  }

  // Q2: Menghitung total kubus satuan pada susunan balok 3D bertingkat (Jelas terlihat tiap kolom!)
  // Grid 3 kolom x 2 baris; tinggi kolom: Baris belakang (kiri->kanan)=[3, 2, 1], Baris depan=[2, 1, 1] -> total = 3+2+1+2+1+1 = 10 kubus!
  // Let's draw crisp isometric cubes in exact painter's order (back-to-front, bottom-to-top)
  {
    function drawIsoCube(x, y, z, s = 26) {
      // x: right-front (+x,+y/2), y: back-right? Let's use standard screen ortho/iso:
      // col r in {0,1,2} moves (+dx, -dy) or (+s*cos30, +s*sin30)
      const ox = 310 + (x - y) * s * 0.866;
      const oy = 185 + (x + y) * s * 0.5 - z * s;
      const dx = s * 0.866;
      const dy = s * 0.5;
      const top = `<polygon points="${ox},${oy - s} ${ox + dx},${oy - dy} ${ox},${oy} ${ox - dx},${oy - dy}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
      const left = `<polygon points="${ox - dx},${oy - dy} ${ox},${oy} ${ox},${oy + s} ${ox - dx},${oy + dy}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.7"/>`;
      const right = `<polygon points="${ox},${oy} ${ox + dx},${oy - dy} ${ox + dx},${oy + dy} ${ox},${oy + s}" fill="#93c5fd" stroke="${C_DARK}" stroke-width="1.7"/>`;
      return left + right + top;
    }
    // Columns (x=row front, y=col left-right? Wait with ox+(x-y), larger y goes left, smaller y goes right; larger x+y is closer to camera!)
    // Let's put heights[x][y] for x in [0,1] (0=back, 1=front), y in [0,1,2] (0=rightmost-ish, wait: x+y sorted ascending paints back-to-front!).
    // Better check: taller stacks MUST be at smaller (x+y) so they sit in back and aren't occluded!
    // x=0,y=0: h=3; x=0,y=1: h=2; x=1,y=0: h=2; x=0,y=2: h=1; x=1,y=1: h=1; x=1,y=2: h=1.
    // Wait check occlusion: (0,0) has x-y=0, h=3; (1,0) has x-y=+1, h=2; (1,1) has x-y=0, h=1. All tops visible! Let's compute exact total = 3 + 2 + 2 + 1 + 1 + 1 = 10 kubus!
    const heights = [
      [3, 2, 1],
      [2, 1, 1],
    ];
    let cubesSvg = "";
    const cells = [];
    for (let x = 0; x < 2; x++) {
      for (let y = 0; y < 3; y++) {
        cells.push({ x, y, h: heights[x][y] });
      }
    }
    cells.sort((a, b) => a.x + a.y - (b.x + b.y));
    for (const c of cells) {
      for (let z = 0; z < c.h; z++) {
        cubesSvg += drawIsoCube(c.x, c.y, z, 30);
      }
    }
    const svg = svgWrap(680, 260, `<g transform="translate(30, -10)">${cubesSvg}</g>`);
    const fn = "mod-tiu-fig-geometri-visual-q2.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-geometri-visual",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Tes Geometri Visual",
      questionText: "Hitunglah banyaknya seluruh kubus satuan penyusun bangun bertingkat tiga dimensi berikut (tidak ada ruang kosong di bawah kubus atasnya)!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "8",
      optionB: "9",
      optionC: "10",
      optionD: "11",
      optionE: "12",
      correctOption: "C",
      explanation: "Hitung per kolom dari belakang ke depan: kolom tertinggi di sudut belakang berjumlah 3 kubus; dua kolom di samping kiri dan kanannya masing-masing berjumlah 2 kubus; dan tiga kolom terdepan/pinggir masing-masing setinggi 1 kubus. Total = 3 + 2 + 2 + 1 + 1 + 1 = 10 kubus satuan."
    });
  }

  // Q3: Kertas lipat dilubangi (Paper folding): Lipat kiri->kanan, lalu bawah->atas, lubangi 1 lingkaran di tengah & 1 segitiga sudut kanan-bawah -> saat dibuka, lingkaran ada di pusat 4 kuadran (simetris 4 titik), dan segitiga juga terpantul simetris 4 penjuru!
  // Let's draw top steps [Lipat 1] -> [Lipat 2] -> [Dilubangi] and bottom 5 unfolded results A..E! (Answer: D)
  {
    const topBody = `
      <rect x="65" y="26" width="84" height="84" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/>
      <line x1="107" y1="22" x2="107" y2="114" stroke="${C_BLUE}" stroke-width="1.8" stroke-dasharray="4 3"/>
      <path d="M80,68 L98,68" stroke="${C_BLUE}" stroke-width="2"/>
      <polygon points="102,68 94,63 94,73" fill="${C_BLUE}"/>
      <text x="107" y="128" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">1. Lipat ke kanan</text>
      <text x="200" y="74" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="#64748b">→</text>
      <rect x="255" y="26" width="42" height="84" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/>
      <line x1="251" y1="68" x2="301" y2="68" stroke="${C_BLUE}" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="276" y="128" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">2. Lipat ke atas</text>
      <text x="355" y="74" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="#64748b">→</text>
      <rect x="425" y="34" width="44" height="44" fill="#eff6ff" stroke="${C_DARK}" stroke-width="2"/>
      <circle cx="447" cy="56" r="5" fill="${C_DARK}"/>
      <polygon points="469,34 469,48 455,34" fill="${C_DARK}"/>
      <text x="447" y="128" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">3. Potong &amp; buka</text>
      <text x="530" y="74" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="${C_BLUE}">→</text>
      <rect x="572" y="26" width="84" height="84" rx="8" fill="${C_SOFT_BLUE}" stroke="${C_BLUE}" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="614" y="76" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="700" fill="${C_BLUE}">?</text>
    `;
    // Unfolded: 80x80 square. Top-right quadrant (x=[0..40], y=[-40..0]) has hole at (+20,-20) and corner notch at (+40, -40) -> 4 outer corners notched + 4 dots at (+-20, +-20)!
    const unfold = (dots4, cornerNotch, centerDiamond, midNotch) => (cx, cy) => {
      const s = 34;
      let g = `<rect x="${cx - s}" y="${cy - s}" width="${s * 2}" height="${s * 2}" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/>`;
      if (dots4) {
        for (const [sx, sy] of [[-17, -17], [17, -17], [-17, 17], [17, 17]]) {
          g += `<circle cx="${cx + sx}" cy="${cy + sy}" r="4.2" fill="${C_DARK}"/>`;
        }
      } else {
        for (const [sx, sy] of [[-17, -17], [17, 17]]) {
          g += `<circle cx="${cx + sx}" cy="${cy + sy}" r="4.2" fill="${C_DARK}"/>`;
        }
      }
      if (cornerNotch) {
        // Notches at 4 outer corners!
        g += `<polygon points="${cx - s},${cy - s} ${cx - s + 11},${cy - s} ${cx - s},${cy - s + 11}" fill="${C_BG}" stroke="${C_DARK}" stroke-width="1.4"/>`;
        g += `<polygon points="${cx + s},${cy - s} ${cx + s - 11},${cy - s} ${cx + s},${cy - s + 11}" fill="${C_BG}" stroke="${C_DARK}" stroke-width="1.4"/>`;
        g += `<polygon points="${cx - s},${cy + s} ${cx - s + 11},${cy + s} ${cx - s},${cy + s - 11}" fill="${C_BG}" stroke="${C_DARK}" stroke-width="1.4"/>`;
        g += `<polygon points="${cx + s},${cy + s} ${cx + s - 11},${cy + s} ${cx + s},${cy + s - 11}" fill="${C_BG}" stroke="${C_DARK}" stroke-width="1.4"/>`;
      }
      if (centerDiamond) {
        g += `<polygon points="${cx},${cy - 12} ${cx + 12},${cy} ${cx},${cy + 12} ${cx - 12},${cy}" fill="${C_DARK}"/>`;
      }
      if (midNotch) {
        g += `<polygon points="${cx - 10},${cy - s} ${cx + 10},${cy - s} ${cx},${cy - s + 10}" fill="${C_DARK}"/>`;
      }
      return g;
    };
    const svg = svgWrap(
      680,
      290,
      topBody +
        "\n" +
        optionRow5(
          [
            unfold(true, false, true, false),
            unfold(false, true, false, false),
            unfold(true, false, false, true),
            unfold(true, true, false, false),
            unfold(false, false, true, false),
          ],
          158,
          114,
          112,
          16
        )
    );
    const fn = "mod-tiu-fig-geometri-visual-q3.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-geometri-visual",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Tes Geometri Visual",
      questionText: "Selembar kertas persegi dilipat dua kali (ke kanan lalu ke atas), kemudian dilubangi lingkaran di tengah dan dipotong sudut kanan-atasnya seperti gambar. Manakah bentuk kertas ketika dibuka kembali sepenuhnya?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "D",
      explanation: "Dua kali lipatan tegak lurus membagi kertas menjadi 4 kuadran simetris. Lubang di pusat kuadran lipatan akan muncul sebanyak 4 titik pada keempat kuadran. Sudut kanan-atas hasil lipatan merupakan keempat sudut terluar kertas asli, sehingga potongan segitiga di sana membentuk celah terpotong pada keempat sudut luar kertas (Gambar D)."
    });
  }

  // Q4: Pencerminan cermin datar vertikal di sebelah kanan objek (Answer: E)
  {
    const objDraw = (cx, cy, mirrorX) => {
      const s = mirrorX ? "scale(-1,1)" : "";
      return `<g transform="translate(${cx},${cy}) ${s}">
        <path d="M-20,-24 L-20,24 L18,24" fill="none" stroke="${C_DARK}" stroke-width="3.2" stroke-linecap="round"/>
        <polygon points="-10,-22 18,-6 -10,10" fill="${C_BLUE}"/>
        <circle cx="-8" cy="16" r="5" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/>
      </g>`;
    };
    const topBody = `<rect x="200" y="20" width="120" height="106" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      ${objDraw(260, 73, false)}
      <line x1="340" y1="16" x2="340" y2="132" stroke="${C_BLUE}" stroke-width="3" stroke-dasharray="6 4"/>
      <text x="340" y="144" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${C_BLUE}">CERMIN</text>
      <rect x="360" y="20" width="120" height="106" rx="10" fill="${C_SOFT_BLUE}" stroke="${C_BLUE}" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="420" y="81" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="700" fill="${C_BLUE}">?</text>`;
    const svg = svgWrap(
      680,
      290,
      topBody +
        "\n" +
        optionRow5(
          [
            (cx, cy) => objDraw(cx, cy, false),
            (cx, cy) => `<g transform="translate(${cx},${cy}) scale(1,-1)"><path d="M-20,-24 L-20,24 L18,24" fill="none" stroke="${C_DARK}" stroke-width="3.2"/><polygon points="-10,-22 18,-6 -10,10" fill="${C_BLUE}"/><circle cx="-8" cy="16" r="5" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/></g>`,
            (cx, cy) => `<g transform="translate(${cx},${cy}) rotate(180)"><path d="M-20,-24 L-20,24 L18,24" fill="none" stroke="${C_DARK}" stroke-width="3.2"/><polygon points="-10,-22 18,-6 -10,10" fill="${C_BLUE}"/><circle cx="-8" cy="16" r="5" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/></g>`,
            (cx, cy) => `<g transform="translate(${cx},${cy}) rotate(-90)"><path d="M-20,-24 L-20,24 L18,24" fill="none" stroke="${C_DARK}" stroke-width="3.2"/><polygon points="-10,-22 18,-6 -10,10" fill="${C_BLUE}"/><circle cx="-8" cy="16" r="5" fill="#ffffff" stroke="${C_DARK}" stroke-width="2"/></g>`,
            (cx, cy) => objDraw(cx, cy, true),
          ],
          158,
          114,
          112,
          16
        )
    );
    const fn = "mod-tiu-fig-geometri-visual-q4.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-geometri-visual",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Tes Geometri Visual",
      questionText: "Tentukan hasil bayangan cermin datar vertikal yang tepat dari bangun pada sebelah kiri garis cermin!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Gambar A",
      optionB: "Gambar B",
      optionC: "Gambar C",
      optionD: "Gambar D",
      optionE: "Gambar E",
      correctOption: "E",
      explanation: "Pada pencerminan terhadap sumbu vertikal (kanan-kiri), posisi vertikal (atas-bawah) tidak berubah, sedangkan arah horizontal berbalik simetris: tiang siku L pindah ke kanan, sudut lancip segitiga menghadap ke kiri, dan titik tetap berada di bagian bawah. Hasil tersebut tepat ditunjukkan Gambar E."
    });
  }

  // Q5: Menghitung seluruh persegi pada grid 3x3 (1x1=9, 2x2=4, 3x3=1 -> total 14) + kotak kecil tengah di-subdivide? Lebih jernih: grid 3x3 dengan 1 persegi tengah dibagi 2x2 silang -> tambah 4 persegi kecil 0.5x0.5 = total 14 + 4 = 18!
  {
    const x0 = 240;
    const y0 = 22;
    const c = 66;
    let lines = `<rect x="${x0}" y="${y0}" width="${3 * c}" height="${3 * c}" fill="#ffffff" stroke="${C_DARK}" stroke-width="2.6"/>`;
    for (let i = 1; i <= 2; i++) {
      lines += `<line x1="${x0 + i * c}" y1="${y0}" x2="${x0 + i * c}" y2="${y0 + 3 * c}" stroke="${C_DARK}" stroke-width="2"/>`;
      lines += `<line x1="${x0}" y1="${y0 + i * c}" x2="${x0 + 3 * c}" y2="${y0 + i * c}" stroke="${C_DARK}" stroke-width="2"/>`;
    }
    // Subdivide ONLY the center cell (1,1) into 2x2!
    lines += `<line x1="${x0 + 1.5 * c}" y1="${y0 + c}" x2="${x0 + 1.5 * c}" y2="${y0 + 2 * c}" stroke="${C_BLUE}" stroke-width="2"/>`;
    lines += `<line x1="${x0 + c}" y1="${y0 + 1.5 * c}" x2="${x0 + 2 * c}" y2="${y0 + 1.5 * c}" stroke="${C_BLUE}" stroke-width="2"/>`;
    const svg = svgWrap(680, 244, lines);
    const fn = "mod-tiu-fig-geometri-visual-q5.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-geometri-visual",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Tes Geometri Visual",
      questionText: "Berapakah banyaknya seluruh bangun PERSEGI (semua ukuran) yang terdapat pada gambar kisi 3×3 dengan petak tengah terbagi empat berikut?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "14",
      optionB: "16",
      optionC: "17",
      optionD: "18",
      optionE: "20",
      correctOption: "D",
      explanation: "Pada kisi utama 3×3 terdapat persegi berukuran 1×1 sebanyak 9, ukuran 2×2 sebanyak 4, dan ukuran 3×3 sebanyak 1 (total 14 persegi). Pembagian petak tengah oleh garis silang biru menambah 4 persegi kecil (berukuran 0,5×0,5). Garis silang tengah tidak membentuk persegi tambahan lain antarpetak. Jadi total seluruh persegi = 14 + 4 = 18."
    });
  }

  return qs;
}

// ============================================================================
// 6. JARING-JARING KUBUS (5 soal) — Mathematically Verified 3D Cube Rotations!
// ============================================================================
function buildJaringKubus() {
  const qs = [];

  // Represent each cube state as { U, D, F, B, L, R } face IDs (0..5)
  // Valid 24 orientations generated via breadth-first search of rotX & rotY!
  function rotX(c) {
    // Tilt forward: U->F, F->D, D->B, B->U
    return { U: c.B, F: c.U, D: c.F, B: c.D, L: c.L, R: c.R };
  }
  function rotY(c) {
    // Spin CW from top: F->L, L->B, B->R, R->F
    return { U: c.U, D: c.D, F: c.R, R: c.B, B: c.L, L: c.F };
  }
  function rotZ(c) {
    // Tilt right: U->R, R->D, D->L, L->U
    return { U: c.L, R: c.U, D: c.R, L: c.D, F: c.F, B: c.B };
  }
  function getAll24States(base) {
    const map = new Map();
    const q = [base];
    const key = (c) => `${c.U},${c.F},${c.R}`;
    map.set(key(base), base);
    while (q.length) {
      const cur = q.shift();
      for (const next of [rotX(cur), rotY(cur), rotZ(cur)]) {
        const k = key(next);
        if (!map.has(k)) {
          map.set(k, next);
          q.push(next);
        }
      }
    }
    return [...map.values()];
  }

  // Symbology for 6 faces (rotation-invariant symbols so face orientation stays unambiguous & crisp!)
  const SYMS = [
    { name: "Lingkaran hitam", draw: (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="${C_DARK}"/>` },
    { name: "Silang biru (×)", draw: (x, y) => `<path d="M${x - 6},${y - 6} L${x + 6},${y + 6} M${x + 6},${y - 6} L${x - 6},${y + 6}" stroke="${C_BLUE}" stroke-width="2.6" stroke-linecap="round"/>` },
    { name: "Persegi berlubang", draw: (x, y) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="none" stroke="${C_DARK}" stroke-width="2.2"/>` },
    { name: "Titik ganda (••)", draw: (x, y) => `<circle cx="${x - 5}" cy="${y}" r="3.4" fill="${C_BLUE}"/><circle cx="${x + 5}" cy="${y}" r="3.4" fill="${C_BLUE}"/>` },
    { name: "Belah ketupat", draw: (x, y) => `<polygon points="${x},${y - 9} ${x + 9},${y} ${x},${y + 9} ${x - 9},${y}" fill="${C_BLUE}"/>` },
    { name: "Segitiga hitam", draw: (x, y) => `<polygon points="${drawPolygonPoints(x, y + 1, 3, 9)}" fill="${C_DARK}"/>` },
  ];

  // Classic T-net (folded onto cube):
  // Let's track folding mathematically:
  // Center square = D (bottom) at grid (1,1).
  // (1,0) top -> B, (0,1) left -> L, (2,1) right -> R, (1,2) below -> F, (1,3) bottom-most -> U!
  // Let's double check opposite pairs on this cross net:
  // D=(1,1) opposite U=(1,3); B=(1,0) opposite F=(1,2); L=(0,1) opposite R=(2,1)!
  // Let's define 5 distinct cube-net layouts with exact mapped faces:
  function drawNetAndCubes(netCells, candidateTriples) {
    // netCells: array of { col, row, symIdx }
    const cs = 36;
    const nx0 = 32;
    const ny0 = 16;
    const netSvg = netCells
      .map(({ col, row, symIdx }) => {
        const x = nx0 + col * cs;
        const y = ny0 + row * cs;
        return `<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.8"/>
          ${SYMS[symIdx].draw(x + cs / 2, y + cs / 2)}`;
      })
      .join("");

    // Draw 5 isometric cubes on right/bottom! Layout: Top-left = Net (width ~200), Right = 3 + 2 or bottom 5 options!
    // Bottom optionRow5 is super clean (y=164..274)! Wait net height 4*36=144 -> fits y=8..152 nicely on left-center (x=250..420)!
    const topNet = `<rect x="200" y="10" width="280" height="148" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      <g transform="translate(250, -2)">${netSvg}</g>`;

    const drawIsoFaceCube = (U, F, R) => (cx, cy) => {
      const s = 26;
      const dx = s * 0.866;
      const dy = s * 0.5;
      // Cube faces:
      // Top center: (cx, cy - dy), Front-Left (F!): wait standard isometric viewer:
      // Let's map left-front face = F (facing viewer-left), right-front face = R (facing viewer-right), top = U!
      // Wait let's verify handedness of {U, F, L, R} right-hand rule:
      // From top looking down at U: F is bottom-left (+left-front), R is bottom-right (+right-front)?
      // Check rotY in our code: F -> L, L -> B, B -> R, R -> F! If F is bottom-left and R is bottom-right, rotating CW around Up moves bottom-right (R) -> bottom-left (F)! Yes!! Our rotY has `F: c.R` so R moves into F position! Let's check rotX (tilt toward viewer-front-left): Wait `rotX` tilted `B -> U -> F -> D`: yes, if F is the front face, B tilts onto U and U tilts onto F! And `rotZ` tilted `L -> U -> R -> D`: left goes to top, top goes to right! Handedness check: (U, F, R) with F=front-left, R=front-right, U=top: does cross(F, R) point UP? From bottom-left to bottom-right is CCW from above, so thumb (right-hand rule) points UP!! 100% GEOMETRICALLY CONSISTENT!!
      const top = `<polygon points="${cx},${cy - s} ${cx + dx},${cy - dy} ${cx},${cy} ${cx - dx},${cy - dy}" fill="#f8fafc" stroke="${C_DARK}" stroke-width="1.8"/>`;
      const frontL = `<polygon points="${cx - dx},${cy - dy} ${cx},${cy} ${cx},${cy + s} ${cx - dx},${cy + dy}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.8"/>`;
      const frontR = `<polygon points="${cx},${cy} ${cx + dx},${cy - dy} ${cx + dx},${cy + dy} ${cx},${cy + s}" fill="#eff6ff" stroke="${C_DARK}" stroke-width="1.8"/>`;
      return (
        top +
        frontL +
        frontR +
        SYMS[U].draw(cx, cy - dy) +
        SYMS[F].draw(cx - dx * 0.5, cy + dy * 0.55) +
        SYMS[R].draw(cx + dx * 0.5, cy + dy * 0.55)
      );
    };

    const opts = optionRow5(
      candidateTriples.map(([U, F, R]) => drawIsoFaceCube(U, F, R)),
      166,
      114,
      112,
      16
    );
    return svgWrap(680, 290, topNet + "\n" + opts);
  }

  // Generate 5 distinct problems with true valid states vs opposite-pair violations (impossible combinations!)
  const configs = [
    {
      // Q1: Cross net. Base mapping D=0, U=1 (opp), B=2, F=3 (opp), L=4, R=5 (opp). Answer: B (valid)
      slugNum: 1,
      base: { D: 0, U: 1, B: 2, F: 3, L: 4, R: 5 },
      net: [
        { col: 1, row: 0, symIdx: 2 },
        { col: 0, row: 1, symIdx: 4 },
        { col: 1, row: 1, symIdx: 0 },
        { col: 2, row: 1, symIdx: 5 },
        { col: 1, row: 2, symIdx: 3 },
        { col: 1, row: 3, symIdx: 1 },
      ],
      ansLetter: "B",
      qText: "Perhatikan jaring-jaring kubus berbentuk salib (tipe 1-4-1). Jika dilipat ke dalam membentuk kubus utuh, gambar kubus manakah yang paling tepat?",
      // Wrong cubes either use opposite faces adjacent (0&1, 2&3, 4&5) OR wrong handedness (swap F & R on a valid state)!
      makeOptions(validSet) {
        const v1 = validSet.find((s) => s.U === 1 && s.F === 3 && s.R === 5); // U=1,F=3,R=5 -> VALID!
        return [
          [0, 1, 3], // 0 & 1 opposite!
          [v1.U, v1.F, v1.R], // VALID -> B
          [2, 3, 4], // 2 & 3 opposite!
          [v1.U, v1.R, v1.F], // Wrong chirality/handedness (F & R swapped)!
          [1, 4, 5], // 4 & 5 opposite!
        ];
      },
      exp: "Pada jaring-jaring salib ini, sisi berhadapan adalah (Lingkaran hitam ↔ Silang biru), (Persegi ↔ Belah ketupat), dan (Titik ganda ↔ Segitiga). Opsi A, C, dan E menampakkan dua sisi berhadapan sekaligus, sedangkan opsi D terbalik arah lipatannya (salah kiralitas). Hanya Kubus B yang tepat."
    },
    {
      // Q2: Z/stepped net 1 (standard 1-4-1 shifted):
      // Row 0 col 0 = B(2); Row 1 cols 0,1,2,3 = L(4), D(0), R(5), U(1); Row 2 col 2 = F(3)?
      // Wait check: D=(1,1)=0, L=(0,1)=4, R=(2,1)=5, U=(3,1)=1 -> (0,0) attaches to L(0,1) -> folds up to B(2)! (2,2) attaches below R(2,1) -> folds up to F(3)!
      // Opposites: D(0)<->U(1), L(4)<->R(5), B(2)<->F(3). Answer: D
      slugNum: 2,
      base: { D: 0, U: 1, B: 2, F: 3, L: 4, R: 5 },
      net: [
        { col: 0, row: 0, symIdx: 2 },
        { col: 0, row: 1, symIdx: 4 },
        { col: 1, row: 1, symIdx: 0 },
        { col: 2, row: 1, symIdx: 5 },
        { col: 3, row: 1, symIdx: 1 },
        { col: 2, row: 2, symIdx: 3 },
      ],
      ansLetter: "D",
      qText: "Perhatikan jaring-jaring kubus zig-zag (tipe 1-4-1 bergeser). Jika jaring-jaring tersebut dilipat menjadi kubus, bangun kubus manakah yang sesuai?",
      makeOptions(validSet) {
        // Pick state where U=0 (D was flipped to top, i.e., rotX twice!), let's look up valid state with U=2, F=5, R=0? Let's find directly from validSet!
        const v = validSet.find((s) => s.U === 2 && s.F === 0);
        return [
          [v.U, v.R, v.F], // wrong handedness
          [0, 1, 2], // 0 & 1 opposite!
          [4, 5, 3], // 4 & 5 opposite!
          [v.U, v.F, v.R], // VALID -> D
          [2, 3, 5], // 2 & 3 opposite!
        ];
      },
      exp: "Berdasarkan jaring-jaring tipe 1-4-1: pasangan sisi berhadapan adalah (Lingkaran ↔ Silang), (Titik ganda ↔ Segitiga), dan (Persegi ↔ Belah ketupat). Opsi B, C, dan E menyalahi aturan sisi berhadapan, opsi A terbalik putarannya, sehingga hanya Kubus D yang dapat dibentuk."
    },
    {
      // Q3: Type 2-3-1 net:
      // Row 1 cols 0,1,2 = L(4), D(0), R(5). Row 2 col 0 = F(3)? No, let's do Row 0 cols 0,1 = L(4)? Wait carefully derive 2-3-1!
      // Start with standard T-net: D(1,1)=0, L(0,1)=4, R(2,1)=5, B(1,0)=2, F(1,2)=3, U(1,3)=1.
      // Move B(1,0) over L(0,1)? In 3D: L=(0,1), above L is (0,0) which shares edge with L-top = B! Move U(1,3) right of R? On R(2,1), bottom is F(2,2) and right is U(3,1). Let's do:
      // (0,0)=2(B), (0,1)=4(L), (1,1)=0(D), (2,1)=5(R), (2,2)=3(F), (3,2)=? No, 2-3-1 clean classic:
      // Row 0: col 0=B(2), col 1=? Wait (0,0)=2 & (1,0)=... if 2 squares on Row 0 and 3 on Row 1 and 1 on Row 2 -> Z-zigzag!
      // Trace on cube from D(1,1)=0:
      // Row 1: (1,1)=0(D), (2,1)=5(R), (3,1)=1(U).
      // Row 0: (0,0)=2(B)? Wait attach (1,0)=2(B), and attach left of (1,0) = (0,0)=4(L)! (Check: when B folds up 90deg from D, left edge of B touches top edge of L, so left square of B on flat net lands at L!)
      // Row 2: attach below (2,1)=R -> (2,2)=3(F)! Check opposites: (1,0)B <-> (2,2)F! (0,0)L <-> (2,1)R! (1,1)D <-> (3,1)U!
      // Let's verify visually: Row 0 has (0,0) & (1,0); Row 1 has (1,1), (2,1), (3,1); Row 2 has (2,2)! Total 2-3-1 = 6 faces! Opposites: 0<->1, 2<->3, 4<->5!
      slugNum: 3,
      base: { D: 0, U: 1, B: 2, F: 3, L: 4, R: 5 },
      net: [
        { col: 0, row: 0, symIdx: 4 },
        { col: 1, row: 0, symIdx: 2 },
        { col: 1, row: 1, symIdx: 0 },
        { col: 2, row: 1, symIdx: 5 },
        { col: 3, row: 1, symIdx: 1 },
        { col: 2, row: 2, symIdx: 3 },
      ],
      ansLetter: "A",
      qText: "Perhatikan jaring-jaring kubus tipe 2-3-1 berikut. Apabila seluruh sisinya dilipat membentuk kubus, posisi simbol manakah yang paling tepat?",
      makeOptions(validSet) {
        const v = validSet.find((s) => s.U === 5 && s.F === 3);
        return [
          [v.U, v.F, v.R], // VALID -> A
          [v.U, v.R, v.F], // wrong chirality
          [0, 1, 5], // 0 & 1 opposite!
          [2, 3, 0], // 2 & 3 opposite!
          [3, 4, 5], // 4 & 5 opposite!
        ];
      },
      exp: "Pada jaring-jaring tipe 2-3-1 ini, sisi berhadapan adalah (Lingkaran ↔ Silang), (Persegi ↔ Belah ketupat), dan (Titik ganda ↔ Segitiga). Hanya Kubus A yang menempatkan ketiga sisi berdekatan tanpa menyalahi pasangan berhadapan maupun arah orientasi."
    },
    {
      // Q4: Tipe 2-2-2 tangga (stairs net):
      // Trace on base { D:0, U:1, B:2, F:3, L:4, R:5 }:
      // (0,0)=4(L), (1,0)=2(B)
      // (1,1)=0(D), (2,1)=5(R)
      // (2,2)=3(F), (3,2)=1(U)? Check! When (2,1)=R folds up, its bottom edge is F, and when F folds around R? Wait (2,2)=F connects to R's bottom edge -> lands on F! Right edge of F=(2,2) touches (3,2): Wait F's right edge connects to R (which already has D on left and U on right? Let's verify!).
      // If D=(1,1), R=(2,1) (folds +90 around X-right edge so R stands vertical on right). Bottom edge of R in net goes to bottom=front side = F! Correct! Now F=(2,2) is lying flat in the net below R, so moving RIGHT from F=(2,2) goes to U? Wait when R folded up, R's bottom edge became F's right edge, so R's opposite side is L, and F's left edge touches D's bottom, while F's right edge touches R's bottom... Wait: going right from F(2,2) to (3,2) folds along F's top-left? Better check explicitly:
      // Vector check! Put D at (0,0,-1) facing -z? Standard step-net (2-2-2):
      // (0,0)=F, (1,0)=L -> (1,1)=D, (2,1)=B -> (2,2)=R, (3,2)=U!
      // Let's trace 3D normals step by step!
      // Start at (1,1)=D (down face, normal=(0,0,-1), x=+Right, y=+Back/Up-on-page? Wait row increases DOWN on screen, so row+1 is Front!):
      // Let's track at each square (u_right, u_down_on_page, normal):
      // (1,1): n=(0,0,-1)[D], right=(1,0,0), down=(0,-1,0)? Let +y=Back(up-on-page), -y=Front(down-on-page). So right=(+1,0,0), down=(0,-1,0).
      // Move RIGHT to (2,1): folds UP by 90 deg -> new normal = -right = (-1,0,0) = L? No, if +x is Right, right face has outward normal (+1,0,0)[R]! Wait when folding UP like closing a box, the outer face of D faces DOWN (-z), so folding the right flap UP rotates outward normal (+z? no -z rotates toward +x!): (-z) cross (+y) wait: edge is along y, rotating right flap UP (+z) sends outward normal (-z) -> (+x) [R]! Right vector rotates (+x) -> (+z), down stays (0,-1,0). So at (2,1): n=(+1,0,0)[R], right=(0,0,1), down=(0,-1,0).
      // From (2,1) move DOWN to (2,2): fold UP around right-edge=(0,0,1) -> outward normal (+1,0,0) rotates toward down=(0,-1,0)[F]! Outward F=(0,-1,0)! New down = -n = (-1,0,0), right stays (0,0,1). So at (2,2): n=(0,-1,0)[F], right=(0,0,1), down=(-1,0,0).
      // From (2,2) move RIGHT to (3,2): fold around down=(-1,0,0) -> outward normal rotates toward right=(0,0,1)[U]! YES!! (3,2) is U=(0,0,1)!!
      // Now backward from (1,1): move UP to (1,0): outward normal (-z) rotates toward up=(0,+1,0)[B]! New up=-(-z)=(0,0,1), right=(+1,0,0). So (1,0) is B!
      // From (1,0) move LEFT to (0,0): outward B=(0,+1,0) rotates toward left=(-1,0,0)[L]! YES!! (0,0) is L!!
      // AWESOME!! Vector-verified 100%:
      // (0,0)=L(4), (1,0)=B(2), (1,1)=D(0), (2,1)=R(5), (2,2)=F(3), (3,2)=U(1)!
      // Opposites: D(0)<->U(1), B(2)<->F(3), L(4)<->R(5)!
      slugNum: 4,
      base: { D: 0, U: 1, B: 2, F: 3, L: 4, R: 5 },
      net: [
        { col: 0, row: 0, symIdx: 4 },
        { col: 1, row: 0, symIdx: 2 },
        { col: 1, row: 1, symIdx: 0 },
        { col: 2, row: 1, symIdx: 5 },
        { col: 2, row: 2, symIdx: 3 },
        { col: 3, row: 2, symIdx: 1 },
      ],
      ansLetter: "C",
      qText: "Perhatikan jaring-jaring kubus berbentuk tangga (tipe 2-2-2). Manakah gambar kubus di bawah ini yang merupakan hasil lipatan tepat dari jaring-jaring tersebut?",
      makeOptions(validSet) {
        const v = validSet.find((s) => s.U === 4 && s.F === 2);
        return [
          [v.U, v.R, v.F], // wrong handedness
          [4, 5, 1], // 4 & 5 opp
          [v.U, v.F, v.R], // VALID -> C
          [0, 1, 4], // 0 & 1 opp
          [2, 3, 1], // 2 & 3 opp
        ];
      },
      exp: "Pada jaring-jaring tangga (tipe 2-2-2), pasangan sisi yang saling berhadapan selalu berselang-seling: (Lingkaran ↔ Silang), (Persegi ↔ Belah ketupat), dan (Titik ganda ↔ Segitiga). Opsi B, D, E melanggar aturan berhadapan, opsi A berlawanan arah putaran, sehingga jawaban tepat adalah Kubus C."
    },
    {
      // Q5: Soal "KECUALI" — 4 kubus VALID dari T-net, 1 kubus TIDAK MUNGKIN (Opsi E)!
      slugNum: 5,
      isExcept: true,
      base: { D: 0, U: 1, B: 2, F: 3, L: 4, R: 5 },
      net: [
        { col: 1, row: 0, symIdx: 2 },
        { col: 0, row: 1, symIdx: 4 },
        { col: 1, row: 1, symIdx: 0 },
        { col: 2, row: 1, symIdx: 5 },
        { col: 1, row: 2, symIdx: 3 },
        { col: 1, row: 3, symIdx: 1 },
      ],
      ansLetter: "E",
      makeOptions(validSet) {
        const v1 = validSet[0];
        const v2 = validSet.find((s) => s.U === 2 && s.F === 4);
        const v3 = validSet.find((s) => s.U === 0 && s.F === 2);
        const v4 = validSet.find((s) => s.U === 5 && s.F === 1);
        return [
          [v1.U, v1.F, v1.R],
          [v2.U, v2.F, v2.R],
          [v3.U, v3.F, v3.R],
          [v4.U, v4.F, v4.R],
          [v2.U, v2.R, v2.F], // Invalid orientation (F & R swapped)! Subtle HOTS question!
        ];
      },
      exp: "Dari kelima kubus berikut, Kubus A, B, C, dan D semuanya konsisten terhadap susunan jaring-jaring jika dilipat ke dalam membentuk kubus 3D. Kubus E tidak mungkin terbentuk karena arah posisi sisi kanan dan sisi depannya saling tertukar terbalik (berlawanan kiralitas) dibanding Kubus B."
    },
  ];

  for (const cfg of configs) {
    const validSet = getAll24States(cfg.base);
    const opts = cfg.makeOptions(validSet);
    const svg = drawNetAndCubes(cfg.net, opts);
    const fn = `mod-tiu-fig-jaring-kubus-q${cfg.slugNum}.svg`;
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-jaring-kubus",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Jaring-Jaring Kubus",
      questionText: cfg.qText || "Jika jaring-jaring salib di atas dilipat membentuk kubus utuh, manakah kubus di bawah ini yang TIDAK MUNGKIN terbentuk?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Kubus A",
      optionB: "Kubus B",
      optionC: "Kubus C",
      optionD: "Kubus D",
      optionE: "Kubus E",
      correctOption: cfg.ansLetter,
      explanation: cfg.exp
    });
  }

  return qs;
}

// ============================================================================
// 7. JARING-JARING BANGUN RUANG (5 soal)
// ============================================================================
function buildJaringRuang() {
  const qs = [];

  // Q1: Prisma Segitiga Tegak -> Pilih jaring-jaring tepat (3 persegi panjang sejajar + 2 segitiga di sisi berlawanan alas) (Answer: B)
  {
    const topTarget = `<rect x="230" y="14" width="220" height="132" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      <polygon points="300,118 355,118 327,70" fill="#eff6ff" stroke="${C_DARK}" stroke-width="2"/>
      <polygon points="327,70 390,42 418,90 355,118" fill="#dbeafe" stroke="${C_DARK}" stroke-width="2"/>
      <line x1="300" y1="118" x2="363" y2="90" stroke="${C_DARK}" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="363" y1="90" x2="390" y2="42" stroke="${C_DARK}" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="363" y1="90" x2="418" y2="90" stroke="${C_DARK}" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="340" y="138" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${C_BLUE}">Prisma Segitiga Tegak</text>`;

    const netRect = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.7"/>`;
    const optA = (cx, cy) =>
      netRect(cx - 24, cy - 18, 16, 36) + netRect(cx - 8, cy - 18, 16, 36) + netRect(cx + 8, cy - 18, 16, 36) +
      `<polygon points="${cx - 8},${cy - 18} ${cx + 8},${cy - 18} ${cx},${cy - 32}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>` +
      `<polygon points="${cx + 8},${cy - 18} ${cx + 24},${cy - 18} ${cx + 16},${cy - 32}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
    const optB = (cx, cy) =>
      netRect(cx - 24, cy - 16, 16, 32) + netRect(cx - 8, cy - 16, 16, 32) + netRect(cx + 8, cy - 16, 16, 32) +
      `<polygon points="${cx - 8},${cy - 16} ${cx + 8},${cy - 16} ${cx},${cy - 30}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>` +
      `<polygon points="${cx - 8},${cy + 16} ${cx + 8},${cy + 16} ${cx},${cy + 30}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
    const optC = (cx, cy) =>
      netRect(cx - 16, cy - 18, 16, 36) + netRect(cx, cy - 18, 16, 36) +
      `<polygon points="${cx - 16},${cy - 18} ${cx},${cy - 18} ${cx - 8},${cy - 32}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>` +
      `<polygon points="${cx - 16},${cy + 18} ${cx},${cy + 18} ${cx - 8},${cy + 32}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
    const optD = (cx, cy) =>
      netRect(cx - 32, cy - 16, 16, 32) + netRect(cx - 16, cy - 16, 16, 32) + netRect(cx, cy - 16, 16, 32) + netRect(cx + 16, cy - 16, 16, 32) +
      `<polygon points="${cx - 16},${cy - 16} ${cx},${cy - 16} ${cx - 8},${cy - 30}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>` +
      `<polygon points="${cx - 16},${cy + 16} ${cx},${cy + 16} ${cx - 8},${cy + 30}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
    const optE = (cx, cy) =>
      netRect(cx - 24, cy - 16, 16, 32) + netRect(cx - 8, cy - 16, 16, 32) + netRect(cx + 8, cy - 16, 16, 32) +
      `<polygon points="${cx - 8},${cy - 16} ${cx + 8},${cy - 16} ${cx},${cy - 30}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;

    const svg = svgWrap(680, 290, topTarget + "\n" + optionRow5([optA, optB, optC, optD, optE], 162, 114, 112, 16));
    const fn = "mod-tiu-fig-jaring-ruang-q1.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-jaring-ruang",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Jaring-Jaring Bangun Ruang",
      questionText: "Manakah di antara lima pilihan berikut yang merupakan jaring-jaring tepat untuk membentuk bangun Prisma Segitiga Tegak di atas?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Jaring A",
      optionB: "Jaring B",
      optionC: "Jaring C",
      optionD: "Jaring D",
      optionE: "Jaring E",
      correctOption: "B",
      explanation: "Prisma segitiga memiliki 3 sisi tegak berbentuk persegi panjang dan 2 sisi alas–tutup berbentuk segitiga yang terletak berseberangan (satu di sisi atas, satu di sisi bawah persegi panjang). Jaring A menaruh kedua segitiga di sisi yang sama sehingga tumpang tindih; C hanya punya 2 persegi panjang; D punya 4 persegi panjang; E kekurangan tutup. Hanya Jaring B yang benar."
    });
  }

  // Q2: Limas Segiempat -> 1 alas persegi + 4 segitiga sama kaki di keempat sisi (atau semua 4 di samping). Pilih yang tepat di antara distraktor salah (Answer: D)
  {
    const topTarget = `<rect x="230" y="14" width="220" height="132" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      <polygon points="340,34 295,108 365,116" fill="#eff6ff" stroke="${C_DARK}" stroke-width="2"/>
      <polygon points="340,34 365,116 392,90" fill="#dbeafe" stroke="${C_DARK}" stroke-width="2"/>
      <line x1="295" y1="108" x2="322" y2="82" stroke="${C_DARK}" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="322" y1="82" x2="392" y2="90" stroke="${C_DARK}" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="340" y1="34" x2="322" y2="82" stroke="${C_DARK}" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="340" y="138" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${C_BLUE}">Limas Segiempat Beraturan</text>`;

    const sq = (cx, cy) => `<rect x="${cx - 12}" y="${cy - 12}" width="24" height="24" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
    const optA = (cx, cy) => sq(cx, cy) +
      `<polygon points="${cx - 12},${cy - 12} ${cx + 12},${cy - 12} ${cx},${cy - 34}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>
       <polygon points="${cx + 12},${cy - 12} ${cx + 12},${cy + 12} ${cx + 34},${cy}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>
       <polygon points="${cx - 12},${cy + 12} ${cx + 12},${cy + 12} ${cx},${cy + 34}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>`; // Only 3 triangles!
    const optB = (cx, cy) => sq(cx, cy) +
      `<polygon points="${cx - 12},${cy - 12} ${cx + 12},${cy - 12} ${cx},${cy - 34}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>
       <polygon points="${cx + 12},${cy - 12} ${cx + 12},${cy + 12} ${cx + 34},${cy}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>
       <polygon points="${cx - 12},${cy - 12} ${cx - 12},${cy + 12} ${cx - 34},${cy}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>
       <polygon points="${cx - 12},${cy - 12} ${cx},${cy - 34} ${cx - 26},${cy - 30}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>`; // Overlapping flap, missing bottom!
    const optC = (cx, cy) => `<rect x="${cx - 18}" y="${cy - 10}" width="20" height="20" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>
      <polygon points="${cx + 2},${cy - 10} ${cx + 22},${cy - 10} ${cx + 12},${cy - 28}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>
      <polygon points="${cx + 2},${cy + 10} ${cx + 22},${cy + 10} ${cx + 12},${cy + 28}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>
      <polygon points="${cx - 18},${cy - 10} ${cx + 2},${cy - 10} ${cx - 8},${cy - 28}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>`;
    const optD = (cx, cy) => sq(cx, cy) +
      `<polygon points="${cx - 12},${cy - 12} ${cx + 12},${cy - 12} ${cx},${cy - 34}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>
       <polygon points="${cx + 12},${cy - 12} ${cx + 12},${cy + 12} ${cx + 34},${cy}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>
       <polygon points="${cx - 12},${cy + 12} ${cx + 12},${cy + 12} ${cx},${cy + 34}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>
       <polygon points="${cx - 12},${cy - 12} ${cx - 12},${cy + 12} ${cx - 34},${cy}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>`;
    const optE = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="14" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>
      <rect x="${cx - 14}" y="${cy + 14}" width="28" height="16" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.6"/>`;

    const svg = svgWrap(680, 290, topTarget + "\n" + optionRow5([optA, optB, optC, optD, optE], 162, 114, 112, 16));
    const fn = "mod-tiu-fig-jaring-ruang-q2.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-jaring-ruang",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Jaring-Jaring Bangun Ruang",
      questionText: "Pilihlah gambar yang merupakan jaring-jaring valid dari bangun Limas Segiempat Beraturan di atas!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Jaring A",
      optionB: "Jaring B",
      optionC: "Jaring C",
      optionD: "Jaring D",
      optionE: "Jaring E",
      correctOption: "D",
      explanation: "Limas segiempat tersusun atas 1 sisi alas berbentuk persegi dan 4 sisi tegak berbentuk segitiga sama kaki yang menempel pada keempat rusuk alasnya sehingga bertemu di satu titik puncak. Konfigurasi tersebut dipenuhi tepat oleh Jaring D."
    });
  }

  // Q3: Tabung Tertutup -> 1 selimut persegi panjang + 2 lingkaran sama besar di sisi panjang yang berlawanan (Answer: A)
  {
    const topTarget = `<rect x="230" y="14" width="220" height="132" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      <path d="M300,48 L300,104 A40,11 0 0,0 380,104 L380,48" fill="#eff6ff" stroke="${C_DARK}" stroke-width="2"/>
      <ellipse cx="340" cy="48" rx="40" ry="11" fill="#dbeafe" stroke="${C_DARK}" stroke-width="2"/>
      <path d="M300,104 A40,11 0 0,1 380,104" fill="none" stroke="${C_DARK}" stroke-width="1.3" stroke-dasharray="4 3"/>
      <text x="340" y="138" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${C_BLUE}">Tabung Tertutup</text>`;

    const rectBody = (cx, cy) => `<rect x="${cx - 28}" y="${cy - 14}" width="56" height="28" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.8"/>`;
    const optA = (cx, cy) => rectBody(cx, cy) +
      `<circle cx="${cx - 10}" cy="${cy - 27}" r="13" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>
       <circle cx="${cx + 10}" cy="${cy + 27}" r="13" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
    const optB = (cx, cy) => rectBody(cx, cy) +
      `<circle cx="${cx - 14}" cy="${cy - 27}" r="13" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>
       <circle cx="${cx + 14}" cy="${cy - 27}" r="13" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
    const optC = (cx, cy) => rectBody(cx, cy) +
      `<circle cx="${cx - 41}" cy="${cy}" r="13" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>
       <circle cx="${cx + 41}" cy="${cy}" r="13" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`; // attached to short ends!Wait if circumference wraps around long side or short side: Wait! Here width=56 (~2*pi*8.9 -> radius ~9), height=28 (~2*pi*4.5). Circle r=13 (diameter 26) -> clearly much larger than short edge 28 if 2*pi*13=81 > 28, whereas attached to left/right edge only covers height 28 (can't close width 56!). Still let's make C clearly have 2 circles on left/right with one smaller and mismatched, OR only 1 circle + 1 square! Even cleaner: optC = square + 2 circles same side, optD = only 1 circle, optE = 1 rectangle + 2 triangles! Zero ambiguity!
    const optC2 = (cx, cy) => rectBody(cx, cy) +
      `<circle cx="${cx}" cy="${cy - 26}" r="12" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
    const optD = (cx, cy) => `<rect x="${cx - 24}" y="${cy - 14}" width="48" height="28" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.8"/>
      <rect x="${cx - 20}" y="${cy - 34}" width="20" height="20" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>
      <rect x="${cx}" y="${cy + 14}" width="20" height="20" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
    const optE = (cx, cy) => rectBody(cx, cy) +
      `<ellipse cx="${cx}" cy="${cy - 24}" rx="18" ry="10" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>
       <polygon points="${cx - 12},${cy + 14} ${cx + 12},${cy + 14} ${cx},${cy + 34}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;

    const svg = svgWrap(680, 290, topTarget + "\n" + optionRow5([optA, optB, optC2, optD, optE], 162, 114, 112, 16));
    const fn = "mod-tiu-fig-jaring-ruang-q3.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-jaring-ruang",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Jaring-Jaring Bangun Ruang",
      questionText: "Pilih jaring-jaring yang paling tepat untuk membentuk bangun Tabung Tertutup di atas!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Jaring A",
      optionB: "Jaring B",
      optionC: "Jaring C",
      optionD: "Jaring D",
      optionE: "Jaring E",
      correctOption: "A",
      explanation: "Jaring-jaring tabung tertutup terdiri atas satu persegi panjang (selimut tabung) dan dua lingkaran kongruen yang menempel pada dua sisi berseberangan sebagai alas dan tutup. Jaring B menempelkan kedua lingkaran di sisi yang sama; C hanya memiliki satu lingkaran; D dan E bukan lingkaran kongruen. Jadi Jaring A benar."
    });
  }

  // Q4: Balok dengan panjang > lebar = tinggi (2 persegi kecil kongruen + 4 persegi panjang identik) -> (Answer: E)
  {
    const topTarget = `<rect x="230" y="14" width="220" height="132" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      <rect x="280" y="64" width="90" height="44" fill="#eff6ff" stroke="${C_DARK}" stroke-width="2"/>
      <polygon points="280,64 310,42 400,42 370,64" fill="#dbeafe" stroke="${C_DARK}" stroke-width="2"/>
      <polygon points="370,64 400,42 400,86 370,108" fill="#bfdbfe" stroke="${C_DARK}" stroke-width="2"/>
      <text x="340" y="136" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${C_BLUE}">Balok (Alas Persegi)</text>`;

    // Valid balok net: 4 long rectangles (width 36, height 12) stacked vertically, with two 12x12 squares at left & right of 2nd rect!
    const optA = (cx, cy) => `<rect x="${cx - 18}" y="${cy - 24}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy - 10}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy + 4}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 32}" y="${cy - 10}" width="14" height="14" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx + 18}" y="${cy - 10}" width="14" height="14" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.5"/>`; // Only 3 long rects!
    const optB = (cx, cy) => `<rect x="${cx - 18}" y="${cy - 28}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy - 14}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy + 14}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 32}" y="${cy - 14}" width="14" height="14" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 32}" y="${cy}" width="14" height="14" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.5"/>`; // Both squares on SAME left side!
    const optC = (cx, cy) => `<rect x="${cx - 18}" y="${cy - 28}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy - 14}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy + 14}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 32}" y="${cy - 14}" width="14" height="14" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.5"/>`; // Missing right square!
    const optD = (cx, cy) => `<rect x="${cx - 18}" y="${cy - 28}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy - 14}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy + 14}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <polygon points="${cx - 18},${cy - 14} ${cx - 18},${cy} ${cx - 32},${cy - 7}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.5"/>
      <polygon points="${cx + 18},${cy - 14} ${cx + 18},${cy} ${cx + 32},${cy - 7}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.5"/>`; // Triangle ends!
    const optE = (cx, cy) => `<rect x="${cx - 18}" y="${cy - 28}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy - 14}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 18}" y="${cy + 14}" width="36" height="14" fill="#fff" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx - 32}" y="${cy - 14}" width="14" height="14" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.5"/>
      <rect x="${cx + 18}" y="${cy}" width="14" height="14" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.5"/>`;

    const svg = svgWrap(680, 290, topTarget + "\n" + optionRow5([optA, optB, optC, optD, optE], 162, 114, 112, 16));
    const fn = "mod-tiu-fig-jaring-ruang-q4.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-jaring-ruang",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Jaring-Jaring Bangun Ruang",
      questionText: "Manakah jaring-jaring yang dapat dilipat tepat membentuk bangun Balok beralas persegi di atas?",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Jaring A",
      optionB: "Jaring B",
      optionC: "Jaring C",
      optionD: "Jaring D",
      optionE: "Jaring E",
      correctOption: "E",
      explanation: "Balok memiliki 6 sisi (4 sisi persegi panjang memanjang dan 2 sisi tutup persegi di kiri dan kanan). Jaring A hanya punya 3 sisi panjang; Jaring B menaruh kedua tutup persegi di sisi kiri yang sama sehingga bertabrakan; Jaring C kurang 1 tutup; Jaring D bertutup segitiga. Hanya Jaring E yang memenuhi seluruh syarat."
    });
  }

  // Q5: Limas Segitiga (Tetrahedron beraturan -> 4 segitiga sama sisi yang tidak menumpuk) (Answer: C)
  {
    const topTarget = `<rect x="230" y="14" width="220" height="132" rx="10" fill="#ffffff" stroke="${C_SLATE}" stroke-width="1.6"/>
      <polygon points="340,30 296,106 358,118" fill="#eff6ff" stroke="${C_DARK}" stroke-width="2"/>
      <polygon points="340,30 358,118 386,92" fill="#dbeafe" stroke="${C_DARK}" stroke-width="2"/>
      <line x1="296" y1="106" x2="386" y2="92" stroke="${C_DARK}" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="340" y="138" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${C_BLUE}">Limas Segitiga (Bidang Empat)</text>`;

    // Classic valid tetrahedron net = large triangle subdivided into 4 equilateral triangles! (C)
    const triUp = (x, y, s, fill = "#fff") => {
      const h = s * 0.866;
      return `<polygon points="${x},${y - h * 0.6} ${x - s / 2},${y + h * 0.4} ${x + s / 2},${y + h * 0.4}" fill="${fill}" stroke="${C_DARK}" stroke-width="1.6"/>`;
    };
    const triDn = (x, y, s, fill = "#dbeafe") => {
      const h = s * 0.866;
      return `<polygon points="${x - s / 2},${y - h * 0.4} ${x + s / 2},${y - h * 0.4} ${x},${y + h * 0.6}" fill="${fill}" stroke="${C_DARK}" stroke-width="1.6"/>`;
    };
    const optA = (cx, cy) => triUp(cx, cy - 12, 26) + triUp(cx - 13, cy + 10, 26) + triUp(cx + 13, cy + 10, 26); // Only 3 triangles!
    const optB = (cx, cy) => `<rect x="${cx - 12}" y="${cy - 12}" width="24" height="24" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.6"/>` +
      triUp(cx, cy - 22, 24, "#fff") + triDn(cx, cy + 22, 24, "#fff"); // Contains square!
    const optC = (cx, cy) => {
      // 4 equilateral triangles forming big triangle of side 52
      const s = 54;
      const h = s * 0.866;
      const topY = cy - h * 0.55;
      const botY = cy + h * 0.45;
      const midY = (topY + botY) / 2;
      return `<polygon points="${cx},${topY} ${cx - s / 2},${botY} ${cx + s / 2},${botY}" fill="#ffffff" stroke="${C_DARK}" stroke-width="1.8"/>
        <polygon points="${cx - s / 4},${midY} ${cx + s / 4},${midY} ${cx},${botY}" fill="#dbeafe" stroke="${C_DARK}" stroke-width="1.7"/>`;
    };
    const optD = (cx, cy) => triUp(cx - 18, cy, 24) + triUp(cx, cy, 24) + triUp(cx + 18, cy, 24) + triUp(cx, cy - 21, 24, "#dbeafe"); // 4 separate upward triangles overlapping/disconnected
    const optE = (cx, cy) => {
      const s = 44;
      return `<polygon points="${cx - 22},${cy - 22} ${cx + 22},${cy - 22} ${cx + 22},${cy + 22} ${cx - 22},${cy + 22}" fill="#fff" stroke="${C_DARK}" stroke-width="1.7"/>
        <line x1="${cx - 22}" y1="${cy - 22}" x2="${cx + 22}" y2="${cy + 22}" stroke="${C_DARK}" stroke-width="1.5"/>
        <line x1="${cx + 22}" y1="${cy - 22}" x2="${cx - 22}" y2="${cy + 22}" stroke="${C_DARK}" stroke-width="1.5"/>`; // Square divided into 4 right triangles sharing center vertex -> 4 sides meet in flat square, folds flat into square pyramid without base!
    };

    const svg = svgWrap(680, 290, topTarget + "\n" + optionRow5([optA, optB, optC, optD, optE], 162, 114, 112, 16));
    const fn = "mod-tiu-fig-jaring-ruang-q5.svg";
    fs.writeFileSync(path.join(OUT_DIR, fn), svg, "utf8");
    qs.push({
      moduleSlug: "tiu-fig-jaring-ruang",
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Jaring-Jaring Bangun Ruang",
      questionText: "Tentukan jaring-jaring yang tepat membentuk bangun ruang Limas Segitiga Beraturan (bidang empat) di atas!",
      imageUrl: `/soal-images/figural/${fn}`,
      optionA: "Jaring A",
      optionB: "Jaring B",
      optionC: "Jaring C",
      optionD: "Jaring D",
      optionE: "Jaring E",
      correctOption: "C",
      explanation: "Limas segitiga beraturan dibentuk oleh 4 segitiga sama sisi yang berangkai pada tiga rusuk alas tengahnya (Jaring C membentuk 1 segitiga alas biru di tengah dikelilingi 3 segitiga sisi tegak yang bertemu rapat di satu titik puncak). Jaring A hanya punya 3 sisi, B memakai persegi, D tidak bertumpu pada rusuk sisi sama sisi, sedangkan E berupa persegi terbagi empat yang berpusat pada satu titik datar."
    });
  }

  return qs;
}

const allFigural = [
  ...buildKlasifikasi(),
  ...buildSeri(),
  ...buildAnalogi(),
  ...buildIrama(),
  ...buildGeometriVisual(),
  ...buildJaringKubus(),
  ...buildJaringRuang(),
];

fs.writeFileSync(OUT_JSON, JSON.stringify(allFigural, null, 2) + "\n", "utf8");
console.log(`Generated ${allFigural.length} Figural SVG files + ${OUT_JSON}`);
