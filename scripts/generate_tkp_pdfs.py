# -*- coding: utf-8 -*-
"""Generator 20 modul PDF TKP baru (Level 1, Level 2, dan 16 Level 3) dengan Playwright + PyMuPDF."""

import base64
import html
import json
import os
from pathlib import Path

import pymupdf
from playwright.sync_api import sync_playwright

from tkp_data_part1 import LEVEL3_ASPECTS_PART1
from tkp_data_part2 import LEVEL3_ASPECTS_PART2

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "materi-pdfs"
ARTIFACT_DIR = Path(
    r"C:\Users\PC\.gemini\antigravity\brain\bd533ff6-3dfb-4a85-90c8-166a048e1ec4"
)

IMAGE_FILES = {
    "pelayanan": ARTIFACT_DIR / "tkp_asn_pelayanan_1798010448039.jpg",
    "strategi": ARTIFACT_DIR / "tkp_hots_strategi_1798010443727.jpg",
    "tik": ARTIFACT_DIR / "tkp_tik_kolaborasi_1798010440465.jpg",
    "kebinekaan": ARTIFACT_DIR / "tkp_kebinekaan_moderasi_1798010438656.jpg",
}


def load_images_b64() -> dict[str, str]:
    loaded = {}
    for key, path in IMAGE_FILES.items():
        if not path.exists():
            raise FileNotFoundError(f"Ilustrasi tidak ditemukan: {path}")
        raw = path.read_bytes()
        loaded[key] = f"data:image/jpeg;base64,{base64.b64encode(raw).decode('ascii')}"
    return loaded


def esc(text: str) -> str:
    return html.escape(str(text), quote=True)


BASE_CSS = """
@page {
  size: A4;
  margin: 13mm 13mm 15mm 13mm;
}
* { box-sizing: border-box; }
body {
  font-family: "Segoe UI", "Inter", system-ui, -apple-system, sans-serif;
  color: #0f172a;
  font-size: 10.2pt;
  line-height: 1.54;
  margin: 0;
  padding: 0;
}
h1, h2, h3, h4 { margin: 0; font-weight: 700; color: #0f172a; }
p { margin: 0 0 8px 0; }
.avoid-break { break-inside: avoid; page-break-inside: avoid; }
.page-break { break-before: page; page-break-before: always; }

.hero-card {
  border-radius: 14px;
  padding: 18px 20px;
  color: #ffffff;
  margin-bottom: 14px;
  position: relative;
  overflow: hidden;
}
.hero-badge {
  display: inline-block;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 8.2pt;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  margin-bottom: 8px;
}
.hero-title {
  font-size: 19pt;
  font-weight: 800;
  line-height: 1.2;
  color: #ffffff;
  margin-bottom: 6px;
}
.hero-sub {
  font-size: 9.6pt;
  color: rgba(255, 255, 255, 0.92);
  margin: 0;
}
.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.meta-pill {
  background: rgba(15, 23, 42, 0.28);
  border-radius: 6px;
  padding: 3px 9px;
  font-size: 8.2pt;
  font-weight: 600;
  color: #f8fafc;
}

.banner-img-wrap {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  margin-bottom: 14px;
}
.banner-img-wrap img {
  display: block;
  width: 100%;
  height: 185px;
  object-fit: cover;
  object-position: center 18%;
}
.banner-caption {
  padding: 5px 12px;
  font-size: 8pt;
  color: #475569;
  background: #f1f5f9;
  border-top: 1px solid #e2e8f0;
  font-weight: 600;
}

.section-title {
  font-size: 12pt;
  font-weight: 800;
  color: #1e3a8a;
  border-left: 4px solid var(--accent, #1e40af);
  padding-left: 10px;
  margin: 14px 0 8px 0;
}
.card {
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 11px 13px;
  background: #ffffff;
  margin-bottom: 10px;
}
.card-soft {
  border: 1px solid #bfdbfe;
  border-radius: 10px;
  padding: 11px 13px;
  background: var(--accent-soft, #eff6ff);
  margin-bottom: 10px;
}
.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 10px;
}
.grid-3 {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 9px;
  margin-bottom: 10px;
}
.ind-card {
  border: 1px solid #e2e8f0;
  border-radius: 9px;
  padding: 9px 11px;
  background: #f8fafc;
}
.ind-title {
  font-size: 9.4pt;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 3px;
}
.ind-desc {
  font-size: 8.9pt;
  color: #334155;
  margin: 0;
}

.trap-box {
  border: 1px solid #fecaca;
  background: #fef2f2;
  border-radius: 10px;
  padding: 10px 13px;
  margin-bottom: 12px;
}
.trap-box h4 {
  font-size: 9.6pt;
  color: #991b1b;
  margin-bottom: 5px;
}
.trap-box ul {
  margin: 0;
  padding-left: 18px;
  font-size: 9pt;
  color: #7f1d1d;
}
.trap-box li { margin-bottom: 3px; }

table.clean {
  width: 100%;
  border-collapse: collapse;
  font-size: 8.8pt;
  margin-bottom: 10px;
}
table.clean th {
  background: #1e3a8a;
  color: #ffffff;
  text-align: left;
  padding: 6px 8px;
  font-weight: 700;
}
table.clean td {
  border-bottom: 1px solid #e2e8f0;
  padding: 6px 8px;
  vertical-align: top;
}
table.clean tr:nth-child(even) td { background: #f8fafc; }

.case-box {
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  overflow: hidden;
  margin-bottom: 8px;
}
.case-head {
  background: #0f172a;
  color: #ffffff;
  padding: 5px 11px;
  font-size: 9pt;
  font-weight: 700;
}
.case-body {
  padding: 8px 10px;
  background: #ffffff;
}
.case-soal {
  font-size: 8.8pt;
  font-weight: 600;
  color: #1e293b;
  background: #f8fafc;
  border-left: 3px solid var(--accent, #1e40af);
  padding: 5px 9px;
  border-radius: 4px;
  margin-bottom: 6px;
}
.opt-row {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 7px;
  padding: 4px 6px;
  border-radius: 5px;
  margin-bottom: 3px;
  font-size: 8.2pt;
  line-height: 1.38;
  border: 1px solid #e2e8f0;
}
.opt-row.s5 { background: #ecfdf5; border-color: #86efac; }
.opt-row.s4 { background: #eff6ff; border-color: #bfdbfe; }
.opt-row.s1 { background: #fef2f2; border-color: #fecaca; }
.score-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  font-weight: 800;
  font-size: 7.7pt;
  padding: 2px 4px;
  height: 20px;
  color: #ffffff;
}
.sb-5 { background: #059669; }
.sb-4 { background: #2563eb; }
.sb-3 { background: #64748b; }
.sb-2 { background: #d97706; }
.sb-1 { background: #dc2626; }
.opt-reason {
  font-size: 7.7pt;
  color: #475569;
  margin-top: 1px;
}
.spectrum-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 7px;
  margin-top: 6px;
}
.spec-card {
  border-radius: 8px;
  padding: 7px 8px;
  border: 1.2px solid #cbd5e1;
}
.spec-title {
  font-size: 8.2pt;
  font-weight: 800;
  color: #0f172a;
  margin: 4px 0 2px 0;
  line-height: 1.25;
}
.spec-desc {
  font-size: 7.5pt;
  color: #334155;
  line-height: 1.32;
  margin: 0;
}
.svg-wrap {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 8px 10px;
  background: #ffffff;
  margin-bottom: 10px;
}
.svg-caption {
  font-size: 8pt;
  color: #64748b;
  text-align: center;
  margin-top: 4px;
  font-weight: 600;
}
"""


def wrap_doc(title: str, body_html: str, accent: str = "#1e3a8a", accent_soft: str = "#eff6ff") -> str:
    return f"""<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8" />
<title>{esc(title)}</title>
<style>
:root {{
  --accent: {accent};
  --accent-soft: {accent_soft};
}}
{BASE_CSS}
</style>
</head>
<body>
{body_html}
</body>
</html>"""


