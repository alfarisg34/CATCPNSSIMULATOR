export interface TaxonomyNode {
  subCategory: string;
  subSubCategories: string[];
}

export const CPNS_TAXONOMY: Record<"TWK" | "TIU" | "TKP", TaxonomyNode[]> = {
  TWK: [
    {
      subCategory: "Pancasila",
      subSubCategories: [
        "Pengertian Pancasila",
        "Sejarah Lahirnya Pancasila",
        "Rumusan Kesatuan, Bentuk & Susunan Pancasila",
        "Sistem Nilai yang Terdapat dalam Pancasila",
        "Pancasila sebagai Ideologi Nasional / Negara",
        "Makna Sila-Sila Pancasila & Arti Pentingnya dalam NKRI",
        "Kedudukan, Fungsi & Peran dalam Ketatanegaraan RI",
        "Pancasila sebagai Paradigma Pembangunan",
      ],
    },
    {
      subCategory: "Undang-Undang Dasar 1945 & Konstitusi",
      subSubCategories: [
        "Pengertian Konstitusi, Ciri-Ciri, Klasifikasi, Daya Ikat & Konvensi",
        "Sejarah UUD 1945 & Konstitusi yang Pernah Berlaku di Indonesia",
        "UUD 1945 sebagai Konstitusi NKRI & Hubungannya dengan Dasar Negara",
        "Kedudukan Pembukaan UUD 1945 yang Kokoh, Kuat, dan Abadi",
        "Pengertian & Unsur Terbentuknya Negara",
        "Pasal-Pasal & Amandemen UUD 1945",
      ],
    },
    {
      subCategory: "Negara Kesatuan Republik Indonesia (NKRI)",
      subSubCategories: [
        "Indonesia Sebelum Kemerdekaan & Masa Kolonial",
        "Konsep Negara Kesatuan Menurut UUD 1945",
        "Proklamasi Kemerdekaan",
        "Masa Orde Baru",
        "Masa Reformasi",
        "Lembaga Negara & Otonomi Daerah",
      ],
    },
    {
      subCategory: "Bhinneka Tunggal Ika",
      subSubCategories: [
        "Sejarah Bhinneka Tunggal Ika",
        "Nilai-Nilai & Konteks Bhinneka Tunggal Ika di Indonesia",
        "Implementasi Bhinneka Tunggal Ika dalam NKRI",
        "Ancaman terhadap Bhinneka Tunggal Ika",
      ],
    },
    {
      subCategory: "Demokrasi Indonesia",
      subSubCategories: [
        "Arti dan Perkembangan Demokrasi",
        "Bentuk-Bentuk Demokrasi",
        "Demokrasi di Indonesia",
      ],
    },
    {
      subCategory: "Hak Asasi Manusia (HAM)",
      subSubCategories: [
        "Pengertian Hak Asasi Manusia",
        "Penjabaran Hak-Hak Asasi Manusia dalam UUD 1945",
        "Hak dan Kewajiban Warga Negara",
      ],
    },
    {
      subCategory: "Geopolitik Indonesia",
      subSubCategories: [
        "Wawasan Nusantara",
        "Geopolitik dan Geostrategi",
        "Perkembangan Wilayah Indonesia dan Dasar Hukumnya",
        "Unsur-Unsur Dasar Wawasan Nusantara",
      ],
    },
    {
      subCategory: "Peristiwa Sejarah Penting di Indonesia dan Dunia",
      subSubCategories: [
        "Masa Kerajaan di Indonesia",
        "Perjanjian-Perjanjian Bersejarah",
        "ASEAN (Association of South East Asian Nation)",
        "Konferensi Asia Afrika (KAA)",
        "Perserikatan Bangsa-Bangsa (PBB)",
        "Revolusi Prancis",
        "Revolusi Amerika",
        "Pergerakan Nasional & Kemerdekaan",
      ],
    },
    {
      subCategory: "Nasionalisme",
      subSubCategories: [
        "Pengertian Nasionalisme",
        "Sejarah Nasionalisme Dunia",
        "Nasionalisme di Indonesia",
      ],
    },
    {
      subCategory: "Integritas Nasional",
      subSubCategories: [
        "Pengertian Integritas",
        "Pemberantasan Tindak Pidana Korupsi di Indonesia",
        "Sistem Integritas Nasional",
      ],
    },
    {
      subCategory: "Bela Negara",
      subSubCategories: [
        "Pengertian & Dasar Hukum Bela Negara",
        "Ancaman terhadap Integrasi NKRI",
        "Sistem Pertahanan Negara",
      ],
    },
    {
      subCategory: "Bahasa Indonesia",
      subSubCategories: [
        "Membaca Nonsastra",
        "Membaca Sastra",
        "Menulis Terbatas",
        "Menyunting Kata, Kalimat, dan Paragraf",
        "Menyunting Ejaan dan Tanda Baca",
      ],
    },
  ],
  TIU: [
    {
      subCategory: "Penalaran Verbal",
      subSubCategories: [
        "Sinonim",
        "Antonim",
        "Analogi",
        "Pengelompokan Kata",
        "Pemahaman Bacaan (Paragraf, Fakta & Opini, Ringkasan & Kesimpulan)",
        "Penalaran Induktif",
      ],
    },
    {
      subCategory: "Penalaran Numerikal & Deret",
      subSubCategories: [
        "Deret Angka",
        "Deret Huruf",
        "Berhitung Cepat",
        "Matematika Aljabar",
        "Matematika Geometri",
        "Soal Cerita Matematika",
        "Perbandingan Kuantitatif",
        "Deret Aritmatika (Model Tabel & Suku ke-n)",
        "Kesetaraan Operasi & Trik Perkalian",
        "Pembagian Setara & Trik Keterbagian",
      ],
    },
    {
      subCategory: "Penalaran Logis (Logika Deduksi)",
      subSubCategories: [
        "Materi Dasar Logika Matematika",
        "Penarikan Kesimpulan Penalaran Logis",
      ],
    },
    {
      subCategory: "Penalaran Analitis (Logika Analisis)",
      subSubCategories: [
        "Urutan Kualitas",
        "Urutan Kuantitas",
        "Kombinatorik",
        "Implikasi",
      ],
    },
    {
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategories: [
        "Klasifikasi / Perbedaan Gambar",
        "Seri / Deret Gambar",
        "Analogi Gambar",
        "Irama Gambar",
        "Tes Geometri Visual",
        "Jaring-Jaring Kubus",
        "Jaring-Jaring Bangun Ruang",
        "Penalaran Matriks",
      ],
    },
  ],
  TKP: [
    {
      subCategory: "Pelayanan Publik",
      subSubCategories: [
        "Standar & Kualitas Pelayanan Publik",
        "Sikap Ramah, Cepat & Solutif",
        "Penanganan Keluhan Masyarakat",
      ],
    },
    {
      subCategory: "Sosial Budaya",
      subSubCategories: [
        "Toleransi & Keberagaman",
        "Adaptasi Lingkungan Sosial",
        "Kepedulian & Empati Sosial",
      ],
    },
    {
      subCategory: "Teknologi Informasi dan Komunikasi (TIK)",
      subSubCategories: [
        "Adaptasi Sistem & Aplikasi Digital",
        "Pemanfaatan TIK untuk Kinerja",
        "Keamanan & Etika Digital",
      ],
    },
    {
      subCategory: "Profesionalisme",
      subSubCategories: [
        "Tanggung Jawab & Disiplin Kerja",
        "Kompetensi & Kualitas Hasil Kerja",
        "Keteguhan Prinsip & Netralitas ASN",
      ],
    },
    {
      subCategory: "Jejaring Kerja",
      subSubCategories: [
        "Kolaborasi & Koordinasi Tim",
        "Komunikasi Efektif & Kemitraan",
        "Sinergi Lintas Unit/Instansi",
      ],
    },
    {
      subCategory: "Anti Radikalisme",
      subSubCategories: [
        "Deteksi & Pencegahan Paham Radikal",
        "Wawasan Kebangsaan & Moderasi",
        "Penolakan Intoleransi & Kekerasan",
      ],
    },
    {
      subCategory: "Integritas Diri",
      subSubCategories: [
        "Kejujuran & Anti Korupsi",
        "Kepatuhan Aturan & Kode Etik",
      ],
    },
    {
      subCategory: "Semangat Berprestasi",
      subSubCategories: [
        "Target Kinerja & Inisiatif",
        "Pengembangan Diri Berkelanjutan",
      ],
    },
    {
      subCategory: "Kreativitas dan Inovasi",
      subSubCategories: [
        "Gagasan Baru & Solusi Kreatif",
        "Perbaikan Proses Kerja",
      ],
    },
    {
      subCategory: "Kemampuan Beradaptasi",
      subSubCategories: [
        "Penyesuaian Perubahan Organisasi",
        "Ketangguhan dalam Situasi Baru",
      ],
    },
    {
      subCategory: "Kemampuan Mengendalikan Diri",
      subSubCategories: [
        "Kontrol Emosi di Bawah Tekanan",
        "Sikap Tenang & Objektif",
      ],
    },
    {
      subCategory: "Kemampuan Bekerja Sama dalam Kelompok",
      subSubCategories: [
        "Kerja Tim & Pembagian Peran",
        "Penyelesaian Konflik Internal Tim",
      ],
    },
  ],
};

