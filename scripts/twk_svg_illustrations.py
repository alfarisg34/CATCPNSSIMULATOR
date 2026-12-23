# -*- coding: utf-8 -*-
"""Ilustrasi editorial SVG dan diagram konseptual (Pancasila, Konstitusi, Wilayah Maritim, Integritas, EYD V) untuk 65 modul TWK."""


def editorial_banner_svg(theme: str) -> str:
    """Mengembalikan banner ilustrasi vektor flat-editorial untuk tema modul TWK."""
    if theme == "pancasila_bti":
        return """
<svg viewBox="0 0 800 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgP" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fef2f2"/><stop offset="100%" stop-color="#fffbeb"/>
    </linearGradient>
  </defs>
  <rect width="800" height="175" fill="url(#bgP)"/>
  <circle cx="110" cy="40" r="68" fill="#fecaca" opacity="0.45"/>
  <circle cx="685" cy="140" r="80" fill="#fde68a" opacity="0.5"/>
  <g transform="translate(155,26)">
    <path d="M55,8 L108,24 L108,68 C108,100 80,118 55,126 C30,118 2,100 2,68 L2,24 Z" fill="#991b1b" stroke="#7f1d1d" stroke-width="3"/>
    <path d="M55,20 L95,32 L95,66 C95,91 73,106 55,113 C37,106 15,91 15,66 L15,32 Z" fill="#ffffff"/>
    <polygon points="55,34 61,51 79,51 64,61 70,78 55,68 40,78 46,61 31,51 49,51" fill="#d97706"/>
  </g>
  <g transform="translate(345,34)">
    <rect x="0" y="24" width="290" height="16" rx="8" fill="#dc2626"/>
    <rect x="0" y="40" width="290" height="16" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <circle cx="32" cy="40" r="20" fill="#991b1b" stroke="#fff" stroke-width="3"/><text x="32" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">1</text>
    <circle cx="89" cy="40" r="20" fill="#b91c1c" stroke="#fff" stroke-width="3"/><text x="89" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">2</text>
    <circle cx="146" cy="40" r="20" fill="#d97706" stroke="#fff" stroke-width="3"/><text x="146" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">3</text>
    <circle cx="203" cy="40" r="20" fill="#0f766e" stroke="#fff" stroke-width="3"/><text x="203" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">4</text>
    <circle cx="260" cy="40" r="20" fill="#1e3a8a" stroke="#fff" stroke-width="3"/><text x="260" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">5</text>
    <text x="146" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#7f1d1d" font-family="Segoe UI, sans-serif">EMPAT KONSENSUS &amp; BHINNEKA TUNGGAL IKA</text>
  </g>
</svg>"""
    if theme == "uud_ham_demokrasi":
        return """
<svg viewBox="0 0 800 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgU" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#eff6ff"/><stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
  </defs>
  <rect width="800" height="175" fill="url(#bgU)"/>
  <circle cx="120" cy="145" r="75" fill="#dbeafe" opacity="0.6"/>
  <g transform="translate(135,28)">
    <polygon points="75,5 150,36 0,36" fill="#1e3a8a"/>
    <rect x="6" y="36" width="138" height="10" fill="#1e40af"/>
    <rect x="16" y="48" width="16" height="58" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
    <rect x="48" y="48" width="16" height="58" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
    <rect x="82" y="48" width="16" height="58" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
    <rect x="114" y="48" width="16" height="58" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
    <rect x="0" y="106" width="150" height="12" rx="3" fill="#0f172a"/>
  </g>
  <g transform="translate(415,32)">
    <rect x="0" y="10" width="96" height="100" rx="8" fill="#1e3a8a"/>
    <rect x="10" y="20" width="76" height="80" rx="4" fill="#ffffff"/>
    <text x="48" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a" font-family="Segoe UI, sans-serif">UUD</text>
    <text x="48" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626" font-family="Segoe UI, sans-serif">1945</text>
    <line x1="22" y1="78" x2="74" y2="78" stroke="#94a3b8" stroke-width="3"/>
    <line x1="190" y1="15" x2="190" y2="105" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
    <line x1="142" y1="30" x2="238" y2="30" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
    <polygon points="142,30 128,68 156,68" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/>
    <polygon points="238,30 224,68 252,68" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <rect x="160" y="102" width="60" height="10" rx="4" fill="#0f172a"/>
  </g>
</svg>"""
    if theme == "nkri_sejarah_geo":
        return """
<svg viewBox="0 0 800 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgG" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ecfeff"/><stop offset="100%" stop-color="#eff6ff"/>
    </linearGradient>
  </defs>
  <rect width="800" height="175" fill="url(#bgG)"/>
  <g transform="translate(175,88)">
    <circle cx="0" cy="0" r="56" fill="#ffffff" stroke="#0e7490" stroke-width="3"/>
    <circle cx="0" cy="0" r="46" fill="none" stroke="#bae6fd" stroke-width="1.5" stroke-dasharray="4 3"/>
    <polygon points="0,-48 11,-11 0,0" fill="#dc2626"/>
    <polygon points="0,-48 -11,-11 0,0" fill="#991b1b"/>
    <polygon points="0,48 11,11 0,0" fill="#0e7490"/>
    <polygon points="0,48 -11,11 0,0" fill="#155e75"/>
    <polygon points="48,0 11,11 0,0" fill="#0284c7"/>
    <polygon points="-48,0 -11,-11 0,0" fill="#0284c7"/>
    <circle cx="0" cy="0" r="6" fill="#0f172a"/>
  </g>
  <g transform="translate(295,38)">
    <rect x="0" y="0" width="390" height="100" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <path d="M42,38 L80,55 L72,70 L38,48 Z" fill="#059669"/>
    <path d="M88,72 L145,74 L145,84 L88,82 Z" fill="#059669"/>
    <path d="M128,32 L176,28 L180,58 L132,62 Z" fill="#10b981"/>
    <path d="M198,34 L232,26 L225,60 L202,58 Z" fill="#059669"/>
    <path d="M278,40 L345,36 L352,68 L286,64 Z" fill="#10b981"/>
    <path d="M44,24 Q195,6 346,24" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
    <text x="195" y="92" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0e7490" font-family="Segoe UI, sans-serif">KEDAULATAN WILAYAH, SEJARAH PERJUANGAN &amp; WAWASAN NUSANTARA</text>
  </g>
</svg>"""
    if theme == "nas_int_belneg":
        return """
<svg viewBox="0 0 800 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgNIB" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ecfdf5"/><stop offset="100%" stop-color="#fef2f2"/>
    </linearGradient>
  </defs>
  <rect width="800" height="175" fill="url(#bgNIB)"/>
  <g transform="translate(155,26)">
    <path d="M58,8 L112,26 L112,72 C112,102 82,118 58,126 C34,118 4,102 4,72 L4,26 Z" fill="#065f46"/>
    <path d="M58,20 L98,34 L98,70 C98,94 75,107 58,113 C41,107 18,94 18,70 L18,34 Z" fill="#ecfdf5"/>
    <path d="M40,66 L53,79 L78,49" fill="none" stroke="#059669" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g transform="translate(330,36)" font-family="Segoe UI, sans-serif">
    <rect x="0" y="0" width="110" height="98" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
    <circle cx="55" cy="36" r="18" fill="#fee2e2"/><text x="55" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">N</text>
    <text x="55" y="74" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">NASIONALISME</text>
    <text x="55" y="88" text-anchor="middle" font-size="7.5" fill="#64748b">Persatuan Bangsa</text>

    <rect x="126" y="0" width="110" height="98" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>
    <circle cx="181" cy="36" r="18" fill="#d1fae5"/><text x="181" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">I</text>
    <text x="181" y="74" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">INTEGRITAS</text>
    <text x="181" y="88" text-anchor="middle" font-size="7.5" fill="#64748b">Anti-Korupsi &amp; BerAKHLAK</text>

    <rect x="252" y="0" width="110" height="98" rx="10" fill="#ffffff" stroke="#1e40af" stroke-width="2"/>
    <circle cx="307" cy="36" r="18" fill="#dbeafe"/><text x="307" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#1e40af">B</text>
    <text x="307" y="74" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">BELA NEGARA</text>
    <text x="307" y="88" text-anchor="middle" font-size="7.5" fill="#64748b">Militer &amp; Nirmiliter</text>
  </g>
</svg>"""
    return """
<svg viewBox="0 0 800 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgB" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f5f3ff"/><stop offset="100%" stop-color="#eff6ff"/>
    </linearGradient>
  </defs>
  <rect width="800" height="175" fill="url(#bgB)"/>
  <g transform="translate(145,35)">
    <rect x="0" y="0" width="160" height="106" rx="10" fill="#5b21b6"/>
    <rect x="10" y="10" width="66" height="86" rx="4" fill="#ffffff"/>
    <rect x="84" y="10" width="66" height="86" rx="4" fill="#ffffff"/>
    <line x1="20" y1="30" x2="66" y2="30" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/>
    <line x1="20" y1="46" x2="62" y2="46" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
    <line x1="20" y1="62" x2="56" y2="62" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
    <text x="117" y="54" text-anchor="middle" font-size="17" font-weight="800" fill="#5b21b6" font-family="Segoe UI, sans-serif">EYD</text>
    <text x="117" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#059669" font-family="Segoe UI, sans-serif">Edisi V</text>
  </g>
  <g transform="translate(360,44)" font-family="Segoe UI, sans-serif">
    <rect x="0" y="0" width="68" height="44" rx="8" fill="#5b21b6"/><text x="34" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">S</text>
    <rect x="78" y="0" width="68" height="44" rx="8" fill="#2563eb"/><text x="112" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">P</text>
    <rect x="156" y="0" width="68" height="44" rx="8" fill="#0d9488"/><text x="190" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">O</text>
    <rect x="234" y="0" width="68" height="44" rx="8" fill="#d97706"/><text x="268" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">K</text>
    <text x="151" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#4c1d95">BAHASA NEGARA: KALIMAT EFEKTIF, PARAGRAF &amp; EYD V</text>
  </g>
</svg>"""