def svg_6_pilar_to_16_aspek() -> str:
    return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 295" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect x="0" y="0" width="760" height="295" rx="8" fill="#f8fafc"/>
  <text x="380" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">ARSITEKTUR TKP: 6 PILAR KEPMENPANRB NO. 674/2026 → 16 ASPEK KURIKULUM &amp; BERAKHLAK</text>

  <!-- 6 Pilar Boxes -->
  <g font-size="9.5" font-weight="700" fill="#ffffff">
    <rect x="14" y="38" width="114" height="58" rx="7" fill="#0f766e"/>
    <text x="71" y="57" text-anchor="middle">1. Pelayanan</text>
    <text x="71" y="70" text-anchor="middle">Publik</text>
    <text x="71" y="86" text-anchor="middle" font-size="7.8" fill="#ccfbf1">Berorientasi Pelayanan</text>

    <rect x="137" y="38" width="114" height="58" rx="7" fill="#2563eb"/>
    <text x="194" y="57" text-anchor="middle">2. Jejaring</text>
    <text x="194" y="70" text-anchor="middle">Kerja</text>
    <text x="194" y="86" text-anchor="middle" font-size="7.8" fill="#dbeafe">Kolaboratif</text>

    <rect x="260" y="38" width="114" height="58" rx="7" fill="#059669"/>
    <text x="317" y="57" text-anchor="middle">3. Sosial</text>
    <text x="317" y="70" text-anchor="middle">Budaya</text>
    <text x="317" y="86" text-anchor="middle" font-size="7.8" fill="#d1fae5">Harmonis</text>

    <rect x="383" y="38" width="114" height="58" rx="7" fill="#0284c7"/>
    <text x="440" y="57" text-anchor="middle">4. Adaptasi</text>
    <text x="440" y="70" text-anchor="middle">TIK (SPBE)</text>
    <text x="440" y="86" text-anchor="middle" font-size="7.8" fill="#e0f2fe">Adaptif &amp; Kompeten</text>

    <rect x="506" y="38" width="114" height="58" rx="7" fill="#1e40af"/>
    <text x="563" y="57" text-anchor="middle">5. Profesio-</text>
    <text x="563" y="70" text-anchor="middle">nalisme</text>
    <text x="563" y="86" text-anchor="middle" font-size="7.8" fill="#dbeafe">Akuntabel &amp; Kompeten</text>

    <rect x="629" y="38" width="117" height="58" rx="7" fill="#991b1b"/>
    <text x="687" y="57" text-anchor="middle">6. Anti</text>
    <text x="687" y="70" text-anchor="middle">Radikalisme</text>
    <text x="687" y="86" text-anchor="middle" font-size="7.8" fill="#fee2e2">Loyal &amp; Harmonis</text>
  </g>

  <!-- Connecting lines -->
  <g stroke="#94a3b8" stroke-width="1.5">
    <line x1="71" y1="96" x2="71" y2="118"/>
    <line x1="194" y1="96" x2="194" y2="118"/>
    <line x1="317" y1="96" x2="317" y2="118"/>
    <line x1="440" y1="96" x2="440" y2="118"/>
    <line x1="563" y1="96" x2="563" y2="118"/>
    <line x1="687" y1="96" x2="687" y2="118"/>
  </g>

  <!-- Sub-aspek cards below -->
  <g font-size="8.2" fill="#1e293b">
    <rect x="14" y="118" width="114" height="162" rx="7" fill="#ffffff" stroke="#5eead4"/>
    <text x="22" y="136" font-weight="700" fill="#0f766e">Cakupan Modul:</text>
    <text x="22" y="153">• Pelayanan Publik</text>
    <text x="22" y="169">• Orientasi pada</text>
    <text x="28" y="180">Pelayanan &amp;</text>
    <text x="28" y="191">Orang Lain</text>
    <text x="22" y="213" font-size="7.5" fill="#475569">Fokus: Cepat, ramah,</text>
    <text x="22" y="224" font-size="7.5" fill="#475569">taat SOP, tanpa pungli,</text>
    <text x="22" y="235" font-size="7.5" fill="#475569">pro-kelompok rentan.</text>

    <rect x="137" y="118" width="114" height="162" rx="7" fill="#ffffff" stroke="#93c5fd"/>
    <text x="145" y="136" font-weight="700" fill="#2563eb">Cakupan Modul:</text>
    <text x="145" y="153">• Jejaring Kerja</text>
    <text x="145" y="169">• Kerja Sama Tim</text>
    <text x="145" y="185">• Menggerakkan &amp;</text>
    <text x="151" y="196">Mengoordinir</text>
    <text x="145" y="218" font-size="7.5" fill="#475569">Fokus: Sinergi lintas</text>
    <text x="145" y="229" font-size="7.5" fill="#475569">sektor, coaching tim,</text>
    <text x="145" y="240" font-size="7.5" fill="#475569">no ego sektoral.</text>

    <rect x="260" y="118" width="114" height="162" rx="7" fill="#ffffff" stroke="#6ee7b7"/>
    <text x="268" y="136" font-weight="700" fill="#059669">Cakupan Modul:</text>
    <text x="268" y="153">• Sosial Budaya</text>
    <text x="268" y="169">• Kemampuan</text>
    <text x="274" y="180">Beradaptasi</text>
    <text x="268" y="205" font-size="7.5" fill="#475569">Fokus: Toleransi suku,</text>
    <text x="268" y="216" font-size="7.5" fill="#475569">agama, bahasa; luwes</text>
    <text x="268" y="227" font-size="7.5" fill="#475569">di lingkungan baru.</text>

    <rect x="383" y="118" width="114" height="162" rx="7" fill="#ffffff" stroke="#7dd3fc"/>
    <text x="391" y="136" font-weight="700" fill="#0284c7">Cakupan Modul:</text>
    <text x="391" y="153">• Adaptasi TIK</text>
    <text x="391" y="169">• Kreativitas &amp;</text>
    <text x="397" y="180">Inovasi</text>
    <text x="391" y="196">• Belajar Berke-</text>
    <text x="397" y="207">lanjutan</text>
    <text x="391" y="227" font-size="7.5" fill="#475569">Fokus: SPBE, siber</text>
    <text x="391" y="238" font-size="7.5" fill="#475569">aman, otomasi kerja.</text>

    <rect x="506" y="118" width="114" height="162" rx="7" fill="#ffffff" stroke="#93c5fd"/>
    <text x="514" y="136" font-weight="700" fill="#1e40af">Cakupan Modul:</text>
    <text x="514" y="153">• Profesionalisme</text>
    <text x="514" y="169">• Integritas Diri</text>
    <text x="514" y="185">• Semangat Berprestasi</text>
    <text x="514" y="201">• Kendali Diri</text>
    <text x="514" y="217">• Mandiri &amp; Tuntas</text>
    <text x="514" y="237" font-size="7.5" fill="#475569">Fokus: Mutu, anti suap,</text>
    <text x="514" y="248" font-size="7.5" fill="#475569">tenang, akuntabel.</text>

    <rect x="629" y="118" width="117" height="162" rx="7" fill="#ffffff" stroke="#fca5a5"/>
    <text x="637" y="136" font-weight="700" fill="#991b1b">Cakupan Modul:</text>
    <text x="637" y="153">• Anti Radikalisme</text>
    <text x="637" y="176" font-size="7.5" fill="#475569">Fokus: Moderasi, tolak</text>
    <text x="637" y="187" font-size="7.5" fill="#475569">kekerasan &amp; paksaan</text>
    <text x="637" y="198" font-size="7.5" fill="#475569">keyakinan, setia NKRI</text>
    <text x="637" y="209" font-size="7.5" fill="#475569">&amp; lapor prosedural.</text>
    <rect x="637" y="226" width="101" height="22" rx="4" fill="#fef2f2"/>
    <text x="687" y="240" text-anchor="middle" font-size="7.6" font-weight="700" fill="#991b1b">WAJIB KISI-KISI 2026</text>
  </g>
