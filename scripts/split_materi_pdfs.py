import json
import os
import pymupdf

OUT_DIR = os.path.join("public", "materi-pdfs")
MANIFEST_PATH = os.path.join("src", "lib", "materi-pdfs.json")
STATS_PATH = os.path.join("src", "lib", "materi-pdf-stats.json")
os.makedirs(OUT_DIR, exist_ok=True)

# Verified book_page -> PDF 0-based index: idx = book_page + offset - 1
BOOKS = {
    "bintang": (
        pymupdf.open("soal/Panduan Resmi Tes CPNS CAT 2019-2020 - Bintang Wahyu.pdf"),
        30,
    ),
    "grasindo": (
        pymupdf.open("soal/Super Diktat CPNS 2019-2020 - Grasindo.pdf"),
        14,
    ),
    "garuda": (
        pymupdf.open("soal/All New Tes CPNS 2019-2020 - Garuda Eduka.pdf"),
        6,
    ),
}

# Exact mapping of leaf Sub-Babs (slug -> list of (book_key, start_book_page, end_book_page))
SUBBAB_PDF_RANGES: dict[str, list[tuple[str, int, int]]] = {
    # TWK - Pancasila
    "twk-pancasila-pengertian": [("bintang", 2, 4)],
    "twk-pancasila-sejarah": [("grasindo", 14, 16), ("bintang", 4, 7)],
    "twk-pancasila-rumusan": [("grasindo", 18, 18), ("bintang", 8, 9)],
    "twk-pancasila-sistem-nilai": [("grasindo", 17, 18)],
    "twk-pancasila-ideologi": [("grasindo", 16, 17), ("bintang", 9, 10)],
    "twk-pancasila-makna-sila": [("grasindo", 18, 22), ("bintang", 10, 13)],
    "twk-pancasila-kedudukan": [("bintang", 13, 20)],
    "twk-pancasila-paradigma": [("grasindo", 22, 25)],
    # TWK - UUD 1945 & Konstitusi
    "twk-uud-pengertian-konstitusi": [("grasindo", 35, 37), ("bintang", 55, 56)],
    "twk-uud-sejarah-konstitusi": [("grasindo", 37, 39), ("bintang", 21, 43)],
    "twk-uud-hubungan-dasar": [("grasindo", 39, 43)],
    "twk-uud-pembukaan": [("grasindo", 43, 46)],
    "twk-uud-unsur-negara": [("bintang", 55, 55)],
    # TWK - NKRI
    "twk-nkri-kolonial": [("grasindo", 56, 61), ("bintang", 44, 48)],
    "twk-nkri-konsep-uud": [("bintang", 48, 48)],
    "twk-nkri-proklamasi": [("grasindo", 61, 66)],
    "twk-nkri-orde-baru": [("grasindo", 66, 66)],
    "twk-nkri-reformasi": [("grasindo", 66, 68)],
    # TWK - Bhinneka Tunggal Ika
    "twk-bti-sejarah": [("grasindo", 78, 79), ("bintang", 49, 49)],
    "twk-bti-nilai-konteks": [("grasindo", 79, 80), ("bintang", 49, 50)],
    "twk-bti-implementasi": [("grasindo", 80, 81)],
    "twk-bti-ancaman": [("grasindo", 81, 82)],
    # TWK - Demokrasi Indonesia
    "twk-demokrasi-arti": [("bintang", 51, 52)],
    "twk-demokrasi-bentuk": [("bintang", 52, 52)],
    "twk-demokrasi-indonesia-sub": [("bintang", 52, 54)],
    # TWK - HAM
    "twk-ham-pengertian": [("bintang", 57, 58)],
    "twk-ham-uud1945": [("bintang", 58, 58)],
    "twk-ham-hak-kewajiban": [("bintang", 58, 59)],
    # TWK - Geopolitik Indonesia
    "twk-geo-wawasan-nusantara": [("bintang", 60, 61)],
    "twk-geo-geostrategi": [("bintang", 61, 62)],
    "twk-geo-wilayah-hukum": [("bintang", 62, 63)],
    "twk-geo-unsur-dasar": [("bintang", 63, 64)],
    # TWK - Peristiwa Sejarah
    "twk-sej-kerajaan": [("bintang", 65, 68)],
    "twk-sej-perjanjian": [("bintang", 68, 70)],
    "twk-sej-asean": [("bintang", 71, 72)],
    "twk-sej-kaa": [("bintang", 72, 73)],
    "twk-sej-pbb": [("bintang", 74, 74)],
    "twk-sej-revolusi-prancis": [("bintang", 75, 76)],
    "twk-sej-revolusi-amerika": [("bintang", 77, 78)],
    # TWK - Nasionalisme
    "twk-nas-pengertian": [("bintang", 79, 79)],
    "twk-nas-sejarah-dunia": [("bintang", 79, 80)],
    "twk-nas-indonesia": [("bintang", 80, 80)],
    # TWK - Integritas Nasional
    "twk-int-pengertian": [("bintang", 81, 81)],
    "twk-int-korupsi": [("bintang", 81, 83)],
    "twk-int-sin": [("bintang", 83, 83)],
    # TWK - Bela Negara
    "twk-bn-pengertian-hukum": [("bintang", 84, 85)],
    "twk-bn-ancaman": [("bintang", 85, 85)],
    "twk-bn-sishankam": [("bintang", 86, 86)],
    # TWK - Bahasa Indonesia
    "twk-bind-nonsastra": [("bintang", 87, 88)],
    "twk-bind-sastra": [("bintang", 88, 90)],
    "twk-bind-menulis": [("bintang", 90, 91)],
    "twk-bind-menyunting-kalimat": [("bintang", 91, 94)],
    "twk-bind-ejaan": [("bintang", 94, 98)],
    # TIU - Penalaran Verbal
    "tiu-verbal-sinonim": [("grasindo", 118, 120), ("bintang", 198, 202)],
    "tiu-verbal-antonim": [("grasindo", 131, 133), ("bintang", 203, 207)],
    "tiu-verbal-analogi": [("grasindo", 104, 106), ("bintang", 208, 212)],
    "tiu-verbal-pengelompokan": [("grasindo", 143, 145)],
    "tiu-verbal-bacaan": [("grasindo", 153, 156), ("bintang", 213, 217)],
    # TIU - Penalaran Numerikal & Deret
    "tiu-num-deret-angka": [("grasindo", 171, 173), ("bintang", 218, 219)],
    "tiu-num-deret-huruf": [("grasindo", 184, 185), ("bintang", 218, 219)],
    "tiu-num-berhitung-cepat": [("grasindo", 196, 199), ("bintang", 220, 226)],
    "tiu-num-aljabar": [("bintang", 227, 233)],
    "tiu-num-geometri": [("bintang", 234, 241)],
    "tiu-num-soal-cerita": [("grasindo", 241, 243)],
    # TIU - Penalaran Logis
    "tiu-logis-dasar": [("bintang", 242, 244)],
    "tiu-logis-kesimpulan": [("bintang", 244, 250)],
    # TIU - Penalaran Analitis
    "tiu-analitis-kualitas": [("bintang", 251, 251)],
    "tiu-analitis-kuantitas": [("bintang", 251, 251)],
    "tiu-analitis-kombinatorik": [("bintang", 251, 251)],
    "tiu-analitis-implikasi": [("bintang", 251, 253)],
    # TIU - Kemampuan Tes Figural
    "tiu-fig-klasifikasi": [("garuda", 683, 684), ("bintang", 254, 254)],
    "tiu-fig-seri": [("garuda", 680, 681), ("bintang", 254, 254)],
    "tiu-fig-analogi": [("garuda", 682, 683), ("bintang", 255, 255)],
    "tiu-fig-irama": [("bintang", 255, 255)],
    "tiu-fig-geometri-visual": [("garuda", 684, 685)],
    "tiu-fig-jaring-kubus": [("bintang", 256, 256)],
    "tiu-fig-jaring-ruang": [("bintang", 257, 258)],
    # TKP
    "tkp-pengetahuan-dasar": [("grasindo", 270, 270)],
    "tkp-strategi-hots": [("grasindo", 270, 270), ("bintang", 398, 400)],
    "tkp-aspek-shared": [("grasindo", 270, 272), ("bintang", 401, 408)],
}

