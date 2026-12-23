# -*- coding: utf-8 -*-
"""Ilustrasi editorial SVG 16:9 dan diagram teknis (Venn, Geometri, Matriks, Kubus, Figural) untuk 32 modul TIU."""


def editorial_banner_svg(theme: str) -> str:
    """Mengembalikan banner ilustrasi vektor flat-editorial beresolusi tak terbatas."""
    if theme == "verbal":
        return """
<svg viewBox="0 0 800 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgV" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#eff6ff"/><stop offset="100%" stop-color="#f8fafc"/>
    </linearGradient>
  </defs>
  <rect width="800" height="185" fill="url(#bgV)"/>
  <circle cx="110" cy="40" r="70" fill="#dbeafe" opacity="0.55"/>
  <circle cx="690" cy="150" r="85" fill="#fef3c7" opacity="0.65"/>
  <!-- Open book center-left -->
  <g transform="translate(150,42)">
    <path d="M10,20 Q70,5 125,22 L125,112 Q70,96 10,112 Z" fill="#ffffff" stroke="#1e3a8a" stroke-width="3"/>
    <path d="M125,22 Q180,5 240,20 L240,112 Q180,96 125,112 Z" fill="#ffffff" stroke="#1e3a8a" stroke-width="3"/>
    <line x1="28" y1="42" x2="105" y2="42" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/>
    <line x1="28" y1="58" x2="98" y2="58" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
    <line x1="28" y1="74" x2="108" y2="74" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
    <line x1="145" y1="42" x2="220" y2="42" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
    <line x1="145" y1="58" x2="212" y2="58" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
    <line x1="145" y1="74" x2="195" y2="74" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
  </g>
  <!-- Semantic network nodes center-right -->
  <g transform="translate(465,30)">
    <line x1="55" y1="55" x2="145" y2="25" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 4"/>
    <line x1="55" y1="55" x2="165" y2="95" stroke="#0d9488" stroke-width="2.5"/>
    <line x1="145" y1="25" x2="235" y2="62" stroke="#d97706" stroke-width="2.5"/>
    <line x1="165" y1="95" x2="235" y2="62" stroke="#2563eb" stroke-width="2.5"/>
    <circle cx="55" cy="55" r="26" fill="#1e3a8a"/>
    <rect x="42" y="47" width="26" height="4" rx="2" fill="#ffffff"/>
    <rect x="42" y="56" width="18" height="4" rx="2" fill="#93c5fd"/>
    <circle cx="145" cy="25" r="20" fill="#2563eb"/>
    <circle cx="145" cy="25" r="8" fill="#ffffff"/>
    <circle cx="165" cy="95" r="22" fill="#0d9488"/>
    <path d="M156,95 L163,102 L175,88" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="235" cy="62" r="24" fill="#d97706"/>
    <polygon points="235,48 246,72 224,72" fill="#ffffff"/>
  </g>
</svg>"""
    if theme == "numerikal":
        return """
<svg viewBox="0 0 800 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgN" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#ecfdf5"/>
    </linearGradient>
  </defs>
  <rect width="800" height="185" fill="url(#bgN)"/>
  <!-- Rising sequence bar chart -->
  <g transform="translate(80,35)">
    <rect x="0" y="75" width="32" height="45" rx="5" fill="#93c5fd"/>
    <rect x="44" y="55" width="32" height="65" rx="5" fill="#3b82f6"/>
    <rect x="88" y="34" width="32" height="86" rx="5" fill="#1d4ed8"/>
    <rect x="132" y="10" width="32" height="110" rx="5" fill="#059669"/>
    <path d="M16,65 L60,44 L104,24 L148,2" fill="none" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="16" cy="65" r="5" fill="#d97706"/><circle cx="60" cy="44" r="5" fill="#d97706"/>
    <circle cx="104" cy="24" r="5" fill="#d97706"/><circle cx="148" cy="2" r="5" fill="#d97706"/>
  </g>
  <!-- Balance scale (Perbandingan Kuantitatif) -->
  <g transform="translate(345,28)">
    <rect x="60" y="120" width="60" height="10" rx="5" fill="#1e3a8a"/>
    <rect x="86" y="30" width="8" height="92" fill="#1e3a8a"/>
    <line x1="25" y1="42" x2="155" y2="26" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="90" cy="34" r="7" fill="#d97706"/>
    <path d="M25,42 L10,85 L40,85 Z" fill="none" stroke="#64748b" stroke-width="2"/>
    <rect x="6" y="85" width="38" height="12" rx="4" fill="#2563eb"/>
    <path d="M155,26 L140,70 L170,70 Z" fill="none" stroke="#64748b" stroke-width="2"/>
    <rect x="136" y="70" width="38" height="12" rx="4" fill="#059669"/>
  </g>
  <!-- Geometry cube & triangle right -->
  <g transform="translate(585,35)">
    <polygon points="45,105 95,20 145,105" fill="#ffffff" stroke="#1e3a8a" stroke-width="3"/>
    <line x1="95" y1="20" x2="95" y2="105" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>
    <circle cx="135" cy="52" r="32" fill="#d1fae5" stroke="#059669" stroke-width="3" opacity="0.88"/>
    <line x1="135" y1="52" x2="167" y2="52" stroke="#059669" stroke-width="2.5"/>
  </g>
</svg>"""
    if theme in ("logis", "analitis"):
        return """
<svg viewBox="0 0 800 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgL" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#eef2ff"/><stop offset="100%" stop-color="#f0fdfa"/>
    </linearGradient>
  </defs>
  <rect width="800" height="185" fill="url(#bgL)"/>
  <!-- Venn circles -->
  <g transform="translate(95,25)">
    <circle cx="70" cy="68" r="54" fill="#6366f1" fill-opacity="0.22" stroke="#4338ca" stroke-width="3"/>
    <circle cx="135" cy="68" r="54" fill="#14b8a6" fill-opacity="0.24" stroke="#0f766e" stroke-width="3"/>
    <circle cx="102" cy="40" r="24" fill="#ffffff" fill-opacity="0.6" stroke="#1e3a8a" stroke-width="2.5" stroke-dasharray="4 3"/>
  </g>
  <!-- Logic decision flow -->
  <g transform="translate(365,32)">
    <rect x="0" y="38" width="76" height="36" rx="8" fill="#1e3a8a"/>
    <line x1="76" y1="56" x2="115" y2="56" stroke="#4338ca" stroke-width="3"/>
    <polygon points="115,56 150,24 185,56 150,88" fill="#ffffff" stroke="#4338ca" stroke-width="3"/>
    <line x1="185" y1="56" x2="225" y2="28" stroke="#059669" stroke-width="3"/>
    <line x1="185" y1="56" x2="225" y2="86" stroke="#d97706" stroke-width="3"/>
    <rect x="225" y="10" width="78" height="34" rx="8" fill="#059669"/>
    <path d="M254,27 L262,34 L276,19" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>
    <rect x="225" y="68" width="78" height="34" rx="8" fill="#d97706"/>
    <line x1="255" y1="78" x2="273" y2="93" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <line x1="273" y1="78" x2="255" y2="93" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>"""
    # figural
    return """
<svg viewBox="0 0 800 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgF" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ecfeff"/><stop offset="100%" stop-color="#fefce8"/>
    </linearGradient>
  </defs>
  <rect width="800" height="185" fill="url(#bgF)"/>
  <!-- Unfolded Cube Net -->
  <g transform="translate(85,32)" stroke="#0f172a" stroke-width="2">
    <rect x="34" y="0" width="34" height="34" fill="#ffffff"/>
    <rect x="0" y="34" width="34" height="34" fill="#93c5fd"/>
    <rect x="34" y="34" width="34" height="34" fill="#1e3a8a"/>
    <rect x="68" y="34" width="34" height="34" fill="#5eead4"/>
    <rect x="102" y="34" width="34" height="34" fill="#ffffff"/>
    <rect x="34" y="68" width="34" height="34" fill="#fde68a"/>
    <circle cx="51" cy="51" r="7" fill="#ffffff" stroke="none"/>
    <polygon points="85,42 93,58 77,58" fill="#0f766e" stroke="none"/>
  </g>
  <!-- Arrow to 3D Isometric Cube -->
  <path d="M250,92 L292,92 M283,84 L293,92 L283,100" fill="none" stroke="#0891b2" stroke-width="3.5" stroke-linecap="round"/>
  <g transform="translate(320,30)" stroke="#0f172a" stroke-width="2">
    <polygon points="55,15 102,40 55,65 8,40" fill="#5eead4"/>
    <polygon points="8,40 55,65 55,118 8,93" fill="#1e3a8a"/>
    <polygon points="102,40 102,93 55,118 55,65" fill="#fde68a"/>
    <circle cx="55" cy="40" r="7" fill="#0f766e" stroke="none"/>
  </g>
  <!-- 3x3 Pattern Matrix right -->
  <g transform="translate(505,22)">
    <rect x="0" y="0" width="142" height="142" rx="10" fill="#ffffff" stroke="#0891b2" stroke-width="2.5"/>
    <line x1="47" y1="0" x2="47" y2="142" stroke="#cbd5e1" stroke-width="1.5"/>
    <line x1="95" y1="0" x2="95" y2="142" stroke="#cbd5e1" stroke-width="1.5"/>
    <line x1="0" y1="47" x2="142" y2="47" stroke="#cbd5e1" stroke-width="1.5"/>
    <line x1="0" y1="95" x2="142" y2="95" stroke="#cbd5e1" stroke-width="1.5"/>
    <circle cx="24" cy="24" r="10" fill="#1e3a8a"/>
    <rect x="61" y="14" width="20" height="20" fill="#0891b2"/>
    <polygon points="118,13 129,33 107,33" fill="#d97706"/>
    <rect x="14" y="61" width="20" height="20" fill="none" stroke="#1e3a8a" stroke-width="2.5"/>
    <polygon points="71,60 82,80 60,80" fill="none" stroke="#0891b2" stroke-width="2.5"/>
    <circle cx="118" cy="71" r="10" fill="none" stroke="#d97706" stroke-width="2.5"/>
    <polygon points="24,107 35,127 13,127" fill="#1e3a8a"/>
    <circle cx="71" cy="118" r="10" fill="#0891b2"/>
    <rect x="103" y="103" width="30" height="30" rx="5" fill="#eff6ff" stroke="#1d4ed8" stroke-dasharray="3 2"/>
    <text x="118" y="124" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">?</text>
  </g>
</svg>"""