def twk_concept_diagram_svg(diagram_key: str) -> str:
    """Mengembalikan diagram teknis terstruktur per topik TWK."""
    if diagram_key == "pancasila_pyramid":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="185" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">STRUKTUR HIERARKI PANCASILA, 3 TATARAN NILAI &amp; SUMBER HUKUM (UU NO. 12/2011)</text>
  <g transform="translate(22,34)">
    <polygon points="155,6 28,136 282,136" fill="#fef2f2" stroke="#991b1b" stroke-width="2"/>
    <line x1="128" y1="32" x2="182" y2="32" stroke="#dc2626" stroke-width="1.5"/>
    <line x1="103" y1="58" x2="207" y2="58" stroke="#dc2626" stroke-width="1.5"/>
    <line x1="78" y1="84" x2="232" y2="84" stroke="#dc2626" stroke-width="1.5"/>
    <line x1="53" y1="110" x2="257" y2="110" stroke="#dc2626" stroke-width="1.5"/>
    <text x="155" y="24" text-anchor="middle" font-size="7.6" font-weight="800" fill="#7f1d1d">Sila 1</text>
    <text x="155" y="49" text-anchor="middle" font-size="7.6" font-weight="700" fill="#991b1b">Sila 2 (Dijiwai Sila 1)</text>
    <text x="155" y="75" text-anchor="middle" font-size="7.6" font-weight="700" fill="#991b1b">Sila 3 (Dijiwai 1–2)</text>
    <text x="155" y="101" text-anchor="middle" font-size="7.6" font-weight="700" fill="#991b1b">Sila 4 (Dijiwai 1–3)</text>
    <text x="155" y="127" text-anchor="middle" font-size="7.6" font-weight="800" fill="#991b1b">Sila 5: Keadilan Sosial</text>
  </g>
  <g transform="translate(330,36)">
    <rect x="0" y="0" width="200" height="40" rx="6" fill="#991b1b"/><text x="100" y="17" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fff">1. NILAI DASAR</text><text x="100" y="31" text-anchor="middle" font-size="7.3" fill="#fee2e2">5 Sila (Abadi, tidak diubah)</text>
    <rect x="0" y="47" width="200" height="40" rx="6" fill="#d97706"/><text x="100" y="64" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fff">2. NILAI INSTRUMENTAL</text><text x="100" y="78" text-anchor="middle" font-size="7.3" fill="#fef3c7">UUD 1945, UU, PP, Perda (Dinamis)</text>
    <rect x="0" y="94" width="200" height="40" rx="6" fill="#059669"/><text x="100" y="111" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fff">3. NILAI PRAKSIS</text><text x="100" y="125" text-anchor="middle" font-size="7.3" fill="#d1fae5">Tindakan nyata sehari-hari ASN</text>
  </g>
  <g transform="translate(548,34)" font-size="7.6" font-weight="700">
    <rect x="0" y="0" width="194" height="136" rx="7" fill="#fff" stroke="#cbd5e1"/>
    <text x="97" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">Sumber Segala Sumber Hukum</text>
    <text x="12" y="34" fill="#0f172a">1. UUD NRI Tahun 1945</text>
    <text x="12" y="50" fill="#0f172a">2. Ketetapan MPR</text>
    <text x="12" y="66" fill="#0f172a">3. UU / Perppu</text>
    <text x="12" y="82" fill="#0f172a">4. Peraturan Pemerintah (PP)</text>
    <text x="12" y="98" fill="#0f172a">5. Peraturan Presiden (Perpres)</text>
    <text x="12" y="114" fill="#0f172a">6. Perda Prov → 7. Perda Kab/Kota</text>
  </g>