interface Rule {
  subCategory: string;
  subSubCategory: string;
  patterns: RegExp[];
  weight?: number;
}

const TWK_RULES: Rule[] = [
  // Bahasa Indonesia
  {
    subCategory: "Bahasa Indonesia",
    subSubCategory: "Menyunting Ejaan dan Tanda Baca",
    patterns: [/\b(eyd|puebi|tanda baca|huruf kapital|kata baku|ejaan|tanda koma|tanda titik|kata serapan|imbuhan)\b/i],
    weight: 4,
  },
  {
    subCategory: "Bahasa Indonesia",
    subSubCategory: "Menyunting Kata, Kalimat, dan Paragraf",
    patterns: [/\b(kalimat efektif|kalimat sumbang|kata penghubung|konjungsi|frasa|klausa|subjek|predikat|objek|perbaikan kalimat|tidak efektif)\b/i],
    weight: 4,
  },
  {
    subCategory: "Bahasa Indonesia",
    subSubCategory: "Membaca Sastra",
    patterns: [/\b(puisi|pantun|cerpen|novel|majas|amanat cerita|tokoh|watak|gurindam|hikayat|syair|karya sastra)\b/i],
    weight: 4,
  },
  {
    subCategory: "Bahasa Indonesia",
    subSubCategory: "Menulis Terbatas",
    patterns: [/\b(surat resmi|surat dinas|pidato|kata pengantar|daftar pustaka|catatan kaki|karya ilmiah|proposal|laporan)\b/i],
    weight: 3,
  },
  {
    subCategory: "Bahasa Indonesia",
    subSubCategory: "Membaca Nonsastra",
    patterns: [/\b(ide pokok|gagasan utama|kalimat utama|paragraf|simpulan bacaan|teks tersebut|makna kata|sinonim kata dalam)\b/i],
    weight: 3,
  },

  // Pancasila
  {
    subCategory: "Pancasila",
    subSubCategory: "Sejarah Lahirnya Pancasila",
    patterns: [/\b(bpupki|ppki|piagam jakarta|panitia sembilan|1 juni 1945|pidato soekarno|muhammad yamin|soepomo|lahirnya pancasila)\b/i],
    weight: 4,
  },
  {
    subCategory: "Pancasila",
    subSubCategory: "Makna Sila-Sila Pancasila & Arti Pentingnya dalam NKRI",
    patterns: [/\b(sila ke-|sila pertama|sila kedua|sila ketiga|sila keempat|sila kelima|butir pancasila|pengamalan pancasila|ketuhanan yang maha esa|kemanusiaan yang adil|persatuan indonesia|kerakyatan yang dipimpin|keadilan sosial)\b/i],
    weight: 4,
  },
  {
    subCategory: "Pancasila",
    subSubCategory: "Pancasila sebagai Ideologi Nasional / Negara",
    patterns: [/\b(ideologi terbuka|ideologi negara|ideologi nasional|pancasila sebagai ideologi)\b/i],
    weight: 4,
  },
  {
    subCategory: "Pancasila",
    subSubCategory: "Kedudukan, Fungsi & Peran dalam Ketatanegaraan RI",
    patterns: [/\b(dasar negara|sumber dari segala sumber hukum|pandangan hidup bangsa|falsafah negara|staatsfundamentalnorm)\b/i],
    weight: 3,
  },
  {
    subCategory: "Pancasila",
    subSubCategory: "Pancasila sebagai Paradigma Pembangunan",
    patterns: [/\b(paradigma pembangunan|pembangunan nasional.*pancasila|pancasila.*paradigma)\b/i],
    weight: 4,
  },
  {
    subCategory: "Pancasila",
    subSubCategory: "Sistem Nilai yang Terdapat dalam Pancasila",
    patterns: [/\b(nilai dasar|nilai instrumental|nilai praksis|nilai vital|notonagoro|sistem nilai)\b/i],
    weight: 3,
  },
  {
    subCategory: "Pancasila",
    subSubCategory: "Pengertian Pancasila",
    patterns: [/\b(pancasila|panca sila|pengertian pancasila|etymologi|negakertagama|sutasoma.*pancasila)\b/i],
    weight: 2,
  },

  // UUD 1945
  {
    subCategory: "Undang-Undang Dasar 1945 & Konstitusi",
    subSubCategory: "Kedudukan Pembukaan UUD 1945 yang Kokoh, Kuat, dan Abadi",
    patterns: [/\b(pembukaan uud 1945|alinea pertama|alinea kedua|alinea ketiga|alinea keempat)\b/i],
    weight: 4,
  },
  {
    subCategory: "Undang-Undang Dasar 1945 & Konstitusi",
    subSubCategory: "Sejarah UUD 1945 & Konstitusi yang Pernah Berlaku di Indonesia",
    patterns: [/\b(uuds 1950|konstitusi ris|dekrit presiden|5 juli 1959|sejarah uud)\b/i],
    weight: 4,
  },
  {
    subCategory: "Undang-Undang Dasar 1945 & Konstitusi",
    subSubCategory: "Pasal-Pasal & Amandemen UUD 1945",
    patterns: [/\b(pasal \d+|ayat \(\d+\)|amandemen|perubahan uud|uud 1945)\b/i],
    weight: 3,
  },
  {
    subCategory: "Undang-Undang Dasar 1945 & Konstitusi",
    subSubCategory: "Pengertian Konstitusi, Ciri-Ciri, Klasifikasi, Daya Ikat & Konvensi",
    patterns: [/\b(konstitusi|konvensi ketatanegaraan|hukum dasar tertulis)\b/i],
    weight: 3,
  },
  {
    subCategory: "Undang-Undang Dasar 1945 & Konstitusi",
    subSubCategory: "Pengertian & Unsur Terbentuknya Negara",
    patterns: [/\b(unsur negara|konstitutif|deklaratif|kedaulatan negara|teori terbentuknya negara)\b/i],
    weight: 3,
  },

  // Bhinneka Tunggal Ika
  {
    subCategory: "Bhinneka Tunggal Ika",
    subSubCategory: "Sejarah Bhinneka Tunggal Ika",
    patterns: [/\b(mpu tantular|kitab sutasoma|majapahit.*bhinneka|semboyan bhinneka)\b/i],
    weight: 4,
  },
  {
    subCategory: "Bhinneka Tunggal Ika",
    subSubCategory: "Ancaman terhadap Bhinneka Tunggal Ika",
    patterns: [/\b(sara|etnosentrisme|primordialisme|intoleransi|separatisme|disintegrasi)\b/i],
    weight: 3,
  },
  {
    subCategory: "Bhinneka Tunggal Ika",
    subSubCategory: "Implementasi Bhinneka Tunggal Ika dalam NKRI",
    patterns: [/\b(bhinneka tunggal ika|keberagaman|multikultural|toleransi antar|suku bangsa|kebhinekaan)\b/i],
    weight: 3,
  },

  // NKRI
  {
    subCategory: "Negara Kesatuan Republik Indonesia (NKRI)",
    subSubCategory: "Proklamasi Kemerdekaan",
    patterns: [/\b(proklamasi|17 agustus 1945|rengasdengklok|laksamana maeda|sayuti melik|soekarno-hatta)\b/i],
    weight: 4,
  },
  {
    subCategory: "Negara Kesatuan Republik Indonesia (NKRI)",
    subSubCategory: "Masa Orde Baru",
    patterns: [/\b(orde baru|supersemar|pelita|tritura|soeharto)\b/i],
    weight: 4,
  },
  {
    subCategory: "Negara Kesatuan Republik Indonesia (NKRI)",
    subSubCategory: "Masa Reformasi",
    patterns: [/\b(reformasi|1998|krismon|bj habibie|gus dur|megawati|kpk berdiri)\b/i],
    weight: 3,
  },
  {
    subCategory: "Negara Kesatuan Republik Indonesia (NKRI)",
    subSubCategory: "Lembaga Negara & Otonomi Daerah",
    patterns: [/\b(dpr|mpr|dpd|mahkamah konstitusi|mahkamah agung|komisi yudisial|bpk|presiden|otonomi daerah|desentralisasi|pemda|gubernur|bupati|nkri)\b/i],
    weight: 2,
  },

  // Demokrasi
  {
    subCategory: "Demokrasi Indonesia",
    subSubCategory: "Demokrasi di Indonesia",
    patterns: [/\b(demokrasi terpimpin|demokrasi parlementer|demokrasi pancasila|pemilu|pemilihan umum|kedaulatan rakyat)\b/i],
    weight: 3,
  },
  {
    subCategory: "Demokrasi Indonesia",
    subSubCategory: "Arti dan Perkembangan Demokrasi",
    patterns: [/\b(demokrasi|demos|kratos|trias politica|montesquieu)\b/i],
    weight: 2,
  },

  // HAM
  {
    subCategory: "Hak Asasi Manusia (HAM)",
    subSubCategory: "Penjabaran Hak-Hak Asasi Manusia dalam UUD 1945",
    patterns: [/\b(pasal 28[a-j]|uu no\.?\s*39 tahun 1999|komnas ham|pengadilan ham)\b/i],
    weight: 4,
  },
  {
    subCategory: "Hak Asasi Manusia (HAM)",
    subSubCategory: "Hak dan Kewajiban Warga Negara",
    patterns: [/\b(hak dan kewajiban warga negara|kewarganegaraan|uu kewarganegaraan|ius soli|ius sanguinis|apatride|bipatride)\b/i],
    weight: 3,
  },
  {
    subCategory: "Hak Asasi Manusia (HAM)",
    subSubCategory: "Pengertian Hak Asasi Manusia",
    patterns: [/\b(hak asasi manusia|ham|pelanggaran ham|genosida)\b/i],
    weight: 3,
  },

  // Geopolitik
  {
    subCategory: "Geopolitik Indonesia",
    subSubCategory: "Perkembangan Wilayah Indonesia dan Dasar Hukumnya",
    patterns: [/\b(deklarasi djuanda|unclos|zee|zona ekonomi eksklusif|laut teritorial|landas kontinen|batas wilayah)\b/i],
    weight: 4,
  },
  {
    subCategory: "Geopolitik Indonesia",
    subSubCategory: "Wawasan Nusantara",
    patterns: [/\b(wawasan nusantara|nusantara|negara kepulauan|archipelagic)\b/i],
    weight: 3,
  },
  {
    subCategory: "Geopolitik Indonesia",
    subSubCategory: "Geopolitik dan Geostrategi",
    patterns: [/\b(geopolitik|geostrategi|ketahanan nasional|astagatra|trigatra|pancagatra)\b/i],
    weight: 3,
  },

  // Sejarah
  {
    subCategory: "Peristiwa Sejarah Penting di Indonesia dan Dunia",
    subSubCategory: "ASEAN (Association of South East Asian Nation)",
    patterns: [/\b(asean|deklarasi bangkok|adam malik|zopfan)\b/i],
    weight: 4,
  },
  {
    subCategory: "Peristiwa Sejarah Penting di Indonesia dan Dunia",
    subSubCategory: "Konferensi Asia Afrika (KAA)",
    patterns: [/\b(konferensi asia afrika|kaa|dasasila bandung|gerakan non-blok|gnb)\b/i],
    weight: 4,
  },
  {
    subCategory: "Peristiwa Sejarah Penting di Indonesia dan Dunia",
    subSubCategory: "Perserikatan Bangsa-Bangsa (PBB)",
    patterns: [/\b(pbb|perserikatan bangsa-bangsa|unesco|unicef|who|dewan keamanan pbb|piagam pbb)\b/i],
    weight: 4,
  },
  {
    subCategory: "Peristiwa Sejarah Penting di Indonesia dan Dunia",
    subSubCategory: "Perjanjian-Perjanjian Bersejarah",
    patterns: [/\b(linggarjati|renville|roem-royen|kmb|konferensi meja bundar|bongaya|giyanti|tuntang|kalijati)\b/i],
    weight: 4,
  },
  {
    subCategory: "Peristiwa Sejarah Penting di Indonesia dan Dunia",
    subSubCategory: "Masa Kerajaan di Indonesia",
    patterns: [/\b(kerajaan|sriwijaya|majapahit|kutai|tarumanegara|singasari|mataram|demak|gajah mada|hayam wuruk|mulawarman)\b/i],
    weight: 3,
  },
  {
    subCategory: "Peristiwa Sejarah Penting di Indonesia dan Dunia",
    subSubCategory: "Pergerakan Nasional & Kemerdekaan",
    patterns: [/\b(budi utomo|sumpah pemuda|indische partij|serekat islam|pni|ki hajar dewantara|kartini|tanam paksa|politik etis|voc|penjajahan|belanda|jepang)\b/i],
    weight: 3,
  },

  // Nasionalisme
  {
    subCategory: "Nasionalisme",
    subSubCategory: "Nasionalisme di Indonesia",
    patterns: [/\b(nasionalisme|semangat kebangsaan|cinta tanah air|patriotisme|chauvinisme|kesadaran berbangsa)\b/i],
    weight: 3,
  },

  // Integritas
  {
    subCategory: "Integritas Nasional",
    subSubCategory: "Pemberantasan Tindak Pidana Korupsi di Indonesia",
    patterns: [/\b(korupsi|gratifikasi|suap|kpk|tipikor|pencucian uang)\b/i],
    weight: 4,
  },
  {
    subCategory: "Integritas Nasional",
    subSubCategory: "Pengertian Integritas",
    patterns: [/\b(integritas|jujur|kejujuran|transparan|akuntabel|kode etik|asn|pegawai negeri)\b/i],
    weight: 3,
  },

  // Bela Negara
  {
    subCategory: "Bela Negara",
    subSubCategory: "Sistem Pertahanan Negara",
    patterns: [/\b(sishankamrata|tni|polri|komponen utama|komponen cadangan|pertahanan negara)\b/i],
    weight: 4,
  },
  {
    subCategory: "Bela Negara",
    subSubCategory: "Pengertian & Dasar Hukum Bela Negara",
    patterns: [/\b(bela negara|pasal 27 ayat \(3\)|pasal 30|wajib militer|cinta tanah air)\b/i],
    weight: 3,
  },
];

