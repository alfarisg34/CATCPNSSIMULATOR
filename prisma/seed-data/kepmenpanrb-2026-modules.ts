import { SkdCategory } from "@prisma/client";

export interface Kepmen2026Question {
  questionText: string;
  imageUrl?: string | null;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  correctOption?: "A" | "B" | "C" | "D" | "E" | null;
  optionScores?: Record<"A" | "B" | "C" | "D" | "E", number> | null;
  explanation: string;
}

export interface Kepmen2026Module {
  slug: string;
  title: string;
  category: SkdCategory;
  level: number;
  parentSlug: string;
  sourceRef: string;
  description: string;
  content: string;
  order: number;
  materialPdfUrls: string[];
  exampleQuestions: Kepmen2026Question[];
}

// Helper untuk membuat SVG Matriks 3x3 + Pilihan A-E yang tajam dan bebas aset eksternal
function makeMatrixSvg(
  cells: string[], // 8 sel pertama + '?' di sel ke-9
  choices: [string, string, string, string, string]
): string {
  const cellBoxes = cells
    .map((content, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = 18 + col * 68;
      const y = 18 + row * 68;
      const isTarget = idx === 8;
      return `<rect x="${x}" y="${y}" width="64" height="64" rx="8" fill="${
        isTarget ? "#eff6ff" : "#ffffff"
      }" stroke="${isTarget ? "#1d4ed8" : "#cbd5e1"}" stroke-width="${
        isTarget ? "2" : "1.5"
      }"${isTarget ? ' stroke-dasharray="4 3"' : ""}/>
      <g transform="translate(${x + 32}, ${y + 32})">${
        isTarget
          ? '<text x="0" y="7" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="#1d4ed8">?</text>'
          : content
      }</g>`;
    })
    .join("");

  const labels = ["A", "B", "C", "D", "E"];
  const choiceBoxes = choices
    .map((content, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 250 + col * 86;
      const y = 24 + row * 98;
      return `<rect x="${x}" y="${y}" width="76" height="84" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="${x + 12}" y="${
        y + 18
      }" font-family="sans-serif" font-size="12" font-weight="700" fill="#1e3a8a">${
        labels[i]
      }</text>
      <g transform="translate(${x + 38}, ${y + 50})">${content}</g>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="236" viewBox="0 0 520 236">
    <rect width="520" height="236" rx="12" fill="#f8fafc"/>
    ${cellBoxes}
    <line x1="234" y1="18" x2="234" y2="218" stroke="#e2e8f0" stroke-width="1.5"/>
    ${choiceBoxes}
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Primitif ikon SVG terpusat di (0,0) untuk elemen matriks
const sym = {
  dot1: '<circle cx="0" cy="0" r="5" fill="#0f172a"/>',
  dot2: '<circle cx="-8" cy="0" r="4.5" fill="#0f172a"/><circle cx="8" cy="0" r="4.5" fill="#0f172a"/>',
  dot3: '<circle cx="-11" cy="5" r="4" fill="#0f172a"/><circle cx="0" cy="-7" r="4" fill="#0f172a"/><circle cx="11" cy="5" r="4" fill="#0f172a"/>',
  dot4: '<circle cx="-8" cy="-8" r="4" fill="#0f172a"/><circle cx="8" cy="-8" r="4" fill="#0f172a"/><circle cx="-8" cy="8" r="4" fill="#0f172a"/><circle cx="8" cy="8" r="4" fill="#0f172a"/>',
  dot5: '<circle cx="-9" cy="-9" r="3.5" fill="#0f172a"/><circle cx="9" cy="-9" r="3.5" fill="#0f172a"/><circle cx="0" cy="0" r="3.5" fill="#0f172a"/><circle cx="-9" cy="9" r="3.5" fill="#0f172a"/><circle cx="9" cy="9" r="3.5" fill="#0f172a"/>',
  sqOpen: '<rect x="-13" y="-13" width="26" height="26" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
  sqFill: '<rect x="-13" y="-13" width="26" height="26" fill="#1e40af" stroke="#1e40af" stroke-width="2"/>',
  ciOpen: '<circle cx="0" cy="0" r="14" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
  ciFill: '<circle cx="0" cy="0" r="14" fill="#1e40af" stroke="#1e40af" stroke-width="2"/>',
  triUp: '<polygon points="0,-15 -14,12 14,12" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
  triDown: '<polygon points="0,15 -14,-12 14,-12" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
  triRight: '<polygon points="15,0 -12,-14 -12,14" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
  triLeft: '<polygon points="-15,0 12,-14 12,14" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
  triFill: '<polygon points="0,-15 -14,12 14,12" fill="#1e40af" stroke="#1e40af" stroke-width="2"/>',
  arrN: '<path d="M0,14 L0,-12 M-7,-5 L0,-13 L7,-5" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  arrE: '<path d="M-14,0 L12,0 M5,-7 L13,0 L5,7" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  arrS: '<path d="M0,-14 L0,12 M-7,5 L0,13 L7,5" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  arrW: '<path d="M14,0 L-12,0 M-5,-7 L-13,0 L-5,7" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  arrNE: '<path d="M-10,10 L10,-10 M2,-10 L10,-10 L10,-2" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  lineH: '<line x1="-15" y1="0" x2="15" y2="0" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>',
  lineV: '<line x1="0" y1="-15" x2="0" y2="15" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>',
  plus: '<line x1="-14" y1="0" x2="14" y2="0" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/><line x1="0" y1="-14" x2="0" y2="14" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>',
  cross: '<line x1="-11" y1="-11" x2="11" y2="11" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/><line x1="11" y1="-11" x2="-11" y2="11" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>',
  star6: '<line x1="-13" y1="0" x2="13" y2="0" stroke="#0f172a" stroke-width="2.2"/><line x1="-7" y1="-12" x2="7" y2="12" stroke="#0f172a" stroke-width="2.2"/><line x1="7" y1="-12" x2="-7" y2="12" stroke="#0f172a" stroke-width="2.2"/>',
  dia: '<polygon points="0,-15 15,0 0,15 -15,0" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
  diaFill: '<polygon points="0,-15 15,0 0,15 -15,0" fill="#1e40af" stroke="#1e40af" stroke-width="2"/>',
  pent: '<polygon points="0,-15 14,-4 9,13 -9,13 -14,-4" fill="none" stroke="#0f172a" stroke-width="2.4"/>',
  hex: '<polygon points="0,-15 13,-8 13,8 0,15 -13,8 -13,-8" fill="none" stroke="#0f172a" stroke-width="2.4"/>',
};

export const KEPMENPANRB_2026_MODULES: Kepmen2026Module[] = [
  {
    slug: "tiu-verbal-penalaran-induktif",
    title: "Penalaran Induktif",
    category: "TIU",
    level: 2,
    parentSlug: "tiu-penalaran-verbal",
    sourceRef: "KepmenPANRB No. 674 Tahun 2026 — Lampiran I Huruf F.1.b.1).b)",
    description:
      "Mengukur kemampuan mengidentifikasi pola hubungan, tren, atau prinsip umum dari serangkaian informasi yang terpisah untuk merumuskan generalisasi, penjelasan, atau perkiraan yang paling berpeluang benar.",
    order: 72,
    materialPdfUrls: ["/materi-pdfs/tiu-verbal-penalaran-induktif.pdf"],
    content: `PENALARAN INDUKTIF (KEPMENPANRB NO. 674 TAHUN 2026)

1. Pengertian Resmi
Penalaran induktif pada TIU bertujuan mengukur kemampuan peserta dalam mengidentifikasi pola hubungan, tren, atau prinsip umum dari serangkaian fakta/informasi yang terpisah untuk merumuskan generalisasi, penjelasan, atau perkiraan yang paling berpeluang benar.

2. Perbedaan Kunci dengan Silogisme (Deduktif)
- Silogisme (Deduktif): Berangkat dari aturan umum ke kesimpulan khusus yang PASTI benar jika premis benar.
- Penalaran Induktif: Berangkat dari sejumlah fakta khusus, data empiris, atau pola berulang menuju kesimpulan umum atau prediksi yang PALING BERPELUANG BENAR (probabilistik).

3. Jenis Pola Soal yang Sering Diujikan
a. Generalisasi Induktif: Menyimpulkan kecenderungan umum dari beberapa kasus/sampel tanpa melompat terlalu jauh (hindari kata mutlak seperti "selalu", "semua", atau "pasti" jika data hanya memuat sebagian sampel).
b. Hubungan Sebab-Akibat (Kausalitas): Mengidentifikasi faktor yang paling konsisten memicu perubahan atau membedakan mana penyebab dan mana sekadar korelasi.
c. Tren & Prediksi Data: Memproyeksikan kecenderungan peristiwa berikutnya berdasarkan rangkaian kejadian atau tren berurutan.
d. Memperkuat / Memperlemah Argumen: Menentukan fakta tambahan yang membuat suatu kesimpulan induktif menjadi lebih kuat atau justru gugur.

4. Strategi Menjawab Cepat
- Fokus pada kata kunci pembatas: "cenderung", "sebagian besar", "berpotensi", "meningkat seiring".
- Tolak opsi yang menambah asumsi baru di luar konteks data atau menggeneralisasi secara berlebihan ("semua pegawai", "selamanya").`,
    exampleQuestions: [
      {
        questionText:
          "Selama empat tahun terakhir, setiap kali curah hujan di hulu sungai melebihi 150 mm per hari selama tiga hari berturut-turut, debit air di pos pantau hilir selalu meningkat di atas status siaga. Minggu ini, curah hujan di hulu tercatat 175 mm per hari selama tiga hari berturut-turut. Kesimpulan yang paling berpeluang benar adalah ...",
        optionA: "Debit air di pos pantau hilir berpeluang besar meningkat melampaui status siaga.",
                optionB: "Seluruh wilayah hilir pasti terendam banjir bandang tahun ini.",
                optionC: "Curah hujan di wilayah hilir juga melebihi 150 mm per hari.",
                optionD: "Tanggul di pos pantau hilir dipastikan jebol pada hari keempat.",
                optionE: "Debit air di hulu sungai selalu lebih rendah daripada di hilir.",
                correctOption: "A",
        explanation:
          "Berdasarkan pola historis 4 tahun terakhir, kondisi pemicu (hujan > 150 mm selama 3 hari berturut-turut) terpenuhi, sehingga prediksi yang paling berpeluang benar adalah meningkatnya debit air pos pantau hilir di atas status siaga tanpa melebih-lebihkan dampak banjir bandang atau tanggul jebol.",
      },
      {
        questionText:
          "Data internal instansi X menunjukkan bahwa pada divisi A, penerapan jam kerja fleksibel menurunkan tingkat keterlambatan sebesar 40%. Hal serupa terjadi pada divisi B (turun 35%) dan divisi C (turun 42%). Generalisasi yang paling tepat adalah ...",
        optionA: "Semua instansi pemerintah akan bebas dari keterlambatan jika menerapkan jam kerja fleksibel.",
                optionB: "Pegawai di divisi A dan B sebelumnya sering membolos tanpa izin.",
                optionC: "Divisi C memiliki pegawai yang paling disiplin dibanding seluruh divisi lain.",
                optionD: "Jam kerja fleksibel selalu meningkatkan produktivitas kerja sebesar 40%.",
                optionE: "Penerapan jam kerja fleksibel cenderung efektif menekan angka keterlambatan di unit kerja instansi X.",
                correctOption: "E",
        explanation:
          "Tiga divisi di instansi X menunjukkan pola penurunan keterlambatan yang konsisten. Generalisasi induktif yang proporsional adalah menyimpulkan kecenderungan pada instansi X, bukan mengklaim seluruh instansi atau membahas produktivitas yang tidak ada di data.",
      },
      {
        questionText:
          "Setiap tahun menjelang hari raya, permintaan tiket kereta api jarak jauh meningkat tajam, diikuti kenaikan pembelian oleh-oleh khas daerah di stasiun. Tahun ini terjadi lonjakan pemesanan tiket kereta jarak jauh sejak sebulan sebelum hari raya. Perkiraan yang paling masuk akal adalah ...",
        optionA: "Harga tiket pesawat terbang akan turun drastis.",
                optionB: "Seluruh penumpang kereta api berasal dari daerah yang sama.",
                optionC: "Penjualan oleh-oleh khas daerah di sekitar stasiun berpotensi ikut meningkat.",
                optionD: "Tidak akan ada penumpang yang menggunakan transportasi darat selain kereta.",
                optionE: "Stasiun akan ditutup sementara karena penuh sesak.",
                correctOption: "C",
        explanation:
          "Data menunjukkan pola keterkaitan berulang antara lonjakan permintaan tiket kereta dengan kenaikan pembelian oleh-oleh khas daerah di stasiun.",
      },
      {
        questionText:
          "Dari pengamatan lima kedai kopi di kawasan perkantoran, kedai yang menyediakan Wi-Fi stabil dan colokan listrik di setiap meja rata-rata memiliki tingkat okupansi sore hari di atas 80%, sedangkan kedai tanpa fasilitas tersebut hanya 35%. Prinsip umum yang paling didukung oleh fakta tersebut adalah ...",
        optionA: "Rasa kopi tidak memengaruhi keputusan pelanggan sama sekali.",
                optionB: "Ketersediaan fasilitas kerja pendukung berkaitan erat dengan tingginya okupansi kedai kopi di kawasan perkantoran pada sore hari.",
                optionC: "Semua pengunjung kedai kopi pada sore hari adalah pekerja lepas.",
                optionD: "Kedai kopi tanpa Wi-Fi pasti bangkrut dalam enam bulan.",
                optionE: "Okupansi pagi hari di lima kedai kopi tersebut juga di atas 80%.",
                correctOption: "B",
        explanation:
          "Pengamatan membandingkan kondisi ada/tidaknya fasilitas pendukung (Wi-Fi dan colokan) terhadap okupansi sore hari di kawasan perkantoran. Kesimpulan B tepat merangkum pola hubungan tersebut tanpa klaim mutlak.",
      },
      {
        questionText:
          "Peneliti mencatat bahwa dalam tiga kali uji coba varietas padi unggul di lahan A, B, dan C dengan sistem pengairan berselang, hasil panen meningkat 18–22% dan penggunaan air berkurang 25%. Kesimpulan yang paling tepat adalah ...",
        optionA: "Sistem pengairan berselang pada varietas padi unggul tersebut berpotensi meningkatkan panen sekaligus menghemat air.",
                optionB: "Seluruh petani di Indonesia wajib mengganti sistem pengairan mereka besok.",
                optionC: "Varietas padi lokal tidak bisa tumbuh dengan sistem pengairan berselang.",
                optionD: "Penghematan air sebesar 25% disebabkan oleh curah hujan yang tinggi.",
                optionE: "Hasil panen meningkat 22% pada setiap lahan sawah di seluruh dunia.",
                correctOption: "A",
        explanation:
          "Tiga uji coba konsisten menunjukkan kenaikan hasil panen dan penghematan air. Opsi A paling tepat karena menggunakan kata 'berpotensi' sesuai sifat penalaran induktif.",
      },
      {
        questionText:
          "Dalam enam bulan terakhir, keluhan warga mengenai lambatnya penerbitan surat domisili menurun dari 120 kasus per bulan menjadi 12 kasus setelah kelurahan menerapkan antrean daring dan formulir digital. Penjelasan yang paling logis adalah ...",
        optionA: "Warga sudah jarang mengurus surat domisili.",
                optionB: "Semua keluhan warga sebelumnya berasal dari kesalahan warga sendiri.",
                optionC: "Jumlah pegawai kelurahan bertambah sepuluh kali lipat.",
                optionD: "Kelurahan tersebut menghapus kewajiban membuat surat domisili.",
                optionE: "Digitalisasi antrean dan formulir berkontribusi besar mempercepat layanan surat domisili.",
                correctOption: "E",
        explanation:
          "Penurunan drastis keluhan terjadi tepat setelah perubahan prosedur (antrean daring & formulir digital), sehingga penjelasan kausal yang paling kuat adalah efektivitas digitalisasi layanan tersebut.",
      },
      {
        questionText:
          "Sari mengamati bahwa setiap ia menyiram tanaman hiasnya di siang hari saat matahari terik, daun tanaman tampak layu keesokan paginya. Namun ketika ia menyiram pada pagi atau sore hari, daun tetap segar. Kesimpulan induktif yang tepat adalah ...",
        optionA: "Tanaman hias tidak membutuhkan air sama sekali.",
                optionB: "Matahari terik selalu membunuh semua jenis tanaman.",
                optionC: "Waktu penyiraman di pagi atau sore hari lebih sesuai untuk menjaga kesegaran daun tanaman hias tersebut dibanding siang terik.",
                optionD: "Menyiram di malam hari pasti membuat tanaman berbuah lebat.",
                optionE: "Sari menggunakan jenis pupuk yang berbeda di siang hari.",
                correctOption: "C",
        explanation:
          "Perbandingan kondisi siang terik vs pagi/sore hari menghasilkan kesimpulan induktif tentang waktu penyiraman yang lebih mendukung kesegaran tanaman.",
      },
      {
        questionText:
          "Sebuah survei terhadap 500 pengguna aplikasi layanan publik menunjukkan 86% responden merasa lebih terbantu dengan fitur pelacakan status berkas secara real-time, meskipun 30% masih mengeluhkan tampilan menu yang terlalu padat. Kesimpulan yang paling akurat adalah ...",
        optionA: "Seluruh pengguna aplikasi menolak tampilan menu saat ini.",
                optionB: "Mayoritas responden mengapresiasi fitur pelacakan status berkas, namun penyederhanaan antarmuka menu tetap perlu diperhatikan.",
                optionC: "Fitur pelacakan status berkas tidak berguna bagi 30% responden.",
                optionD: "Aplikasi layanan publik tersebut gagal total memenuhi kebutuhan warga.",
                optionE: "Hanya 14% responden yang pernah menggunakan aplikasi tersebut.",
                correctOption: "B",
        explanation:
          "Kesimpulan B merangkum kedua tren data survei secara berimbang (86% positif terhadap fitur pelacakan, 30% keluhan kepadatan menu) tanpa menyimpulkan di luar fakta.",
      },
      {
        questionText:
          "Di empat kota besar, penambahan jalur khusus sepeda yang terpisah dari kendaraan bermotor diikuti peningkatan jumlah pesepeda harian hingga dua kali lipat dalam setahun. Sebaliknya, di kota kelima yang hanya mengecat garis tipis tanpa pembatas fisik, jumlah pesepeda nyaris tidak berubah. Generalisasi yang paling kuat adalah ...",
        optionA: "Masyarakat tidak menyukai warna cat jalur sepeda di kota kelima.",
                optionB: "Harga sepeda di kota kelima jauh lebih mahal.",
                optionC: "Semua warga di empat kota besar menjual kendaraan bermotornya.",
                optionD: "Keberadaan pembatas fisik pada jalur sepeda cenderung lebih efektif mendorong minat bersepeda dibanding sekadar marka cat.",
                optionE: "Jalur sepeda selalu menyebabkan kemacetan lalu lintas.",
                correctOption: "D",
        explanation:
          "Metode perbedaan induktif: empat kota dengan pembatas fisik mengalami lonjakan pesepeda, sedangkan kota tanpa pembatas fisik tidak. Faktor pembeda utamanya adalah pembatas fisik.",
      },
      {
        questionText:
          "Pada tiga angkatan pelatihan dasar ASN, peserta yang rutin mengerjakan latihan soal simulasi minimal tiga kali seminggu memperoleh rata-rata nilai evaluasi 89, sedangkan peserta yang hanya membaca modul tanpa latihan soal memperoleh rata-rata 74. Prediksi yang paling berpeluang benar untuk angkatan keempat adalah ...",
        optionA: "Peserta yang rutin berlatih simulasi minimal tiga kali seminggu cenderung memperoleh nilai evaluasi lebih tinggi daripada yang hanya membaca modul.",
                optionB: "Membaca modul tidak memberikan manfaat apa pun bagi peserta pelatihan.",
                optionC: "Setiap peserta yang ikut simulasi pasti mendapat nilai tepat 89.",
                optionD: "Angkatan keempat akan memiliki soal ujian yang sama persis.",
                optionE: "Peserta yang tidak berlatih pasti tidak lulus pelatihan.",
                correctOption: "A",
        explanation:
          "Pola konsisten pada tiga angkatan sebelumnya memberikan dasar kuat untuk memprediksi kecenderungan serupa pada angkatan keempat.",
      },
      {
        questionText:
          "Setiap akhir kuartal, bagian keuangan memerlukan waktu lembur hingga empat hari untuk merekonsiliasi nota manual. Setelah sistem kwitansi elektronik terintegrasi diterapkan pada kuartal III, proses rekonsiliasi selesai dalam satu hari jam kerja normal. Fakta mana yang paling MEMPERKUAT kesimpulan bahwa integrasi sistem mempercepat rekonsiliasi?",
        optionA: "Jumlah staf bagian keuangan bertambah satu orang sejak awal tahun.",
                optionB: "Karyawan bagian keuangan menyukai desain warna sistem baru.",
                optionC: "Volume transaksi pada kuartal III justru lebih tinggi 20% dibanding kuartal dan II.",
                optionD: "Pada kuartal III terdapat lebih banyak hari libur nasional.",
                optionE: "Biaya listrik kantor menurun pada bulan September.",
                correctOption: "C",
        explanation:
          "Jika volume transaksi justru naik 20% namun waktu rekonsiliasi menyusut dari 4 hari lembur menjadi 1 hari kerja normal, hal itu menyingkirkan kemungkinan penurunan beban kerja dan memperkuat peran sistem terintegrasi.",
      },
      {
        questionText:
          "Toko buku 'Pelita' mengalami penurunan penjualan buku cetak sebesar 25% dalam dua tahun terakhir, bertepatan dengan berdirinya tiga gerai toko buku besar di mal terdekat dan meningkatnya tren buku digital. Pernyataan berikut yang paling MEMPERLEMAH kesimpulan bahwa penyebab tunggal penurunan tersebut adalah toko buku di mal adalah ...",
        optionA: "Harga sewa ruko toko 'Pelita' tetap sama selama dua tahun.",
                optionB: "Toko buku lain di kota yang jauh dari mal tersebut juga mengalami penurunan penjualan cetak sebesar 24% akibat peralihan pembaca ke buku digital.",
                optionC: "Tiga gerai di mal menjual alat tulis kantor selain buku.",
                optionD: "Jam buka toko 'Pelita' lebih awal satu jam dibanding mal.",
                optionE: "Banyak pelanggan lama toko 'Pelita' yang masih tinggal di sekitar toko.",
                correctOption: "B",
        explanation:
          "Jika toko yang jauh dari mal juga mengalami penurunan nyaris identik (24%) karena tren buku digital, maka klaim bahwa toko di mal adalah penyebab tunggal menjadi lemah.",
      },
      {
        questionText:
          "Berdasarkan catatan log server selama 90 hari, lonjakan latensi di atas 1.000 ms hanya terjadi antara pukul 08.00–09.00 WIB pada hari Senin ketika ribuan pegawai melakukan presensi dan unggah laporan mingguan bersamaan. Langkah investigasi awal yang paling rasional berdasarkan pola induktif tersebut adalah ...",
        optionA: "Mengganti seluruh monitor komputer pegawai.",
                optionB: "Mematikan server setiap hari Senin pukul 08.00 WIB.",
                optionC: "Memeriksa kapasitas database dan bottleneck endpoint presensi serta unggah laporan pada jam puncak Senin pagi.",
                optionD: "Menghapus fitur presensi bagi seluruh pegawai.",
                optionE: "Menambah kuota internet pribadi masing-masing pegawai.",
                correctOption: "C",
        explanation:
          "Pola berulang mengisolasi waktu (Senin 08.00–09.00) dan aktivitas pemicu (presensi & unggah laporan bersamaan), sehingga pemeriksaan kapasitas pada proses tersebut paling logis.",
      },
      {
        questionText:
          "Dari 10 proyek infrastruktur daerah yang diaudit, 7 proyek yang menyelesaikan tahap perencanaan detail sebelum lelang selesai tepat waktu, sedangkan 3 proyek yang merevisi desain di tengah jalan mengalami keterlambatan rata-rata 4 bulan. Kesimpulan induktif yang paling tepat adalah ...",
        optionA: "Kematangan perencanaan detail sebelum lelang cenderung berkorelasi positif dengan ketepatan waktu penyelesaian proyek.",
                optionB: "Revisi desain selalu disebabkan oleh kontraktor yang tidak kompeten.",
                optionC: "Semua proyek daerah membutuhkan waktu tambahan empat bulan.",
                optionD: "Tiga proyek yang terlambat dipastikan memiliki kualitas bangunan buruk.",
                optionE: "Proses lelang sebaiknya ditiadakan agar proyek cepat selesai.",
                correctOption: "A",
        explanation:
          "Data memperlihatkan hubungan kuat antara perencanaan matang pra-lelang dan ketepatan waktu tanpa menuduh pihak tertentu atau menilai kualitas fisik yang tidak tercantum.",
      },
      {
        questionText:
          "Seorang dokter memperhatikan bahwa pasien yang rutin berjalan kaki 30 menit per hari dan mengurangi minuman manis menunjukkan penurunan tekanan darah sistolik setelah 8 minggu, sementara pasien yang hanya mengurangi minuman manis mengalami penurunan lebih kecil. Kesimpulan yang paling tepat adalah ...",
        optionA: "Berjalan kaki 30 menit per hari tanpa menjaga pola makan pasti menyembuhkan hipertensi.",
                optionB: "Semua pasien harus berlari maraton selama 8 minggu.",
                optionC: "Minuman manis tidak berpengaruh sama sekali terhadap tekanan darah.",
                optionD: "Kombinasi aktivitas jalan kaki rutin dan pengurangan minuman manis cenderung memberi dampak penurunan tekanan darah yang lebih optimal.",
                optionE: "Penurunan tekanan darah hanya terjadi pada pasien berusia muda.",
                correctOption: "D",
        explanation:
          "Membandingkan dua kelompok pengamatan menunjukkan efek gabungan keduanya lebih besar dibanding salah satu saja.",
      },
      {
        questionText:
          "Dalam lima pertemuan rapat tim yang dimulai tepat waktu dan dilengkapi agenda tertulis sehari sebelumnya, seluruh keputusan strategis berhasil disepakati dalam 45 menit. Sebaliknya, tiga rapat tanpa agenda tertulis berlangsung lebih dari 2 jam tanpa keputusan final. Prinsip umum yang dapat ditarik adalah ...",
        optionA: "Rapat yang berlangsung lebih dari 2 jam selalu lebih demokratis.",
                optionB: "Keputusan strategis hanya bisa diambil jika jumlah peserta kurang dari lima orang.",
                optionC: "Setiap rapat di kantor tidak boleh melebihi 45 menit dalam kondisi apa pun.",
                optionD: "Persiapan agenda tertulis sebelumnya dan ketepatan waktu cenderung meningkatkan efektivitas pengambilan keputusan rapat.",
                optionE: "Rapat tanpa agenda tertulis sebaiknya dilarang secara permanen.",
                correctOption: "D",
        explanation:
          "Lima kasus vs tiga kasus membentuk pola jelas antara keberadaan agenda tertulis + ketepatan waktu dengan efisiensi keputusan.",
      },
      {
        questionText:
          "Pengamatan pada empat sekolah menengah menunjukkan bahwa siswa yang terbiasa membaca 20 menit sebelum jam pelajaran dimulai memiliki rata-rata nilai literasi 15 poin lebih tinggi daripada sekolah pembanding tanpa program membaca pagi. Namun seorang pengamat mencatat keempat sekolah tersebut juga memiliki perpustakaan modern dengan koleksi lengkap. Implikasi paling tepat terhadap kesimpulan adalah ...",
        optionA: "Program membaca pagi terbukti 100% menjadi satu-satunya penyebab nilai tinggi.",
                optionB: "Program membaca 20 menit sebaiknya segera dihentikan.",
                optionC: "Perpustakaan modern membuat siswa malas membaca di rumah.",
                optionD: "Keberadaan perpustakaan modern berpotensi menjadi variabel perancu, sehingga keunggulan nilai literasi belum tentu murni berasal dari membaca 20 menit saja.",
                optionE: "Sekolah pembanding pasti tidak memiliki guru bahasa Indonesia.",
                correctOption: "D",
        explanation:
          "Dalam penalaran induktif kausal, munculnya faktor lain yang hadir bersamaan (perpustakaan modern) menunjukkan adanya faktor perancu yang perlu dikendalikan sebelum menyimpulkan sebab tunggal.",
      },
      {
        questionText:
          "Setiap kali suhu penyimpanan vaksin di puskesmas keluar dari rentang 2–8°C selama lebih dari dua jam, uji potensi sampel vaksin tersebut menurun. Hari ini sensor kulkas vaksin mencatat suhu 14°C selama empat jam akibat pemadaman listrik tanpa genset. Tindakan dan perkiraan yang paling beralasan adalah ...",
        optionA: "Vaksin tetap aman digunakan karena hanya mengalami kenaikan suhu satu kali.",
                optionB: "Membagikan vaksin secepatnya sebelum suhunya naik lebih tinggi lagi.",
                optionC: "Menurunkan suhu kulkas hingga -20°C agar vaksin kembali normal.",
                optionD: "Sensor suhu dipastikan rusak karena tidak mungkin naik hingga 14°C.",
                optionE: "Potensi vaksin berisiko tinggi telah menurun sehingga perlu dikarantina dan diperiksa sebelum digunakan.",
                correctOption: "E",
        explanation:
          "Pola menunjukkan paparan di luar 2–8°C > 2 jam menurunkan potensi vaksin. Karena terpapar 14°C selama 4 jam, risiko penurunan potensi sangat tinggi sehingga perlu karantina/pemeriksaan.",
      },
      {
        questionText:
          "Seorang analis memantau 12 UMKM kuliner yang beralih menggunakan foto produk profesional dan deskripsi menu yang jelas di platform pesan-antar; 10 di antaranya mencatat kenaikan pesanan minimal 30% dalam sebulan. Kesimpulan yang paling tepat adalah ...",
        optionA: "Foto produk profesional menjamin setiap usaha kuliner langsung untung besar.",
                optionB: "Perbaikan kualitas visual foto dan kejelasan deskripsi menu cenderung mendorong peningkatan pesanan pada UMKM kuliner di platform pesan-antar.",
                optionC: "Dua UMKM yang tidak naik pesanannya pasti memiliki rasa makanan yang buruk.",
                optionD: "Promosi diskon harga tidak diperlukan lagi jika foto sudah bagus.",
                optionE: "Platform pesan-antar hanya memprioritaskan 12 UMKM tersebut.",
                correctOption: "B",
        explanation:
          "10 dari 12 (mayoritas kuat) menunjukkan tren positif. Opsi B tepat karena memakai kata 'cenderung' tanpa mengabaikan 2 pengecualian.",
      },
      {
        questionText:
          "Pada tiga musim kemarau berturut-turut, desa X mengalami krisis air bersih ketika sumur dangkal mengering di bulan Agustus. Tahun ini desa X membangun dua embung penampung air hujan yang terisi penuh pada bulan Mei. Perkiraan yang paling masuk akal untuk bulan Agustus tahun ini adalah ...",
        optionA: "Desa X tidak akan mengalami hujan lagi selama lima tahun.",
                optionB: "Krisis air bersih pasti berpindah ke bulan Desember.",
                optionC: "Seluruh sumur dangkal di desa X otomatis terisi air laut.",
                optionD: "Warga desa X tidak perlu menghemat air pada musim kemarau.",
                optionE: "Ketersediaan cadangan air dari dua embung berpeluang mengurangi tingkat keparahan krisis air bersih dibanding tahun-tahun sebelumnya.",
                correctOption: "E",
        explanation:
          "Dengan adanya intervensi baru (dua embung terisi penuh), proyeksi yang paling masuk akal adalah berkurangnya risiko/keparahan krisis air bersih pada puncak kemarau.",
      },
    ],
  },
  {
    slug: "tiu-num-perbandingan-kuantitatif",
    title: "Perbandingan Kuantitatif",
    category: "TIU",
    level: 2,
    parentSlug: "tiu-penalaran-numerikal",
    sourceRef: "KepmenPANRB No. 674 Tahun 2026 — Lampiran I Huruf F.1.b.2).c)",
    description:
      "Mengukur kemampuan individu untuk menarik kesimpulan hubungan kuantitatif berdasarkan dua atau tiga data kuantitatif yang diberikan.",
    order: 79,
    materialPdfUrls: ["/materi-pdfs/tiu-num-perbandingan-kuantitatif.pdf"],
    content: `PERBANDINGAN KUANTITATIF (KEPMENPANRB NO. 674 TAHUN 2026)

1. Pengertian Resmi
Subtes Perbandingan Kuantitatif menguji ketepatan menarik kesimpulan hubungan antara dua atau tiga besaran kuantitatif (umumnya P dan Q, atau X, Y, Z) tanpa harus selalu menghitung hasil akhirnya sampai tuntas.

2. Pola Hubungan yang Harus Dikuasai
a. P > Q, P < Q, P = Q, atau Hubungan Tidak Dapat Ditentukan (jika nilai variabel bisa positif, negatif, nol, atau pecahan sehingga menghasilkan dua kemungkinan berbeda).
b. Hubungan Aljabar antar dua besaran: misalnya perbandingan 2P dan 3Q, selisih, atau bentuk persamaan linear/kuadrat.
c. Perbandingan Senilai & Berbalik Nilai (pekerja vs waktu, kecepatan vs waktu, skala peta, konversi satuan).
d. Persentase, Diskon Bertingkat, Bunga Sederhana, dan Rata-rata Gabungan.

3. Trik Uji Cepat "Tidak Dapat Ditentukan"
Selalu uji variabel tak terikat dengan minimal dua jenis nilai:
- Bilangan positif besar (misal x = 2)
- Pecahan antara 0 dan 1 (misal x = 1/2)
- Nol atau bilangan negatif (misal x = 0 atau x = -2) jika syarat tidak membatasi x > 0.
Jika hasil perbandingan berubah-ubah (kadang P > Q, kadang P < Q), maka jawabannya adalah "hubungan P dan Q tidak dapat ditentukan".`,
    exampleQuestions: [
      {
        questionText:
          "Diketahui x adalah bilangan bulat dengan 2 < x < 6. Jika P = 3x - 4 dan Q = 2x + 1, manakah hubungan yang tepat antara P dan Q?",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "2P = 3Q",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "E",
        explanation:
          "Nilai x yang memenuhi adalah 3, 4, atau 5. Jika x = 3: P = 5 dan Q = 7 (P < Q). Jika x = 5: P = 11 dan Q = 11 (P = Q). Karena hasilnya bisa P < Q atau P = Q, hubungan P dan Q tidak dapat ditentukan.",
      },
      {
        questionText:
          "Jika P = 17% dari 300 dan Q = 30% dari 170, maka hubungan antara P dan Q adalah ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P + Q = 100",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "C",
        explanation:
          "P = (17/100) × 300 = 51. Q = (30/100) × 170 = 51. Jadi P = Q.",
      },
      {
        questionText:
          "Sebuah pekerjaan dapat diselesaikan oleh 12 pekerja dalam waktu 20 hari. Jika P adalah jumlah hari yang dibutuhkan oleh 15 pekerja untuk menyelesaikan pekerjaan yang sama dan Q = 18 hari, maka ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P = 2Q",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "B",
        explanation:
          "Perbandingan berbalik nilai: 12 × 20 = 15 × P → 240 = 15P → P = 16 hari. Karena Q = 18 hari, maka P < Q.",
      },
      {
        questionText:
          "Diketahui P = (25 × 25) - (24 × 26) dan Q = (15 × 15) - (14 × 16). Hubungan yang benar adalah ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P = Q + 1",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "C",
        explanation:
          "Gunakan sifat a² - (a - 1)(a + 1) = a² - (a² - 1) = 1. Maka P = 1 dan Q = 1, sehingga P = Q.",
      },
      {
        questionText:
          "Jarak kota A ke kota B ditempuh pengendara dengan kecepatan rata-rata 60 km/jam selama 2 jam 30 menit. Jika P adalah jarak kota A ke B (dalam km) dan Q = 145, maka ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P - Q = 10",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "A",
        explanation:
          "P = 60 × 2,5 jam = 150 km. Karena Q = 145, maka P > Q.",
      },
      {
        questionText:
          "Diketahui 0 < a < 1. Jika P = a² dan Q = a³, manakah pernyataan yang benar?",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P + Q = 1",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "A",
        explanation:
          "Untuk pecahan positif 0 < a < 1, semakin besar pangkatnya, nilainya semakin kecil (misal a = 1/2 → P = 1/4 = 0,25 dan Q = 1/8 = 0,125). Jadi selalu P > Q.",
      },
      {
        questionText:
          "Harga awal sebuah tas adalah Rp400.000. Toko A memberi diskon tunggal 30%, sedangkan Toko B memberi diskon bertingkat 20% + 10%. Jika P adalah harga akhir di Toko A dan Q adalah harga akhir di Toko B, maka ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P - Q = Rp20.000",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "B",
        explanation:
          "Toko A: 70% × 400.000 = Rp280.000. Toko B: 80% × 90% × 400.000 = 72% × 400.000 = Rp288.000. Jadi P < Q.",
      },
      {
        questionText:
          "Diketahui rata-rata dari 4 bilangan adalah 25. Jika satu bilangan bernilai 40 dikeluarkan, maka P adalah rata-rata 3 bilangan tersisa dan Q = 20. Hubungan P dan Q adalah ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "2P = Q",
                optionD: "P = Q",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "D",
        explanation:
          "Jumlah 4 bilangan = 4 × 25 = 100. Setelah dikurangi 40, jumlah 3 bilangan = 60. Rata-rata P = 60 / 3 = 20. Jadi P = Q.",
      },
      {
        questionText:
          "Jika x + y = 12 dan x - y = 4, dengan P = x² - y² dan Q = 48, maka ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "Hubungan P dan Q tidak dapat ditentukan",
                optionD: "P = 2Q",
                optionE: "P = Q",
                correctOption: "E",
        explanation:
          "Ingat identitas x² - y² = (x + y)(x - y) = 12 × 4 = 48. Jadi P = Q = 48.",
      },
      {
        questionText:
          "Sebuah persegi memiliki keliling 48 cm. Sebuah persegi panjang memiliki panjang 16 cm dan lebar 8 cm. Jika P = luas persegi dan Q = luas persegi panjang, maka ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P = Q + 12",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "A",
        explanation:
          "Sisi persegi = 48 / 4 = 12 cm → P = 12 × 12 = 144 cm². Luas persegi panjang Q = 16 × 8 = 128 cm². Jadi P > Q.",
      },
      {
        questionText:
          "Diketahui P = 3/4 + 2/5 dan Q = 1,18. Manakah hubungan yang tepat antara P dan Q?",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P = 2Q",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "B",
        explanation:
          "P = 0,75 + 0,40 = 1,15. Karena Q = 1,18, maka P < Q.",
      },
      {
        questionText:
          "Perbandingan umur Andi dan Budi adalah 3 : 5. Selisih umur mereka adalah 12 tahun. Jika P = umur Andi 4 tahun lagi dan Q = 22 tahun, maka ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P - Q = 4",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "C",
        explanation:
          "Selisih rasio = 5 - 3 = 2 bagian = 12 tahun → 1 bagian = 6 tahun. Umur Andi sekarang = 3 × 6 = 18 tahun. Empat tahun lagi P = 18 + 4 = 22 tahun. Jadi P = Q.",
      },
      {
        questionText:
          "Diketahui tiga data: X = 4⁵, Y = 8³, dan Z = 16². Urutan yang benar dari nilai terkecil ke terbesar adalah ...",
        optionA: "X < Y < Z",
                optionB: "Z < Y < X",
                optionC: "Y < Z < X",
                optionD: "Z < X < Y",
                optionE: "Y < X < Z",
                correctOption: "B",
        explanation:
          "Ubah ke basis 2: X = (2²)⁵ = 2¹⁰ = 1024; Y = (2³)³ = 2⁹ = 512; Z = (2⁴)² = 2⁸ = 256. Jadi urutannya Z < Y < X.",
      },
      {
        questionText:
          "Sebuah keran A dapat mengisi bak penuh dalam 6 jam, sedangkan keran B dalam 3 jam. Jika P adalah waktu yang dibutuhkan jika kedua keran dibuka bersamaan (dalam jam) dan Q = 2,5 jam, maka ...",
        optionA: "P > Q",
                optionB: "P = Q - 1",
                optionC: "P = Q",
                optionD: "P < Q",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "D",
        explanation:
          "1/P = 1/6 + 1/3 = 3/6 = 1/2 → P = 2 jam. Karena Q = 2,5 jam, maka P < Q.",
      },
      {
        questionText:
          "Jika x dan y adalah bilangan real sembarang dengan x > y, lalu P = x² dan Q = y², maka hubungan P dan Q adalah ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P - Q > 0",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "E",
        explanation:
          "Uji x = 3, y = 1 → P = 9 > Q = 1. Uji x = 1, y = -5 (tetap x > y) → P = 1 < Q = 25. Karena tandanya bisa berubah, hubungan tidak dapat ditentukan.",
      },
      {
        questionText:
          "Dalam sebuah kotak terdapat 4 bola merah dan 6 bola biru. Diambil 1 bola secara acak. Jika P = peluang terambil bola merah dan Q = 0,45, maka ...",
        optionA: "P > Q",
                optionB: "P + Q = 1",
                optionC: "P = Q",
                optionD: "P < Q",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "D",
        explanation:
          "Total bola = 10. Peluang merah P = 4/10 = 0,40. Karena Q = 0,45, maka P < Q.",
      },
      {
        questionText:
          "Diketahui 3a = 4b dengan a > 0 dan b > 0. Jika P = 6a dan Q = 8b, maka ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "Hubungan P dan Q tidak dapat ditentukan",
                optionD: "P = 2Q",
                optionE: "P = Q",
                correctOption: "E",
        explanation:
          "Kalikan kedua ruas persamaan 3a = 4b dengan 2, diperoleh 6a = 8b. Jadi P = Q.",
      },
      {
        questionText:
          "Sebuah tabung berjari-jari 7 cm dan tinggi 10 cm (π = 22/7). Jika P = volume tabung (dalam cm³) dan Q = 1.500, maka ...",
        optionA: "P > Q",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P + Q = 3.000",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "A",
        explanation:
          "Volume tabung P = πr²t = (22/7) × 7 × 7 × 10 = 154 × 10 = 1.540 cm³. Karena Q = 1.500, maka P > Q.",
      },
      {
        questionText:
          "Diketahui data nilai ulangan: X = median dari {12, 18, 10, 15, 20}, Y = modus dari {14, 16, 15, 16, 17}, dan Z = rata-rata dari {14, 16, 18}. Pernyataan yang benar adalah ...",
        optionA: "X < Y < Z",
                optionB: "X = Y = Z",
                optionC: "X < Z = Y",
                optionD: "Z < X < Y",
                optionE: "X = Z < Y",
                correctOption: "C",
        explanation:
          "Urutan X: {10, 12, 15, 18, 20} → X = 15. Modus Y = 16. Rata-rata Z = (14 + 16 + 18)/3 = 16. Jadi X < Z = Y.",
      },
      {
        questionText:
          "Seorang pedagang membeli barang seharga Rp200.000 dan menjualnya dengan keuntungan 25%. Jika P = harga jual barang tersebut dan Q = Rp245.000, maka ...",
        optionA: "P = Q + 10.000",
                optionB: "P < Q",
                optionC: "P = Q",
                optionD: "P > Q",
                optionE: "Hubungan P dan Q tidak dapat ditentukan",
                correctOption: "D",
        explanation:
          "P = 200.000 + (25% × 200.000) = 200.000 + 50.000 = Rp250.000. Karena Q = Rp245.000, maka P > Q.",
      },
    ],
  },
  {
    slug: "tiu-fig-penalaran-matriks",
    title: "Penalaran Matriks",
    category: "TIU",
    level: 2,
    parentSlug: "tiu-kemampuan-figural",
    sourceRef: "KepmenPANRB No. 674 Tahun 2026 — Lampiran I Huruf F.1.b.3).c)",
    description:
      "Mengukur kemampuan memahami pola gambar dalam susunan matriks (3×3) melalui berbagai perspektif (baris, kolom, diagonal, rotasi, dan kombinasi elemen) untuk menentukan gambar pelengkap yang tepat.",
    order: 95,
    materialPdfUrls: ["/materi-pdfs/tiu-fig-penalaran-matriks.pdf"],
    content: `PENALARAN MATRIKS FIGURAL (KEPMENPANRB NO. 674 TAHUN 2026)

1. Pengertian Resmi
Penalaran Matriks pada TIU Figural menguji kemampuan memahami pola perubahan gambar dalam kotak matriks (umumnya matriks 3×3 dengan satu sel kosong bertanda '?') melalui berbagai sudut pandang (horizontal/baris, vertikal/kolom, maupun diagonal).

2. Pola Utama pada Matriks 3×3
a. Pola Distribusi (Set Lengkap): Setiap baris dan setiap kolom wajib memuat tepat 3 bentuk, 3 warna/isian, atau 3 ukuran yang berbeda (mirip aturan Sudoku 3 elemen).
b. Pola Penambahan / Pengurangan Kuantitatif: Jumlah titik, garis, atau sisi bertambah/berkurang konstan ke kanan atau ke bawah (misal 1, 2, 3 atau +1 sisi per kolom).
c. Pola Rotasi Progresif: Simbol/panah berputar searah jarum jam (45° atau 90°) atau berlawanan arah jarum jam dari sel ke sel.
d. Pola Superposisi / Gabungan (Sel 1 + Sel 2 = Sel 3): Gambar pada kolom 3 merupakan gabungan garis dari kolom 1 dan kolom 2 (atau hanya garis yang tidak beririsan / XOR).

3. Strategi Cepat
- Cek **Baris 1 dan Baris 2** terlebih dahulu untuk menemukan aturan perubahan dari kiri ke kanan.
- Uji ulang aturan yang sama pada **Kolom 1 dan Kolom 2** dari atas ke bawah sebagai validasi silang sebelum memilih opsi A–E.`,
    exampleQuestions: [
      {
        questionText:
          "Perhatikan matriks 3×3 di bawah ini. Gambar manakah (A, B, C, D, atau E) yang paling tepat untuk mengisi kotak bertanda '?'?",
        imageUrl: makeMatrixSvg(
          [
            sym.sqOpen, sym.ciOpen, sym.triUp,
            sym.ciOpen, sym.triUp, sym.sqOpen,
            sym.triUp, sym.sqOpen, "",
          ],
          [sym.sqOpen, sym.ciOpen, sym.triUp, sym.dia, sym.sqFill]
        ),
        optionA: "Persegi terbuka",
        optionB: "Lingkaran terbuka",
        optionC: "Segitiga terbuka",
        optionD: "Belah ketupat",
        optionE: "Persegi terisi warna",
        correctOption: "B",
        explanation:
          "Pola distribusi baris & kolom: setiap baris dan kolom memuat tepat 1 persegi, 1 lingkaran, dan 1 segitiga. Baris 3 sudah memiliki segitiga dan persegi, sehingga sel '?' adalah Lingkaran terbuka (B).",
      },
      {
        questionText:
          "Tentukan gambar yang tepat untuk melengkapi kotak bertanda '?' pada matriks 3×3 berikut.",
        imageUrl: makeMatrixSvg(
          [
            sym.dot1, sym.dot2, sym.dot3,
            sym.dot2, sym.dot3, sym.dot4,
            sym.dot3, sym.dot4, "",
          ],
          [sym.dot1, sym.dot2, sym.dot4, sym.dot5, sym.dot3]
        ),
        optionA: "1 titik",
        optionB: "2 titik",
        optionC: "4 titik",
        optionD: "5 titik",
        optionE: "3 titik",
        correctOption: "D",
        explanation:
          "Jumlah titik bertambah +1 ke kanan di setiap baris dan +1 ke bawah di setiap kolom. Pada baris 3: 3 titik, 4 titik, maka '?' adalah 5 titik (D).",
      },
      {
        questionText:
          "Amati arah panah pada matriks berikut, lalu pilih gambar yang tepat untuk posisi '?'.",
        imageUrl: makeMatrixSvg(
          [
            sym.arrN, sym.arrE, sym.arrS,
            sym.arrE, sym.arrS, sym.arrW,
            sym.arrS, sym.arrW, "",
          ],
          [sym.arrN, sym.arrE, sym.arrS, sym.arrW, sym.arrNE]
        ),
        optionA: "Panah mengarah ke atas (Utara)",
        optionB: "Panah mengarah ke kanan (Timur)",
        optionC: "Panah mengarah ke bawah (Selatan)",
        optionD: "Panah mengarah ke kiri (Barat)",
        optionE: "Panah serong kanan atas",
        correctOption: "A",
        explanation:
          "Setiap langkah ke kanan (dan ke bawah) memutar arah panah 90° searah jarum jam: Selatan → Barat → Utara (A).",
      },
      {
        questionText:
          "Perhatikan kombinasi garis pada kolom 1, 2, dan 3. Gambar manakah yang tepat untuk mengisi '?'?",
        imageUrl: makeMatrixSvg(
          [
            sym.lineH, sym.lineV, sym.plus,
            sym.plus, sym.cross, sym.star6,
            sym.lineV, sym.cross, "",
          ],
          [
            sym.lineH,
            sym.plus,
            `${sym.lineV}${sym.cross}`,
            sym.cross,
            sym.star6,
          ]
        ),
        optionA: "Garis mendatar",
        optionB: "Tanda tambah (+)",
        optionC: "Gabungan garis vertikal dan silang (X)",
        optionD: "Tanda silang (X)",
        optionE: "Bintang garis enam",
        correctOption: "C",
        explanation:
          "Kolom ke-3 merupakan superposisi (gabungan) garis dari Kolom 1 dan Kolom 2. Garis vertikal + silang (X) menghasilkan gabungan keduanya (C).",
      },
      {
        questionText:
          "Perhatikan urutan jumlah sisi poligon pada setiap baris matriks di bawah ini. Pilihan manakah yang tepat untuk '?'?",
        imageUrl: makeMatrixSvg(
          [
            sym.triUp, sym.sqOpen, sym.pent,
            sym.sqOpen, sym.pent, sym.hex,
            sym.triUp, sym.pent, "",
          ],
          [sym.sqOpen, sym.hex, sym.ciOpen, sym.triDown, sym.pent]
        ),
        optionA: "Segi empat",
        optionB: "Segi enam (heksagon)",
        optionC: "Lingkaran",
        optionD: "Segitiga terbalik",
        optionE: "Segi lima (pentagon)",
        correctOption: "B",
        explanation:
          "Jumlah sisi meningkat dari kiri ke kanan (Baris 1: 3, 4, 5; Baris 2: 4, 5, 6). Di Baris 3: 3, 5, ..., atau melihat Kolom 3 (5, 6, ... -> atau pola sisi berurutan meningkat di setiap baris): 3 → 5 → 6 (heksagon, B).",
      },
      {
        questionText:
          "Amati pola bentuk dan warna isian pada matriks 3×3 berikut. Tentukan gambar untuk kotak '?'.",
        imageUrl: makeMatrixSvg(
          [
            sym.sqOpen, sym.sqFill, sym.ciOpen,
            sym.ciOpen, sym.ciFill, sym.triUp,
            sym.triUp, sym.triFill, "",
          ],
          [sym.sqOpen, sym.ciOpen, sym.triUp, sym.dia, sym.sqFill]
        ),
        optionA: "Persegi terbuka",
        optionB: "Lingkaran terbuka",
        optionC: "Segitiga terbuka",
        optionD: "Belah ketupat terbuka",
        optionE: "Persegi terisi warna",
        correctOption: "A",
        explanation:
          "Kolom 1 → Kolom 2 mengubah bentuk yang sama menjadi terisi warna. Kolom 3 memuat bangun terbuka berbeda (lingkaran, segitiga, maka berikutnya persegi terbuka = A) sehingga seluruh 3 bentuk muncul di Kolom 3.",
      },
      {
        questionText:
          "Perhatikan rotasi segitiga pada setiap baris dan kolom matriks di bawah ini. Manakah pengisi kotak '?' yang tepat?",
        imageUrl: makeMatrixSvg(
          [
            sym.triUp, sym.triRight, sym.triDown,
            sym.triRight, sym.triDown, sym.triLeft,
            sym.triDown, sym.triLeft, "",
          ],
          [sym.triUp, sym.triRight, sym.triDown, sym.triLeft, sym.triFill]
        ),
        optionA: "Segitiga menghadap atas",
        optionB: "Segitiga menghadap kanan",
        optionC: "Segitiga menghadap bawah",
        optionD: "Segitiga menghadap kiri",
        optionE: "Segitiga penuh berwarna",
        correctOption: "A",
        explanation:
          "Setiap perpindahan ke kanan dan ke bawah memutar segitiga 90° searah jarum jam: Bawah → Kiri → Atas (A).",
      },
      {
        questionText:
          "Perhatikan pola diagonal dan distribusi elemen pada matriks berikut. Tentukan isi kotak '?'.",
        imageUrl: makeMatrixSvg(
          [
            sym.diaFill, sym.plus, sym.ciOpen,
            sym.ciOpen, sym.diaFill, sym.plus,
            sym.plus, sym.ciOpen, "",
          ],
          [sym.plus, sym.ciOpen, sym.diaFill, sym.sqFill, sym.cross]
        ),
        optionA: "Tanda tambah (+)",
        optionB: "Lingkaran terbuka",
        optionC: "Belah ketupat penuh biru",
        optionD: "Persegi penuh biru",
        optionE: "Tanda silang (X)",
        correctOption: "C",
        explanation:
          "Diagonal utama memuat belah ketupat penuh biru, dan setiap baris/kolom memuat tepat 3 simbol berbeda (+, O, belah ketupat biru). Maka '?' adalah Belah ketupat penuh biru (C).",
      },
      {
        questionText:
          "Setiap baris pada matriks memiliki pola kombinasi garis + titik. Pilihlah gambar yang melengkapi baris ketiga.",
        imageUrl: makeMatrixSvg(
          [
            sym.lineH, sym.dot1, `${sym.lineH}${sym.dot1}`,
            sym.lineV, sym.dot2, `${sym.lineV}${sym.dot2}`,
            sym.cross, sym.dot1, "",
          ],
          [
            `${sym.plus}${sym.dot1}`,
            `${sym.cross}${sym.dot2}`,
            `${sym.cross}${sym.dot1}`,
            sym.cross,
            `${sym.lineH}${sym.dot2}`,
          ]
        ),
        optionA: "Tanda tambah dengan 1 titik",
        optionB: "Silang dengan 2 titik",
        optionC: "Silang dengan 1 titik di tengah",
        optionD: "Silang tanpa titik",
        optionE: "Garis datar dengan 2 titik",
        correctOption: "C",
        explanation:
          "Kolom 3 adalah gabungan langsung gambar Kolom 1 dan Kolom 2. Silang (X) digabung dengan 1 titik menghasilkan Silang dengan 1 titik di tengah (C).",
      },
      {
        questionText:
          "Tentukan simbol yang tepat untuk menggantikan tanda '?' pada matriks berikut.",
        imageUrl: makeMatrixSvg(
          [
            sym.ciFill, sym.sqFill, sym.diaFill,
            sym.sqFill, sym.diaFill, sym.ciFill,
            sym.diaFill, sym.ciFill, "",
          ],
          [sym.ciFill, sym.sqFill, sym.diaFill, sym.sqOpen, sym.ciOpen]
        ),
        optionA: "Lingkaran biru",
        optionB: "Persegi biru",
        optionC: "Belah ketupat biru",
        optionD: "Persegi terbuka",
        optionE: "Lingkaran terbuka",
        correctOption: "B",
        explanation:
          "Pola Latin Square (setiap baris dan kolom memiliki Lingkaran, Persegi, dan Belah Ketupat biru tepat satu kali). Baris 3 sudah punya Belah Ketupat dan Lingkaran, maka '?' adalah Persegi biru (B).",
      },
      {
        questionText:
          "Amati pengurangan titik dari kiri ke kanan pada setiap baris. Gambar mana yang tepat untuk posisi '?'?",
        imageUrl: makeMatrixSvg(
          [
            sym.dot5, sym.dot4, sym.dot3,
            sym.dot4, sym.dot3, sym.dot2,
            sym.dot3, sym.dot2, "",
          ],
          [sym.dot3, sym.dot2, sym.dot1, sym.dot4, sym.dot5]
        ),
        optionA: "3 titik",
        optionB: "2 titik",
        optionC: "1 titik",
        optionD: "4 titik",
        optionE: "5 titik",
        correctOption: "C",
        explanation:
          "Jumlah titik berkurang 1 setiap bergeser ke kanan (dan berkurang 1 ke bawah). Pada baris 3: 3, 2, maka '?' adalah 1 titik (C).",
      },
      {
        questionText:
          "Perhatikan susunan panah dan garis berikut. Manakah pilihan yang tepat untuk mengisi kotak '?'?",
        imageUrl: makeMatrixSvg(
          [
            sym.arrE, sym.arrNE, sym.arrN,
            sym.arrNE, sym.arrN, sym.arrW,
            sym.arrN, sym.arrW, "",
          ],
          [sym.arrN, sym.arrE, sym.arrS, sym.arrW, sym.arrNE]
        ),
        optionA: "Panah ke atas",
        optionB: "Panah ke kanan",
        optionC: "Panah ke bawah",
        optionD: "Panah ke kiri",
        optionE: "Panah serong kanan atas",
        correctOption: "C",
        explanation:
          "Arah panah berputar berlawanan jarum jam pada kolom ke-2 → ke-3 (Utara → Barat → Selatan pada baris 3, sejalan dengan pola kolom 3: Utara → Barat → Selatan). Jadi '?' adalah Panah ke bawah (C).",
      },
      {
        questionText:
          "Perhatikan pola garis pembentuk bintang dan silang pada matriks di bawah ini. Pilihan manakah yang tepat untuk '?'?",
        imageUrl: makeMatrixSvg(
          [
            sym.lineH, sym.lineV, sym.plus,
            sym.lineH, sym.cross, `${sym.lineH}${sym.cross}`,
            sym.lineV, sym.cross, "",
          ],
          [
            sym.plus,
            `${sym.lineV}${sym.cross}`,
            sym.star6,
            `${sym.lineH}${sym.cross}`,
            sym.lineH,
          ]
        ),
        optionA: "Tanda tambah (+)",
        optionB: "Gabungan garis vertikal dan silang (X)",
        optionC: "Bintang enam cabang",
        optionD: "Gabungan garis datar dan silang (X)",
        optionE: "Garis mendatar",
        correctOption: "B",
        explanation:
          "Kolom 3 adalah superposisi (penjumlahan garis) Kolom 1 dan Kolom 2. Garis vertikal + silang (X) menjadi gabungan keduanya (B).",
      },
      {
        questionText:
          "Tentukan bentuk yang tepat untuk melengkapi matriks 3×3 berikut.",
        imageUrl: makeMatrixSvg(
          [
            sym.pent, sym.hex, sym.ciOpen,
            sym.hex, sym.ciOpen, sym.pent,
            sym.ciOpen, sym.pent, "",
          ],
          [sym.pent, sym.hex, sym.ciOpen, sym.sqOpen, sym.triUp]
        ),
        optionA: "Segi lima (pentagon)",
        optionB: "Segi enam (heksagon)",
        optionC: "Lingkaran",
        optionD: "Persegi",
        optionE: "Segitiga",
        correctOption: "B",
        explanation:
          "Setiap baris dan kolom memuat tepat satu Segi lima, Segi enam, dan Lingkaran. Baris 3 sudah memiliki Lingkaran dan Segi lima, maka '?' adalah Segi enam (B).",
      },
      {
        questionText:
          "Amati kombinasi bentuk luar dan titik tengah pada setiap baris. Gambar mana yang paling tepat untuk kotak '?'?",
        imageUrl: makeMatrixSvg(
          [
            sym.sqOpen, sym.dot1, `${sym.sqOpen}${sym.dot1}`,
            sym.ciOpen, sym.dot1, `${sym.ciOpen}${sym.dot1}`,
            sym.dia, sym.dot1, "",
          ],
          [
            `${sym.sqOpen}${sym.dot1}`,
            `${sym.ciOpen}${sym.dot1}`,
            `${sym.dia}${sym.dot1}`,
            sym.dia,
            `${sym.triUp}${sym.dot1}`,
          ]
        ),
        optionA: "Persegi dengan titik tengah",
        optionB: "Lingkaran dengan titik tengah",
        optionC: "Belah ketupat dengan titik tengah",
        optionD: "Belah ketupat kosong",
        optionE: "Segitiga dengan titik tengah",
        correctOption: "C",
        explanation:
          "Kolom 3 menggabungkan bingkai dari Kolom 1 dan titik tengah dari Kolom 2. Belah ketupat + 1 titik menghasilkan Belah ketupat dengan titik tengah (C).",
      },
      {
        questionText:
          "Perhatikan pola perubahan warna isian dan bentuk pada matriks berikut. Tentukan gambar untuk '?'.",
        imageUrl: makeMatrixSvg(
          [
            sym.sqOpen, sym.ciFill, sym.triUp,
            sym.ciFill, sym.triUp, sym.sqOpen,
            sym.triUp, sym.sqOpen, "",
          ],
          [sym.sqOpen, sym.ciFill, sym.triUp, sym.ciOpen, sym.sqFill]
        ),
        optionA: "Persegi terbuka",
        optionB: "Lingkaran penuh biru",
        optionC: "Segitiga terbuka",
        optionD: "Lingkaran terbuka",
        optionE: "Persegi penuh biru",
        correctOption: "B",
        explanation:
          "Ketiga elemen tepat bergeser siklik satu posisi setiap baris ke bawah (Persegi terbuka, Lingkaran biru, Segitiga terbuka). Baris 3 kekurangan Lingkaran penuh biru (B).",
      },
      {
        questionText:
          "Amati hubungan antara jumlah titik dan arah bentuk di dalam matriks. Pilihan mana yang tepat untuk '?'?",
        imageUrl: makeMatrixSvg(
          [
            sym.dot1, sym.dot2, sym.dot3,
            sym.arrN, sym.arrE, sym.arrS,
            sym.triUp, sym.triRight, "",
          ],
          [sym.triUp, sym.triRight, sym.triDown, sym.triLeft, sym.arrW]
        ),
        optionA: "Segitiga menghadap atas",
        optionB: "Segitiga menghadap kanan",
        optionC: "Segitiga menghadap bawah",
        optionD: "Segitiga menghadap kiri",
        optionE: "Panah ke kiri",
        correctOption: "C",
        explanation:
          "Baris 2 dan Baris 3 sama-sama berputar 90° searah jarum jam di setiap kolom ke kanan: Atas → Kanan → Bawah. Maka '?' adalah Segitiga menghadap bawah (C).",
      },
      {
        questionText:
          "Perhatikan susunan matriks di bawah ini. Simbol manakah yang tepat mengisi kotak '?'?",
        imageUrl: makeMatrixSvg(
          [
            sym.plus, sym.cross, sym.star6,
            sym.cross, sym.star6, sym.plus,
            sym.star6, sym.plus, "",
          ],
          [sym.plus, sym.cross, sym.star6, sym.lineH, sym.lineV]
        ),
        optionA: "Tanda tambah (+)",
        optionB: "Tanda silang (X)",
        optionC: "Bintang enam cabang",
        optionD: "Garis mendatar",
        optionE: "Garis vertikal",
        correctOption: "B",
        explanation:
          "Setiap baris dan kolom memuat tepat 1 tanda tambah (+), 1 silang (X), dan 1 bintang enam cabang. Baris 3 sudah memiliki bintang dan tambah (+), sehingga '?' adalah Tanda silang (B).",
      },
      {
        questionText:
          "Perhatikan kolom dan baris matriks 3×3 berikut untuk menentukan elemen pada posisi '?'.",
        imageUrl: makeMatrixSvg(
          [
            sym.sqFill, sym.sqOpen, sym.plus,
            sym.ciFill, sym.ciOpen, sym.plus,
            sym.diaFill, sym.dia, "",
          ],
          [sym.diaFill, sym.dia, sym.plus, sym.cross, sym.ciOpen]
        ),
        optionA: "Belah ketupat biru",
        optionB: "Belah ketupat terbuka",
        optionC: "Tanda tambah (+)",
        optionD: "Tanda silang (X)",
        optionE: "Lingkaran terbuka",
        correctOption: "C",
        explanation:
          "Kolom 1 berisi bangun berwarna penuh, Kolom 2 berisi bangun terbuka yang sama, dan Kolom 3 konstan berisi tanda tambah (+). Maka '?' adalah Tanda tambah (+) (C).",
      },
      {
        questionText:
          "Tentukan gambar yang paling sesuai untuk melengkapi matriks terakhir ini.",
        imageUrl: makeMatrixSvg(
          [
            sym.dot1, sym.sqOpen, `${sym.sqOpen}${sym.dot1}`,
            sym.dot4, sym.ciOpen, `${sym.ciOpen}${sym.dot4}`,
            sym.dot1, sym.triUp, "",
          ],
          [
            `${sym.triUp}${sym.dot1}`,
            `${sym.triUp}${sym.dot4}`,
            `${sym.sqOpen}${sym.dot4}`,
            sym.triUp,
            sym.dot4,
          ]
        ),
        optionA: "Segitiga dengan 1 titik di tengah",
        optionB: "Segitiga dengan 4 titik",
        optionC: "Persegi dengan 4 titik",
        optionD: "Segitiga kosong",
        optionE: "Empat titik saja",
        correctOption: "A",
        explanation:
          "Kolom 3 menggabungkan jumlah titik dari Kolom 1 ke dalam bangun dari Kolom 2. 1 titik + segitiga menghasilkan Segitiga dengan 1 titik di tengah (A).",
      },
    ],
  },
  {
    slug: "tkp-aspek-anti-radikalisme",
    title: "Anti Radikalisme",
    category: "TKP",
    level: 3,
    parentSlug: "tkp-aspek-aspek",
    sourceRef: "KepmenPANRB No. 674 Tahun 2026 — Lampiran I Huruf F.1.c.6)",
    description:
      "Mengukur kemampuan berpikir dan bertindak secara bijak, menolak segala bentuk perilaku kekerasan dan/atau pemaksaan kehendak atas keyakinan pribadi (agama, politik, aliran), serta menerima perbedaan ideologi yang tidak bertentangan dengan ideologi bangsa.",
    order: 114,
    materialPdfUrls: ["/materi-pdfs/tkp-aspek-anti-radikalisme.pdf"],
    content: `ASPEK ANTI RADIKALISME (KEPMENPANRB NO. 674 TAHUN 2026)

1. Definisi Resmi
Berdasarkan KepmenPANRB Nomor 674 Tahun 2026 Lampiran I Huruf F.1.c.6), aspek Anti Radikalisme bertujuan mengukur kemampuan calon ASN untuk:
- Berpikir dan bertindak secara bijak;
- Menolak segala bentuk perilaku kekerasan dan/atau pemaksaan kehendak atas keyakinan pribadi (agama, politik, aliran);
- Menerima perbedaan ideologi/pandangan yang tidak bertentangan dengan ideologi bangsa (Pancasila dan UUD 1945).

2. Prinsip Jawaban Skor Tertinggi (Skor 5)
- Tegas menolak kekerasan, ujaran kebencian, intoleransi, atau ajakan yang bertentangan dengan Pancasila/NKRI, namun tetap mengedepankan pendekatan bijak, edukatif, dialogis, dan sesuai prosedur institusi.
- Tidak ikut menyebarkan konten provokatif/ekstrem, memverifikasi informasi, dan melaporkan sesuai mekanisme bila menemukan indikasi penyebaran paham radikal di lingkungan kerja.
- Menjaga kerukunan, menghormati hak beribadah/keyakinan rekan kerja maupun masyarakat yang dilayani, tanpa diskriminasi.`,
    exampleQuestions: [
      {
        questionText:
          "Di grup pesan internal unit kerja, seorang rekan membagikan tautan artikel yang berisi ajakan menolak aturan dasar negara dan menyalahkan kelompok keyakinan tertentu dengan nada provokatif. Sikap Anda yang paling tepat adalah ...",
        optionA:
          "Mengingatkan secara bijak di grup atau jalur pribadi agar tetap menjaga etika ASN, tidak menyebarkan konten provokatif yang bertentangan dengan Pancasila, serta melaporkan ke atasan/PPID jika berlanjut.",
        optionB:
          "Menghapus diri dari grup kerja karena tidak ingin berurusan dengan perdebatan ideologi.",
        optionC:
          "Membalas dengan komentar keras dan memaki rekan tersebut di depan seluruh anggota grup.",
        optionD:
          "Mendiamkannya saja karena setiap orang bebas berpendapat di media sosial.",
        optionE:
          "Meneruskan tautan tersebut ke grup lain untuk menanyakan kebenaran isinya kepada teman.",
        correctOption: null,
        optionScores: { A: 5, B: 2, C: 3, D: 1, E: 1 },
        explanation:
          "Skor 5 (A) menunjukkan ketegasan menolak konten provokatif/radikal sekaligus sikap bijak dan prosedural sebagai ASN tanpa memicu keributan baru maupun menyebarkan ulang konten tersebut.",
      },
      {
        questionText:
          "Saat rapat penyusunan jadwal piket pelayanan publik, salah seorang rekan memaksakan kehendak agar jadwal seluruh tim hanya mengikuti kepentingan kelompoknya dan menolak berkompromi dengan alasan keyakinan pribadi. Sebagai anggota tim, tindakan Anda adalah ...",
        optionA:
          "Mengajak musyawarah secara tenang untuk mencari titik temu yang adil, menegaskan bahwa pelayanan publik harus berjalan objektif tanpa pemaksaan kehendak, dan tetap menghormati hak ibadah setiap pegawai secara proporsional.",
        optionB:
          "Mengalah sepenuhnya agar rapat cepat selesai meskipun jadwal merugikan rekan lain.",
        optionC:
          "Menolak mentah-mentah tanpa menjelaskan alasan keadilan jadwal pelayanan.",
        optionD:
          "Meminta atasan memindahkan rekan tersebut ke unit lain secepatnya.",
        optionE:
          "Meninggalkan ruang rapat sebagai bentuk protes terhadap sikap rekan tersebut.",
        correctOption: null,
        optionScores: { A: 5, B: 2, C: 3, D: 3, E: 1 },
        explanation:
          "Skor 5 (A) menolak pemaksaan kehendak secara bijak, menjaga objektivitas pelayanan publik, dan tetap menghargai perbedaan/hak beribadah secara proporsional melalui musyawarah.",
      },
      {
        questionText:
          "Anda mengetahui seorang pegawai baru di lingkungan kantor mulai sering mengajak diskusi tertutup yang membenarkan tindakan kekerasan atas nama perubahan sistem negara. Langkah paling tepat yang Anda lakukan adalah ...",
        optionA:
          "Mengajak berdialog secara santun untuk meluruskan pemahaman sesuai nilai kebangsaan sekaligus berkoordinasi dan melaporkan indikasi tersebut kepada atasan atau unit pembinaan kepegawaian agar ditangani secara tepat.",
        optionB:
          "Menyebarkan isu tersebut ke seluruh pegawai agar pegawai baru itu dikucilkan.",
        optionC:
          "Ikut menghadiri diskusi tertutup tersebut karena penasaran dengan argumennya.",
        optionD:
          "Membiarkannya saja selama pegawai tersebut masih menyelesaikan pekerjaan kantornya.",
        optionE:
          "Menegurnya dengan ancaman fisik jika tidak menghentikan diskusinya.",
        correctOption: null,
        optionScores: { A: 5, B: 2, C: 1, D: 1, E: 2 },
        explanation:
          "Skor 5 (A) memadukan penolakan tegas terhadap pembenaran kekerasan dengan langkah pencegahan bijak dan pelaporan berjenjang ke pembina kepegawaian.",
      },
      {
        questionText:
          "Dalam melayani masyarakat di loket instansi, Anda melihat seorang pengunjung bersikap kasar kepada pengunjung lain hanya karena perbedaan latar belakang budaya dan aliran kepercayaan. Respons Anda adalah ...",
        optionA:
          "Menengahi dengan tenang dan tegas, memastikan seluruh pengunjung mendapatkan pelayanan yang setara tanpa diskriminasi, serta menegaskan bahwa kekerasan atau intimidasi tidak dapat ditoleransi di ruang pelayanan publik.",
        optionB:
          "Menyuruh pengunjung yang menjadi korban mengalah dan menunggu di luar demi ketenangan loket.",
        optionC:
          "Menunggu petugas keamanan datang tanpa berusaha melerai terlebih dahulu.",
        optionD:
          "Memarahi pelaku di hadapan antrean sambil menghentikan layanan loket sepenuhnya.",
        optionE:
          "Tetap fokus memanggil nomor antrean seolah tidak melihat kejadian tersebut.",
        correctOption: null,
        optionScores: { A: 5, B: 1, C: 3, D: 2, E: 1 },
        explanation:
          "Skor 5 (A) menunjukkan keberanian bersikap bijak namun tegas menolak intimidasi dan menjaga kesetaraan pelayanan publik bagi seluruh warga.",
      },
      {
        questionText:
          "Anda diundang dalam forum diskusi lintas komunitas di lingkungan tempat tinggal yang membahas perbedaan pandangan politik dan sosial. Sebagian peserta memiliki pandangan ideologi sosial yang berbeda dengan Anda namun tetap berada dalam koridor Pancasila dan UUD 1945. Sikap Anda adalah ...",
        optionA:
          "Mendengarkan perbedaan pendapat dengan terbuka, berdiskusi secara konstruktif, dan menghargai keragaman pemikiran selama tidak bertentangan dengan ideologi bangsa dan tidak memaksakan kehendak.",
        optionB:
          "Memaksakan seluruh peserta forum menyetujui pandangan politik pribadi Anda.",
        optionC:
          "Langsung keluar dari forum karena menganggap semua perbedaan pandangan pasti berbahaya.",
        optionD:
          "Berdebat secara emosional untuk membuktikan pihak lain keliru total.",
        optionE:
          "Diam saja dan menolak berbicara dengan peserta yang berbeda pandangan.",
        correctOption: null,
        optionScores: { A: 5, B: 1, C: 2, D: 2, E: 2 },
        explanation:
          "Skor 5 (A) mencerminkan poin inti KepmenPANRB 674/2026: menerima perbedaan pandangan/ideologi yang tidak bertentangan dengan Pancasila serta berdialog secara dewasa tanpa pemaksaan kehendak.",
      },
    ],
  },
];