</svg>
</div>"""
    if diagram_key == "uud_timeline":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 182" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="182" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">GARIS WAKTU 5 PERIODE KONSTITUSI &amp; KEWENANGAN LEMBAGA TINGGI NEGARA (PASCA-AMANDEMEN)</text>
  <line x1="36" y1="54" x2="724" y2="54" stroke="#2563eb" stroke-width="3"/>
  <g font-size="7.4" text-anchor="middle">
    <circle cx="75" cy="54" r="7" fill="#1e3a8a"/><text x="75" y="40" font-weight="800" fill="#1e3a8a">18 Ags 1945</text><text x="75" y="72" font-weight="700">UUD 1945 (I)</text><text x="75" y="83" fill="#475569">Kesatuan/Pres.</text>
    <circle cx="220" cy="54" r="7" fill="#0284c7"/><text x="220" y="40" font-weight="800" fill="#0284c7">27 Des 1949</text><text x="220" y="72" font-weight="700">Konstitusi RIS</text><text x="220" y="83" fill="#475569">Serikat/Parlem.</text>
    <circle cx="370" cy="54" r="7" fill="#0d9488"/><text x="370" y="40" font-weight="800" fill="#0d9488">17 Ags 1950</text><text x="370" y="72" font-weight="700">UUDS 1950</text><text x="370" y="83" fill="#475569">Kesatuan/Parlem.</text>
    <circle cx="520" cy="54" r="7" fill="#d97706"/><text x="520" y="40" font-weight="800" fill="#b45309">5 Jul 1959</text><text x="520" y="72" font-weight="700">Dekrit Presiden</text><text x="520" y="83" fill="#475569">Kembali UUD '45</text>
    <circle cx="668" cy="54" r="7" fill="#059669"/><text x="668" y="40" font-weight="800" fill="#059669">1999–2002</text><text x="668" y="72" font-weight="700">Amandemen I–IV</text><text x="668" y="83" fill="#475569">UUD NRI 1945</text>
  </g>
  <g transform="translate(20,98)" font-size="7.6">
    <rect x="0" y="0" width="232" height="70" rx="7" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="116" y="16" text-anchor="middle" font-weight="800" fill="#1e3a8a">LEGISLATIF (MPR, DPR, DPD)</text>
    <text x="10" y="31" fill="#1e293b">• MPR (Ps.3): Ubah UUD, lantik Pres/Wapres</text>
    <text x="10" y="44" fill="#1e293b">• DPR: Legislasi, Anggaran, Pengawasan</text>
    <text x="10" y="57" fill="#1e293b">• DPD (Ps.22D): Usul &amp; ikut bahas RUU daerah</text>

    <rect x="244" y="0" width="232" height="70" rx="7" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="360" y="16" text-anchor="middle" font-weight="800" fill="#065f46">EKSEKUTIF (PRESIDEN) &amp; BPK</text>
    <text x="254" y="31" fill="#1e293b">• Presiden (Ps.4–17): Kepala Negara &amp; Pem.</text>
    <text x="254" y="44" fill="#1e293b">• Grasi/Rehab (MA); Amnesti/Abolisi (DPR)</text>
    <text x="254" y="57" fill="#1e293b">• BPK (Ps.23E): Pemeriksa keuangan negara</text>

    <rect x="488" y="0" width="232" height="70" rx="7" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="604" y="16" text-anchor="middle" font-weight="800" fill="#991b1b">YUDIKATIF (MA, MK, KY)</text>
    <text x="498" y="31" fill="#1e293b">• MA (Ps.24A): Kasasi, uji aturan di bawah UU</text>
    <text x="498" y="44" fill="#1e293b">• MK (Ps.24C): Uji UU vs UUD, sengketa pilpres</text>
    <text x="498" y="57" fill="#1e293b">• KY (Ps.24B): Usul hakim agung &amp; kode etik</text>
  </g>
</svg>
</div>"""
    if diagram_key == "nkri_timeline":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 142" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="142" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">TONGGAK SEJARAH TERBENTUKNYA NKRI &amp; KONSEP NEGARA KESATUAN (PASAL 1, 18, 25A, 37 AYAT 5)</text>
  <line x1="42" y1="62" x2="718" y2="62" stroke="#0d9488" stroke-width="3"/>
  <g font-size="7.4" text-anchor="middle">
    <circle cx="72" cy="62" r="7" fill="#0f766e"/><text x="72" y="45" font-weight="800" fill="#0f766e">1908</text><text x="72" y="82" font-weight="700">Budi Utomo</text><text x="72" y="94" fill="#475569">Kebangkitan Nas.</text>
    <circle cx="195" cy="62" r="7" fill="#0284c7"/><text x="195" y="45" font-weight="800" fill="#0284c7">28 Okt 1928</text><text x="195" y="82" font-weight="700">Sumpah Pemuda</text><text x="195" y="94" fill="#475569">Satu Nusa-Bangsa</text>
    <circle cx="318" cy="62" r="7" fill="#dc2626"/><text x="318" y="45" font-weight="800" fill="#dc2626">17 Ags 1945</text><text x="318" y="82" font-weight="700">Proklamasi RI</text><text x="318" y="94" fill="#475569">Kemerdekaan NKRI</text>
    <circle cx="442" cy="62" r="7" fill="#d97706"/><text x="442" y="45" font-weight="800" fill="#b45309">17 Ags 1950</text><text x="442" y="82" font-weight="700">Kembali NKRI</text><text x="442" y="94" fill="#475569">Bubar RIS → NKRI</text>
    <circle cx="565" cy="62" r="7" fill="#4338ca"/><text x="565" y="45" font-weight="800" fill="#4338ca">13 Des 1957</text><text x="565" y="82" font-weight="700">Deklarasi Djuanda</text><text x="565" y="94" fill="#475569">Negara Kepulauan</text>
    <circle cx="688" cy="62" r="7" fill="#059669"/><text x="688" y="45" font-weight="800" fill="#059669">1998–Kini</text><text x="688" y="82" font-weight="700">Otonomi Luas</text><text x="688" y="94" fill="#475569">Pasal 18 Desentr.</text>
  </g>
  <text x="380" y="124" text-anchor="middle" font-size="8.2" font-weight="800" fill="#991b1b">Pasal 37 ayat (5) UUD 1945: "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia TIDAK DAPAT dilakukan perubahan."</text>