</svg>
<div class="svg-caption">Diagram 1 — Pemetaan 6 Pilar Resmi TKP KepmenPANRB No. 674/2026 ke 16 Aspek Modul &amp; Core Values BerAKHLAK.</div>
</div>
"""


def svg_tkp_scoring_and_pg() -> str:
    return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect x="0" y="0" width="760" height="205" rx="8" fill="#f8fafc"/>
  <text x="380" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">BOBOT PENILAIAN &amp; AMBANG BATAS TKP (KEPMENPANRB NO. 674 TAHUN 2026)</text>

  <!-- Left box: SKD proportion -->
  <rect x="14" y="34" width="235" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="131" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Porsi TKP dalam SKD (110 Soal)</text>
  <rect x="28" y="68" width="56" height="22" rx="4" fill="#dc2626"/><text x="56" y="83" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">TWK 30</text>
  <rect x="86" y="68" width="66" height="22" rx="4" fill="#2563eb"/><text x="119" y="83" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">TIU 35</text>
  <rect x="154" y="68" width="82" height="22" rx="4" fill="#059669"/><text x="195" y="83" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">TKP 45 (41%)</text>
  <text x="28" y="109" font-size="8.3" fill="#334155">• Skala per soal: <tspan font-weight="700" fill="#059669">1 s.d. 5</tspan> (Kosong = 0)</text>
  <text x="28" y="125" font-size="8.3" fill="#334155">• Skor Maksimal: <tspan font-weight="700">45 × 5 = 225</tspan></text>
  <text x="28" y="141" font-size="8.3" fill="#334155">• Target Waktu: <tspan font-weight="700">30 Menit (~40 dtk/soal)</tspan></text>
  <text x="28" y="157" font-size="8.3" fill="#991b1b" font-weight="700">• Aturan Emas: JANGAN KOSONGKAN!</text>
  <text x="28" y="172" font-size="8" fill="#475569">Jika nilai SKD sama, <tspan font-weight="700">TKP adalah tie-breaker #1</tspan>.</text>

  <!-- Middle box: Scale 1-5 -->
  <rect x="261" y="34" width="238" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="380" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Distribusi Nilai Opsi (Tidak Ada Salah Mutlak)</text>
  <rect x="275" y="66" width="210" height="20" rx="4" fill="#ecfdf5" stroke="#86efac"/>
  <text x="283" y="80" font-size="8.2" font-weight="800" fill="#059669">Skor 5</text><text x="330" y="80" font-size="8" fill="#065f46">Proaktif, tuntas, sesuai SOP, berdampak luas</text>
  <rect x="275" y="90" width="210" height="20" rx="4" fill="#eff6ff" stroke="#bfdbfe"/>
  <text x="283" y="104" font-size="8.2" font-weight="800" fill="#2563eb">Skor 4</text><text x="330" y="104" font-size="8" fill="#1e40af">Baik, niat tepat namun kurang tuntas/lambat</text>
  <rect x="275" y="114" width="210" height="20" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="283" y="128" font-size="8.2" font-weight="800" fill="#475569">Skor 3</text><text x="330" y="128" font-size="8" fill="#334155">Normatif pasif, menunggu arahan/rekan</text>
  <rect x="275" y="138" width="210" height="20" rx="4" fill="#fffbeb" stroke="#fde68a"/>
  <text x="283" y="152" font-size="8.2" font-weight="800" fill="#b45309">Skor 2</text><text x="330" y="152" font-size="8" fill="#92400e">Defensif, melempar tugas, kurang empati</text>
  <rect x="275" y="162" width="210" height="20" rx="4" fill="#fef2f2" stroke="#fecaca"/>
  <text x="283" y="176" font-size="8.2" font-weight="800" fill="#dc2626">Skor 1</text><text x="330" y="176" font-size="8" fill="#991b1b">Apatis, melanggar aturan, reaktif emosi</text>

  <!-- Right box: Passing Grades -->
  <rect x="511" y="34" width="235" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="628" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Passing Grade per Jalur (2026)</text>
  <rect x="524" y="66" width="209" height="32" rx="5" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="533" y="80" font-size="8.5" font-weight="800" fill="#065f46">Kebutuhan Umum: TKP ≥ 166</text>
  <text x="533" y="92" font-size="7.6" fill="#047857">(Rata-rata minimal 3,69/soal · TWK 65, TIU 80)</text>
  <rect x="524" y="104" width="209" height="26" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="533" y="121" font-size="8.1" font-weight="700" fill="#1e40af">Cum Laude / Diaspora: Total ≥ 311 (TIU ≥ 85)</text>
  <rect x="524" y="135" width="209" height="26" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="533" y="152" font-size="8.1" font-weight="700" fill="#334155">Disabilitas / Papua: Total ≥ 286 (TIU ≥ 60)</text>
  <text x="524" y="177" font-size="7.7" fill="#0f766e" font-weight="700">Target Aman Lolos SKD: TKP ≥ 185–205 (≥ 4,1/soal)</text>
</svg>
<div class="svg-caption">Diagram 2 — Bobot Penilaian Skala 1–5, Ambang Batas Resmi, dan Peran Strategis TKP dalam Kelulusan SKD.</div>
</div>
"""


def svg_bloom_and_4step() -> str:
    return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 225" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect x="0" y="0" width="760" height="225" rx="8" fill="#f8fafc"/>
  <!-- Left: Bloom's Revised Taxonomy (Anderson & Krathwohl, 2001) - typo fixed -->
  <text x="175" y="21" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">TAKSONOMI BLOOM REVISI (ANDERSON &amp; KRATHWOHL)</text>
  <polygon points="30,40 320,40 278,88 72,88" fill="#0f766e"/>
  <text x="175" y="61" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">HOTS — Higher Order Thinking Skills</text>
  <text x="175" y="77" text-anchor="middle" font-size="8.3" fill="#ccfbf1">C4 Menganalisis · C5 Mengevaluasi · C6 Mencipta Solusi</text>

  <polygon points="75,92 275,92 246,126 104,126" fill="#2563eb"/>
  <text x="175" y="113" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">C3 Mengaplikasikan</text>

  <polygon points="107,130 243,130 214,162 136,162" fill="#64748b"/>
  <text x="175" y="150" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fff">C2 Memahami</text>

  <polygon points="139,166 211,166 175,198" fill="#94a3b8"/>
  <text x="175" y="183" text-anchor="middle" font-size="7.8" font-weight="700" fill="#fff">C1 Ingat</text>
  <text x="175" y="212" text-anchor="middle" font-size="7.8" fill="#475569">LOTS (C1–C3) → Hafalan | HOTS TKP (C4–C6) → Dilema Kontekstual ASN</text>

  <!-- Divider -->
  <line x1="342" y1="22" x2="342" y2="210" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>

  <!-- Right: 4-Step Decision Framework -->
  <text x="551" y="21" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">KERANGKA 4-LANGKAH BEDAH SOAL HOTS TKP</text>

  <rect x="360" y="36" width="382" height="37" rx="7" fill="#ffffff" stroke="#93c5fd"/>
  <circle cx="380" cy="54" r="11" fill="#1e40af"/><text x="380" y="58" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">1</text>
  <text x="400" y="51" font-size="9" font-weight="800" fill="#1e3a8a">Identifikasi Peran &amp; Konteks Jabatan</text>
  <text x="400" y="64" font-size="8" fill="#475569">Apakah Anda staf loket, ketua tim, bawahan, atau rekan sejawat?</text>

  <rect x="360" y="80" width="382" height="37" rx="7" fill="#ffffff" stroke="#6ee7b7"/>
  <circle cx="380" cy="98" r="11" fill="#059669"/><text x="380" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">2</text>
  <text x="400" y="95" font-size="9" font-weight="800" fill="#065f46">Petakan Akar Masalah &amp; Aspek TKP yang Diuji</text>
  <text x="400" y="108" font-size="8" fill="#475569">Konflik layanan publik, ego sektoral, phishing TIK, atau isu radikalisme?</text>

  <rect x="360" y="124" width="382" height="37" rx="7" fill="#ffffff" stroke="#fcd34d"/>
  <circle cx="380" cy="142" r="11" fill="#d97706"/><text x="380" y="146" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">3</text>
  <text x="400" y="139" font-size="9" font-weight="800" fill="#92400e">Saring dengan Batas Wewenang, SOP &amp; Etika ASN</text>
  <text x="400" y="152" font-size="8" fill="#475569">Coret opsi apatis, reaktif emosi, serta opsi yang melanggar hukum/SOP!</text>

  <rect x="360" y="168" width="382" height="39" rx="7" fill="#ecfdf5" stroke="#34d399"/>
  <circle cx="380" cy="187" r="11" fill="#0f766e"/><text x="380" y="191" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">4</text>
  <text x="400" y="183" font-size="9" font-weight="800" fill="#0f766e">Pilih Skor 5: Paling Solutif, Cepat, Tuntas &amp; Berdampak</text>
  <text x="400" y="196" font-size="8" fill="#065f46">Bandingkan kandidat Skor 4 vs 5: mana yang paling tuntas tanpa lempar tugas.</text>
