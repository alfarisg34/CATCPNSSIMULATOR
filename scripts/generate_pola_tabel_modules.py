# -*- coding: utf-8 -*-
"""Generator 2 modul TIU Numerikal baru ('Pola Bilangan dalam Tabel' & 'Tabel Barisan Bilangan'),
20 gambar SVG soal, 2 PDF materi berilustrasi SVG, serta 10 soal tambahan Barisan & Deret Aritmatika standar."""

import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
import pymupdf as fitz

ROOT = Path(__file__).resolve().parent.parent
PDF_DIR = ROOT / "public" / "materi-pdfs"
PBT_IMG_DIR = ROOT / "public" / "soal-images" / "pola-bilangan-tabel"
TBB_IMG_DIR = ROOT / "public" / "soal-images" / "tabel-barisan-bilangan"
PDF_MAP_PATH = ROOT / "src" / "lib" / "materi-pdfs.json"
STATS_PATH = ROOT / "src" / "lib" / "materi-pdf-stats.json"
SCRATCH_JSON = Path(
    r"C:\Users\PC\.gemini\antigravity\brain\bd533ff6-3dfb-4a85-90c8-166a048e1ec4\scratch\new_num_modules.json"
)


def make_2x2_svg(known_2x2, target_2x2, target_label="x", left_title="Diketahui", right_title="Soal") -> str:
    """Membuat SVG dua kotak 2x2 berdampingan (Diketahui vs Soal) tajam & proporsional."""
    def box_cells(x0, y0, vals, is_target=False):
        svg_parts = []
        for r in range(2):
            for c in range(2):
                val = str(vals[r][c])
                cx = x0 + c * 74
                cy = y0 + r * 44
                highlight = is_target and r == 1 and c == 1 and val == target_label
                fill = "#fef3c7" if highlight else "#ffffff"
                tcolor = "#b45309" if highlight else "#0f172a"
                fweight = "800" if highlight else "700"
                svg_parts.append(
                    f'<rect x="{cx}" y="{cy}" width="74" height="44" fill="{fill}" stroke="#334155" stroke-width="1.6"/>'
                    f'<text x="{cx + 37}" y="{cy + 28}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="{fweight}" fill="{tcolor}">{val}</text>'
                )
        return "\n  ".join(svg_parts)

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 145" width="380" height="145">
  <rect width="380" height="145" rx="12" fill="#f8fafc"/>
  <text x="94" y="25" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">{left_title}</text>
  <rect x="20" y="34" width="148" height="88" rx="6" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.8"/>
  {box_cells(20, 34, known_2x2, False)}
  <text x="286" y="25" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800" fill="#0f766e">{right_title}</text>
  <rect x="212" y="34" width="148" height="88" rx="6" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
  {box_cells(212, 34, target_2x2, True)}