def tiu_master_overview_svg(bab_type: str) -> str:
    """Diagram ringkas khusus tiap Bab Level 1."""
    if bab_type == "verbal":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 190" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="190" rx="8" fill="#f8fafc"/>
  <text x="380" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">PETA KEMAMPUAN VERBAL TIU CPNS 2026 (KEPMENPANRB NO. 674/2026)</text>
  <rect x="16" y="36" width="232" height="138" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="132" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e40af">1. ANALOGI &amp; RELASI KATA</text>
  <text x="26" y="75" font-size="8.3" fill="#1e293b">• Fokus Inti: Jembatan kalimat logis</text>
  <text x="26" y="91" font-size="8.3" fill="#1e293b">• Pola terbaru: Analogi kalimat utuh</text>
  <text x="26" y="107" font-size="8.3" fill="#1e293b">• Fondasi kosakata: Sinonim, Antonim,</text>
  <text x="34" y="120" font-size="8.3" fill="#1e293b">&amp; Pengelompokan Kata (KBBI)</text>
  <rect x="26" y="134" width="210" height="24" rx="5" fill="#1e40af"/>
  <text x="131" y="150" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">Target: ≤ 35 detik / soal</text>

  <rect x="264" y="36" width="232" height="138" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="380" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">2. PENALARAN INDUKTIF (BARU 2026)</text>
  <text x="274" y="75" font-size="8.3" fill="#1e293b">• Menggantikan porsi hafalan kata lama</text>
  <text x="274" y="91" font-size="8.3" fill="#1e293b">• Generalisasi, kausalitas, prediksi tren</text>
  <text x="274" y="107" font-size="8.3" fill="#1e293b">• Pilih kesimpulan paling berpeluang benar</text>
  <text x="274" y="120" font-size="8.3" fill="#1e293b">• Tolak kata mutlak (pasti/selalu/semua)</text>
  <rect x="274" y="134" width="210" height="24" rx="5" fill="#059669"/>
  <text x="379" y="150" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">Target: ≤ 50 detik / soal</text>

  <rect x="512" y="36" width="232" height="138" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="628" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">3. PEMAHAMAN BACAAN &amp; LOGIKA</text>
  <text x="522" y="75" font-size="8.3" fill="#1e293b">• Ide pokok, fakta vs opini, tersirat</text>
  <text x="522" y="91" font-size="8.3" fill="#1e293b">• Terintegrasi erat dengan Silogisme</text>
  <text x="522" y="107" font-size="8.3" fill="#1e293b">  (Bab 3) dan Analitis (Bab 4)</text>
  <text x="522" y="120" font-size="8.3" fill="#1e293b">• Teknik baca soal lebih dulu → teks</text>
  <rect x="522" y="134" width="210" height="24" rx="5" fill="#d97706"/>
  <text x="627" y="150" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">Fokus: Anti asumsi di luar teks</text>
