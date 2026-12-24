export interface ModuleSimulationLink {
  moduleSlug: string;
  moduleTitle: string;
  simulationSlugs: string[];
}

/**
 * Pemetaan kanonik antara slug Modul (Level 1 Bab CPNS, Modul 1-6 PBJP,
 * dan sub-bab tertentu yang punya paket khusus) dengan paket Simulasi CAT Fokus.
 */
export const MODULE_SIMULATION_LINKS: ModuleSimulationLink[] = [
  // ===== CPNS — TWK =====
  {
    moduleSlug: "twk-pancasila",
    moduleTitle: "Pancasila",
    simulationSlugs: ["cpns-fokus-bab-twk-pancasila"],
  },
  {
    moduleSlug: "twk-uud-1945",
    moduleTitle: "Undang-Undang Dasar 1945 & Konstitusi",
    simulationSlugs: ["cpns-fokus-bab-twk-uud-1945"],
  },
  {
    moduleSlug: "twk-nkri",
    moduleTitle: "Negara Kesatuan Republik Indonesia (NKRI)",
    simulationSlugs: ["cpns-fokus-bab-twk-nkri"],
  },
  {
    moduleSlug: "twk-bhinneka-tunggal-ika",
    moduleTitle: "Bhinneka Tunggal Ika",
    simulationSlugs: ["cpns-fokus-bab-twk-bhinneka-tunggal-ika"],
  },
  {
    moduleSlug: "twk-demokrasi-indonesia",
    moduleTitle: "Demokrasi Indonesia",
    simulationSlugs: ["cpns-fokus-bab-twk-demokrasi"],
  },
  {
    moduleSlug: "twk-ham",
    moduleTitle: "Hak Asasi Manusia (HAM)",
    simulationSlugs: ["cpns-fokus-bab-twk-ham"],
  },
  {
    moduleSlug: "twk-geopolitik-indonesia",
    moduleTitle: "Geopolitik Indonesia",
    simulationSlugs: ["cpns-fokus-bab-twk-geopolitik"],
  },
  {
    moduleSlug: "twk-peristiwa-sejarah",
    moduleTitle: "Peristiwa Sejarah Penting di Indonesia dan Dunia",
    simulationSlugs: ["cpns-fokus-bab-twk-sejarah"],
  },
  {
    moduleSlug: "twk-nasionalisme",
    moduleTitle: "Nasionalisme",
    simulationSlugs: ["cpns-fokus-bab-twk-nasionalisme"],
  },
  {
    moduleSlug: "twk-integritas-nasional",
    moduleTitle: "Integritas Nasional",
    simulationSlugs: ["cpns-fokus-bab-twk-integritas"],
  },
  {
    moduleSlug: "twk-bela-negara",
    moduleTitle: "Bela Negara",
    simulationSlugs: ["cpns-fokus-bab-twk-bela-negara"],
  },
  {
    moduleSlug: "twk-bahasa-indonesia",
    moduleTitle: "Bahasa Indonesia",
    simulationSlugs: ["cpns-fokus-bab-twk-bahasa-indonesia"],
  },

  // ===== CPNS — TIU =====
  {
    moduleSlug: "tiu-penalaran-verbal",
    moduleTitle: "Penalaran Verbal",
    simulationSlugs: ["simulasi-cat-mini-tiu-intelegensia"],
  },
  {
    moduleSlug: "tiu-penalaran-numerikal",
    moduleTitle: "Penalaran Numerikal & Deret",
    simulationSlugs: ["cpns-fokus-bab-tiu-numerikal"],
  },
  {
    moduleSlug: "tiu-num-deret-angka",
    moduleTitle: "Deret Angka",
    simulationSlugs: ["cpns-fokus-tiu-deret-angka"],
  },
  {
    moduleSlug: "tiu-num-deret-huruf",
    moduleTitle: "Deret Huruf",
    simulationSlugs: ["cpns-fokus-tiu-deret-huruf"],
  },
  {
    moduleSlug: "tiu-num-berhitung-cepat",
    moduleTitle: "Berhitung Cepat",
    simulationSlugs: ["cpns-fokus-tiu-berhitung-cepat"],
  },
  {
    moduleSlug: "tiu-num-aljabar",
    moduleTitle: "Matematika Aljabar",
    simulationSlugs: ["cpns-fokus-tiu-aljabar"],
  },
  {
    moduleSlug: "tiu-num-geometri",
    moduleTitle: "Matematika Geometri",
    simulationSlugs: ["cpns-fokus-tiu-geometri"],
  },
  {
    moduleSlug: "tiu-num-soal-cerita",
    moduleTitle: "Soal Cerita Matematika",
    simulationSlugs: ["cpns-fokus-tiu-soal-cerita"],
  },
  {
    moduleSlug: "tiu-num-perbandingan-kuantitatif",
    moduleTitle: "Perbandingan Kuantitatif",
    simulationSlugs: ["cpns-fokus-tiu-perbandingan-kuantitatif"],
  },
  {
    moduleSlug: "tiu-num-deret-aritmatika",
    moduleTitle: "Barisan & Deret Aritmatika (Standar & Model Tabel)",
    simulationSlugs: [
      "cpns-fokus-tiu-deret-aritmatika-1",
      "cpns-fokus-tiu-deret-aritmatika-2",
    ],
  },
  {
    moduleSlug: "tiu-num-kesetaraan-operasi",
    moduleTitle: "Kesetaraan Operasi & Trik Perkalian",
    simulationSlugs: [
      "cpns-fokus-tiu-kesetaraan-operasi-1",
      "cpns-fokus-tiu-kesetaraan-operasi-2",
    ],
  },
  {
    moduleSlug: "tiu-num-pembagian-setara",
    moduleTitle: "Pembagian Setara & Trik Keterbagian",
    simulationSlugs: [
      "cpns-fokus-tiu-pembagian-setara-1",
      "cpns-fokus-tiu-pembagian-setara-2",
    ],
  },
  {
    moduleSlug: "tiu-num-pola-bilangan-tabel",
    moduleTitle: "Pola Bilangan dalam Tabel",
    simulationSlugs: ["cpns-fokus-tiu-pola-bilangan-tabel"],
  },
  {
    moduleSlug: "tiu-num-tabel-barisan-bilangan",
    moduleTitle: "Tabel Barisan Bilangan",
    simulationSlugs: ["cpns-fokus-tiu-tabel-barisan-bilangan"],
  },
  {
    moduleSlug: "tiu-penalaran-logis",
    moduleTitle: "Penalaran Logis (Logika Deduksi)",
    simulationSlugs: ["cpns-fokus-bab-tiu-logis"],
  },
  {
    moduleSlug: "tiu-penalaran-analitis",
    moduleTitle: "Penalaran Analitis (Logika Analisis)",
    simulationSlugs: ["cpns-fokus-bab-tiu-analitis"],
  },
  {
    moduleSlug: "tiu-kemampuan-figural",
    moduleTitle: "Kemampuan Tes Figural (Gambar 2D & 3D)",
    simulationSlugs: [
      "simulasi-cat-figural-gambar-25m",
      "latihan-bebas-figural-gambar-tanpa-waktu",
    ],
  },

  // ===== CPNS — TKP =====
  {
    moduleSlug: "tkp-ringkasan-materi",
    moduleTitle: "Ringkasan & Pendalaman Materi TKP",
    simulationSlugs: [
      "cpns-tkp-30-menit-paket-1",
      "cpns-tkp-tanpa-waktu-45-soal",
    ],
  },

  // ===== PBJP LEVEL-1 =====
  {
    moduleSlug: "pbjp-modul-1-scm",
    moduleTitle: "Modul 1: Pengantar Manajemen Rantai Pasok",
    simulationSlugs: ["pbjp-paket-modul-1-scm", "pbjp-pusatdiklat-mrp"],
  },
  {
    moduleSlug: "pbjp-modul-2-pengantar",
    moduleTitle: "Modul 2: Pengantar PBJP",
    simulationSlugs: [
      "pbjp-paket-modul-2-pengantar",
      "pbjp-rekap-tes-modul-2-pengantar-15-soal",
      "pbjp-cheatsheet-modul-2-batas-persen-nominal-30-soal",
      "pbjp-pusatdiklat-pengantar",
    ],
  },
  {
    moduleSlug: "pbjp-modul-3-perencanaan",
    moduleTitle: "Modul 3: Perencanaan PBJP Level-1",
    simulationSlugs: [
      "pbjp-paket-modul-3-perencanaan",
      "pbjp-pusatdiklat-perencanaan",
    ],
  },
  {
    moduleSlug: "pbjp-modul-4-pemilihan",
    moduleTitle: "Modul 4: Pemilihan Penyedia PBJP Level-1",
    simulationSlugs: [
      "pbjp-paket-modul-4-pemilihan",
      "pbjp-pusatdiklat-pemilihan",
    ],
  },
  {
    moduleSlug: "pbjp-modul-5-kontrak",
    moduleTitle: "Modul 5: Pengelolaan Kontrak PBJP Level-1",
    simulationSlugs: [
      "pbjp-paket-modul-5-kontrak",
      "pbjp-pusatdiklat-kontrak",
    ],
  },
  {
    moduleSlug: "pbjp-modul-6-swakelola",
    moduleTitle: "Modul 6: Pengelolaan PBJP Secara Swakelola Level-1",
    simulationSlugs: [
      "pbjp-paket-modul-6-swakelola",
      "pbjp-pusatdiklat-swakelola",
    ],
  },
];

