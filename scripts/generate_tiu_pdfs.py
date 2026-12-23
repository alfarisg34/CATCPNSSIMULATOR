# -*- coding: utf-8 -*-
"""Generator 32 PDF TIU Modern (Bab 1-5 Level 1 & Level 2) via Playwright + PyMuPDF."""

import json
import os
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import fitz  # PyMuPDF

sys.path.insert(0, str(Path(__file__).resolve().parent))
from tiu_svg_illustrations import (
    editorial_banner_svg,
    tiu_master_overview_svg,
    numeric_geometry_cheat_svg,
    jarak_kecepatan_svg,
    figural_cube_nets_svg,
    figural_matrix_sample_svg,
    figural_seri_sample_svg,
)
from tiu_data_verbal_logis import VERBAL_LOGIS_MODULES
from tiu_data_numerikal_analitis import NUMERIKAL_ANALITIS_MODULES
from tiu_data_figural import FIGURAL_MODULES

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "materi-pdfs"
PDF_MAP_PATH = ROOT / "src" / "lib" / "materi-pdfs.json"
STATS_PATH = ROOT / "src" / "lib" / "materi-pdf-stats.json"

BASE_CSS = """
@page {
  size: A4;
  margin: 12mm 13mm 16mm 13mm;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', 'Inter', Arial, sans-serif;
  color: #0f172a;
  font-size: 9.7pt;
  line-height: 1.5;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.hero {
  border-radius: 12px;
  overflow: hidden;
  border: 1.5px solid #cbd5e1;
  margin-bottom: 12px;
  background: #ffffff;
}
.hero-top {
  padding: 13px 16px 11px 16px;
  color: #ffffff;
}
.badge {
  display: inline-block;
  font-size: 7.8pt;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  background: rgba(255, 255, 255, 0.2);
  padding: 3px 9px;
  border-radius: 999px;
  margin-bottom: 6px;
}
h1 {
  margin: 0 0 4px 0;
  font-size: 16.5pt;
  font-weight: 800;
  line-height: 1.2;
}
.subtitle {
  margin: 0;
  font-size: 9.1pt;
  opacity: 0.94;
  line-height: 1.38;
}
.hero-banner {
  border-top: 1px solid #e2e8f0;
  background: #f8fafc;
}
.hero-banner svg {
  display: block;
  width: 100%;
  height: auto;
}
.card {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 11px 14px;
  margin-bottom: 11px;
  background: #ffffff;
}
.intro-card {
  border-left: 4px solid var(--accent);
  background: var(--accent-soft);
}
h2.sec-title {
  margin: 12px 0 7px 0;
  font-size: 11.4pt;
  font-weight: 800;
  color: var(--accent);
  border-bottom: 1.5px solid #e2e8f0;
  padding-bottom: 4px;
  break-after: avoid;
  page-break-after: avoid;
}
.svg-wrap {
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  overflow: hidden;
  margin: 8px 0 11px 0;
  background: #f8fafc;
}
.svg-wrap svg {
  display: block;
  width: 100%;
  height: auto;
}
.grid-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 10px;
}
.mini-card {
  border: 1px solid #e2e8f0;
  border-left: 3.5px solid var(--accent);
  border-radius: 8px;
  padding: 8px 10px;
  background: #ffffff;
  break-inside: avoid;
}
.mini-card h3 {
  margin: 0 0 3px 0;
  font-size: 9.4pt;
  font-weight: 700;
  color: #0f172a;
}
.mini-card p {
  margin: 0;
  font-size: 8.8pt;
  color: #334155;
  line-height: 1.42;
}
table.data-table {
  width: 100%;
  border-collapse: collapse;
  margin: 6px 0 11px 0;
  font-size: 8.7pt;
}
table.data-table th {
  background: var(--accent);
  color: #ffffff;
  text-align: left;
  padding: 6.5px 8px;
  font-weight: 700;
}
table.data-table td {
  border: 1px solid #cbd5e1;
  padding: 6px 8px;
  vertical-align: top;
  color: #1e293b;
  line-height: 1.38;
}
table.data-table tr:nth-child(even) td {
  background: #f8fafc;
}
table.data-table tr {
  break-inside: avoid;
}
.traps-box {
  border: 1px solid #fecaca;
  border-left: 4px solid #dc2626;
  background: #fef2f2;
  border-radius: 9px;
  padding: 9px 13px;
  margin: 9px 0 11px 0;
  break-inside: avoid;
}
.traps-box h3 {
  margin: 0 0 5px 0;
  font-size: 9.8pt;
  font-weight: 800;
  color: #991b1b;
}
.traps-box ul {
  margin: 0;
  padding-left: 16px;
}
.traps-box li {
  font-size: 8.9pt;
  color: #7f1d1d;
  margin-bottom: 3px;
}
.case-card {
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 10px 13px;
  margin-bottom: 10px;
  background: #ffffff;
  break-inside: avoid;
}
.case-title {
  font-size: 9.9pt;
  font-weight: 800;
  color: var(--accent);
  margin: 0 0 5px 0;
}
.case-soal {
  background: #f8fafc;
  border-left: 3px solid #64748b;
  padding: 6px 9px;
  border-radius: 4px;
  font-size: 9pt;
  color: #0f172a;
  margin-bottom: 6px;
}
.case-steps {
  margin: 0 0 6px 0;
  padding-left: 15px;
  font-size: 8.9pt;
  color: #1e293b;
}
.case-steps li {
  margin-bottom: 2.5px;
}
.case-ans {
  display: inline-block;
  background: #ecfdf5;
  border: 1px solid #6ee7b7;
  color: #065f46;
  font-weight: 700;
  font-size: 8.8pt;
  padding: 4px 10px;
  border-radius: 6px;
}
.avoid-break {
  break-inside: avoid;
}
"""