total_bytes = 0
total_files = 0
manifest: dict[str, list[str]] = {}
stats: dict[str, dict[str, int]] = {}

for slug, ranges in SUBBAB_PDF_RANGES.items():
    urls: list[str] = []
    slug_pages = 0
    if len(ranges) == 1:
        book_key, start_bp, end_bp = ranges[0]
        out_doc = pymupdf.open()
        src_doc, offset = BOOKS[book_key]
        from_idx = start_bp + offset - 1
        to_idx = end_bp + offset - 1
        if 0 <= from_idx <= to_idx < len(src_doc):
            out_doc.insert_pdf(src_doc, from_page=from_idx, to_page=to_idx)
        slug_pages += len(out_doc)
        out_name = f"{slug}.pdf"
        out_path = os.path.join(OUT_DIR, out_name)
        out_doc.save(out_path, deflate=True, garbage=4)
        out_doc.close()
        total_bytes += os.path.getsize(out_path)
        total_files += 1
        urls.append(f"/materi-pdfs/{out_name}")
    else:
        stale_path = os.path.join(OUT_DIR, f"{slug}.pdf")
        if os.path.exists(stale_path):
            os.remove(stale_path)
        for idx, (book_key, start_bp, end_bp) in enumerate(ranges, start=1):
            out_doc = pymupdf.open()
            src_doc, offset = BOOKS[book_key]
            from_idx = start_bp + offset - 1
            to_idx = end_bp + offset - 1
            if 0 <= from_idx <= to_idx < len(src_doc):
                out_doc.insert_pdf(src_doc, from_page=from_idx, to_page=to_idx)
            slug_pages += len(out_doc)
            out_name = f"{slug}-sumber-{idx}.pdf"
            out_path = os.path.join(OUT_DIR, out_name)
            out_doc.save(out_path, deflate=True, garbage=4)
            out_doc.close()
            total_bytes += os.path.getsize(out_path)
            total_files += 1
            urls.append(f"/materi-pdfs/{out_name}")
    manifest[slug] = urls
    stats[slug] = {"sources": len(ranges), "pages": slug_pages}

with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

with open(STATS_PATH, "w", encoding="utf-8") as f:
    json.dump(stats, f, indent=2)

print(
    f"Split {total_files} PDFs for {len(SUBBAB_PDF_RANGES)} modules into {OUT_DIR} "
    f"(total {total_bytes / (1024 * 1024):.2f} MB)"
)