</svg>
</div>"""
    if diagram_key == "bti_matrix":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="148" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">PILAR BHINNEKA TUNGGAL IKA, MODERASI BERAGAMA &amp; PENANGKAL ANCAMAN DISINTEGRASI</text>
  <g transform="translate(18,32)" font-size="7.7">
    <rect x="0" y="0" width="232" height="100" rx="8" fill="#fffbeb" stroke="#d97706"/>
    <text x="116" y="18" text-anchor="middle" font-weight="800" fill="#b45309">AKAR SEJARAH &amp; HUKUM</text>
    <text x="12" y="36" fill="#1e293b">• Kitab Sutasoma (Mpu Tantular, Majapahit)</text>
    <text x="12" y="51" fill="#1e293b">  "Tan Hana Dharma Mangrwa"</text>
    <text x="12" y="66" fill="#1e293b">• Pasal 36A UUD 1945 (Lambang Garuda)</text>
    <text x="12" y="81" fill="#1e293b">• PP 66/1951 (Pengesahan resmi semboyan)</text>

    <rect x="246" y="0" width="232" height="100" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="362" y="18" text-anchor="middle" font-weight="800" fill="#065f46">4 INDIKATOR MODERASI &amp; TOLERANSI</text>
    <text x="258" y="36" fill="#1e293b">1. Komitmen Kebangsaan (Pancasila/NKRI)</text>
    <text x="258" y="51" fill="#1e293b">2. Toleransi Aktif (bukan sinkretisme)</text>
    <text x="258" y="66" fill="#1e293b">3. Anti-Kekerasan (menolak main hakim)</text>
    <text x="258" y="81" fill="#1e293b">4. Akomodatif thd Budaya Lokal</text>

    <rect x="492" y="0" width="232" height="100" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="608" y="18" text-anchor="middle" font-weight="800" fill="#991b1b">4 ANCAMAN PEMECAH PERSATUAN</text>
    <text x="504" y="36" fill="#1e293b">• Primordialisme &amp; Etnosentrisme sempit</text>
    <text x="504" y="51" fill="#1e293b">• Eksklusivisme &amp; Sukuisme pelayanan</text>
    <text x="504" y="66" fill="#1e293b">• Hoaks SARA &amp; polarisasi media sosial</text>
    <text x="504" y="81" fill="#1e293b">• Separatisme &amp; Ideologi Anti-Pancasila</text>
  </g>
</svg>
</div>"""
    if diagram_key == "demokrasi_ham":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="148" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">PETA DEMOKRASI INDONESIA &amp; JAMINAN HAM KONSTITUSIONAL (PASAL 28A–28J UUD 1945)</text>
  <g transform="translate(18,32)" font-size="7.7">
    <rect x="0" y="0" width="352" height="100" rx="8" fill="#eff6ff" stroke="#2563eb"/>
    <text x="176" y="18" text-anchor="middle" font-weight="800" fill="#1e40af">4 FASE DEMOKRASI INDONESIA</text>
    <text x="12" y="36" fill="#1e293b">• <tspan font-weight="700">1945–1959 (Parlementer):</tspan> Kabinet sering jatuh, Konstituante macet</text>
    <text x="12" y="52" fill="#1e293b">• <tspan font-weight="700">1959–1965 (Terpimpin):</tspan> Sentralisasi presiden, Nasakom, penyimpangan</text>
    <text x="12" y="68" fill="#1e293b">• <tspan font-weight="700">1966–1998 (Pancasila Orba):</tspan> Stabilitas pembangunan, eksekutif dominan</text>
    <text x="12" y="84" fill="#1e293b">• <tspan font-weight="700">1998–Kini (Reformasi):</tspan> Pemilu/Pilpres langsung, Otonomi, Pers bebas</text>

    <rect x="368" y="0" width="356" height="100" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="546" y="18" text-anchor="middle" font-weight="800" fill="#065f46">NON-DEROGABLE RIGHTS &amp; BATAS HAM (PASAL 28I &amp; 28J)</text>
    <text x="380" y="36" fill="#1e293b">• <tspan font-weight="700">Ps. 28I(1) Hak Mutlak:</tspan> Hidup, bebas siksaan, nurani, beragama, hukum</text>
    <text x="380" y="52" fill="#1e293b">• <tspan font-weight="700">Ps. 28J(1):</tspan> Wajib menghormati HAM orang lain dlm hidup bermasyarakat</text>
    <text x="380" y="68" fill="#1e293b">• <tspan font-weight="700">Ps. 28J(2):</tspan> Pembatasan hanya dgn UU demi moral, agama, keamanan, tertib</text>
    <text x="380" y="84" fill="#1e293b">• <tspan font-weight="700">UU 39/1999 &amp; UU 26/2000:</tspan> Komnas HAM &amp; Pengadilan HAM (Genosida/Kemanus.)</text>
  </g>