def get_diagram_html(m: dict) -> str:
    parts = []
    dk = m.get("diagram_key")
    if dk in ("verbal", "numerikal", "logis", "analitis", "figural"):
        parts.append(tiu_master_overview_svg(dk))
    elif dk == "geometri":
        parts.append(numeric_geometry_cheat_svg())
    elif dk == "jarak":
        parts.append(jarak_kecepatan_svg())
    elif dk == "kubus":
        parts.append(figural_cube_nets_svg())
    elif dk == "matriks":
        parts.append(figural_matrix_sample_svg())
    elif dk == "seri":
        parts.append(figural_seri_sample_svg())
    if m.get("custom_svg"):
        parts.append(m["custom_svg"])
    return "\n".join(parts)


def clean_md_code(s: str) -> str:
    return re.sub(r"`([^`]+)`", r"<strong>\1</strong>", s)


def build_html(m: dict) -> str:
    banner_svg = editorial_banner_svg(m["theme"])
    diag_html = get_diagram_html(m)

    sections_html = ""
    for sec_title, items in m.get("sections", []):
        cards = "".join(
            f'<div class="mini-card"><h3>{clean_md_code(title)}</h3><p>{clean_md_code(desc)}</p></div>'
            for title, desc in items
        )
        sections_html += f'<h2 class="sec-title">{clean_md_code(sec_title)}</h2><div class="grid-cards">{cards}</div>'

    table_html = ""
    if m.get("table_rows"):
        t_title = clean_md_code(m.get("table_title", "Tabel Ringkasan Konsep & Rumus"))
        ths = "".join(f"<th>{clean_md_code(h)}</th>" for h in m["table_headers"])
        trs = "".join(
            "<tr>" + "".join(f"<td>{clean_md_code(cell)}</td>" for cell in row) + "</tr>"
            for row in m["table_rows"]
        )
        table_html = (
            f'<div class="avoid-break"><h2 class="sec-title">{t_title}</h2>'
            f'<table class="data-table"><thead><tr>{ths}</tr></thead><tbody>{trs}</tbody></table></div>'
        )

    traps_html = ""
    if m.get("traps"):
        lis = "".join(f"<li>{clean_md_code(t)}</li>" for t in m["traps"])
        traps_html = (
            '<div class="traps-box">'
            "<h3>⚠ Jebakan Klasik BKN &amp; Cara Menghindarinya</h3>"
            f"<ul>{lis}</ul>"
            "</div>"
        )

    cases_html = ""
    if m.get("cases"):
        case_blocks = []
        for c in m["cases"]:
            steps_li = "".join(
                f"<li>{clean_md_code(re.sub(r'^\d+\.\s*', '', s).lstrip())}</li>"
                for s in c["langkah"]
            )
            case_blocks.append(
                f"""
<div class="case-card">
  <div class="case-title">{clean_md_code(c['judul'])}</div>
  <div class="case-soal"><strong>Soal:</strong> {clean_md_code(c['soal'])}</div>
  <ol class="case-steps">{steps_li}</ol>
  <div class="case-ans">Jawaban Tepat: {clean_md_code(c['jawaban'])}</div>
</div>"""
            )
        first_bundle = (
            '<div class="avoid-break">'
            '<h2 class="sec-title">Studi Kasus &amp; Pembahasan HOTS SKD 2026</h2>'
            + case_blocks[0]
            + "</div>"
        )
        cases_html = first_bundle + "\n".join(case_blocks[1:])

    return f"""<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<style>
:root {{
  --accent: {m['accent']};
  --accent-soft: {m['accent_soft']};
}}
{BASE_CSS}
</style>
</head>
<body>
  <div class="hero">
    <div class="hero-top" style="background: linear-gradient(125deg, {m['accent']}, #0f172a 140%);">
      <div class="badge">{m['badge']}</div>
      <h1>{m['title']}</h1>
      <p class="subtitle">{m['subtitle']}</p>
    </div>
    <div class="hero-banner">{banner_svg}</div>
  </div>

  <div class="card intro-card avoid-break">
    {clean_md_code(m['intro'])}
  </div>

  {diag_html}
  {sections_html}
  {table_html}
  {traps_html}
  {cases_html}
</body>
</html>"""