</svg>
<div class="svg-caption">Diagram 3 — Perbaikan Piramida Taksonomi Bloom (Anderson &amp; Krathwohl) &amp; Alur 4-Langkah Menjawab Soal HOTS TKP.</div>
</div>
"""


def svg_quadrant_16_aspek() -> str:
    return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 245" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect x="0" y="0" width="760" height="245" rx="8" fill="#f8fafc"/>
  <text x="380" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">PETA KUADRAN KOMPETENSI 16 ASPEK TKP CPNS 2026</text>

  <!-- Q1 -->
  <rect x="14" y="34" width="360" height="96" rx="8" fill="#f0fdfa" stroke="#5eead4"/>
  <text x="26" y="53" font-size="9.6" font-weight="800" fill="#0f766e">KLASTER I — PELAYANAN PUBLIK &amp; EMPATI SOSIAL</text>
  <text x="26" y="72" font-size="8.6" fill="#1e293b">1. <tspan font-weight="700">Pelayanan Publik</tspan> (Cekatan, ramah, adil, taat SOP)</text>
  <text x="26" y="88" font-size="8.6" fill="#1e293b">2. <tspan font-weight="700">Orientasi pada Pelayanan &amp; Orang Lain</tspan> (Empati proporsional)</text>
  <text x="26" y="104" font-size="8.6" fill="#1e293b">3. <tspan font-weight="700">Sosial Budaya</tspan> (Toleran, adaptif adat &amp; bahasa majemuk)</text>
  <text x="26" y="120" font-size="7.8" font-weight="700" fill="#0f766e">Kata Kunci Skor 5: Memandu tuntas, prioritas rentan, hormati keragaman</text>

  <!-- Q2 -->
  <rect x="386" y="34" width="360" height="96" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="398" y="53" font-size="9.6" font-weight="800" fill="#991b1b">KLASTER II — INTEGRITAS, KARAKTER &amp; ANTI RADIKALISME</text>
  <text x="398" y="72" font-size="8.6" fill="#1e293b">4. <tspan font-weight="700">Integritas Diri</tspan> (Jujur, tolak gratifikasi &amp; kecurangan)</text>
  <text x="398" y="88" font-size="8.6" fill="#1e293b">5. <tspan font-weight="700">Kemampuan Mengendalikan Diri</tspan> (Tenang, kelola emosi)</text>
  <text x="398" y="104" font-size="8.6" fill="#1e293b">6. <tspan font-weight="700">Anti Radikalisme</tspan> (Setia Pancasila/NKRI, bijak &amp; lapor resmi)</text>
  <text x="398" y="120" font-size="7.8" font-weight="700" fill="#991b1b">Kata Kunci Skor 5: Tolak tegas &amp; santun, moderat, jalur prosedural</text>

  <!-- Q3 -->
  <rect x="14" y="138" width="360" height="96" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="26" y="157" font-size="9.6" font-weight="800" fill="#1e40af">KLASTER III — PROFESIONALISME, ADAPTASI &amp; DIGITAL (TIK)</text>
  <text x="26" y="175" font-size="8.4" fill="#1e293b">7. <tspan font-weight="700">Profesionalisme</tspan> · 8. <tspan font-weight="700">Mandiri &amp; Tuntas</tspan> · 9. <tspan font-weight="700">Semangat Berprestasi</tspan></text>
  <text x="26" y="191" font-size="8.4" fill="#1e293b">10. <tspan font-weight="700">Adaptasi TIK</tspan> · 11. <tspan font-weight="700">Kreativitas &amp; Inovasi</tspan></text>
  <text x="26" y="207" font-size="8.4" fill="#1e293b">12. <tspan font-weight="700">Kemampuan Beradaptasi</tspan> · 13. <tspan font-weight="700">Belajar Berkelanjutan</tspan></text>
  <text x="26" y="224" font-size="7.8" font-weight="700" fill="#1e40af">Kata Kunci Skor 5: Mutu terbaik, kuasai SPBE, siber aman, evaluasi diri</text>

  <!-- Q4 -->
  <rect x="386" y="138" width="360" height="96" rx="8" fill="#eef2ff" stroke="#a5b4fc"/>
  <text x="398" y="157" font-size="9.6" font-weight="800" fill="#4338ca">KLASTER IV — JEJARING, KOLABORASI &amp; KEPEMIMPINAN</text>
  <text x="398" y="176" font-size="8.6" fill="#1e293b">14. <tspan font-weight="700">Jejaring Kerja</tspan> (Sinergi lintas unit/instansi, anti ego sektoral)</text>
  <text x="398" y="192" font-size="8.6" fill="#1e293b">15. <tspan font-weight="700">Bekerja Sama dalam Kelompok</tspan> (Harmonis atasi konflik tim)</text>
  <text x="398" y="208" font-size="8.6" fill="#1e293b">16. <tspan font-weight="700">Menggerakkan &amp; Mengoordinir</tspan> (Delegasi adil &amp; coaching)</text>
  <text x="398" y="224" font-size="7.8" font-weight="700" fill="#4338ca">Kata Kunci Skor 5: Dialog kendala, kolaborasi terukur, target bersama</text>
</svg>
<div class="svg-caption">Diagram 4 — Pengelompokan 16 Aspek TKP ke dalam 4 Klaster Kompetensi ASN Modern.</div>
</div>
"""


def svg_aspect_spectrum(spektrum: list[tuple[str, str, str]], accent: str) -> str:
    colors = ["#dc2626", "#d97706", "#64748b", "#2563eb", "#059669"]
    bgs = ["#fef2f2", "#fffbeb", "#f8fafc", "#eff6ff", "#ecfdf5"]
    cards = []
    for idx, (sc, lbl, desc) in enumerate(spektrum):
        col = colors[idx]
        bg = bgs[idx]
        cards.append(
            f"""<div class="spec-card" style="background:{bg};border-color:{col};">
              <span class="score-badge" style="background:{col};height:16px;font-size:7.2pt;padding:1px 6px;">{esc(sc)}</span>
              <div class="spec-title">{esc(lbl)}</div>
              <p class="spec-desc">{esc(desc)}</p>
            </div>"""
        )
    return f"""
<div class="svg-wrap avoid-break">
  <div style="text-align:center;font-size:9.2pt;font-weight:800;color:{accent};letter-spacing:0.2px;">
    SPEKTRUM GRADASI RESPON PERILAKU (SKOR 1 → SKOR 5)
  </div>
  <div class="spectrum-grid">{"".join(cards)}</div>
</div>
"""


def render_case_html(c: dict, shift: int = 0) -> str:
    letters = ["A", "B", "C", "D", "E"]
    # Rotate option presentation order A..E deterministically so Skor 5 is not always A
    raw_items = list(c["opsi"])
    n = len(raw_items)
    ordered = [raw_items[(i - shift) % n] for i in range(n)]
    rows = []
    for i, (_orig_opt, text, score, reason) in enumerate(ordered):
        opt_letter = letters[i]
        cls = "s5" if score == 5 else "s4" if score == 4 else "s1" if score == 1 else ""
        rows.append(
            f"""<div class="opt-row {cls}">
              <span class="score-badge sb-{score}">{opt_letter} · {score}</span>
              <div>
                <div><strong>{esc(text)}</strong></div>
                <div class="opt-reason">Analisis: {esc(reason)}</div>
              </div>
            </div>"""
        )
    return f"""
    <div class="case-box avoid-break">
      <div class="case-head">{esc(c["judul"])}</div>
      <div class="case-body">
        <div class="case-soal">{esc(c["soal"])}</div>
        {"".join(rows)}
      </div>
    </div>
    """