</svg>
</div>"""
    if diagram_key == "geo_nusantara":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="155" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e7490">ZONA MARITIM NKRI (UNCLOS 1982 &amp; UU 32/2014) SERTA ASTAGATRA KETAHANAN NASIONAL</text>
  <g transform="translate(20,34)">
    <rect width="415" height="106" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
    <polygon points="0,42 75,42 95,92 0,92" fill="#bbf7d0" stroke="#059669"/>
    <text x="42" y="70" text-anchor="middle" font-size="7.8" font-weight="800" fill="#065f46">DARAT /</text>
    <text x="42" y="81" text-anchor="middle" font-size="7.8" font-weight="800" fill="#065f46">PANGKAL</text>
    <line x1="75" y1="22" x2="75" y2="96" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2"/>
    <rect x="75" y="42" width="110" height="50" fill="#bae6fd" fill-opacity="0.7" stroke="#0284c7"/>
    <text x="130" y="64" text-anchor="middle" font-size="8" font-weight="800" fill="#0369a1">Laut Teritorial</text>
    <text x="130" y="77" text-anchor="middle" font-size="7.5" fill="#0f172a">12 Mil Laut (Penuh)</text>
    <rect x="185" y="42" width="90" height="50" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb"/>
    <text x="230" y="64" text-anchor="middle" font-size="8" font-weight="800" fill="#1e40af">Zona Tambahan</text>
    <text x="230" y="77" text-anchor="middle" font-size="7.5" fill="#0f172a">24 Mil (Bea/Imigrasi)</text>
    <rect x="275" y="42" width="130" height="50" fill="#ede9fe" fill-opacity="0.8" stroke="#6d28d9"/>
    <text x="340" y="64" text-anchor="middle" font-size="8" font-weight="800" fill="#5b21b6">ZEE: 200 Mil Laut</text>
    <text x="340" y="77" text-anchor="middle" font-size="7.5" fill="#0f172a">Hak Berdaulat SDA</text>
  </g>
  <g transform="translate(450,34)" font-size="7.7">
    <rect width="290" height="106" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="145" y="18" text-anchor="middle" font-size="8.4" font-weight="800" fill="#0e7490">MODEL ASTAGATRA (8 ASPEK)</text>
    <text x="12" y="36" font-weight="800" fill="#059669">TRIGATRA (Alamiah — 3):</text>
    <text x="12" y="49" fill="#334155">Geografi · Kekayaan Alam · Kependudukan</text>
    <text x="12" y="68" font-weight="800" fill="#1e40af">PANCAGATRA (Sosial — 5):</text>
    <text x="12" y="81" fill="#334155">Ideologi · Politik · Ekonomi · Sosbud ·</text>
    <text x="12" y="93" fill="#334155">Pertahanan &amp; Keamanan (IPOLEKSOSBUDHANKAM)</text>
  </g>
</svg>
</div>"""
    if diagram_key == "sejarah_dunia":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="148" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">KRONOLOGI SEJARAH NUSANTARA, DIPLOMASI KEDAULATAN &amp; PERAN GLOBAL INDONESIA</text>
  <g transform="translate(18,32)" font-size="7.7">
    <rect x="0" y="0" width="232" height="100" rx="8" fill="#fffbeb" stroke="#d97706"/>
    <text x="116" y="18" text-anchor="middle" font-weight="800" fill="#b45309">ERA KERAJAAN NUSANTARA</text>
    <text x="12" y="36" fill="#1e293b">• Kutai (Yupa), Tarumanegara (Hindu)</text>
    <text x="12" y="51" fill="#1e293b">• Sriwijaya (Maritim Buddha, Abad VII)</text>
    <text x="12" y="66" fill="#1e293b">• Majapahit (Sumpah Palapa Gajah Mada)</text>
    <text x="12" y="81" fill="#1e293b">• Samudera Pasai &amp; Demak (Kesultanan)</text>

    <rect x="246" y="0" width="232" height="100" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="362" y="18" text-anchor="middle" font-weight="800" fill="#991b1b">DIPLOMASI 1947–1949</text>
    <text x="258" y="36" fill="#1e293b">• Linggarjati (1947): De facto Jawa-Sum-Mad</text>
    <text x="258" y="51" fill="#1e293b">• Renville (1948): Garis Van Mook</text>
    <text x="258" y="66" fill="#1e293b">• Roem-Royen (1949): Kembali ke Yogya</text>
    <text x="258" y="81" fill="#1e293b">• KMB (27 Des 1949): Pengakuan Kedaulatan</text>

    <rect x="492" y="0" width="232" height="100" rx="8" fill="#ecfeff" stroke="#0891b2"/>
    <text x="608" y="18" text-anchor="middle" font-weight="800" fill="#0e7490">BEBAS AKTIF &amp; REVOLUSI DUNIA</text>
    <text x="504" y="36" fill="#1e293b">• KAA Bandung 1955 (Dasasila Bandung)</text>
    <text x="504" y="51" fill="#1e293b">• Pendiri ASEAN (Deklarasi Bangkok 1967)</text>
    <text x="504" y="66" fill="#1e293b">• PBB (Kontingen Garuda) &amp; GNB (1961)</text>
    <text x="504" y="81" fill="#1e293b">• Rev. Amerika (1776) &amp; Prancis (1789)</text>
  </g>