const TIU_RULES: Rule[] = [
  // Figural
  {
    subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
    subSubCategory: "Jaring-Jaring Kubus",
    patterns: [/\b(jaring-jaring kubus|kubus|dadu)\b/i],
    weight: 5,
  },
  {
    subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
    subSubCategory: "Klasifikasi / Perbedaan Gambar",
    patterns: [/\b(gambar yang berbeda|tidak termasuk dalam kelompok|perbedaan gambar|klasifikasi gambar)\b/i],
    weight: 5,
  },
  {
    subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
    subSubCategory: "Seri / Deret Gambar",
    patterns: [/\b(gambar selanjutnya|deret gambar|seri gambar|melanjutkan pola gambar|urutan gambar)\b/i],
    weight: 5,
  },
  {
    subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
    subSubCategory: "Analogi Gambar",
    patterns: [/\b(analogi gambar|berhubungan dengan gambar|sebagaimana gambar)\b/i],
    weight: 5,
  },
  {
    subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
    subSubCategory: "Tes Geometri Visual",
    patterns: [/\b(pencerminan|rotasi|bangun datar|perhatikan gambar|gambar di bawah|gambar berikut|figural)\b/i],
    weight: 4,
  },

  // Verbal
  {
    subCategory: "Penalaran Verbal",
    subSubCategory: "Sinonim",
    patterns: [/\b(sinonim|persamaan kata|padanan kata|arti kata)\b/i],
    weight: 5,
  },
  {
    subCategory: "Penalaran Verbal",
    subSubCategory: "Antonim",
    patterns: [/\b(antonim|lawan kata|berlawanan makna)\b/i],
    weight: 5,
  },
  {
    subCategory: "Penalaran Verbal",
    subSubCategory: "Analogi",
    patterns: [/\b(analogi|hubungan kata)\b|[:=]\s*[A-Z]{2,}|[A-Za-z]+\s*:\s*[A-Za-z]+\s*=/i],
    weight: 4,
  },
  {
    subCategory: "Penalaran Verbal",
    subSubCategory: "Pemahaman Bacaan (Paragraf, Fakta & Opini, Ringkasan & Kesimpulan)",
    patterns: [/\b(paragraf|ide pokok|gagasan utama|bacaan|teks tersebut|fakta dan opini|kesimpulan bacaan)\b/i],
    weight: 4,
  },
  {
    subCategory: "Penalaran Verbal",
    subSubCategory: "Pengelompokan Kata",
    patterns: [/\b(pengelompokan kata|kata yang berbeda|tidak sekelompok)\b/i],
    weight: 4,
  },

  // Logis
  {
    subCategory: "Penalaran Logis (Logika Deduksi)",
    subSubCategory: "Penarikan Kesimpulan Penalaran Logis",
    patterns: [/\b(semua|sebagian|beberapa|tidak ada|jika.*maka|silogisme|penarikan kesimpulan|kesimpulan yang tepat|kesimpulan yang sah)\b/i],
    weight: 4,
  },

  // Analitis
  {
    subCategory: "Penalaran Analitis (Logika Analisis)",
    subSubCategory: "Urutan Kualitas",
    patterns: [/\b(lebih tinggi|lebih rendah|lebih cepat|lebih lambat|duduk melingkar|meja bundar|urutan|peringkat|juara|jadwal|antrean)\b/i],
    weight: 4,
  },
  {
    subCategory: "Penalaran Analitis (Logika Analisis)",
    subSubCategory: "Kombinatorik",
    patterns: [/\b(kombinasi|permutasi|peluang|banyak cara|tim yang dapat dibentuk)\b/i],
    weight: 4,
  },

  // Numerikal
  {
    subCategory: "Penalaran Numerikal & Deret",
    subSubCategory: "Deret Angka",
    patterns: [/\b(deret angka|barisan bilangan|pola bilangan)\b|\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*\d+/i],
    weight: 5,
  },
  {
    subCategory: "Penalaran Numerikal & Deret",
    subSubCategory: "Deret Huruf",
    patterns: [/\b(deret huruf|pola huruf)\b|\b[A-Z]\s*,\s*[A-Z]\s*,\s*[A-Z]\s*,\s*[A-Z]\b/],
    weight: 5,
  },
  {
    subCategory: "Penalaran Numerikal & Deret",
    subSubCategory: "Perbandingan Kuantitatif",
    patterns: [/\b(hubungan x dan y|hubungan p dan q|x > y|x < y|p > q|p < q|perbandingan kuantitatif|manakah hubungan yang benar)\b/i],
    weight: 5,
  },
  {
    subCategory: "Penalaran Numerikal & Deret",
    subSubCategory: "Matematika Geometri",
    patterns: [/\b(luas|keliling|volume|segitiga|persegi|lingkaran|tabung|kerucut|balok|kubus|sudut|diameter|jari-jari)\b/i],
    weight: 4,
  },
  {
    subCategory: "Penalaran Numerikal & Deret",
    subSubCategory: "Soal Cerita Matematika",
    patterns: [/\b(kecepatan|jarak|waktu tempuh|rata-rata|persentase|diskon|untung|rugi|bunga|modal|pekerja|hari|umur|perbandingan|rp\.?\s*\d+)\b/i],
    weight: 3,
  },
  {
    subCategory: "Penalaran Numerikal & Deret",
    subSubCategory: "Berhitung Cepat",
    patterns: [/\b(hasil dari|nilai dari|hitunglah)\b|[\d\)]+\s*[+\-x×*:/÷]\s*[\d\(]+/i],
    weight: 2,
  },
];