</svg>
</div>"""
    if bab_type == "numerikal":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 195" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="195" rx="8" fill="#f8fafc"/>
  <text x="380" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">4 PILAR KEMAMPUAN NUMERIK TIU 2026 (TARGET: 12–15 SOAL DARI 35 SOAL TIU)</text>
  <g font-size="8.2">
    <rect x="14" y="34" width="174" height="146" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
    <rect x="14" y="34" width="174" height="26" rx="8" fill="#0284c7"/>
    <text x="101" y="51" text-anchor="middle" font-weight="800" fill="#fff">1. BERHITUNG CEPAT</text>
    <text x="24" y="76" fill="#1e293b">• Pecahan, desimal, %</text>
    <text x="24" y="92" fill="#1e293b">• <tspan font-weight="700" fill="#0369a1">Kesetaraan Operasi</tspan></text>
    <text x="24" y="108" fill="#1e293b">• <tspan font-weight="700" fill="#0369a1">Pembagian Setara</tspan></text>
    <text x="24" y="124" fill="#1e293b">• Aljabar &amp; Geometri</text>
    <text x="24" y="162" font-weight="700" fill="#0284c7">Trik: Digit satuan &amp; rasio</text>

    <rect x="200" y="34" width="174" height="146" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="1.5"/>
    <rect x="200" y="34" width="174" height="26" rx="8" fill="#0f766e"/>
    <text x="287" y="51" text-anchor="middle" font-weight="800" fill="#fff">2. DERET &amp; POLA</text>
    <text x="210" y="76" fill="#1e293b">• Deret angka (1–3 larik)</text>
    <text x="210" y="92" fill="#1e293b">• Deret huruf (A=1..Z=26)</text>
    <text x="210" y="108" fill="#1e293b">• <tspan font-weight="700" fill="#0f766e">Deret Tabel Aritmatika</tspan></text>
    <text x="210" y="124" fill="#1e293b">• Barisan bertingkat/Fibo</text>
    <text x="210" y="162" font-weight="700" fill="#0f766e">Trik: b = ΔU / Δn (≤15 dtk)</text>

    <rect x="386" y="34" width="174" height="146" rx="8" fill="#ffffff" stroke="#1e40af" stroke-width="1.5"/>
    <rect x="386" y="34" width="174" height="26" rx="8" fill="#1e40af"/>
    <text x="473" y="51" text-anchor="middle" font-weight="800" fill="#fff">3. PERBANDINGAN (P vs Q)</text>
    <text x="396" y="76" fill="#1e293b">• Bandingkan P vs Q</text>
    <text x="396" y="92" fill="#1e293b">• Uji bilangan neg/pecahan</text>
    <text x="396" y="108" fill="#1e293b">• Analisis kecukupan data</text>
    <text x="396" y="124" fill="#1e293b">• Pilihan "Tidak dapat</text>
    <text x="402" y="137" fill="#1e293b">  ditentukan" (x = ±√k)</text>
    <text x="396" y="162" font-weight="700" fill="#1e40af">Wajib Kisi-Kisi Inti 2026!</text>

    <rect x="572" y="34" width="174" height="146" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
    <rect x="572" y="34" width="174" height="26" rx="8" fill="#d97706"/>
    <text x="659" y="51" text-anchor="middle" font-weight="800" fill="#fff">4. SOAL CERITA</text>
    <text x="582" y="76" fill="#1e293b">• Jarak–Kecepatan (s = v·t)</text>
    <text x="582" y="92" fill="#1e293b">• Kerja bersama &amp; rasio</text>
    <text x="582" y="108" fill="#1e293b">• Untung, rugi, diskon</text>
    <text x="582" y="124" fill="#1e293b">• Rata-rata gabungan</text>
    <text x="582" y="162" font-weight="700" fill="#b45309">Trik: Ubah cerita → aljabar</text>
  </g>
</svg>
</div>"""
    if bab_type == "logis":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="185" rx="8" fill="#f8fafc"/>
  <text x="380" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">4 DIAGRAM VENN RELASI HIMPUNAN DALAM SILOGISME</text>
  <!-- Box 1: Semua A adalah B -->
  <rect x="14" y="34" width="174" height="136" rx="8" fill="#fff" stroke="#cbd5e1"/>
  <circle cx="101" cy="88" r="40" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <circle cx="101" cy="94" r="22" fill="#1e3a8a"/>
  <text x="101" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e40af">B</text>
  <text x="101" y="97" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">A</text>
  <text x="101" y="147" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">Semua A adalah B</text>
  <text x="101" y="160" text-anchor="middle" font-size="7.5" fill="#475569">A ⊂ B (Jika bukan B → bukan A)</text>

  <!-- Box 2: Sebagian A adalah B -->
  <rect x="200" y="34" width="174" height="136" rx="8" fill="#fff" stroke="#cbd5e1"/>
  <circle cx="268" cy="88" r="34" fill="#d1fae5" fill-opacity="0.7" stroke="#059669" stroke-width="2"/>
  <circle cx="306" cy="88" r="34" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
  <text x="252" y="91" font-size="8.5" font-weight="800" fill="#065f46">A</text>
  <text x="319" y="91" font-size="8.5" font-weight="800" fill="#1e40af">B</text>
  <text x="287" y="91" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0f172a">A∩B</text>
  <text x="287" y="147" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">Sebagian A adalah B</text>
  <text x="287" y="160" text-anchor="middle" font-size="7.5" fill="#475569">Ada irisan (A ∩ B ≠ ∅)</text>

  <!-- Box 3: Tidak ada A yang B -->
  <rect x="386" y="34" width="174" height="136" rx="8" fill="#fff" stroke="#cbd5e1"/>
  <circle cx="436" cy="88" r="28" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <circle cx="510" cy="88" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="436" y="91" text-anchor="middle" font-size="8.5" font-weight="800" fill="#991b1b">A</text>
  <text x="510" y="91" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">B</text>
  <text x="473" y="147" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">Tidak ada A yang B</text>
  <text x="473" y="160" text-anchor="middle" font-size="7.5" fill="#475569">Saling lepas (A ∩ B = ∅)</text>

  <!-- Box 4: Silogisme Rantai -->
  <rect x="572" y="34" width="174" height="136" rx="8" fill="#eef2ff" stroke="#818cf8"/>
  <text x="659" y="57" text-anchor="middle" font-size="8.5" font-weight="800" fill="#3730a3">SILOGISME RANTAI</text>
  <text x="659" y="79" text-anchor="middle" font-size="9" font-weight="700" fill="#1e293b">P1: p ⇒ q</text>
  <text x="659" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#1e293b">P2: q ⇒ r</text>
  <line x1="600" y1="106" x2="718" y2="106" stroke="#6366f1" stroke-width="1.5"/>
  <text x="659" y="124" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">∴ p ⇒ r</text>
  <text x="659" y="147" text-anchor="middle" font-size="8.2" font-weight="800" fill="#3730a3">Ekuivalen: ~r ⇒ ~p</text>
  <text x="659" y="160" text-anchor="middle" font-size="7.4" fill="#475569">(Kontraposisi selalu bernilai sama)</text>