const BY_MODULE_SLUG = new Map(
  MODULE_SIMULATION_LINKS.map((item) => [item.moduleSlug, item])
);

const BY_SIM_SLUG = new Map<string, { moduleSlug: string; moduleTitle: string }>();
for (const entry of MODULE_SIMULATION_LINKS) {
  for (const simSlug of entry.simulationSlugs) {
    if (!BY_SIM_SLUG.has(simSlug)) {
      BY_SIM_SLUG.set(simSlug, {
        moduleSlug: entry.moduleSlug,
        moduleTitle: entry.moduleTitle,
      });
    }
  }
}

/**
 * Mengembalikan paket simulasi terkait untuk halaman modul (/materi/[slug]).
 * Hanya menampilkan paket simulasi yang dipetakan langsung ke modul tersebut
 * (misalnya paket Fokus Bab pada level Bab, atau paket Sub-Bab khusus yang sudah ada)
 * tanpa fallback dari Bab induk ke Sub-Bab/Sub-Sub-Bab.
 */
export function resolveSimulationsForModule(params: {
  slug: string;
  parentSlug?: string | null;
  rootSlug?: string | null;
}): {
  simulationSlugs: string[];
  linkedModuleTitle: string | null;
  isFromParent: boolean;
} {
  const direct = BY_MODULE_SLUG.get(params.slug);
  if (direct) {
    return {
      simulationSlugs: direct.simulationSlugs,
      linkedModuleTitle: direct.moduleTitle,
      isFromParent: false,
    };
  }
  return {
    simulationSlugs: [],
    linkedModuleTitle: null,
    isFromParent: false,
  };
}