def build_level1_master(imgs: dict[str, str]) -> str:
    body = f"""
    <div class="hero-card" style="background: linear-gradient(135deg, #064e3b, #0f766e, #1e3a8a);">
      <div class="hero-badge">Modul Induk Level 1 · TKP SKD CPNS 2026</div>
      <h1 class="hero-title">Ringkasan &amp; Pendalaman Materi TKP</h1>
      <p class="hero-sub">Panduan Terpadu Tes Karakteristik Pribadi Berbasis KepmenPANRB No. 674/2026, PermenPANRB No. 6/2024 &amp; Core Values ASN BerAKHLAK (UU No. 20/2023)</p>
      <div class="hero-meta">
        <span class="meta-pill">45 Soal SKD</span>
        <span class="meta-pill">Skala Nilai 1–5 (Maks. 225)</span>
        <span class="meta-pill">PG Umum ≥ 166</span>
        <span class="meta-pill">6 Pilar Resmi · 16 Aspek</span>
      </div>
    </div>

    <div class="banner-img-wrap avoid-break">
      <img src="{imgs['pelayanan']}" alt="Ilustrasi Pelayanan Publik ASN BerAKHLAK" />
      <div class="banner-caption">Ilustrasi: Standar Perilaku ASN Modern — Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif.</div>
    </div>

    <h2 class="section-title">1. Mengapa TKP Adalah Penentu Utama Kelulusan SKD?</h2>
    <div class="card">
      <p><strong>Tes Karakteristik Pribadi (TKP)</strong> merupakan subtes psikologis-situasional terbesar dari sisi jumlah butir soal pada Seleksi Kompetensi Dasar (SKD) CPNS: <strong>45 soal dari total 110 soal (40,9%)</strong> dengan skor maksimal <strong>225 dari total 550</strong>. Berbeda dengan TWK dan TIU yang mengenal benar (+5) dan salah (0), seluruh opsi A–E pada TKP bernilai antara <strong>1 hingga 5</strong> (dan <strong>0 jika kosong</strong>).</p>
      <p style="margin-bottom:0;">Pada seleksi kompetitif 2026, TKP tidak hanya memiliki <em>Passing Grade</em> tertinggi secara nominal (<strong>≥ 166 untuk jalur Umum</strong>), tetapi juga berfungsi sebagai <strong>penentu peringkat utama (tie-breaker #1)</strong> apabila dua peserta memperoleh nilai total SKD yang sama persis.</p>
    </div>

    {svg_6_pilar_to_16_aspek()}

    <div class="page-break"></div>

    <h2 class="section-title">2. Peta Jalan Belajar 3 Tingkat dalam Kurikulum Ini</h2>
    <table class="clean">
      <thead>
        <tr>
          <th style="width:18%;">Tingkatan</th>
          <th style="width:28%;">Modul</th>
          <th style="width:54%;">Fokus Kompetensi &amp; Keluaran Belajar</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Level 1 (Bab)</strong></td>
          <td>Ringkasan &amp; Pendalaman TKP</td>
          <td>Peta menyeluruh regulasi 2026, struktur 6 pilar, strategi manajemen waktu 45 soal dalam 30 menit, serta 20 contoh soal campuran lintas aspek.</td>
        </tr>
        <tr>
          <td><strong>Level 2 (Sub-Bab 1)</strong></td>
          <td>Pengetahuan Dasar TKP</td>
          <td>Landasan teori kematangan sikap (<em>Test of Adulthood</em> Dr. Robert Epstein), integrasi ASN BerAKHLAK, aturan skoring 1–5, dan <em>Passing Grade</em> 5 jalur kebutuhan.</td>
        </tr>
        <tr>
          <td><strong>Level 2 (Sub-Bab 2)</strong></td>
          <td>Strategi HOTS &amp; Pembahasan</td>
          <td>Taksonomi Bloom Revisi (Anderson &amp; Krathwohl), alur 4-langkah bedah studi kasus birokrasi, teknik eliminasi jebakan Skor 1–3, dan pembedahan soal HOTS ASN.</td>
        </tr>
        <tr>
          <td><strong>Level 2 (Sub-Bab 3)</strong></td>
          <td>Aspek-Aspek TKP</td>
          <td>Matriks komparasi 16 aspek TKP beserta panduan membedakan soal aspek yang berdekatan (misal Pelayanan Publik vs Orientasi Pelayanan; Sosial Budaya vs Anti Radikalisme).</td>
        </tr>
        <tr>
          <td><strong>Level 3 (16 Aspek)</strong></td>
          <td>16 Modul Spesifik Per Aspek</td>
          <td>Pendalaman mendalam masing-masing aspek (termasuk <strong>Anti Radikalisme</strong>), spektrum perilaku 1–5, indikator kunci, jebakan umum, dan studi kasus HOTS khusus tiap aspek.</td>
        </tr>
      </tbody>
    </table>

    <h2 class="section-title">3. Rangkuman Prinsip Emas Memilih Jawaban Skor 5</h2>
    <div class="grid-2 avoid-break">
      <div class="ind-card">
        <div class="ind-title" style="color:#059669;">Ciri Jawaban Skor 5 (ASN Teladan)</div>
        <p class="ind-desc">• Proaktif bertindak menyelesaikan akar masalah secara tuntas.<br/>• Tetap taat regulasi/SOP, jujur, dan anti gratifikasi.<br/>• Mengutamakan pelayanan masyarakat &amp; kepentingan organisasi.<br/>• Adaptif teknologi (SPBE), aman siber, dan bijak bermedia.<br/>• Moderat, toleran, dan melaporkan radikalisme lewat kanal resmi.</p>
      </div>
      <div class="ind-card" style="background:#fef2f2;border-color:#fecaca;">
        <div class="ind-title" style="color:#991b1b;">Red Flag Skor 1–2 (Wajib Dihindari)</div>
        <p class="ind-desc">• Pasif, apatis ("biarkan saja", "bukan urusan saya").<br/>• Melanggar aturan/SOP demi simpati atau jalan pintas.<br/>• Reaktif emosional (memarahi, menyalahkan, walk-out).<br/>• Menutup diri dari perubahan teknologi/kebijakan baru.<br/>• Bekerja sendiri secara egois atau menyikut rekan kerja.</p>
      </div>
    </div>

    <div class="card-soft avoid-break">
      <h4 style="font-size:9.8pt;color:#1e3a8a;margin-bottom:4px;">Strategi Manajemen Waktu 45 Soal TKP Saat Ujian CAT BKN</h4>
      <p style="font-size:9pt;margin:0;">Alokasi ideal TKP adalah <strong>30 menit dari total 100 menit SKD</strong> (sekitar <strong>40 detik per soal</strong>). Untuk soal bertema narasi panjang (HOTS), langsung baca <strong>kalimat penutup/pertanyaan utama</strong> terlebih dahulu, kenali peran Anda, terapkan eliminasi dua opsi ekstrem terlemah, lalu bandingkan dua kandidat terkuat (Skor 4 vs Skor 5). <strong>Pastikan seluruh 45 nomor terisi sebelum waktu berakhir</strong> karena jawaban kosong bernilai 0.</p>
    </div>
    """
    return wrap_doc("Ringkasan & Pendalaman Materi TKP", body, accent="#0f766e", accent_soft="#f0fdfa")