</svg>
</div>"""
    if bab_type == "analitis":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 190" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="190" rx="8" fill="#f8fafc"/>
  <text x="380" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">4 ALAT BANTU VISUAL PENALARAN ANALITIS (CORET-CORET KILAT DI BURAM)</text>
  <!-- Tool 1: Inequality line -->
  <rect x="14" y="34" width="174" height="142" rx="8" fill="#fff" stroke="#cbd5e1"/>
  <text x="101" y="53" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e40af">1. GARIS PERINGKAT (&gt;)</text>
  <line x1="28" y1="92" x2="174" y2="92" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="44" cy="92" r="10" fill="#1e3a8a"/><text x="44" y="95" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">B</text>
  <circle cx="82" cy="92" r="10" fill="#2563eb"/><text x="82" y="95" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">A</text>
  <circle cx="120" cy="92" r="10" fill="#0d9488"/><text x="120" y="95" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">D</text>
  <circle cx="158" cy="92" r="10" fill="#64748b"/><text x="158" y="95" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">C</text>
  <text x="101" y="130" text-anchor="middle" font-size="7.8" fill="#334155">Untuk: Kualitas, Nilai,</text>
  <text x="101" y="143" text-anchor="middle" font-size="7.8" fill="#334155">Tinggi, Usia, Kecepatan</text>

  <!-- Tool 2: Slot Antrean / Jadwal -->
  <rect x="200" y="34" width="174" height="142" rx="8" fill="#fff" stroke="#cbd5e1"/>
  <text x="287" y="53" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f766e">2. KOTAK SLOT (1–5)</text>
  <g transform="translate(216,74)">
    <rect x="0" y="0" width="26" height="26" rx="4" fill="#ecfdf5" stroke="#059669"/><text x="13" y="17" text-anchor="middle" font-size="8.5" font-weight="800">1</text>
    <rect x="29" y="0" width="26" height="26" rx="4" fill="#ecfdf5" stroke="#059669"/><text x="42" y="17" text-anchor="middle" font-size="8.5" font-weight="800">2</text>
    <rect x="58" y="0" width="26" height="26" rx="4" fill="#ecfdf5" stroke="#059669"/><text x="71" y="17" text-anchor="middle" font-size="8.5" font-weight="800">3</text>
    <rect x="87" y="0" width="26" height="26" rx="4" fill="#ecfdf5" stroke="#059669"/><text x="100" y="17" text-anchor="middle" font-size="8.5" font-weight="800">4</text>
    <rect x="116" y="0" width="26" height="26" rx="4" fill="#ecfdf5" stroke="#059669"/><text x="129" y="17" text-anchor="middle" font-size="8.5" font-weight="800">5</text>
  </g>
  <text x="287" y="130" text-anchor="middle" font-size="7.8" fill="#334155">Untuk: Jadwal Hari, Antrean,</text>
  <text x="287" y="143" text-anchor="middle" font-size="7.8" fill="#334155">Baris Kursi &amp; Syarat Tetap</text>

  <!-- Tool 3: Meja Bundar -->
  <rect x="386" y="34" width="174" height="142" rx="8" fill="#fff" stroke="#cbd5e1"/>
  <text x="473" y="53" text-anchor="middle" font-size="8.6" font-weight="800" fill="#4338ca">3. SKEMA MEJA BUNDAR</text>
  <circle cx="473" cy="96" r="24" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
  <circle cx="473" cy="65" r="8" fill="#4338ca"/><text x="473" y="68" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">A</text>
  <circle cx="504" cy="96" r="8" fill="#4338ca"/><text x="504" y="99" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">B</text>
  <circle cx="473" cy="127" r="8" fill="#4338ca"/><text x="473" y="130" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">C</text>
  <circle cx="442" cy="96" r="8" fill="#4338ca"/><text x="442" y="99" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">D</text>
  <text x="473" y="156" text-anchor="middle" font-size="7.6" fill="#334155">A berhadapan C · B kanan A</text>

  <!-- Tool 4: Check/Cross Grid -->
  <rect x="572" y="34" width="174" height="142" rx="8" fill="#fff" stroke="#cbd5e1"/>
  <text x="659" y="53" text-anchor="middle" font-size="8.6" font-weight="800" fill="#b45309">4. TABEL SYARAT (✓ / ✗)</text>
  <g transform="translate(604,64)" font-size="8" font-weight="700">
    <rect x="0" y="0" width="110" height="58" fill="#fffbeb" stroke="#fcd34d"/>
    <line x1="36" y1="0" x2="36" y2="58" stroke="#fcd34d"/>
    <line x1="73" y1="0" x2="73" y2="58" stroke="#fcd34d"/>
    <line x1="0" y1="20" x2="110" y2="20" stroke="#fcd34d"/>
    <line x1="0" y1="39" x2="110" y2="39" stroke="#fcd34d"/>
    <text x="18" y="14" text-anchor="middle">Nama</text><text x="55" y="14" text-anchor="middle">Tim1</text><text x="91" y="14" text-anchor="middle">Tim2</text>
    <text x="18" y="33" text-anchor="middle">Rina</text><text x="55" y="33" text-anchor="middle" fill="#059669">✓</text><text x="91" y="33" text-anchor="middle" fill="#dc2626">✗</text>
    <text x="18" y="52" text-anchor="middle">Budi</text><text x="55" y="52" text-anchor="middle" fill="#dc2626">✗</text><text x="91" y="52" text-anchor="middle" fill="#059669">✓</text>
  </g>
  <text x="659" y="143" text-anchor="middle" font-size="7.8" fill="#334155">Untuk: Implikasi (Jika A → ~B)</text>
  <text x="659" y="156" text-anchor="middle" font-size="7.8" fill="#334155">&amp; Pemilihan Kombinasi Valid</text>
</svg>
</div>"""
    # figural
    return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="185" rx="8" fill="#f8fafc"/>
  <text x="380" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">7 PARAMETER TRANSFORMASI FIGURAL CPNS 2026 (CEK BERURUTAN!)</text>
  <g font-size="8.2">
    <rect x="14" y="34" width="174" height="66" rx="7" fill="#fff" stroke="#67e8f9"/>
    <text x="24" y="52" font-weight="800" fill="#0e7490">1. Rotasi (Putaran Sudut)</text>
    <text x="24" y="67" fill="#334155">45°, 90°, 135°, 180° searah (CW)</text>
    <text x="24" y="80" fill="#334155">atau berlawanan jarum jam (CCW).</text>

    <rect x="200" y="34" width="174" height="66" rx="7" fill="#fff" stroke="#67e8f9"/>
    <text x="210" y="52" font-weight="800" fill="#0e7490">2. Refleksi (Pencerminan)</text>
    <text x="210" y="67" fill="#334155">Dibalik sumbu X / Y (kiralitas</text>
    <text x="210" y="80" fill="#334155">berubah — jebakan klasik!).</text>

    <rect x="386" y="34" width="174" height="66" rx="7" fill="#fff" stroke="#67e8f9"/>
    <text x="396" y="52" font-weight="800" fill="#0e7490">3. Penambahan / Pengurangan</text>
    <text x="396" y="67" fill="#334155">Jumlah sisi poligon (+1/-1), titik,</text>
    <text x="396" y="80" fill="#334155">garis, atau elemen berderet.</text>

    <rect x="572" y="34" width="174" height="66" rx="7" fill="#fff" stroke="#67e8f9"/>
    <text x="582" y="52" font-weight="800" fill="#0e7490">4. Warna / Arsiran / Inversi</text>
    <text x="582" y="67" fill="#334155">Putih ↔ Hitam ↔ Arsir garis,</text>
    <text x="582" y="80" fill="#334155">atau tukar isi luar–dalam.</text>

    <rect x="14" y="108" width="234" height="64" rx="7" fill="#ecfeff" stroke="#0891b2"/>
    <text x="24" y="126" font-weight="800" fill="#0e7490">5. Pergeseran Posisi (Translasi)</text>
    <text x="24" y="141" fill="#334155">Elemen berpindah antar sudut kotak</text>
    <text x="24" y="154" fill="#334155">atau antar baris/kolom matriks 3×3.</text>

    <rect x="262" y="108" width="234" height="64" rx="7" fill="#ecfeff" stroke="#0891b2"/>
    <text x="272" y="126" font-weight="800" fill="#0e7490">6. Overlay / XOR Matriks 3×3</text>
    <text x="272" y="141" fill="#334155">Kolom 1 + Kolom 2 = Kolom 3 (garis</text>
    <text x="272" y="154" fill="#334155">yang sama saling menghapus / XOR).</text>

    <rect x="510" y="108" width="236" height="64" rx="7" fill="#fef3c7" stroke="#d97706"/>
    <text x="520" y="126" font-weight="800" fill="#b45309">7. Ruang 3D (Jaring &amp; Sisi Lawan)</text>
    <text x="520" y="141" fill="#334155">Dua sisi berhadapan pada jaring kubus</text>
    <text x="520" y="154" fill="#334155">TIDAK BOLEH tampak bersebelahan!</text>
  </g>