/**
 * Menentukan apakah sebuah paket simulasi termasuk kelompok
 * "Fokus Modul / Bab" (dibanding "Tryout & Paket Lengkap") di /simulasi.
 */
export function getSimulationModuleFocus(simSlug: string): {
  isModuleFocus: boolean;
  moduleSlug: string | null;
  moduleTitle: string | null;
} {
  // Paket fokus kategori umum (TWK/TIU/TKP lengkap) tetap dikelompokkan sebagai
  // Tryout/Latihan Utama di /simulasi walau juga tertaut di modul TKP/Verbal.
  const KEEP_IN_MAIN_TRYOUT = new Set([
    "simulasi-cat-mini-tiu-intelegensia",
    "cpns-tkp-30-menit-paket-1",
    "cpns-tkp-tanpa-waktu-45-soal",
  ]);
  if (KEEP_IN_MAIN_TRYOUT.has(simSlug)) {
    return { isModuleFocus: false, moduleSlug: null, moduleTitle: null };
  }

  const linked = BY_SIM_SLUG.get(simSlug);
  if (linked) {
    return {
      isModuleFocus: true,
      moduleSlug: linked.moduleSlug,
      moduleTitle: linked.moduleTitle,
    };
  }

  if (
    simSlug.startsWith("cpns-fokus-bab-") ||
    simSlug.startsWith("pbjp-paket-modul-") ||
    simSlug.startsWith("pbjp-pusatdiklat-") ||
    simSlug.startsWith("pbjp-rekap-tes-modul-") ||
    simSlug.startsWith("pbjp-cheatsheet-modul-") ||
    simSlug.includes("figural-gambar")
  ) {
    return { isModuleFocus: true, moduleSlug: null, moduleTitle: null };
  }

  return { isModuleFocus: false, moduleSlug: null, moduleTitle: null };
}