</svg>
</div>"""
    if diagram_key == "nas_int_belneg_triad":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="155" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">9 NILAI INTEGRITAS KPK, PENGENDALIAN GRATIFIKASI (UPG) &amp; 5 NILAI BELA NEGARA</text>
  <g transform="translate(18,32)" font-size="7.7">
    <rect x="0" y="0" width="232" height="108" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="116" y="18" text-anchor="middle" font-weight="800" fill="#065f46">9 NILAI ANTI-KORUPSI (JUMAT BERSEPEDA KK)</text>
    <text x="12" y="36" fill="#1e293b">1. Jujur · 2. Peduli · 3. Mandiri</text>
    <text x="12" y="51" fill="#1e293b">4. Disiplin · 5. Tanggung Jawab</text>
    <text x="12" y="66" fill="#1e293b">6. Kerja Keras · 7. Sederhana</text>
    <text x="12" y="81" fill="#1e293b">8. Berani · 9. Adil</text>
    <text x="12" y="98" font-weight="700" fill="#059669">(Inti: Jujur, Tanggung Jawab, Disiplin)</text>

    <rect x="246" y="0" width="232" height="108" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="362" y="18" text-anchor="middle" font-weight="800" fill="#991b1b">PROTOKOL GRATIFIKASI (PS. 12B UU TIPIKOR)</text>
    <text x="258" y="36" fill="#1e293b">• Tolak di muka segala suap/hadiah jabatan</text>
    <text x="258" y="51" fill="#1e293b">• Jika tak dapat ditolak: lapor ke KPK/UPG</text>
    <text x="258" y="66" font-weight="800" fill="#dc2626">  maksimal 30 HARI KERJA sejak diterima!</text>
    <text x="258" y="83" fill="#1e293b">• ASN BerAKHLAK: Berorientasi Pelayanan,</text>
    <text x="258" y="96" fill="#1e293b">  Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolab.</text>

    <rect x="492" y="0" width="232" height="108" rx="8" fill="#eff6ff" stroke="#2563eb"/>
    <text x="608" y="18" text-anchor="middle" font-weight="800" fill="#1e3a8a">5 NILAI BELA NEGARA (UU 23/2019 PSDN)</text>
    <text x="504" y="36" fill="#1e293b">1. Cinta Tanah Air (produk lokal/integritas)</text>
    <text x="504" y="51" fill="#1e293b">2. Sadar Berbangsa &amp; Bernegara</text>
    <text x="504" y="66" fill="#1e293b">3. Setia pada Pancasila sebagai Ideologi</text>
    <text x="504" y="81" fill="#1e293b">4. Rela Berkorban untuk Bangsa &amp; Negara</text>
    <text x="504" y="96" fill="#1e293b">5. Kemampuan Awal Bela Negara (literasi/siber)</text>
  </g>
</svg>
</div>"""
    if diagram_key == "bahasa_eyd5":
        return """
<div class="svg-wrap avoid-break">
<svg viewBox="0 0 760 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif">
  <rect width="760" height="150" rx="8" fill="#f8fafc"/>
  <text x="380" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">MATRIKS CEPAT KALIMAT EFEKTIF &amp; EYD EDISI V (SK KEPALA BADAN BAHASA NO. 0424/2022)</text>
  <g transform="translate(18,32)" font-size="7.7">
    <rect x="0" y="0" width="232" height="104" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="116" y="18" text-anchor="middle" font-weight="800" fill="#5b21b6">1. ANTI-KONJUNGSI GANDA &amp; PLEONASMUS</text>
    <text x="12" y="36" fill="#dc2626">✗ Meskipun..., namun...</text>
    <text x="12" y="49" fill="#059669">✓ Pilih salah satu (Meskipun..., ...)</text>
    <text x="12" y="66" fill="#dc2626">✗ Para bapak-bapak / agar supaya</text>
    <text x="12" y="79" fill="#059669">✓ Para bapak / bapak-bapak saja</text>
    <text x="12" y="94" fill="#334155">• Hindari "di mana/yang mana" tiruan Inggris</text>

    <rect x="246" y="0" width="232" height="104" rx="8" fill="#eff6ff" stroke="#2563eb"/>
    <text x="362" y="18" text-anchor="middle" font-weight="800" fill="#1e40af">2. IMBUHAN vs KATA DEPAN &amp; KTSP LULUH</text>
    <text x="258" y="36" fill="#059669">✓ di kantor, ke luar, dari mana (PISAH)</text>
    <text x="258" y="49" fill="#059669">✓ ditulis, keluar (lawan masuk) (GABUNG)</text>
    <text x="258" y="66" fill="#1e293b">• meN- + K, T, S, P + VOKAL → LULUH:</text>
    <text x="258" y="79" font-weight="700" fill="#1e40af">  memengaruhi, memesona, menyukseskan</text>
    <text x="258" y="94" fill="#dc2626">✗ Bukan mempengarui/mempesona/mengkritik*</text>

    <rect x="492" y="0" width="232" height="104" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="608" y="18" text-anchor="middle" font-weight="800" fill="#065f46">3. PENANDA KOMA &amp; KATA BAKU EYD V</text>
    <text x="504" y="36" fill="#1e293b">• Koma WAJIB setelah konjungsi antarkalimat:</text>
    <text x="504" y="49" font-weight="700" fill="#065f46">  Oleh karena itu, ... / Namun, ...</text>
    <text x="504" y="66" fill="#1e293b">• Baku: analisis, apotek, risiko, sistem,</text>
    <text x="504" y="79" fill="#1e293b">  kualitas, nasihat, praktik, ijazah, izin</text>
    <text x="504" y="94" fill="#334155">• Monoftong eu (sejarah/serapan EYD V)</text>
  </g>
</svg>
</div>"""
    return ""