</svg>
</div>"""


def numeric_geometry_cheat_svg() -> str:
    return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="220" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">VISUALISASI RUMUS BANGUN DATAR &amp; BANGUN RUANG WAJIB HAFAL</text>
  <!-- Segitiga & Pythagoras -->
  <g transform="translate(16,32)">
    <rect width="174" height="84" rx="7" fill="#fff" stroke="#cbd5e1"/>
    <polygon points="18,64 68,64 18,22" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/>
    <rect x="18" y="56" width="8" height="8" fill="none" stroke="#1e40af"/>
    <text x="12" y="45" font-size="8" font-weight="700">t</text>
    <text x="42" y="75" font-size="8" font-weight="700">a</text>
    <text x="48" y="42" font-size="8" font-weight="700">c</text>
    <text x="82" y="26" font-size="8.2" font-weight="800" fill="#1e3a8a">Segitiga Siku-Siku</text>
    <text x="82" y="42" font-size="7.8">L = ½ · a · t</text>
    <text x="82" y="55" font-size="7.8">c² = a² + b²</text>
    <text x="82" y="70" font-size="7.4" fill="#059669" font-weight="700">Tripel: 3-4-5, 5-12-13,</text>
    <text x="82" y="80" font-size="7.4" fill="#059669" font-weight="700">7-24-25, 8-15-17</text>
  </g>
  <!-- Lingkaran -->
  <g transform="translate(200,32)">
    <rect width="174" height="84" rx="7" fill="#fff" stroke="#cbd5e1"/>
    <circle cx="42" cy="45" r="24" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
    <line x1="42" y1="45" x2="66" y2="45" stroke="#065f46" stroke-width="2"/>
    <text x="53" y="41" font-size="8" font-weight="700">r</text>
    <text x="76" y="26" font-size="8.2" font-weight="800" fill="#065f46">Lingkaran</text>
    <text x="76" y="42" font-size="7.8">L = π·r² = ¼·π·d²</text>
    <text x="76" y="56" font-size="7.8">K = 2·π·r = π·d</text>
    <text x="76" y="71" font-size="7.4" fill="#0f766e" font-weight="700">r kelipatan 7 → π=22/7</text>
  </g>
  <!-- Trapesium -->
  <g transform="translate(384,32)">
    <rect width="174" height="84" rx="7" fill="#fff" stroke="#cbd5e1"/>
    <polygon points="22,26 56,26 70,64 12,64" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <line x1="25" y1="26" x2="25" y2="64" stroke="#b45309" stroke-dasharray="3 2"/>
    <text x="39" y="22" text-anchor="middle" font-size="7.5" font-weight="700">a</text>
    <text x="41" y="75" text-anchor="middle" font-size="7.5" font-weight="700">b</text>
    <text x="80" y="26" font-size="8.2" font-weight="800" fill="#92400e">Trapesium &amp; Belah K.</text>
    <text x="80" y="42" font-size="7.7">L.Trap = ½(a+b)·t</text>
    <text x="80" y="56" font-size="7.7">L.BK = ½ · d₁ · d₂</text>
    <text x="80" y="71" font-size="7.4" fill="#b45309">Sisi k× → Luas k²×</text>
  </g>
  <!-- Kubus & Balok -->
  <g transform="translate(568,32)">
    <rect width="176" height="84" rx="7" fill="#fff" stroke="#cbd5e1"/>
    <rect x="14" y="34" width="32" height="32" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.8"/>
    <polygon points="14,34 26,22 58,22 46,34" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.8"/>
    <polygon points="46,34 58,22 58,54 46,66" fill="#a5b4fc" stroke="#4338ca" stroke-width="1.8"/>
    <text x="68" y="26" font-size="8.2" font-weight="800" fill="#3730a3">Kubus &amp; Balok</text>
    <text x="68" y="42" font-size="7.6">V.Kubus = s³ | LP = 6s²</text>
    <text x="68" y="55" font-size="7.6">Diag.Bidang = s√2</text>
    <text x="68" y="68" font-size="7.6">Diag.Ruang = s√3</text>
    <text x="68" y="80" font-size="7.4" fill="#4338ca">V.Balok = p·l·t</text>
  </g>

  <!-- Row 2: Tabung, Kerucut, Bola, Perbandingan Skala -->
  <g transform="translate(16,124)">
    <rect width="234" height="84" rx="7" fill="#fff" stroke="#cbd5e1"/>
    <ellipse cx="42" cy="26" rx="22" ry="7" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <path d="M20,26 L20,64 A22,7 0 0,0 64,64 L64,26" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="78" y="26" font-size="8.4" font-weight="800" fill="#0369a1">Tabung (Silinder)</text>
    <text x="78" y="43" font-size="7.9">Volume = π · r² · t</text>
    <text x="78" y="57" font-size="7.9">Luas Selimut = 2 · π · r · t</text>
    <text x="78" y="72" font-size="7.9">Luas Permukaan = 2πr(r + t)</text>
  </g>
  <g transform="translate(262,124)">
    <rect width="234" height="84" rx="7" fill="#fff" stroke="#cbd5e1"/>
    <ellipse cx="42" cy="64" rx="22" ry="6" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
    <path d="M20,64 L42,20 L64,64" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <text x="78" y="26" font-size="8.4" font-weight="800" fill="#b45309">Kerucut &amp; Limas</text>
    <text x="78" y="43" font-size="7.9">V.Kerucut = ⅓ · π · r² · t</text>
    <text x="78" y="57" font-size="7.9">V.Limas = ⅓ · L.alas · t</text>
    <text x="78" y="72" font-size="7.9">L.Selimut Kerucut = π · r · s</text>
  </g>
  <g transform="translate(508,124)">
    <rect width="236" height="84" rx="7" fill="#ecfdf5" stroke="#34d399"/>
    <circle cx="42" cy="45" r="23" fill="#a7f3d0" stroke="#059669" stroke-width="1.8"/>
    <ellipse cx="42" cy="45" rx="23" ry="7" fill="none" stroke="#059669" stroke-dasharray="3 2"/>
    <text x="78" y="26" font-size="8.4" font-weight="800" fill="#065f46">Bola &amp; Trik Skala</text>
    <text x="78" y="43" font-size="7.9">V.Bola = (4/3) · π · r³</text>
    <text x="78" y="57" font-size="7.9">LP.Bola = 4 · π · r²</text>
    <text x="78" y="72" font-size="7.6" font-weight="700" fill="#059669">Jari-jari r jadi 2r → Volum 8×!</text>
  </g>
</svg>
</div>"""