const TKP_RULES: Rule[] = [
  {
    subCategory: "Anti Radikalisme",
    subSubCategory: "Deteksi & Pencegahan Paham Radikal",
    patterns: [/\b(radikal|radikalisme|terorisme|ekstremis|ekstremisme|khilafah|makar|pancasila diganti|menolak ideologi)\b/i],
    weight: 5,
  },
  {
    subCategory: "Teknologi Informasi dan Komunikasi (TIK)",
    subSubCategory: "Adaptasi Sistem & Aplikasi Digital",
    patterns: [/\b(teknologi|aplikasi|sistem informasi|komputer|laptop|software|digital|online|internet|media sosial|server|data elektronik|it|tik)\b/i],
    weight: 4,
  },
  {
    subCategory: "Pelayanan Publik",
    subSubCategory: "Standar & Kualitas Pelayanan Publik",
    patterns: [/\b(pelayanan|melayani|masyarakat|warga|pelanggan|pasien|konsumen|tamu|antrean|loket|keluhan|komplain|front office|cs)\b/i],
    weight: 4,
  },
  {
    subCategory: "Sosial Budaya",
    subSubCategory: "Toleransi & Keberagaman",
    patterns: [/\b(agama|ibadah|suku|adat|budaya|daerah|bahasa daerah|tradisi|toleransi|perbedaan keyakinan|tetangga|lingkungan tempat tinggal)\b/i],
    weight: 4,
  },
  {
    subCategory: "Jejaring Kerja",
    subSubCategory: "Kolaborasi & Koordinasi Tim",
    patterns: [/\b(jejaring|mitra|relasi|rekan kerja|divisi lain|instansi lain|antar unit|kolaborasi|jaringan kerja|klien)\b/i],
    weight: 3,
  },
  {
    subCategory: "Integritas Diri",
    subSubCategory: "Kejujuran & Anti Korupsi",
    patterns: [/\b(suap|hadiah|gratifikasi|jujur|kejujuran|amanah|curang|manipulasi|titip absen|uang pelicin)\b/i],
    weight: 4,
  },
  {
    subCategory: "Kemampuan Bekerja Sama dalam Kelompok",
    subSubCategory: "Kerja Tim & Pembagian Peran",
    patterns: [/\b(kelompok|tim kerja|anggota tim|ketua tim|rapat|musyawarah|berdiskusi|beda pendapat)\b/i],
    weight: 3,
  },
  {
    subCategory: "Kemampuan Beradaptasi",
    subSubCategory: "Penyesuaian Perubahan Organisasi",
    patterns: [/\b(mutasi|dipindahkan|kantor baru|atasan baru|aturan baru|beradaptasi|lingkungan baru|perubahan kebijakan)\b/i],
    weight: 3,
  },
  {
    subCategory: "Kemampuan Mengendalikan Diri",
    subSubCategory: "Kontrol Emosi di Bawah Tekanan",
    patterns: [/\b(marah|emosi|tersinggung|difitnah|jelek-jelekkan|ditegur|dimarahi|kritik|sabar|tenang)\b/i],
    weight: 3,
  },
  {
    subCategory: "Kreativitas dan Inovasi",
    subSubCategory: "Gagasan Baru & Solusi Kreatif",
    patterns: [/\b(inovasi|kreatif|ide baru|gagasan|terobosan|metode baru|efisien)\b/i],
    weight: 3,
  },
  {
    subCategory: "Semangat Berprestasi",
    subSubCategory: "Target Kinerja & Inisiatif",
    patterns: [/\b(prestasi|target|promosi|pelatihan|seminar|kursus|belajar|meningkatkan kemampuan)\b/i],
    weight: 3,
  },
  {
    subCategory: "Profesionalisme",
    subSubCategory: "Tanggung Jawab & Disiplin Kerja",
    patterns: [/\b(tugas|deadline|lembur|profesional|tanggung jawab|cuti|izin|pekerjaan|atasan|pimpinan)\b/i],
    weight: 2,
  },
];