def build_level2_pengetahuan_dasar(imgs: dict[str, str]) -> str:
    body = f"""
    <div class="hero-card" style="background: linear-gradient(135deg, #1e3a8a, #0f766e);">
      <div class="hero-badge">Sub-Bab Level 2 · Modul 1</div>
      <h1 class="hero-title">Pengetahuan Dasar TKP</h1>
      <p class="hero-sub">Landasan Psikometri, Regulasi Resmi KepmenPANRB No. 674/2026, Skoring 1–5, dan Integrasi Nilai ASN BerAKHLAK</p>
    </div>

    <div class="banner-img-wrap avoid-break">
      <img src="{imgs['pelayanan']}" alt="Pelayanan ASN Modern" />
      <div class="banner-caption">Ilustrasi: TKP menguji kematangan pribadi dan kesiapan calon abdi negara dalam melayani publik secara profesional.</div>
    </div>

    <h2 class="section-title">1. Akar Psikometri &amp; Konsep Kematangan Sikap (Maturity Test)</h2>
    <div class="card">
      <p>Secara historis dalam psikologi industri-organisasi, <strong>Tes Karakteristik Pribadi (TKP)</strong> berakar dari <em>Tes Skala Kematangan (TSK)</em> yang mengadaptasi konsep <strong><em>Maturity Test / Test of Adulthood</em></strong> yang dikembangkan oleh psikolog Amerika Serikat <strong>Dr. Robert Epstein</strong> (<em>Cambridge Center for Behavioral Studies</em>, Massachusetts). Tujuannya mengukur tingkat kematangan emosi, integritas, ketangguhan kerja, pengendalian diri, serta kedewasaan bertindak saat seseorang menghadapi tekanan nyata.</p>
      <p style="margin-bottom:0;">Pada konteks seleksi aparatur Indonesia, konsep kematangan psikologis tersebut diselaraskan dengan mandat <strong>UU No. 20 Tahun 2023 tentang ASN</strong> (<em>Core Values</em> <strong>BerAKHLAK</strong>: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif), <strong>PermenPANRB No. 6 Tahun 2024</strong>, dan <strong>KepmenPANRB No. 674 Tahun 2026</strong>.</p>
    </div>

    {svg_tkp_scoring_and_pg()}

    <div class="page-break"></div>

    <h2 class="section-title">2. Transformasi Kisi-Kisi: 6 Pilar Resmi vs 16 Aspek Pendalaman</h2>
    <p style="font-size:9.3pt;">Dalam literatur persiapan CPNS, sering dijumpai penyebutan 11 hingga 16 aspek sikap kerja. Agar tidak membingungkan, berikut tabel pemetaan lengkap antara <strong>6 Pilar Resmi KepmenPANRB No. 674 Tahun 2026</strong> dengan <strong>16 Sub-Aspek Kurikulum</strong> pada platform ini:</p>

    <table class="clean avoid-break">
      <thead>
        <tr>
          <th style="width:24%;">Pilar Resmi KepmenPANRB</th>
          <th style="width:36%;">Sub-Aspek Pendalaman di Modul</th>
          <th style="width:40%;">Makna &amp; Fokus Penilaian</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. Pelayanan Publik</strong></td>
          <td>• Pelayanan Publik<br/>• Orientasi Pelayanan &amp; Orang Lain</td>
          <td>Keramahtamahan, kecepatan, empati kepada kelompok rentan, transparansi, bebas pungli, serta kecekatan menyelesaikan keluhan.</td>
        </tr>
        <tr>
          <td><strong>2. Jejaring Kerja</strong></td>
          <td>• Jejaring Kerja<br/>• Kerja Sama dalam Kelompok<br/>• Menggerakkan &amp; Mengoordinir</td>
          <td>Membangun sinergi lintas unit/instansi tanpa ego sektoral, komunikasi tim dua arah, mediasi konflik, dan koordinasi kepemimpinan.</td>
        </tr>
        <tr>
          <td><strong>3. Sosial Budaya</strong></td>
          <td>• Sosial Budaya<br/>• Kemampuan Beradaptasi</td>
          <td>Toleransi suku, agama, adat, bahasa daerah; inklusivitas kerja tim; serta keluwesan menyesuaikan diri di wilayah/lingkungan baru.</td>
        </tr>
        <tr>
          <td><strong>4. Adaptasi TIK</strong></td>
          <td>• TIK (SPBE)<br/>• Kreativitas dan Inovasi<br/>• Belajar Berkelanjutan</td>
          <td>Kesiapan beralih ke sistem digital, keamanan siber &amp; etika media sosial, inovasi efisiensi layanan, dan semangat pembelajar sepanjang hayat.</td>
        </tr>
        <tr>
          <td><strong>5. Profesionalisme</strong></td>
          <td>• Profesionalisme<br/>• Integritas Diri<br/>• Semangat Berprestasi<br/>• Mengendalikan Diri<br/>• Bekerja Mandiri dan Tuntas</td>
          <td>Ketuntasan kerja tanpa pengawasan, kejujuran &amp; anti-gratifikasi, disiplin waktu, standar mutu tinggi, regulasi emosi saat dikritik/ditekan.</td>
        </tr>
        <tr>
          <td><strong>6. Anti Radikalisme</strong></td>
          <td>• Anti Radikalisme</td>
          <td>Kesetiaan mutlak pada Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika; menolak kekerasan, intoleransi, serta melapor via kanal resmi.</td>
        </tr>
      </tbody>
    </table>

    <h2 class="section-title">3. Mengapa Soal TKP Terasa Berulang &amp; Menjebak?</h2>
    <div class="grid-2 avoid-break">
      <div class="card">
        <h4 style="font-size:9.6pt;color:#1e3a8a;margin-bottom:4px;">Uji Konsistensi Karakter</h4>
        <p style="font-size:8.9pt;margin:0;">Dalam 45 soal CAT, aspek serupa (misal kejujuran atau kendali diri) dapat diuji ulang dalam skenario berbeda untuk mendeteksi inkonsistensi sikap. Kuncinya bukan menghafal teks opsi, melainkan <strong>memegang prinsip ASN BerAKHLAK secara konsisten</strong>.</p>
      </div>
      <div class="card">
        <h4 style="font-size:9.6pt;color:#0f766e;margin-bottom:4px;">Prinsip "Selalu Boleh Dilatih"</h4>
        <p style="font-size:8.9pt;margin:0;">Kematangan bertindak adalah kebiasaan nyata. Biasakan membayangkan diri Anda sudah menjadi PNS yang memikul sumpah jabatan: taat hukum, cepat mencari solusi legal, rendah hati, dan mengutamakan kepentingan publik.</p>
      </div>
    </div>
    """
    return wrap_doc("Pengetahuan Dasar TKP", body, accent="#1e40af", accent_soft="#eff6ff")