def jarak_kecepatan_svg() -> str:
    return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="148" rx="8" fill="#f8fafc"/>
  <!-- Left: Berpapasan -->
  <rect x="14" y="12" width="358" height="124" rx="8" fill="#fff" stroke="#93c5fd"/>
  <text x="193" y="30" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e40af">1. BERPAPASAN (ARAH BERLAWANAN)</text>
  <line x1="34" y1="62" x2="352" y2="62" stroke="#64748b" stroke-width="2"/>
  <circle cx="44" cy="62" r="10" fill="#1e40af"/><text x="44" y="65" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">A</text>
  <path d="M58,52 L110,52 M103,47 L111,52 L103,57" fill="none" stroke="#1e40af" stroke-width="2"/>
  <text x="84" y="47" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1e40af">v₁ →</text>
  <circle cx="342" cy="62" r="10" fill="#059669"/><text x="342" y="65" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">B</text>
  <path d="M328,52 L276,52 M283,47 L275,52 L283,57" fill="none" stroke="#059669" stroke-width="2"/>
  <text x="302" y="47" text-anchor="middle" font-size="7.8" font-weight="700" fill="#059669">← v₂</text>
  <circle cx="185" cy="62" r="5" fill="#d97706"/>
  <text x="185" y="78" text-anchor="middle" font-size="7.2" font-weight="700" fill="#b45309">Titik Papasan</text>
  <text x="193" y="98" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">Waktu Papasan = S_sisa / (v₁ + v₂)</text>
  <text x="193" y="114" text-anchor="middle" font-size="7.6" fill="#475569">Jika berangkat beda Δt: S_sisa = S_awal − (v₁ · Δt)</text>

  <!-- Right: Menyusul -->
  <rect x="388" y="12" width="358" height="124" rx="8" fill="#fff" stroke="#6ee7b7"/>
  <text x="567" y="30" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">2. MENYUSUL (ARAH SEARAH, v₂ &gt; v₁)</text>
  <line x1="408" y1="62" x2="726" y2="62" stroke="#64748b" stroke-width="2"/>
  <circle cx="426" cy="62" r="10" fill="#059669"/><text x="426" y="65" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">B</text>
  <text x="460" y="48" text-anchor="middle" font-size="7.8" font-weight="700" fill="#059669">v₂ (lebih cepat) →</text>
  <circle cx="545" cy="62" r="10" fill="#d97706"/><text x="545" y="65" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">A</text>
  <text x="580" y="48" text-anchor="middle" font-size="7.8" font-weight="700" fill="#b45309">v₁ →</text>
  <circle cx="705" cy="62" r="5" fill="#dc2626"/>
  <text x="705" y="78" text-anchor="middle" font-size="7.2" font-weight="700" fill="#991b1b">Titik Susul</text>
  <text x="567" y="98" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">Waktu Susul = S_selisih / (v₂ − v₁)</text>
  <text x="567" y="114" text-anchor="middle" font-size="7.6" fill="#475569">Dimana S_selisih = v₁ · Δt (jarak duluan A sebelum B berangkat)</text>
</svg>
</div>"""


def figural_cube_nets_svg() -> str:
    """Menggambar 4 tipe pola valid jaring-jaring kubus & aturan sisi berhadapan."""
    return """