export function classifyCpnsQuestion(input: {
  category: string;
  sectionTitle?: string | null;
  subtopic?: string | null;
  questionText: string;
  explanation?: string | null;
  imageUrl?: string | null;
}): { subCategory: string; subSubCategory: string } {
  const cat = input.category;
  const corpus = [
    input.sectionTitle ?? "",
    input.subtopic ?? "",
    input.questionText ?? "",
    input.explanation ?? "",
  ].join(" ");

  if (cat === "TIU" && input.imageUrl) {
    // Image-based TIU questions are always Figural
    for (const rule of TIU_RULES.filter((r) =>
      r.subCategory.includes("Figural")
    )) {
      if (rule.patterns.some((p) => p.test(corpus))) {
        return {
          subCategory: rule.subCategory,
          subSubCategory: rule.subSubCategory,
        };
      }
    }
    return {
      subCategory: "Kemampuan Tes Figural (Gambar 2D & 3D)",
      subSubCategory: "Seri / Deret Gambar",
    };
  }

  const rules =
    cat === "TWK" ? TWK_RULES : cat === "TIU" ? TIU_RULES : TKP_RULES;

  let bestRule: Rule | null = null;
  let bestScore = 0;

  for (const rule of rules) {
    let score = 0;
    for (const pat of rule.patterns) {
      const matches = corpus.match(new RegExp(pat.source, "gi"));
      if (matches) {
        score += matches.length * (rule.weight ?? 2);
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule) {
    return {
      subCategory: bestRule.subCategory,
      subSubCategory: bestRule.subSubCategory,
    };
  }

  if (cat === "TWK") {
    return {
      subCategory: "Negara Kesatuan Republik Indonesia (NKRI)",
      subSubCategory: "Konsep Negara Kesatuan Menurut UUD 1945",
    };
  }
  if (cat === "TIU") {
    return {
      subCategory: "Penalaran Numerikal & Deret",
      subSubCategory: "Soal Cerita Matematika",
    };
  }
  return {
    subCategory: "Profesionalisme",
    subSubCategory: "Tanggung Jawab & Disiplin Kerja",
  };
}