def build_level2_strategi_hots(imgs: dict[str, str]) -> str:
    cases = [
        {
            "judul": "Studi Kasus HOTS 1 — Dilema Layanan Digital & Warga Gaptek di Loket",
            "soal": (
                "Instansi tempat Anda bertugas baru menerapkan antrean pendaftaran daring penuh mulai minggu ini. "
                "Pagi hari, seorang warga lanjut usia dari desa datang langsung tanpa mendaftar online karena tidak memiliki ponsel pintar. "
                "Antrean warga lain sudah mulai padat. Sikap Anda yang paling tepat adalah..."
            ),
            "opsi": [
                ("A", "Menyapa dengan ramah, membantu mendaftarkan akunnya langsung melalui perangkat bantu/loket layanan khusus rentan, lalu tetap mengedukasi prosedur singkat untuk kunjungan berikutnya.", 5, "Menyelesaikan masalah secara tuntas & inklusif tanpa menolak warga rentan maupun membiarkan antrean kacau."),
                ("B", "Membantu menginputkan datanya pada sistem agar langsung memperoleh nomor antrean hari ini.", 4, "Solutif dan cepat, namun belum memberi edukasi berkelanjutan agar tidak terulang."),
                ("C", "Meminta petugas keamanan mengarahkan beliau ke loket pengaduan informasi terlebih dahulu.", 3, "Prosedural tetapi menambah langkah bolak-balik bagi warga lansia."),
                ("D", "Menjelaskan bahwa sistem kini wajib online dan menyarankan datang besok ditemani keluarga yang punya ponsel.", 2, "Kaku pada aturan tanpa solusi layanan afirmatif bagi lansia."),
                ("E", "Menolak memproses karena pendaftaran luring sudah resmi dihapus oleh pimpinan.", 1, "Melanggar asas aksesibilitas dan empati pelayanan publik."),
            ],
        },
        {
            "judul": "Studi Kasus HOTS 2 — Konflik Tenggat Waktu vs Tekanan Pihak Eksternal",
            "soal": (
                "Anda ditunjuk menjadi ketua tim verifikasi proposal bantuan UMKM. Dua jam sebelum rapat penetapan, "
                "seorang kenalan dekat atasan menghubungi Anda meminta satu berkas yang dokumen legalitasnya belum lengkap tetap diloloskan dulu dengan janji akan disusulkan minggu depan. Sikap Anda..."
            ),
            "opsi": [
                ("A", "Menolak secara santun namun tegas sesuai aturan verifikasi, menjelaskan bagian legalitas yang wajib dipenuhi, serta melaporkan tekanan tersebut ke pimpinan tim secara objektif.", 5, "Menegakkan integritas, profesionalisme SOP, komunikasi berkelas tanpa konflik emosional, serta transparansi."),
                ("B", "Menolak meloloskan berkas sebelum dokumen lengkap dan memintanya melengkapi terlebih dahulu sebelum jam penetapan.", 4, "Tegas pada SOP dan memberi kesempatan perbaikan sah, hanya belum mencatat/mengantisipasi eskalasi ke pimpinan."),
                ("C", "Menyerahkan keputusan sepenuhnya kepada rapat tim dan atasan agar Anda tidak disalahkan pihak mana pun.", 3, "Cenderung melepas tanggung jawab peran ketua tim verifikasi."),
                ("D", "Menangguhkan penilaian berkas itu sambil meminta arahan pribadi atasan lewat telepon.", 2, "Ragu-ragu dan membuka celah intervensi non-prosedural."),
                ("E", "Meloloskan sementara dengan catatan tertulis agar tidak menyinggung relasi atasan.", 1, "Pelanggaran berat integritas dan SOP verifikasi."),
            ],
        },
        {
            "judul": "Studi Kasus HOTS 3 — Disrupsi Sistem & Koordinasi Lintas Divisi",
            "soal": (
                "Server aplikasi pelaporan keuangan mengalami gangguan sejak pagi tepat pada hari batas pengumpulan laporan bulanan ke pusat, "
                "sementara divisi IT masih melakukan pemulihan hingga sore hari. Sikap Anda..."
            ),
            "opsi": [
                ("A", "Mengompilasi dan memvalidasi seluruh data laporan secara offline lebih dulu, berkoordinasi dengan divisi IT soal estimasi pulih serta meminta panduan pengiriman darurat resmi dari pusat.", 5, "Proaktif menyiapkan data, kolaboratif lintas divisi, dan mencari jalur mitigasi resmi agar tenggat tetap aman."),
                ("B", "Menyiapkan seluruh draf laporan di komputer lokal sambil memantau berkala informasi perbaikan dari tim IT.", 4, "Mandiri menyiapkan bahan agar langsung siap unggah, tetapi belum proaktif berkoordinasi jalur darurat."),
                ("C", "Menghubungi tim IT berulang kali untuk menanyakan kapan server kembali normal.", 3, "Fokus pada keluhan teknis tanpa menyiapkan bahan laporan terlebih dahulu."),
                ("D", "Membuat surat pemberitahuan penundaan laporan ke pusat dan menunggu server benar-benar pulih.", 2, "Terlalu cepat menyerah sebelum mengoptimalkan persiapan data."),
                ("E", "Menunda pengerjaan laporan hingga server normal keesokan hari karena gangguan berada di luar kendali Anda.", 1, "Pasif dan melempar kesalahan ke faktor eksternal."),
            ],
        },
    ]
    body = f"""
    <div class="hero-card" style="background: linear-gradient(135deg, #0f172a, #1e3a8a, #0d9488);">
      <div class="hero-badge">Sub-Bab Level 2 · Modul 2</div>
      <h1 class="hero-title">Strategi Menghadapi TKP &amp; Soal HOTS ASN</h1>
      <p class="hero-sub">Memahami Logika Soal Situasional Panjang (C4–C6), Teknik Eliminasi Opsi Berjenjang, dan Bedah Kasus Birokrasi Modern</p>
    </div>

    <div class="banner-img-wrap avoid-break">
      <img src="{imgs['strategi']}" alt="Strategi Berpikir Kritis & Decision Tree HOTS TKP" />
      <div class="banner-caption">Ilustrasi: Soal HOTS TKP menuntut analisis peran, keseimbangan regulasi, dan keputusan berdampak paling luas.</div>
    </div>

    <h2 class="section-title">1. Apa Itu Soal HOTS pada TKP CPNS?</h2>
    <div class="card">
      <p><strong>HOTS (<em>Higher Order Thinking Skills</em>)</strong> merujuk pada tingkatan kognitif atas dalam <strong>Taksonomi Bloom Revisi (Lorin Anderson &amp; David Krathwohl, 2001)</strong>, yaitu <strong>C4 (Menganalisis)</strong>, <strong>C5 (Mengevaluasi)</strong>, dan <strong>C6 (Mencipta/Merumuskan Solusi)</strong>. Pada TKP CPNS terbaru, soal tidak lagi menanyakan definisi hafalan, melainkan menyajikan <strong>dilema situasi kerja nyata</strong>: benturan antara batas waktu dan mutu, tekanan rekan/atasan, kendala teknologi, atau sensitivitas sosial-budaya.</p>
      <p style="margin-bottom:0;">Pada soal HOTS, keempat atau kelima pilihan sering kali terdengar sama-sama baik. Tugas Anda adalah menemukan <strong>opsi Skor 5</strong>: tindakan yang paling <strong>proaktif, solutif, tuntas, sesuai SOP/kewenangan, menjaga harmoni, serta berdampak positif bagi publik</strong>.</p>
    </div>

    {svg_bloom_and_4step()}

    <div class="page-break"></div>

    <h2 class="section-title">2. Cara Membedakan Skor 5, Skor 4, dan Jebakan Skor 1–3</h2>
    <table class="clean avoid-break">
      <thead>
        <tr>
          <th style="width:16%;">Skor</th>
          <th style="width:28%;">Pola Sikap Dominan</th>
          <th style="width:56%;">Ciri Kalimat Opsi yang Muncul di Soal CAT</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><span class="score-badge sb-5">Skor 5</span></td>
          <td><strong>Solutif Tuntas &amp; Proaktif</strong></td>
          <td>Langsung bertindak sesuai kewenangan, mengombinasikan empati + kepatuhan SOP + solusi alternatif nyata/jangka panjang.</td>
        </tr>
        <tr>
          <td><span class="score-badge sb-4">Skor 4</span></td>
          <td><strong>Baik namun Parsial</strong></td>
          <td>Tindakan sudah tepat, namun masih menyelesaikan sebagian masalah, kurang komunikasi tindak lanjut, atau menunggu persetujuan kecil.</td>
        </tr>
        <tr>
          <td><span class="score-badge sb-3">Skor 3</span></td>
          <td><strong>Normatif Pasif / Eskalasi</strong></td>
          <td>Hanya mencatat/melaporkan hal yang sebenarnya bisa ditangani sendiri, atau patuh jadwal secara kaku tanpa alternatif.</td>
        </tr>
        <tr>
          <td><span class="score-badge sb-2">Skor 2</span></td>
          <td><strong>Menghindar / Defensif</strong></td>
          <td>Menunggu orang lain dulu, melempar tanggung jawab, atau menjaga citra diri tanpa menyelesaikan inti persoalan.</td>
        </tr>
        <tr>
          <td><span class="score-badge sb-1">Skor 1</span></td>
          <td><strong>Apatis / Melanggar / Emosional</strong></td>
          <td>Membiarkan pelanggaran, menerima gratifikasi, memarahi warga/rekan, atau menolak kebijakan transformasi instansi.</td>
        </tr>
      </tbody>
    </table>

    <h2 class="section-title">3. Bedah Kasus HOTS Birokrasi ASN (Skor 5–4–3–2–1)</h2>
    {"".join(render_case_html(c, shift=(idx + 1) % 5) for idx, c in enumerate(cases))}
    """
    return wrap_doc("Strategi Menghadapi TKP & Soal-Soal HOTS", body, accent="#0d9488", accent_soft="#f0fdfa")


def build_level2_aspek_aspek(imgs: dict[str, str]) -> str:
    rows = []
    all_aspects = LEVEL3_ASPECTS_PART1 + LEVEL3_ASPECTS_PART2
    for i, asp in enumerate(all_aspects, start=1):
        s5 = asp["spektrum"][4]
        s1 = asp["spektrum"][0]
        rows.append(
            f"""<tr>
              <td style="text-align:center;font-weight:800;">{i}</td>
              <td><strong>{esc(asp['title'])}</strong><br/><span style="font-size:7.6pt;color:#475569;">{esc(asp['berakhlak'])}</span></td>
              <td>{esc(asp['pilar'])}</td>
              <td style="color:#065f46;"><strong>{esc(s5[1])}:</strong> {esc(s5[2])}</td>
              <td style="color:#991b1b;"><strong>{esc(s1[1])}:</strong> {esc(s1[2])}</td>
            </tr>"""
        )

    body = f"""
    <div class="hero-card" style="background: linear-gradient(135deg, #1e40af, #4338ca);">
      <div class="hero-badge">Sub-Bab Level 2 · Modul 3</div>
      <h1 class="hero-title">Peta Lengkap 16 Aspek-Aspek TKP</h1>
      <p class="hero-sub">Klasifikasi Komprehensif 16 Sub-Aspek di Bawah 6 Pilar Resmi KepmenPANRB No. 674/2026 &amp; Panduan Membedakan Aspek Beririsan</p>
    </div>

    <div class="banner-img-wrap avoid-break">
      <img src="{imgs['tik']}" alt="Kolaborasi & Transformasi Digital ASN" />
      <div class="banner-caption">Ilustrasi: Sinergi aspek kompetensi ASN — kolaborasi lintas tim, penguasaan TIK, integritas, dan fokus pelayanan.</div>
    </div>

    {svg_quadrant_16_aspek()}

    <div class="page-break"></div>

    <h2 class="section-title">1. Matriks Perbandingan 16 Aspek TKP (Kunci Skor 5 vs Jebakan)</h2>
    <table class="clean">
      <thead>
        <tr>
          <th style="width:5%;text-align:center;">No</th>
          <th style="width:20%;">Aspek TKP</th>
          <th style="width:20%;">Pilar Rujukan</th>
          <th style="width:30%;">Ciri Utama Jawaban Skor 5</th>
          <th style="width:25%;">Jebakan Skor Terendah (1)</th>
        </tr>
      </thead>
      <tbody>
        {"".join(rows)}
      </tbody>
    </table>

    <h2 class="section-title">2. Panduan "Jangan Tertukar!" — Membedakan Soal yang Beririsan</h2>
    <div class="grid-2 avoid-break">
      <div class="ind-card">
        <div class="ind-title">Pelayanan Publik vs Orientasi Pelayanan</div>
        <p class="ind-desc"><strong>Pelayanan Publik</strong> menekankan kepatuhan SOP loket, transparansi, anti-pungli, dan keadilan bagi warga. <strong>Orientasi Pelayanan &amp; Orang Lain</strong> sering menonjolkan empati personal terhadap tamu atau rekan kerja di tengah kesibukan.</p>
      </div>
      <div class="ind-card">
        <div class="ind-title">Sosial Budaya vs Anti Radikalisme</div>
        <p class="ind-desc"><strong>Sosial Budaya</strong> menguji adaptasi adat, bahasa daerah, dan keragaman sosial sehari-hari. <strong>Anti Radikalisme</strong> menguji ketegasan menolak ideologi kekerasan, intoleransi, pemaksaan keyakinan, dan pelaporan prosedural.</p>
      </div>
      <div class="ind-card">
        <div class="ind-title">Profesionalisme vs Mandiri &amp; Tuntas</div>
        <p class="ind-desc"><strong>Profesionalisme</strong> menyoroti mutu kerja, etika jabatan, akuntabilitas revisi kesalahan, dan prioritas dinas. <strong>Mandiri &amp; Tuntas</strong> menguji daya tahan menuntaskan tugas tanpa bergantung atau menunda saat rekan berhalangan.</p>
      </div>
      <div class="ind-card">
        <div class="ind-title">Jejaring Kerja vs Kerja Sama vs Mengoordinir</div>
        <p class="ind-desc"><strong>Jejaring Kerja</strong> berfokus pada relasi lintas divisi/eksternal &amp; hilangkan ego sektoral. <strong>Kerja Sama</strong> fokus pada kekompakan internal tim. <strong>Mengoordinir</strong> menyoroti peran pemimpin dalam delegasi &amp; coaching anggota.</p>
      </div>
    </div>
    """
    return wrap_doc("Aspek-Aspek TKP", body, accent="#4338ca", accent_soft="#eef2ff")