<div class="svg-wrap avoid-break">
<svg class="cube-nets-svg" viewBox="0 0 760 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <style>.cube-nets-svg text { stroke: none !important; }</style>
  <rect width="760" height="175" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e7490">4 KELOMPOK POLA JARING KUBUS VALID (WARNA SAMA = SISI SALING BERHADAPAN!)</text>
  <!-- 1-4-1 -->
  <g transform="translate(22,36)">
    <text x="64" y="10" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">Tipe 1–4–1 (6 variasi)</text>
    <g transform="translate(20,20)" stroke="#0f172a" stroke-width="1.4" font-size="8" font-weight="800">
      <rect x="22" y="0" width="22" height="22" fill="#fde68a"/><text x="33" y="14" text-anchor="middle">1</text>
      <rect x="0" y="22" width="22" height="22" fill="#bfdbfe"/><text x="11" y="36" text-anchor="middle">2</text>
      <rect x="22" y="22" width="22" height="22" fill="#a7f3d0"/><text x="33" y="36" text-anchor="middle">3</text>
      <rect x="44" y="22" width="22" height="22" fill="#bfdbfe"/><text x="55" y="36" text-anchor="middle">2'</text>
      <rect x="66" y="22" width="22" height="22" fill="#a7f3d0"/><text x="77" y="36" text-anchor="middle">3'</text>
      <rect x="44" y="44" width="22" height="22" fill="#fde68a"/><text x="55" y="58" text-anchor="middle">1'</text>
    </g>
    <text x="64" y="108" text-anchor="middle" font-size="7.4" fill="#334155">1↔1' · 2↔2' · 3↔3'</text>
  </g>
  <!-- 2-3-1 -->
  <g transform="translate(205,36)">
    <text x="64" y="10" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f766e">Tipe 2–3–1 (3 variasi)</text>
    <g transform="translate(20,20)" stroke="#0f172a" stroke-width="1.4" font-size="8" font-weight="800">
      <rect x="0" y="0" width="22" height="22" fill="#bfdbfe"/><text x="11" y="14" text-anchor="middle">2</text>
      <rect x="22" y="0" width="22" height="22" fill="#fde68a"/><text x="33" y="14" text-anchor="middle">1</text>
      <rect x="22" y="22" width="22" height="22" fill="#a7f3d0"/><text x="33" y="36" text-anchor="middle">3</text>
      <rect x="44" y="22" width="22" height="22" fill="#bfdbfe"/><text x="55" y="36" text-anchor="middle">2'</text>
      <rect x="66" y="22" width="22" height="22" fill="#a7f3d0"/><text x="77" y="36" text-anchor="middle">3'</text>
      <rect x="44" y="44" width="22" height="22" fill="#fde68a"/><text x="55" y="58" text-anchor="middle">1'</text>
    </g>
    <text x="64" y="108" text-anchor="middle" font-size="7.4" fill="#334155">Lompat 1 petak selurus</text>
  </g>
  <!-- 2-2-2 -->
  <g transform="translate(390,36)">
    <text x="64" y="10" text-anchor="middle" font-size="8.5" font-weight="800" fill="#4338ca">Tipe 2–2–2 Tangga (1)</text>
    <g transform="translate(20,20)" stroke="#0f172a" stroke-width="1.4" font-size="8" font-weight="800">
      <rect x="0" y="0" width="22" height="22" fill="#fde68a"/><text x="11" y="14" text-anchor="middle">1</text>
      <rect x="22" y="0" width="22" height="22" fill="#bfdbfe"/><text x="33" y="14" text-anchor="middle">2</text>
      <rect x="22" y="22" width="22" height="22" fill="#a7f3d0"/><text x="33" y="36" text-anchor="middle">3</text>
      <rect x="44" y="22" width="22" height="22" fill="#fde68a"/><text x="55" y="36" text-anchor="middle">1'</text>
      <rect x="44" y="44" width="22" height="22" fill="#bfdbfe"/><text x="55" y="58" text-anchor="middle">2'</text>
      <rect x="66" y="44" width="22" height="22" fill="#a7f3d0"/><text x="77" y="58" text-anchor="middle">3'</text>
    </g>
    <text x="64" y="108" text-anchor="middle" font-size="7.4" fill="#334155">Zig-zag berseling Z</text>
  </g>
  <!-- 3-3 -->
  <g transform="translate(575,36)">
    <text x="72" y="10" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b45309">Tipe 3–3 (1 variasi)</text>
    <g transform="translate(18,20)" stroke="#0f172a" stroke-width="1.4" font-size="8" font-weight="800">
      <rect x="0" y="10" width="22" height="22" fill="#a7f3d0"/><text x="11" y="24" text-anchor="middle">3</text>
      <rect x="22" y="10" width="22" height="22" fill="#fde68a"/><text x="33" y="24" text-anchor="middle">1</text>
      <rect x="44" y="10" width="22" height="22" fill="#a7f3d0"/><text x="55" y="24" text-anchor="middle">3'</text>
      <rect x="44" y="32" width="22" height="22" fill="#bfdbfe"/><text x="55" y="46" text-anchor="middle">2</text>
      <rect x="66" y="32" width="22" height="22" fill="#fde68a"/><text x="77" y="46" text-anchor="middle">1'</text>
      <rect x="88" y="32" width="22" height="22" fill="#bfdbfe"/><text x="99" y="46" text-anchor="middle">2'</text>
    </g>
    <text x="72" y="108" text-anchor="middle" font-size="7.4" fill="#334155">Total = 11 jaring kubus sah</text>
  </g>