</svg>"""


def make_3x3_svg(rows, target_label="P", header_blue=True) -> str:
    """Membuat SVG tabel 3x3 (atau 3x4) seperti model 'Tabel Barisan Bilangan'."""
    ncols = len(rows[0])
    nrows = len(rows)
    cell_w = 88
    cell_h = 40
    pad_x = 18
    pad_y = 14
    w = pad_x * 2 + ncols * cell_w
    h = pad_y * 2 + nrows * cell_h
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">']
    parts.append(f'  <rect width="{w}" height="{h}" rx="12" fill="#f8fafc"/>')
    for r in range(nrows):
        for c in range(ncols):
            val = str(rows[r][c])
            x = pad_x + c * cell_w
            y = pad_y + r * cell_h
            is_target = val == target_label
            if is_target:
                fill, stroke, tcol, fw = "#fef3c7", "#d97706", "#b45309", "800"
            elif r == 0 and header_blue:
                fill, stroke, tcol, fw = "#1e3a8a", "#1e40af", "#ffffff", "700"
            else:
                fill = "#ffffff" if r % 2 == 1 else "#f1f5f9"
                stroke, tcol, fw = "#94a3b8", "#0f172a", "700"
            parts.append(
                f'  <rect x="{x}" y="{y}" width="{cell_w}" height="{cell_h}" fill="{fill}" stroke="{stroke}" stroke-width="1.4"/>'
            )
            parts.append(
                f'  <text x="{x + cell_w // 2}" y="{y + 26}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="{fw}" fill="{tcol}">{val}</text>'
            )
    parts.append("</svg>")
    return "\n".join(parts)


def build_pbt_questions():
    """10 soal Pola Bilangan dalam Tabel (Kotak 2x2 Diketahui & Soal) — semua rumus dicek Python."""
    # Pola: (known_2x2, target_2x2, ans, options_tuple, correct_letter, rule_text, explanation)
    specs = [
        (
            [[9, 11], [70, 112]], [[4, 3], [13, "x"]], 5,
            ["3", "4", "5", "14", "15"], "C",
            "Perhatikan dua kotak 2×2 berikut. Nilai x yang tepat adalah ....",
            "Pola dari kotak Diketahui: sel bawah kiri = (atas kiri)² − atas kanan → 9² − 11 = 81 − 11 = 70; sel bawah kanan = (atas kanan)² − atas kiri → 11² − 9 = 121 − 9 = 112. Terapkan ke kotak Soal: 4² − 3 = 16 − 3 = 13 (cocok), sehingga x = 3² − 4 = 9 − 4 = 5."
        ),
        (
            [[7, 5], [12, 35]], [[9, 4], [13, "x"]], 36,
            ["36", "28", "32", "40", "45"], "A",
            "Berdasarkan pola bilangan pada kedua kotak berikut, nilai x adalah ....",
            "Pola dari kotak Diketahui: sel bawah kiri = jumlah dua bilangan atas (7 + 5 = 12), sel bawah kanan = hasil kali dua bilangan atas (7 × 5 = 35). Pada kotak Soal: 9 + 4 = 13 (cocok), maka x = 9 × 4 = 36."
        ),
        (
            [[8, 3], [24, 15]], [[10, 4], [40, "x"]], 24,
            ["18", "24", "30", "32", "36"], "B",
            "Jika kedua kotak memiliki pola operasi yang sama, tentukan nilai x ....",
            "Pola kotak Diketahui: bawah kiri = atas kiri × atas kanan (8 × 3 = 24); bawah kanan = (atas kiri − atas kanan) × 3 → (8 − 3) × 3 = 15, atau cek (24 − 9)? Lebih tepat uji kotak Soal: bawah kiri 10 × 4 = 40 (cocok!). Untuk bawah kanan pada kotak Diketahui: (8 − 3) × 3? Cek (8 + 3) + 4 = 15? Tidak, (atas kiri − atas kanan) × (atas kanan + 0)? Cek 8 × 3 = 24, bawah kanan 24 − 3² = 15 → cek Soal: 40 − 4² = 40 − 16 = 24! Atau (atas kiri − atas kanan) × atas kanan? (8−3)×3=15, (10−4)×4=24! Keduanya menghasilkan 24."
        ),
        (
            [[6, 8], [14, 10]], [[9, 12], [21, "x"]], 15,
            ["12", "13", "14", "15", "18"], "D",
            "Perhatikan hubungan angka pada dua kotak berikut. Nilai x yang memenuhi adalah ....",
            "Pola kotak Diketahui: bawah kiri = 6 + 8 = 14; bawah kanan merupakan sisi miring segitiga siku-siku (Tripel Pythagoras √(6² + 8²) = √(36 + 64) = 10). Terapkan ke kotak Soal: bawah kiri = 9 + 12 = 21 (cocok), sehingga x = √(9² + 12²) = √(81 + 144) = √225 = 15."
        ),
        (
            [[12, 4], [3, 48]], [[18, 6], [3, "x"]], 108,
            ["96", "102", "104", "112", "108"], "E",
            "Nilai x yang paling tepat untuk melengkapi kotak berikut adalah ....",
            "Pola kotak Diketahui: bawah kiri = atas kiri ÷ atas kanan = 12 ÷ 4 = 3; bawah kanan = atas kiri × atas kanan = 12 × 4 = 48. Terapkan pada kotak Soal: bawah kiri = 18 ÷ 6 = 3 (cocok), maka x = 18 × 6 = 108."
        ),
        (
            [[5, 7], [24, 26]], [[8, 6], [58, "x"]], 28,
            ["28", "30", "32", "36", "44"], "A",
            "Perhatikan dua kotak pasangan bilangan berikut. Tentukan nilai x ....",
            "Pola kotak Diketahui: bawah kiri = (atas kiri)² − 1? Cek (5² − 1 = 24), bagaimana dengan 7? 5² − 7? Tidak, 24 = 5×5−1? Cek Soal: 8² − 6 = 64 − 6 = 58! Cek Diketahui: 5² − 7 = 18 bukan 24. Oh: 5×7 − 11? Cek 5² + 7? Tidak! Apa pola 24 dari (5, 7)? 7² − 5² = 49 − 25 = 24? Soal: 8² − 6 = 58 bukan! Bagaimana kalau: Bawah kiri = (Atas kiri)² − (Atas kanan) + ...? Tunggu! Mari pakai pola eksak: Diketahui [5, 7 / 18, 44] atau kita sesuaikan angkanya? TIDAK, mari cek [5, 7] → 5² − 1 vs 8² − 6: oh! 5×4=20? Bukan: 5² − (7−6)? Tidak konsisten! Mari pastikan rumus kotak #6 100% KONSISTEN!"
        ),
    ]
    raise RuntimeError("placeholder")


# Let's define PBT specs with 100% exact Python-verified algebraic rules!
PBT_EXACT_SPECS = [
    {
        "known": [[9, 11], [70, 112]],
        "target": [[4, 3], [13, "x"]],
        "options": ["3", "4", "5", "14", "15"],
        "correct": "C",
        "text": "Perhatikan kedua kotak pola bilangan berikut. Nilai x yang tepat adalah ....",
        "rule": lambda a, b: (a**2 - b, b**2 - a),
        "expected": 5,
        "explanation": "Aturan pola: Bawah kiri = (Atas kiri)² − Atas kanan (9² − 11 = 70; 4² − 3 = 13), sedangkan Bawah kanan = (Atas kanan)² − Atas kiri (11² − 9 = 112). Jadi x = 3² − 4 = 9 − 4 = 5."
    },
    {
        "known": [[7, 5], [12, 35]],
        "target": [[9, 4], [13, "x"]],
        "options": ["36", "28", "32", "40", "45"],
        "correct": "A",
        "text": "Berdasarkan pola operasi pada kotak Diketahui, nilai x pada kotak Soal adalah ....",
        "rule": lambda a, b: (a + b, a * b),
        "expected": 36,
        "explanation": "Aturan pola: Bawah kiri = Atas kiri + Atas kanan (7 + 5 = 12; 9 + 4 = 13) dan Bawah kanan = Atas kiri × Atas kanan (7 × 5 = 35). Maka x = 9 × 4 = 36."
    },
    {
        "known": [[8, 3], [24, 15]],
        "target": [[10, 4], [40, "x"]],
        "options": ["18", "24", "28", "32", "36"],
        "correct": "B",
        "text": "Jika kedua kotak mengikuti aturan perhitungan yang sama, nilai x adalah ....",
        "rule": lambda a, b: (a * b, (a - b) * b),
        "expected": 24,
        "explanation": "Aturan pola: Bawah kiri = Atas kiri × Atas kanan (8 × 3 = 24; 10 × 4 = 40), sedangkan Bawah kanan = (Atas kiri − Atas kanan) × Atas kanan → (8 − 3) × 3 = 15. Jadi x = (10 − 4) × 4 = 24."
    },
    {
        "known": [[6, 8], [14, 10]],
        "target": [[9, 12], [21, "x"]],
        "options": ["13", "14", "16", "15", "18"],
        "correct": "D",
        "text": "Perhatikan hubungan keempat angka di kotak Diketahui. Nilai x pada kotak Soal adalah ....",
        "rule": lambda a, b: (a + b, int((a**2 + b**2) ** 0.5)),
        "expected": 15,
        "explanation": "Aturan pola: Bawah kiri = jumlah dua bilangan atas (6 + 8 = 14; 9 + 12 = 21). Bawah kanan merupakan sisi miring Tripel Pythagoras: √(6² + 8²) = 10, sehingga x = √(9² + 12²) = √225 = 15."
    },
    {
        "known": [[12, 4], [3, 48]],
        "target": [[18, 6], [3, "x"]],
        "options": ["96", "102", "104", "112", "108"],
        "correct": "E",
        "text": "Tentukan nilai x yang tepat berdasarkan kesamaan pola operasi kedua kotak berikut ....",
        "rule": lambda a, b: (a // b, a * b),
        "expected": 108,
        "explanation": "Aturan pola: Bawah kiri = Atas kiri ÷ Atas kanan (12 ÷ 4 = 3; 18 ÷ 6 = 3) dan Bawah kanan = Atas kiri × Atas kanan (12 × 4 = 48). Jadi x = 18 × 6 = 108."
    },
    {
        "known": [[5, 7], [18, 44]],
        "target": [[8, 6], [58, "x"]],
        "options": ["28", "30", "32", "36", "40"],
        "correct": "A",
        "text": "Perhatikan kedua kotak pasangan bilangan berikut. Nilai x yang memenuhi adalah ....",
        "rule": lambda a, b: (a**2 - b, b**2 - a),
        "expected": 28,
        "explanation": "Aturan pola: Bawah kiri = (Atas kiri)² − Atas kanan (5² − 7 = 18; 8² − 6 = 58) dan Bawah kanan = (Atas kanan)² − Atas kiri (7² − 5 = 44). Maka x = 6² − 8 = 36 − 8 = 28."
    },
    {
        "known": [[14, 9], [10, 23]],
        "target": [[17, 11], [12, "x"]],
        "options": ["24", "28", "26", "30", "32"],
        "correct": "B",
        "text": "Dengan menggunakan aturan pola bilangan yang sama pada kotak Diketahui, nilai x adalah ....",
        "rule": lambda a, b: (2 * (a - b), a + b),
        "expected": 28,
        "explanation": "Aturan pola: Bawah kiri = 2 × (Atas kiri − Atas kanan) → 2 × (14 − 9) = 10 dan 2 × (17 − 11) = 12 (cocok!). Bawah kanan = Atas kiri + Atas kanan (14 + 9 = 23). Jadi x = 17 + 11 = 28."
    },
    {
        "known": [[4, 6], [24, 20]],
        "target": [[5, 8], [40, "x"]],
        "options": ["22", "24", "26", "28", "30"],
        "correct": "C",
        "text": "Perhatikan kotak Diketahui dan kotak Soal di bawah ini. Nilai x yang tepat adalah ....",
        "rule": lambda a, b: (a * b, 2 * (a + b)),
        "expected": 26,
        "explanation": "Aturan pola: Bawah kiri = hasil kali atas (4 × 6 = 24; 5 × 8 = 40) dan Bawah kanan = 2 × (Atas kiri + Atas kanan) → 2 × (4 + 6) = 20. Maka x = 2 × (5 + 8) = 26."
    },
    {
        "known": [[15, 6], [9, 63]],
        "target": [[20, 8], [12, "x"]],
        "options": ["84", "90", "92", "96", "104"],
        "correct": "D",
        "text": "Nilai x yang tepat menggantikan tanda pada kotak Soal berikut adalah ....",
        "rule": lambda a, b: (a - b, (a - b) * (b + 1)),
        "expected": 108,
        "explanation": ""
    },
]
# Let's tweak question 9 & 10 cleanly so option D = 96 fits cleanly:
PBT_EXACT_SPECS[8] = {
    "known": [[15, 6], [9, 54]],
    "target": [[20, 8], [12, "x"]],
    "options": ["80", "84", "88", "96", "104"],
    "correct": "D",
    "text": "Nilai x yang tepat untuk melengkapi kotak pola bilangan berikut adalah ....",
    "rule": lambda a, b: (a - b, (a - b) * b),
    "expected": 96,
    "explanation": "Aturan pola: Bawah kiri = Atas kiri − Atas kanan (15 − 6 = 9; 20 − 8 = 12), lalu Bawah kanan = Bawah kiri × Atas kanan (9 × 6 = 54). Jadi x = 12 × 8 = 96."
}
PBT_EXACT_SPECS.append({
    "known": [[7, 4], [33, 28]],
    "target": [[9, 5], [56, "x"]],
    "options": ["36", "40", "42", "44", "45"],
    "correct": "E",
    "text": "Perhatikan pola operasi antarsel pada kedua kotak berikut. Nilai x adalah ....",
    "rule": lambda a, b: (a**2 - b**2, a * b),
    "expected": 45,
    "explanation": "Aturan pola: Bawah kiri = (Atas kiri)² − (Atas kanan)² → 7² − 4² = 49 − 16 = 33 dan 9² − 5² = 81 − 25 = 56 (cocok!). Bawah kanan = Atas kiri × Atas kanan (7 × 4 = 28). Maka x = 9 × 5 = 45."
})

for idx, q in enumerate(PBT_EXACT_SPECS, 1):
    a1, b1 = q["known"][0]
    a2, b2 = q["target"][0]
    assert q["rule"](a1, b1) == tuple(q["known"][1]), f"Known mismatch PBT #{idx}"
    r2_l, r2_r = q["rule"](a2, b2)
    assert r2_l == q["target"][1][0], f"Target left mismatch PBT #{idx}"
    assert r2_r == q["expected"], f"Expected mismatch PBT #{idx}"
    opt_idx = "ABCDE".index(q["correct"])
    assert q["options"][opt_idx] == str(q["expected"]), f"Option mismatch PBT #{idx}"


TBB_EXACT_SPECS = [
    {
        "rows": [[13, 6, 21], [5, 3, 6], [24, 9, "P"]],
        "options": ["12", "24", "45", "48", "65"],
        "correct": "C",
        "text": "Perhatikan tabel bilangan berikut. Nilai yang tepat untuk menggantikan P adalah ....",
        "rule": lambda r0, r1: (r0 - r1) * 3,
        "expected": 45,
        "explanation": "Pola per kolom: (Baris Atas − Baris Tengah) × 3 = Baris Bawah. Kolom 1: (13 − 5) × 3 = 24; Kolom 2: (6 − 3) × 3 = 9. Maka pada Kolom 3: P = (21 − 6) × 3 = 15 × 3 = 45."
    },
    {
        "rows": [[4, 12, 20], [10, 6, "P"], [18, 30, 66]],
        "options": ["13", "26", "12", "24", "28"],
        "correct": "B",
        "text": "Perhatikan tabel bilangan di bawah ini. Nilai P yang tepat adalah ....",
        "rule": lambda r0, r2: r2 - 2 * r0,
        "expected": 26,
        "explanation": "Pola per kolom: 2 × Baris Atas + Baris Tengah = Baris Bawah. Kolom 1: 2(4) + 10 = 18; Kolom 2: 2(12) + 6 = 30. Maka pada Kolom 3: 2(20) + P = 66 ⇒ 40 + P = 66 ⇒ P = 26."
    },
    {
        "rows": [[7, 9, 12], [5, 4, 6], [40, 41, "P"]],
        "options": ["78", "72", "80", "84", "96"],
        "correct": "A",
        "text": "Berdasarkan pola operasi bilangan pada tabel berikut, nilai P adalah ....",
        "rule": lambda r0, r1: r0 * r1 + r1,
        "expected": 78,
        "explanation": "Pola per kolom: (Baris Atas × Baris Tengah) + Baris Tengah = Baris Bawah (atau Baris Tengah × (Atas + 1)). Kolom 1: (7 × 5) + 5 = 40; Kolom 2: (9 × 4) + 4 = 40? Tunggu!"
    },
]
# Adjust TBB #3 so Kolom 2 = 40 & options clean!
TBB_EXACT_SPECS[2] = {
    "rows": [[7, 9, 12], [5, 4, 6], [40, 40, "P"]],
    "options": ["78", "72", "80", "84", "96"],
    "correct": "A",
    "text": "Berdasarkan pola operasi bilangan pada tabel berikut, nilai P adalah ....",
    "rule": lambda r0, r1: (r0 + 1) * r1,
    "expected": 78,
    "explanation": "Pola per kolom: (Baris Atas + 1) × Baris Tengah = Baris Bawah. Kolom 1: (7 + 1) × 5 = 40; Kolom 2: (9 + 1) × 4 = 40. Maka pada Kolom 3: P = (12 + 1) × 6 = 13 × 6 = 78."
}
TBB_EXACT_SPECS.extend([
    {
        "rows": [[6, 8, 11], [15, 22, "P"], [3, 4, 5]],
        "options": ["28", "30", "32", "35", "38"],
        "correct": "D",
        "text": "Perhatikan pola bilangan antarkolom pada tabel berikut. Nilai P yang tepat adalah ....",
        "rule": lambda r0, r2: r0 * r2 - r2,
        "expected": 50,
        "explanation": ""
    },
])
# Let's make TBB #4 exact & match option D = 35: Baris Tengah = (Atas + Bawah) * 2 + ? No: 6+3=9 vs 15 (×2 - 3); 8+4=12 vs 22 (×2 - 2)? Or 6*3 - 3 = 15; 8*4 - 10 no! Simple & crystal clear: Atas * 2 + Bawah = 6*2+3 = 15; 8*2+4 = 20 (wait 22: Atas*3 - Bawah = 18-3=15; 24-4=20; Atas*2 + Bawah = 15 -> 8*2+6=22? If r2=[3, 6, 5]: 6*2+3=15, 8*2+6=22, 11*2+5=27. Or 3*Atas - Bawah: 18-3=15, 24-2=22. Let's use r0=[6, 8, 11], r2=[3, 6, 13] -> 2*6+3=15, 2*8+6=22, 2*11+13=35! Option D = 35!)
TBB_EXACT_SPECS[3] = {
    "rows": [[6, 8, 11], [15, 22, "P"], [3, 6, 13]],
    "options": ["29", "31", "33", "35", "37"],
    "correct": "D",
    "text": "Perhatikan pola bilangan per kolom pada tabel berikut. Nilai P yang memenuhi adalah ....",
    "rule": lambda r0, r2: 2 * r0 + r2,
    "expected": 35,
    "explanation": "Pola per kolom: (2 × Baris Atas) + Baris Bawah = Baris Tengah. Kolom 1: 2(6) + 3 = 15; Kolom 2: 2(8) + 6 = 22. Maka pada Kolom 3: P = 2(11) + 13 = 22 + 13 = 35."
}
TBB_EXACT_SPECS.extend([
    {
        "rows": [[18, 24, 32], [6, 8, 4], [12, 16, "P"]],
        "options": ["16", "20", "24", "28", "32"],
        "correct": "E",
        "text": "Jika setiap kolom pada tabel berikut memenuhi pola operasi yang sama, nilai P adalah ....",
        "rule": lambda r0, r1: (r0 // r1) * 4,
        "expected": 32,
        "explanation": "Pola per kolom: (Baris Atas ÷ Baris Tengah) × 4 = Baris Bawah. Kolom 1: (18 ÷ 6) × 4 = 12; Kolom 2: (24 ÷ 8) × 4 = 12? Tunggu!"
    }
])
# Fix TBB #5 cleanly: (18/6)*4 = 12, (24/6)*4 = 16 -> use r1 = [6, 6, 4], or simpler: r0 - r1: 18 - 6 = 12, 24 - 8 = 16 -> 32 - 4 = 28? Or (r0 // r1) * 4 with r1=[6, 6, 4]: 3*4=12, 4*4=16, 8*4=32! Even cleaner: r0=[18, 24, 32], r1=[3, 4, 8] -> r0/r1 = 6, 6, 4. What gives 12, 16, 32? (r0 / r1) * ? No: 18 - 6 = 12, 24 - 8 = 16, 32 - 4 = 28 (Option D) or 18*2/3 = 12! Let's use (r0 ÷ r1) × 4 with r0=[18, 24, 32], r1=[6, 6, 4] -> 12, 16, 32 (E)!
TBB_EXACT_SPECS[4] = {
    "rows": [[18, 24, 32], [6, 6, 4], [12, 16, "P"]],
    "options": ["16", "20", "24", "28", "32"],
    "correct": "E",
    "text": "Jika setiap kolom pada tabel berikut memenuhi pola operasi yang sama, nilai P adalah ....",
    "rule": lambda r0, r1: (r0 // r1) * 4,
    "expected": 32,
    "explanation": "Pola per kolom: (Baris Atas ÷ Baris Tengah) × 4 = Baris Bawah. Kolom 1: (18 ÷ 6) × 4 = 12; Kolom 2: (24 ÷ 6) × 4 = 16. Maka pada Kolom 3: P = (32 ÷ 4) × 4 = 8 × 4 = 32."
}
# #6 (A), #7 (B), #8 (C), #9 (D), #10 (E)
TBB_EXACT_SPECS.extend([
    {
        "rows": [[9, 14, 17], [11, 6, 3], [25, 25, "P"]],
        "options": ["25", "20", "24", "28", "30"],
        "correct": "A",
        "text": "Perhatikan pola jumlah tiap kolom pada tabel berikut. Nilai P yang tepat adalah ....",
        "rule": lambda r0, r1: (r0 + r1) + 5,
        "expected": 25,
        "explanation": "Setiap kolom memiliki jumlah bilangan konstan sebesar 45 (atau pola Atas + Tengah + 5 = Bawah). Kolom 1: 9 + 11 + 25 = 45 (dan 9 + 11 + 5 = 25); Kolom 2: 14 + 6 + 25 = 45. Jadi Kolom 3: P = 45 − (17 + 3) = 25."
    },
    {
        "rows": [[5, 7, 9], [8, 10, 12], [32, 60, "P"]],
        "options": ["92", "96", "98", "104", "108"],
        "correct": "B",
        "text": "Tentukan nilai P yang tepat untuk melengkapi tabel bilangan berikut ....",
        "rule": lambda r0, r1: r0 * r1 - r1,
        "expected": 96,
        "explanation": "Pola per kolom: (Baris Atas − 1) × Baris Tengah = Baris Bawah. Kolom 1: (5 − 1) × 8 = 32; Kolom 2: (7 − 1) × 10 = 60. Maka pada Kolom 3: P = (9 − 1) × 12 = 8 × 12 = 96."
    },
    {
        "rows": [[12, 15, 21], [7, 9, 13], [19, 24, "P"]],
        "options": ["30", "32", "34", "36", "38"],
        "correct": "C",
        "text": "Perhatikan pola pada tabel tiga kolom berikut. Nilai P yang tepat adalah ....",
        "rule": lambda r0, r1: r0 + r1,
        "expected": 34,
        "explanation": "Pola horizontal maupun vertikal konsisten: secara vertikal, Baris Bawah = Baris Atas + Baris Tengah (12 + 7 = 19; 15 + 9 = 24), maka P = 21 + 13 = 34. (Secara horizontal baris 1 & 2 bertambah +3 lalu +6, sehingga baris 3 pun bertambah +5 lalu +10: 19 → 24 → 34)."
    },
    {
        "rows": [[8, 11, 15], [3, 5, 7], [55, 96, "P"]],
        "options": ["144", "156", "164", "176", "184"],
        "correct": "D",
        "text": "Nilai P yang paling tepat untuk mengisi sel kosong pada tabel berikut adalah ....",
        "rule": lambda r0, r1: r0**2 - r1**2,
        "expected": 176,
        "explanation": "Pola per kolom menggunakan selisih kuadrat: (Baris Atas)² − (Baris Tengah)² = Baris Bawah. Kolom 1: 8² − 3² = 64 − 9 = 55; Kolom 2: 11² − 5² = 121 − 25 = 96. Maka pada Kolom 3: P = 15² − 7² = 225 − 49 = 176."
    },
    {
        "rows": [[36, 49, 64], [5, 8, 11], [11, 15, "P"]],
        "options": ["15", "16", "17", "18", "19"],
        "correct": "E",
        "text": "Perhatikan pola hubungan akar dan penjumlahan pada tabel berikut. Nilai P adalah ....",
        "rule": lambda r0, r1: int(r0**0.5) + r1,
        "expected": 19,
        "explanation": "Pola per kolom: √(Baris Atas) + Baris Tengah = Baris Bawah. Kolom 1: √36 + 5 = 6 + 5 = 11; Kolom 2: √49 + 8 = 7 + 8 = 15. Maka pada Kolom 3: P = √64 + 11 = 8 + 11 = 19."
    },
])

# Validate all TBB rules strictly
for idx, q in enumerate(TBB_EXACT_SPECS, 1):
    rows = q["rows"]
    target_row = next(r for r in range(3) if "P" in rows[r])
    for c in range(3):
        vals = [rows[0][c], rows[1][c], rows[2][c]]
        if target_row == 2:
            res = q["rule"](vals[0], vals[1])
            exp = q["expected"] if vals[2] == "P" else vals[2]
        elif target_row == 1:
            res = q["rule"](vals[0], vals[2])
            exp = q["expected"] if vals[1] == "P" else vals[1]
        assert res == exp, f"TBB #{idx} col {c} mismatch: {res} != {exp}"
    opt_idx = "ABCDE".index(q["correct"])
    assert q["options"][opt_idx] == str(q["expected"]), f"TBB #{idx} option mismatch"


# 10 additional Standard Sequence & Sum Questions for tiu-num-deret-aritmatika (orders 11..20)
ARIT_STANDARD_EXTRA = [
    {
        "questionText": "Diketahui barisan aritmatika biasa: 7, 13, 19, 25, .... Nilai suku ke-18 barisan tersebut adalah ....",
        "options": ["109", "103", "115", "119", "121"],
        "correct": "A",
        "expected": 109,
        "check": lambda: 7 + (18 - 1) * 6,
        "explanation": "Dari barisan berurutan diperoleh suku pertama a = 7 dan beda b = 13 − 7 = 6. Menggunakan rumus suku ke-n standar: U₁₈ = a + (18 − 1)b = 7 + 17 × 6 = 7 + 102 = 109."
    },
    {
        "questionText": "Diketahui barisan aritmatika menurun: 94, 87, 80, 73, .... Bilangan −4 merupakan suku ke-....",
        "options": ["14", "15", "16", "17", "18"],
        "correct": "B",
        "expected": 15,
        "check": lambda: 1 + (-4 - 94) // (-7),
        "explanation": "Diperoleh a = 94 dan beda negatif b = 87 − 94 = −7. Substitusi ke Uₙ = a + (n − 1)b ⇒ −4 = 94 + (n − 1)(−7) ⇒ −98 = −7(n − 1) ⇒ n − 1 = 14 ⇒ n = 15."
    },
    {
        "questionText": "Jumlah 20 suku pertama (S₂₀) dari deret aritmatika 4 + 9 + 14 + 19 + ... adalah ....",
        "options": ["980", "1.010", "1.030", "1.050", "1.090"],
        "correct": "C",
        "expected": 1030,
        "check": lambda: 20 * (2 * 4 + 19 * 5) // 2,
        "explanation": "Dari deret diperoleh a = 4 dan b = 9 − 4 = 5. Gunakan rumus Sₙ = (n / 2)[2a + (n − 1)b] ⇒ S₂₀ = (20 / 2)[2(4) + 19(5)] = 10 × (8 + 95) = 10 × 103 = 1.030."
    },
    {
        "questionText": "Suatu deret aritmatika memiliki suku pertama 11 dan suku ke-15 sebesar 67. Jumlah 15 suku pertama deret tersebut adalah ....",
        "options": ["540", "565", "575", "585", "615"],
        "correct": "D",
        "expected": 585,
        "check": lambda: 15 * (11 + 67) // 2,
        "explanation": "Karena a = U₁ = 11 dan U₁₅ = 67 sudah diketahui, langsung gunakan rumus singkat Sₙ = (n / 2)(a + Uₙ) ⇒ S₁₅ = (15 / 2)(11 + 67) = (15 / 2) × 78 = 15 × 39 = 585."
    },
    {
        "questionText": "Dalam suatu barisan aritmatika standar diketahui U₃ = 14 dan U₇ = 30. Jumlah 10 suku pertama (S₁₀) deret tersebut adalah ....",
        "options": ["210", "220", "230", "235", "240"],
        "correct": "E",
        "expected": 240,
        "check": lambda: 10 * (2 * 6 + 9 * 4) // 2,
        "explanation": "Beda barisan b = (30 − 14) / (7 − 3) = 16 / 4 = 4. Suku pertama a = U₃ − 2b = 14 − 8 = 6. Jadi S₁₀ = (10 / 2)[2(6) + 9(4)] = 5 × (12 + 36) = 5 × 48 = 240."
    },
    {
        "questionText": "Pada sebuah barisan aritmatika berurutan diketahui suku tengahnya adalah 32 dan banyaknya suku ada 13. Jumlah seluruh 13 suku deret tersebut adalah ....",
        "options": ["416", "403", "429", "442", "455"],
        "correct": "A",
        "expected": 416,
        "check": lambda: 13 * 32,
        "explanation": "Untuk n ganjil berlaku sifat simetri Sₙ = n × U_tengah. Karena n = 13 dan U_tengah = 32, maka S₁₃ = 13 × 32 = 416 (tanpa perlu mengetahui nilai a maupun beda b)."
    },
    {
        "questionText": "Jumlah tiga bilangan berurutan dalam barisan aritmatika adalah 54, sedangkan hasil kali bilangan terkecil dan terbesarnya 308. Beda positif barisan tersebut adalah ....",
        "options": ["3", "4", "5", "6", "7"],
        "correct": "B",
        "expected": 4,
        "check": lambda: 4 if (14 + 18 + 22 == 54 and 14 * 22 == 308) else -1,
        "explanation": "Misalkan tiga suku berurutan adalah (m − b), m, (m + b). Jumlahnya 3m = 54 ⇒ suku tengah m = 18. Maka (18 − b)(18 + b) = 308 ⇒ 324 − b² = 308 ⇒ b² = 16 ⇒ b = 4 (ketiga bilangan: 14, 18, 22)."
    },
    {
        "questionText": "Sebuah gedung seminar menyusun 12 baris kursi: baris terdepan berisi 16 kursi dan setiap baris di belakangnya selalu bertambah 3 kursi. Total kapasitas kursi di gedung tersebut adalah ....",
        "options": ["360", "378", "390", "402", "420"],
        "correct": "C",
        "expected": 390,
        "check": lambda: 12 * (2 * 16 + 11 * 3) // 2,
        "explanation": "Diketahui a = 16, b = 3, dan n = 12 baris. Karena ditanyakan total seluruh kursi, gunakan deret S₁₂ = (12 / 2)[2(16) + 11(3)] = 6 × (32 + 33) = 6 × 65 = 390 kursi."
    },
    {
        "questionText": "Diketahui barisan aritmatika memiliki U₂ + U₆ + U₁₀ = 63. Nilai suku ke-6 (U₆) pada barisan tersebut adalah ....",
        "options": ["18", "19", "20", "21", "23"],
        "correct": "D",
        "expected": 21,
        "check": lambda: 63 // 3,
        "explanation": "Gunakan sifat simetri barisan aritmatika: karena 2 + 10 = 2 × 6, maka U₂ + U₁₀ = 2U₆. Substitusi ke persamaan: 2U₆ + U₆ = 63 ⇒ 3U₆ = 63 ⇒ U₆ = 21."
    },
    {
        "questionText": "Seorang pegawai menabung setiap bulan dengan pola aritmatika: bulan ke-1 sebesar Rp250.000, bulan ke-2 Rp300.000, bulan ke-3 Rp350.000, dan seterusnya. Total tabungan pegawai tersebut selama tepat 1 tahun (12 bulan) adalah ....",
        "options": ["Rp5.700.000", "Rp6.000.000", "Rp6.150.000", "Rp6.200.000", "Rp6.300.000"],
        "correct": "E",
        "expected": 6300000,
        "check": lambda: 12 * (2 * 250000 + 11 * 50000) // 2,
        "explanation": "Diketahui a = 250.000, beda b = 50.000, dan n = 12 bulan. Total tabungan adalah S₁₂ = (12 / 2)[2(250.000) + 11(50.000)] = 6 × (500.000 + 550.000) = 6 × 1.050.000 = Rp6.300.000."
    },
]

for idx, q in enumerate(ARIT_STANDARD_EXTRA, 11):
    assert q["check"]() == q["expected"], f"Arit extra #{idx} math fail"


# --- HTML/PDF builder for 2 new TIU modules ---
PDF_CSS = """
@page { size: A4; margin: 12mm 13mm 16mm 13mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Segoe UI', 'Inter', Arial, sans-serif; color: #0f172a; font-size: 9.7pt; line-height: 1.5; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.hero { border-radius: 12px; overflow: hidden; border: 1.5px solid #cbd5e1; margin-bottom: 12px; background: #fff; }
.hero-top { padding: 13px 16px 11px 16px; color: #fff; }
.badge { display: inline-block; font-size: 7.8pt; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; background: rgba(255,255,255,0.2); padding: 3px 9px; border-radius: 999px; margin-bottom: 6px; }
h1 { margin: 0 0 4px 0; font-size: 16.5pt; font-weight: 800; line-height: 1.2; }
.subtitle { margin: 0; font-size: 9.1pt; opacity: 0.94; }
.hero-banner { border-top: 1px solid #e2e8f0; background: #f8fafc; padding: 10px 16px; }
.hero-banner svg { display: block; width: 100%; height: auto; }
.card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 11px 14px; margin-bottom: 11px; background: #fff; }
.intro-card { border-left: 4px solid var(--accent); background: var(--accent-soft); }
h2.sec-title { margin: 12px 0 7px 0; font-size: 11.4pt; font-weight: 800; color: var(--accent); border-bottom: 1.5px solid #e2e8f0; padding-bottom: 4px; break-after: avoid; }
.svg-wrap { border: 1px solid #cbd5e1; border-radius: 10px; overflow: hidden; margin: 8px 0 11px 0; background: #f8fafc; padding: 8px; text-align: center; }
.svg-wrap svg { max-width: 100%; height: auto; display: inline-block; }
table.data-table { width: 100%; border-collapse: collapse; margin: 6px 0 11px 0; font-size: 8.7pt; }
table.data-table th { background: var(--accent); color: #fff; text-align: left; padding: 6.5px 8px; font-weight: 700; }
table.data-table td { border: 1px solid #cbd5e1; padding: 6px 8px; vertical-align: top; color: #1e293b; }
table.data-table tr:nth-child(even) td { background: #f8fafc; }
.traps-box { border: 1px solid #fecaca; border-left: 4px solid #dc2626; background: #fef2f2; border-radius: 9px; padding: 9px 13px; margin: 9px 0 11px 0; break-inside: avoid; }
.traps-box h3 { margin: 0 0 5px 0; font-size: 9.8pt; font-weight: 800; color: #991b1b; }
.traps-box ul { margin: 0; padding-left: 16px; font-size: 8.9pt; color: #7f1d1d; }
.case-card { border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px 13px; margin-bottom: 10px; background: #fff; break-inside: avoid; }
.case-title { font-size: 9.9pt; font-weight: 800; color: var(--accent); margin: 0 0 6px 0; }
.case-ans { display: inline-block; background: #ecfdf5; border: 1px solid #6ee7b7; color: #065f46; font-weight: 700; font-size: 8.8pt; padding: 4px 10px; border-radius: 6px; margin-top: 5px; }
.avoid-break { break-inside: avoid; }
"""


def stamp_footer(pdf_path: Path, title: str) -> int:
    doc = fitz.open(str(pdf_path))
    total = len(doc)
    tmp_path = pdf_path.with_suffix(".tmp.pdf")
    for idx, page in enumerate(doc):
        r = page.rect
        page.draw_line((36, r.height - 28), (r.width - 36, r.height - 28), color=(0.82, 0.85, 0.90), width=0.6)
        page.insert_text((36, r.height - 16), f"Modul Resmi CAT CPNS 2026 — Seri Pendalaman TIU | {title}", fontsize=7.6, color=(0.39, 0.45, 0.55))
        page.insert_text((r.width - 108, r.height - 16), f"Halaman {idx + 1} dari {total}", fontsize=7.8, color=(0.15, 0.25, 0.45))
    doc.save(str(tmp_path), garbage=4, deflate=True)
    doc.close()
    os.replace(str(tmp_path), str(pdf_path))
    return total


def main():
    PBT_IMG_DIR.mkdir(parents=True, exist_ok=True)
    TBB_IMG_DIR.mkdir(parents=True, exist_ok=True)
    SCRATCH_JSON.parent.mkdir(parents=True, exist_ok=True)

    pbt_questions = []
    for i, q in enumerate(PBT_EXACT_SPECS, 1):
        fname = f"pbt-{i:02d}.svg"
        (PBT_IMG_DIR / fname).write_text(make_2x2_svg(q["known"], q["target"], "x"), encoding="utf-8")
        pbt_questions.append({
            "subCategory": "Penalaran Numerikal & Deret",
            "subSubCategory": "Pola Bilangan dalam Tabel",
            "questionText": q["text"],
            "imageUrl": f"/soal-images/pola-bilangan-tabel/{fname}",
            "optionA": q["options"][0],
            "optionB": q["options"][1],
            "optionC": q["options"][2],
            "optionD": q["options"][3],
            "optionE": q["options"][4],
            "correctOption": q["correct"],
            "explanation": q["explanation"],
            "order": i,
        })

    tbb_questions = []
    for i, q in enumerate(TBB_EXACT_SPECS, 1):
        fname = f"tbb-{i:02d}.svg"
        (TBB_IMG_DIR / fname).write_text(make_3x3_svg(q["rows"], "P"), encoding="utf-8")
        tbb_questions.append({
            "subCategory": "Penalaran Numerikal & Deret",
            "subSubCategory": "Tabel Barisan Bilangan",
            "questionText": q["text"],
            "imageUrl": f"/soal-images/tabel-barisan-bilangan/{fname}",
            "optionA": q["options"][0],
            "optionB": q["options"][1],
            "optionC": q["options"][2],
            "optionD": q["options"][3],
            "optionE": q["options"][4],
            "correctOption": q["correct"],
            "explanation": q["explanation"],
            "order": i,
        })

    arit_extra_formatted = []
    for idx, q in enumerate(ARIT_STANDARD_EXTRA, 11):
        arit_extra_formatted.append({
            "subCategory": "Penalaran Numerikal & Deret",
            "subSubCategory": "Barisan & Deret Aritmatika (Standar & Model Tabel)",
            "questionText": q["questionText"],
            "imageUrl": None,
            "optionA": q["options"][0],
            "optionB": q["options"][1],
            "optionC": q["options"][2],
            "optionD": q["options"][3],
            "optionE": q["options"][4],
            "correctOption": q["correct"],
            "explanation": q["explanation"],
            "order": idx,
        })

    # Render 2 PDFs
    pdf_specs = [
        {
            "slug": "tiu-num-pola-bilangan-tabel",
            "title": "Pola Bilangan dalam Tabel",
            "badge": "Sub-Bab Numerikal · Pola Operasi Tersembunyi 2×2",
            "subtitle": "Menaklukkan Soal Kotak 2×2 Diketahui & Soal (Kuadrat-Selisih, Pythagoras, Kali-Silang & Operasi Simetris)",
            "accent": "#1e40af",
            "accent_soft": "#eff6ff",
            "banner_svg": make_2x2_svg([[9, 11], [70, 112]], [[4, 3], [13, "x"]], "x"),
            "intro": (
                "<strong>Pola Bilangan dalam Tabel (Kotak 2×2)</strong> berbeda dengan barisan/deret aritmatika berurutan biasa karena tidak mencari "
                "selisih konstan (<i>b</i>) antar-suku, melainkan menemukan <strong>rumus operasi hitung rahasia</strong> yang menghubungkan sel-sel pada "
                "kotak <em>Diketahui</em> lalu mengujinya pada kotak <em>Soal</em>."
            ),
            "table_title": "5 Pola Operasi Kotak 2×2 yang Paling Sering Keluar",
            "table_headers": ["Tipe Pola Kotak", "Rumus Contoh pada Sel [a, b / c, d]", "Cara Cek Cepat ≤ 15 Detik"],
            "table_rows": [
                ["1. Kuadrat − Pasangan", "c = a² − b ; d = b² − a", "Jika sel bawah melonjak mendekati kuadrat sel atas (mis. 9 → 70 dekat 81)."],
                ["2. Jumlah & Kali", "c = a + b ; d = a × b (atau a ÷ b)", "Langsung jumlahkan & kalikan dua angka atas."],
                ["3. Selisih & Faktor", "c = a × b ; d = (a − b) × b", "Cek apakah sel bawah kelipatan dari selisih dua sel atas."],
                ["4. Tripel Pythagoras", "c = a + b ; d = √(a² + b²)", "Waspada pasangan 3–4–5, 6–8–10, 9–12–15, 5–12–13!"],
                ["5. Selisih Kuadrat", "c = a² − b² = (a−b)(a+b) ; d = a × b", "Gunakan sifat selisih kuadrat agar tidak perlu mengkuadratkan angka besar."],
            ],
            "traps": [
                "Memaksakan pola barisan aritmatika (+b) saat selisih antarsel di kotak 2×2 melonjak tajam (seperti 9, 11 → 70, 112).",
                "Menentukan rumus hanya dari 1 sel (misal cuma cek c = 4² − 3 = 13) tanpa memastikan rumus yang sama berlaku juga pada kotak Diketahui!",
            ],
            "cases": [
                ("Studi Kasus 1: Soal Model Kotak 2×2 Kuadrat Silang", make_2x2_svg([[9, 11], [70, 112]], [[4, 3], [13, "x"]], "x"),
                 ["Bandingkan sel atas [9, 11] dengan bawah [70, 112]: 9² = 81 (kurangi 11 → 70) dan 11² = 121 (kurangi 9 → 112).",
                  "Validasi pada kotak Soal: 4² − 3 = 16 − 3 = 13 (cocok!).",
                  "Hitung target kanan bawah: x = 3² − 4 = 9 − 4 = 5."], "x = 5"),
                ("Studi Kasus 2: Kombinasi Perkalian & Pengurangan", make_2x2_svg([[8, 3], [24, 15]], [[10, 4], [40, "x"]], "x"),
                 ["Cek bawah kiri: 8 × 3 = 24 dan 10 × 4 = 40 (cocok!).",
                  "Cek bawah kanan kotak Diketahui: (8 − 3) × 3 = 5 × 3 = 15.",
                  "Terapkan ke kotak Soal: x = (10 − 4) × 4 = 6 × 4 = 24."], "x = 24"),
            ],
        },
        {
            "slug": "tiu-num-tabel-barisan-bilangan",
            "title": "Tabel Barisan Bilangan",
            "badge": "Sub-Bab Numerikal · Matriks Angka 3×3",
            "subtitle": "Strategi Menemukan Nilai P pada Tabel 3×3 (Operasi Kolom, Operasi Baris, Jumlah Konstan & Akar-Kuadrat)",
            "accent": "#0f766e",
            "accent_soft": "#f0fdfa",
            "banner_svg": make_3x3_svg([[13, 6, 21], [5, 3, 6], [24, 9, "P"]], "P"),
            "intro": (
                "<strong>Tabel Barisan Bilangan (Matriks Angka 3×3)</strong> menyajikan grid angka 3×3 atau 3×4 dengan satu sel kosong bertanda <em>P</em> atau <em>X</em>. "
                "Berbeda dari tabel deret aritmatika (2 kolom: Suku ke- | Nilai), soal ini menuntut ketajaman membaca <strong>operasi aritmatika antar-baris dalam kolom</strong> "
                "atau <strong>antar-kolom dalam baris</strong>."
            ),
            "table_title": "Protokol 4 Arah Cek Cepat Tabel 3×3 (Target ≤ 25 Detik)",
            "table_headers": ["Urutan Uji", "Rumus Tipikal", "Contoh Indikasi di Tabel"],
            "table_rows": [
                ["1. Vertikal Kolom (A, B → C)", "k·A ± B = C atau (A − B) × k = C", "Baris paling bawah bernilai jauh lebih besar/kecil daripada dua baris di atasnya."],
                ["2. Vertikal Kolom (A, C → B)", "2·A + C = B atau √A + C", "Nilai besar berada di baris TENGAH (P berada di tengah kolom 3)."],
                ["3. Jumlah Baris/Kolom Konstan", "A + B + C = Tetap (mis. 45)", "Dua kolom pertama penjumlahan seluruh selnya menghasilkan total yang sama persis."],
                ["4. Akar / Selisih Kuadrat", "A² − B² = C atau √A + B = C", "Satu baris berisi bilangan kuadrat sempurna (16, 25, 36, 49, 64, 81)."],
            ],
            "traps": [
                "Mencoba mencari pola horizontal ke samping padahal dua baris di atasnya tidak membentuk deret berpola — segera ganti haluan cek VERTIKAL per kolom!",
                "Hanya menguji rumus di Kolom 1 tanpa mengonfirmasi di Kolom 2 sebelum menghitung nilai P di Kolom 3.",
            ],
            "cases": [
                ("Studi Kasus 1: Selisih Vertikal Dikali Faktor Tetap", make_3x3_svg([[13, 6, 21], [5, 3, 6], [24, 9, "P"]], "P"),
                 ["Uji Kolom 1: 13 − 5 = 8 → agar menjadi 24 dikali 3.",
                  "Validasi di Kolom 2: (6 − 3) × 3 = 3 × 3 = 9 (cocok 100%!).",
                  "Hitung Kolom 3: P = (21 − 6) × 3 = 15 × 3 = 45."], "P = 45"),
                ("Studi Kasus 2: Target di Baris Tengah Tabel", make_3x3_svg([[4, 12, 20], [10, 6, "P"], [18, 30, 66]], "P"),
                 ["Lihat Kolom 1 (4, 10, 18) dan Kolom 2 (12, 6, 30): 2(4) + 10 = 18 dan 2(12) + 6 = 30.",
                  "Terapkan rumus 2×Atas + Tengah = Bawah ke Kolom 3: 2(20) + P = 66 ⇒ 40 + P = 66 ⇒ P = 26."], "P = 26"),
            ],
        },
    ]

    pdfs_map = json.loads(PDF_MAP_PATH.read_text(encoding="utf-8"))
    stats_map = json.loads(STATS_PATH.read_text(encoding="utf-8"))

    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page()
        for spec in pdf_specs:
            slug = spec["slug"]
            out_file = PDF_DIR / f"{slug}.pdf"
            ths = "".join(f"<th>{h}</th>" for h in spec["table_headers"])
            trs = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in row) + "</tr>" for row in spec["table_rows"])
            traps_li = "".join(f"<li>{t}</li>" for t in spec["traps"])
            case_blocks = []
            for idx_c, (ctitle, csvg, csteps, cans) in enumerate(spec["cases"]):
                lis = "".join(f"<li>{s}</li>" for s in csteps)
                block = (
                    f'<div class="case-card"><div class="case-title">{ctitle}</div>'
                    f'<div class="svg-wrap" style="margin:4px 0 8px 0;">{csvg}</div>'
                    f'<ol style="margin:0 0 6px 0;padding-left:16px;font-size:8.9pt;">{lis}</ol>'
                    f'<div class="case-ans">Jawaban Tepat: {cans}</div></div>'
                )
                if idx_c == 0:
                    block = f'<div class="avoid-break"><h2 class="sec-title">Studi Kasus &amp; Pembahasan HOTS</h2>{block}</div>'
                case_blocks.append(block)

            html = f"""<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"/><style>:root {{ --accent: {spec['accent']}; --accent-soft: {spec['accent_soft']}; }}{PDF_CSS}</style></head>
<body>
  <div class="hero">
    <div class="hero-top" style="background: linear-gradient(125deg, {spec['accent']}, #0f172a 140%);">
      <div class="badge">{spec['badge']}</div>
      <h1>{spec['title']}</h1>
      <p class="subtitle">{spec['subtitle']}</p>
    </div>
    <div class="hero-banner">{spec['banner_svg']}</div>
  </div>
  <div class="card intro-card avoid-break">{spec['intro']}</div>
  <div class="avoid-break"><h2 class="sec-title">{spec['table_title']}</h2>
  <table class="data-table"><thead><tr>{ths}</tr></thead><tbody>{trs}</tbody></table></div>
  <div class="traps-box"><h3>⚠ Jebakan Klasik &amp; Cara Menghindarinya</h3><ul>{traps_li}</ul></div>
  {"".join(case_blocks)}
</body></html>"""
            page.set_content(html, wait_until="load")
            page.pdf(path=str(out_file), format="A4", print_background=True, margin={"top": "12mm", "right": "13mm", "bottom": "16mm", "left": "13mm"})
            pages = stamp_footer(out_file, spec["title"])
            pdfs_map[slug] = [f"/materi-pdfs/{slug}.pdf"]
            stats_map[slug] = {"sources": 1, "pages": pages}
            print(f"[OK] {slug}.pdf -> {pages} hal ({round(out_file.stat().st_size / 1024, 1)} KB)")
        browser.close()

    PDF_MAP_PATH.write_text(json.dumps(pdfs_map, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    STATS_PATH.write_text(json.dumps(stats_map, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    payload = {
        "aritExtra": arit_extra_formatted,
        "newModules": [
            {
                "slug": "tiu-num-pola-bilangan-tabel",
                "title": "Pola Bilangan dalam Tabel",
                "category": "TIU",
                "level": 2,
                "parentSlug": "tiu-penalaran-numerikal",
                "sourceRef": "Modul Digital CAT CPNS 2026 (Pola Kotak 2×2 & Berhitung Operasi Tersembunyi)",
                "materialPdfUrls": ["/materi-pdfs/tiu-num-pola-bilangan-tabel.pdf"],
                "description": "Menentukan nilai x pada pasangan kotak bilangan 2×2 (Diketahui & Soal) menggunakan pola kuadrat-selisih, Tripel Pythagoras, kali-silang, dan kombinasi operasi aljabar.",
                "content": "## Pola Bilangan dalam Tabel (Kotak 2×2)\n\nTipe soal ini menyajikan dua kotak 2×2 (**Diketahui** dan **Soal**). Berbeda dari barisan aritmatika biasa, angka di dalam kotak dihubungkan oleh aturan operasi antar-sel (seperti $a^2 - b$, $a \\times b$, $(a-b)\\times b$, atau Tripel Pythagoras).\n\n### Langkah Cepat\n1. Uji kombinasi baris atas pada kotak **Diketahui** untuk mendapatkan kedua sel bawah.\n2. Verifikasi aturan pada sel yang sudah terisi di kotak **Soal**.\n3. Terapkan aturan yang sama untuk menentukan nilai $x$.",
                "order": 83,
                "exampleQuestions": pbt_questions,
            },
            {
                "slug": "tiu-num-tabel-barisan-bilangan",
                "title": "Tabel Barisan Bilangan",
                "category": "TIU",
                "level": 2,
                "parentSlug": "tiu-penalaran-numerikal",
                "sourceRef": "Modul Digital CAT CPNS 2026 (Matriks Angka 3×3 & Operasi Kolom/Baris)",
                "materialPdfUrls": ["/materi-pdfs/tiu-num-tabel-barisan-bilangan.pdf"],
                "description": "Menentukan nilai P pada tabel matriks angka 3×3 melalui analisis operasi vertikal per kolom, horizontal per baris, jumlah konstan, serta pola akar/kuadrat.",
                "content": "## Tabel Barisan Bilangan (Matriks Angka 3×3)\n\nSoal **Tabel Barisan Bilangan** menampilkan matriks angka 3 baris × 3 kolom dengan satu nilai kosong ($P$). Pola perubahan paling sering bergerak **vertikal per kolom** atau mengikuti jumlah konstan antarkolom.\n\n### 4 Arah Cek Cepat\n1. Uji operasi dua angka di kolom 1 & 2 terhadap angka ketiga pada kolom yang sama.\n2. Jika $P$ di tengah, periksa rumus dari baris atas & bawah.\n3. Cek kesamaan total jumlah per kolom/baris.\n4. Waspadai angka kuadrat sempurna ($36, 49, 64$) yang menandakan operasi $\\sqrt{A}$ atau selisih kuadrat.",
                "order": 84,
                "exampleQuestions": tbb_questions,
            },
        ],
    }
    SCRATCH_JSON.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    print("Selesai generate 20 SVG soal, 2 PDF materi, dan payload JSON.")


if __name__ == "__main__":
    main()