def build_level3_aspect(asp: dict, imgs: dict[str, str], idx_num: int) -> str:
    ind_cards = "".join(
        f"""<div class="ind-card">
          <div class="ind-title" style="color:{asp['accent']};">{esc(title)}</div>
          <p class="ind-desc">{esc(desc)}</p>
        </div>"""
        for title, desc in asp["indikator"]
    )
    traps = "".join(f"<li>{esc(t)}</li>" for t in asp["jebakan"])
    cases_html = "".join(
        render_case_html(c, shift=(idx_num + c_idx) % 5)
        for c_idx, c in enumerate(asp["kasus"])
    )

    body = f"""
    <div class="hero-card" style="background: linear-gradient(135deg, #0f172a, {asp['accent']});">
      <div class="hero-badge">Sub-Sub-Bab Level 3 · Aspek {idx_num} dari 16</div>
      <h1 class="hero-title">{esc(asp['title'])}</h1>
      <p class="hero-sub">{esc(asp['pilar'])} · Nilai BerAKHLAK: {esc(asp['berakhlak'])}</p>
    </div>

    <div class="banner-img-wrap avoid-break">
      <img src="{imgs[asp['image_key']]}" alt="Ilustrasi {esc(asp['title'])}" />
      <div class="banner-caption">Ilustrasi Tematik: Penerapan nilai {esc(asp['title'])} dalam skenario kerja Aparatur Sipil Negara.</div>
    </div>

    <h2 class="section-title">1. Definisi &amp; Landasan Penilaian BKN 2026</h2>
    <div class="card">
      <p><strong>Definisi:</strong> {esc(asp['definisi'])}</p>
      <p style="margin-bottom:0;"><strong>Landasan Regulasi &amp; Fokus Ujian:</strong> {esc(asp['landasan'])}</p>
    </div>

    {svg_aspect_spectrum(asp['spektrum'], asp['accent'])}

    <h2 class="section-title">2. Indikator Kunci Perilaku Skor Tertinggi</h2>
    <div class="grid-2 avoid-break">
      {ind_cards}
    </div>

    <div class="page-break"></div>

    <div class="trap-box avoid-break">
      <h4>Jebakan Umum yang Membuat Skor Anjlok (Skor 1–2)</h4>
      <ul>{traps}</ul>
    </div>

    <h2 class="section-title">3. Studi Kasus HOTS &amp; Pembahasan Skor 5–4–3–2–1</h2>
    {cases_html}
    """
    return wrap_doc(asp["title"], body, accent=asp["accent"], accent_soft=asp["accent_soft"])


def main():
    imgs = load_images_b64()
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # Remove obsolete old TKP split files if present
    obsolete = [
        "tkp-aspek-shared-sumber-1.pdf",
        "tkp-aspek-shared-sumber-2.pdf",
        "tkp-strategi-hots-sumber-1.pdf",
        "tkp-strategi-hots-sumber-2.pdf",
    ]
    for name in obsolete:
        p = OUT_DIR / name
        if p.exists():
            p.unlink()
            print(f"Removed obsolete file: {name}")

    docs = [
        ("tkp-ringkasan-materi", "Ringkasan & Pendalaman Materi TKP", build_level1_master(imgs)),
        ("tkp-pengetahuan-dasar", "Pengetahuan Dasar TKP", build_level2_pengetahuan_dasar(imgs)),
        ("tkp-strategi-hots", "Strategi Menghadapi TKP & Soal-Soal HOTS", build_level2_strategi_hots(imgs)),
        ("tkp-aspek-aspek", "Aspek-Aspek TKP", build_level2_aspek_aspek(imgs)),
    ]

    all_lvl3 = LEVEL3_ASPECTS_PART1 + LEVEL3_ASPECTS_PART2
    for i, asp in enumerate(all_lvl3, start=1):
        docs.append((asp["slug"], asp["title"], build_level3_aspect(asp, imgs, i)))

    footer_tpl = (
        '<div style="width:100%;font-family:Segoe UI,sans-serif;font-size:8px;color:#64748b;'
        'display:flex;justify-content:space-between;padding:0 13mm;">'
        '<span>Modul Resmi CAT CPNS 2026 — Seri Pendalaman TKP</span>'
        '<span>Halaman <span class="pageNumber"></span> dari <span class="totalPages"></span></span>'
        '</div>'
    )

    generated_stats = {}
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        for slug, title, html_str in docs:
            out_path = OUT_DIR / f"{slug}.pdf"
            page.set_content(html_str, wait_until="load")
            page.pdf(
                path=str(out_path),
                format="A4",
                print_background=True,
                display_header_footer=True,
                header_template="<div></div>",
                footer_template=footer_tpl,
                margin={"top": "12mm", "bottom": "14mm", "left": "13mm", "right": "13mm"},
            )
            pdf_doc = pymupdf.open(str(out_path))
            pages = len(pdf_doc)
            pdf_doc.close()
            size_kb = round(out_path.stat().st_size / 1024, 1)
            generated_stats[slug] = {"pages": pages, "size_kb": size_kb}
            print(f"[OK] {slug}.pdf -> {pages} hal, {size_kb} KB")
        browser.close()

    # Update src/lib/materi-pdfs.json and src/lib/materi-pdf-stats.json
    pdfs_json_path = ROOT / "src" / "lib" / "materi-pdfs.json"
    stats_json_path = ROOT / "src" / "lib" / "materi-pdf-stats.json"
    pdfs_map = json.loads(pdfs_json_path.read_text(encoding="utf-8"))
    stats_map = json.loads(stats_json_path.read_text(encoding="utf-8"))

    pdfs_map.pop("tkp-aspek-shared", None)
    stats_map.pop("tkp-aspek-shared", None)

    for slug, info in generated_stats.items():
        pdfs_map[slug] = [f"/materi-pdfs/{slug}.pdf"]
        stats_map[slug] = {"sources": 1, "pages": info["pages"]}

    pdfs_json_path.write_text(json.dumps(pdfs_map, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    stats_json_path.write_text(json.dumps(stats_map, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Updated materi-pdfs.json & materi-pdf-stats.json for {len(generated_stats)} TKP modules.")


if __name__ == "__main__":
    main()