def stamp_footer(pdf_path: Path, title: str) -> int:
    doc = fitz.open(str(pdf_path))
    total = len(doc)
    tmp_path = pdf_path.with_suffix(".tmp.pdf")
    for idx, page in enumerate(doc):
        r = page.rect
        y_line = r.height - 28
        y_text = r.height - 16
        page.draw_line((36, y_line), (r.width - 36, y_line), color=(0.82, 0.85, 0.90), width=0.6)
        page.insert_text(
            (36, y_text),
            f"Modul Resmi CAT CPNS 2026 — Seri Pendalaman TIU | {title}",
            fontsize=7.6,
            color=(0.39, 0.45, 0.55),
        )
        right_label = f"Halaman {idx + 1} dari {total}"
        page.insert_text(
            (r.width - 108, y_text),
            right_label,
            fontsize=7.8,
            color=(0.15, 0.25, 0.45),
        )
    doc.save(str(tmp_path), garbage=4, deflate=True)
    doc.close()
    os.replace(str(tmp_path), str(pdf_path))
    return total


def main():
    all_mods = VERBAL_LOGIS_MODULES + NUMERIKAL_ANALITIS_MODULES + FIGURAL_MODULES
    replaced_slugs = {m["slug"] for m in all_mods}

    pdfs_map = json.loads(PDF_MAP_PATH.read_text(encoding="utf-8"))
    stats_map = json.loads(STATS_PATH.read_text(encoding="utf-8"))

    # Remove old split/obsolete TIU PDFs for slugs being replaced
    deleted_files = []
    for slug in replaced_slugs:
        for old_url in pdfs_map.get(slug, []):
            old_name = old_url.replace("/materi-pdfs/", "")
            old_file = OUT_DIR / old_name
            if old_file.exists() and old_name != f"{slug}.pdf":
                old_file.unlink()
                deleted_files.append(old_name)

    results = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        for m in all_mods:
            slug = m["slug"]
            out_file = OUT_DIR / f"{slug}.pdf"
            html = build_html(m)
            page.set_content(html, wait_until="load")
            page.pdf(
                path=str(out_file),
                format="A4",
                print_background=True,
                margin={"top": "12mm", "right": "13mm", "bottom": "16mm", "left": "13mm"},
            )
            pages = stamp_footer(out_file, m["title"][:55])
            size_kb = round(out_file.stat().st_size / 1024, 1)
            pdfs_map[slug] = [f"/materi-pdfs/{slug}.pdf"]
            stats_map[slug] = {"sources": 1, "pages": pages}
            results.append((slug, pages, size_kb))
            print(f"[OK] {slug}.pdf -> {pages} hal ({size_kb} KB)")
        browser.close()

    PDF_MAP_PATH.write_text(json.dumps(pdfs_map, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    STATS_PATH.write_text(json.dumps(stats_map, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\nSelesai! Generated: {len(results)} PDF, Deleted obsolete splits: {len(deleted_files)}")


if __name__ == "__main__":
    main()