</svg>
</div>"""


def figural_matrix_sample_svg() -> str:
    """Contoh Matriks 3x3 lengkap dengan overlay/XOR & rotasi untuk modul Penalaran Matriks."""
    return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="155" rx="8" fill="#f8fafc"/>
  <!-- Matrix 3x3 on left -->
  <g transform="translate(20,12)">
    <rect width="132" height="132" rx="6" fill="#fff" stroke="#0891b2" stroke-width="2"/>
    <line x1="44" y1="0" x2="44" y2="132" stroke="#cbd5e1"/><line x1="88" y1="0" x2="88" y2="132" stroke="#cbd5e1"/>
    <line x1="0" y1="44" x2="132" y2="44" stroke="#cbd5e1"/><line x1="0" y1="88" x2="132" y2="88" stroke="#cbd5e1"/>
    <!-- Row 1: Circle + Square = Circle+Square -->
    <circle cx="22" cy="22" r="11" fill="none" stroke="#1e3a8a" stroke-width="2.2"/>
    <rect x="55" y="11" width="22" height="22" fill="none" stroke="#0f766e" stroke-width="2.2"/>
    <circle cx="110" cy="22" r="11" fill="none" stroke="#1e3a8a" stroke-width="2.2"/>
    <rect x="99" y="11" width="22" height="22" fill="none" stroke="#0f766e" stroke-width="2.2"/>
    <!-- Row 2: Plus + Cross = Star8 -->
    <line x1="12" y1="66" x2="32" y2="66" stroke="#1e3a8a" stroke-width="2.2"/><line x1="22" y1="56" x2="22" y2="76" stroke="#1e3a8a" stroke-width="2.2"/>
    <line x1="58" y1="58" x2="74" y2="74" stroke="#0f766e" stroke-width="2.2"/><line x1="74" y1="58" x2="58" y2="74" stroke="#0f766e" stroke-width="2.2"/>
    <line x1="100" y1="66" x2="120" y2="66" stroke="#1e3a8a" stroke-width="2.2"/><line x1="110" y1="56" x2="110" y2="76" stroke="#1e3a8a" stroke-width="2.2"/>
    <line x1="102" y1="58" x2="118" y2="74" stroke="#0f766e" stroke-width="2.2"/><line x1="118" y1="58" x2="102" y2="74" stroke="#0f766e" stroke-width="2.2"/>
    <!-- Row 3: Triangle + Dot = ? -->
    <polygon points="22,98 33,120 11,120" fill="none" stroke="#1e3a8a" stroke-width="2.2"/>
    <circle cx="66" cy="112" r="4" fill="#0f766e"/>
    <rect x="94" y="94" width="32" height="32" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-dasharray="3 2"/>
    <text x="110" y="116" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">?</text>
  </g>
  <!-- Explanation panel on right -->
  <g transform="translate(172,14)">
    <text x="0" y="16" font-size="9.5" font-weight="800" fill="#0e7490">DEMO POLA GABUNGAN (OVERLAY) BARIS MATRIKS 3×3</text>
    <text x="0" y="34" font-size="8.4" fill="#1e293b">• <tspan font-weight="700">Baris 1:</tspan> Lingkaran (Kolom 1) + Persegi (Kolom 2) = Gabungan Lingkaran &amp; Persegi (Kolom 3).</text>
    <text x="0" y="50" font-size="8.4" fill="#1e293b">• <tspan font-weight="700">Baris 2:</tspan> Tanda (+) + Tanda (×) = Bintang 8 arah (Kolom 3).</text>
    <text x="0" y="66" font-size="8.4" fill="#1e293b">• <tspan font-weight="700">Baris 3:</tspan> Segitiga + Titik Tengah → Kolom 3 wajib <tspan font-weight="700" fill="#059669">Segitiga dengan Titik di Tengah!</tspan></text>
    <!-- Answer options A-E visual -->
    <text x="0" y="88" font-size="8.2" font-weight="700" fill="#475569">Opsi Jawaban Visual:</text>
    <g transform="translate(0,95)">
      <rect x="0" y="0" width="44" height="40" rx="5" fill="#fff" stroke="#cbd5e1"/><polygon points="22,8 32,26 12,26" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><text x="22" y="37" text-anchor="middle" font-size="7.5" font-weight="700">A</text>
      <rect x="54" y="0" width="44" height="40" rx="5" fill="#ecfdf5" stroke="#059669" stroke-width="2"/><polygon points="76,8 86,26 66,26" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><circle cx="76" cy="20" r="3.5" fill="#0f766e"/><text x="76" y="37" text-anchor="middle" font-size="7.5" font-weight="800" fill="#059669">B ✓</text>
      <rect x="108" y="0" width="44" height="40" rx="5" fill="#fff" stroke="#cbd5e1"/><rect x="120" y="9" width="20" height="18" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><circle cx="130" cy="18" r="3.5" fill="#0f766e"/><text x="130" y="37" text-anchor="middle" font-size="7.5" font-weight="700">C</text>
      <rect x="162" y="0" width="44" height="40" rx="5" fill="#fff" stroke="#cbd5e1"/><polygon points="184,26 194,8 174,8" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><circle cx="184" cy="15" r="3.5" fill="#0f766e"/><text x="184" y="37" text-anchor="middle" font-size="7.5" font-weight="700">D</text>
      <rect x="216" y="0" width="44" height="40" rx="5" fill="#fff" stroke="#cbd5e1"/><circle cx="238" cy="18" r="9" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><text x="238" y="37" text-anchor="middle" font-size="7.5" font-weight="700">E</text>
    </g>
  </g>
</svg>
</div>"""


def figural_seri_sample_svg() -> str:
    """Visual contoh Seri Gambar & Analogi Gambar untuk sub-bab figural."""
    return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="120" rx="8" fill="#f8fafc"/>
  <text x="18" y="20" font-size="9.2" font-weight="800" fill="#0e7490">CONTOH VISUAL: POLA SERI (ROTASI +90° SEARAH JARUM JAM &amp; PERGESERAN TITIK SUDUT)</text>
  <g transform="translate(18,30)">
    <rect x="0" y="0" width="76" height="72" rx="6" fill="#fff" stroke="#94a3b8"/>
    <path d="M38,52 L38,16 M31,24 L38,15 L45,24" fill="none" stroke="#1e3a8a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="14" cy="14" r="5" fill="#059669"/>
    <text x="38" y="66" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">(1)</text>

    <text x="90" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">→</text>
    <rect x="104" y="0" width="76" height="72" rx="6" fill="#fff" stroke="#94a3b8"/>
    <path d="M124,36 L160,36 M152,29 L161,36 L152,43" fill="none" stroke="#1e3a8a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="166" cy="14" r="5" fill="#059669"/>
    <text x="142" y="66" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">(2)</text>

    <text x="194" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">→</text>
    <rect x="208" y="0" width="76" height="72" rx="6" fill="#fff" stroke="#94a3b8"/>
    <path d="M246,16 L246,52 M239,44 L246,53 L253,44" fill="none" stroke="#1e3a8a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="270" cy="56" r="5" fill="#059669"/>
    <text x="246" y="66" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">(3)</text>

    <text x="298" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">→</text>
    <rect x="312" y="0" width="76" height="72" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <path d="M368,36 L332,36 M340,29 L331,36 L340,43" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
    <circle cx="326" cy="56" r="5" fill="#059669"/>
    <text x="350" y="66" text-anchor="middle" font-size="7.5" font-weight="800" fill="#059669">(4) JAWABAN</text>

    <text x="412" y="20" font-size="8.4" font-weight="700" fill="#0f172a">Analisis Lacak Satu-Per-Satu:</text>
    <text x="412" y="36" font-size="8.1" fill="#334155">1. Panah berputar +90° CW: Atas → Kanan → Bawah → <tspan font-weight="700" fill="#059669">Kiri</tspan>.</text>
    <text x="412" y="51" font-size="8.1" fill="#334155">2. Titik hijau lompat 1 sudut CW: Kiri Atas → Kanan Atas → Kanan Bawah → <tspan font-weight="700" fill="#059669">Kiri Bawah</tspan>.</text>
  </g>
</svg>
</div>"""
