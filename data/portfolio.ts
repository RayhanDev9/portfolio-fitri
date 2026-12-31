export interface NavItem {
  label: string;
  href: string;
}

export interface EducationItem {
  level: string;
  school: string;
  major: string;
  period: string;
  isMock: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  skills: string[];
  icon: "shield" | "scissors" | "check" | "clock";
}

export interface ExperienceItem {
  id: string;
  type: "education" | "work";
  role: string;
  organization: string;
  division: string;
  period: string;
  location: string;
  summary: string;
  dailyTasks: string[];
  standards: string[];
  imageUrl?: string;
  imageAlt?: string;
  imagePosition?: string;
  isMockImage?: boolean;
  isMockDetail: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  isMock: boolean;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Tentang", href: "#tentang" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Sertifikat", href: "#sertifikat" },
  { label: "Kontak", href: "#kontak" },
];

export const profile = {
  brandName: "Fitri",
  // [MOCK] Nama lengkap & detail pribadi sementara — ganti dengan data asli
  fullName: "Fitri Handayani",
  role: "Staf Produksi & Operasional",
  headlineSummary:
    "Terbiasa bekerja rapi, teliti, dan tepat waktu di lingkungan produksi nyata — mulai dari operasional dapur MBG hingga pengerjaan di pabrik jahit baju Universitas Pamulang.",
  location: "Pamulang, Tangerang Selatan",
  shiftReadiness: "Siap Shift 1, 2, 3 & Lembur",
  availability: "Terbuka untuk peluang kerja produksi & operasional",
  // Foto stok publik sementara dari Pexels (ilustrasi — ganti dengan foto asli)
  photoUrl:
    "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=1000",
  photoAlt:
    "Ilustrasi sementara seorang perempuan memeriksa kerapian pakaian di ruang kerja",
  photoCredit: "Foto ilustrasi sementara dari Pexels",
  isMock: true,
};

export const about = {
  intro: [
    "Saya memiliki kebiasaan kerja yang disiplin, terbiasa mengikuti alur SOP, serta menjaga kebersihan dan kerapian area kerja agar proses produksi berjalan lancar.",
    "Pengalaman lapangan di bidang operasional dapur massal (MBG) dan lingkungan jahit/konveksi baju Universitas Pamulang membentuk ketelitian saya dalam memeriksa hasil kerja, mengatur tempo bersama tim, dan menyesuaikan diri dengan jadwal kerja shift.",
  ],
  workValues: [
    {
      label: "Teliti & Rapi",
      detail: "Membiasakan cek ulang hasil sebelum berpindah tahap.",
    },
    {
      label: "Disiplin Waktu",
      detail: "Siap bekerja sesuai target harian dan rotasi shift.",
    },
    {
      label: "Kooperatif",
      detail: "Terbiasa membantu rekan satu lini saat beban meningkat.",
    },
  ],
  education: [
    {
      level: "Perguruan Tinggi (S1)",
      school: "Universitas Pamulang",
      major: "Program Studi [MOCK]",
      period: "2022 – Sekarang [MOCK]",
      isMock: true,
    },
    {
      level: "SMK / Sederajat",
      school: "SMK Contoh Pamulang",
      major: "Jurusan [MOCK]",
      period: "2019 – 2022 [MOCK]",
      isMock: true,
    },
    {
      level: "SMP / Sederajat",
      school: "SMP Contoh Pamulang",
      major: "Pendidikan Menengah Pertama",
      period: "2016 – 2019 [MOCK]",
      isMock: true,
    },
  ] satisfies EducationItem[],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "k3-5r",
    title: "K3, 5R/5S & Higienitas",
    summary:
      "Menjaga area kerja aman, bersih, dan tertata selama proses berlangsung.",
    skills: [
      "K3 Dasar",
      "5R / 5S",
      "Higienitas Area Kerja",
      "Sanitasi Peralatan",
    ],
    icon: "shield",
  },
  {
    id: "produksi",
    title: "Produksi, Jahit & Packing",
    summary:
      "Menjalankan tugas berulang secara stabil mengikuti instruksi kerja.",
    skills: [
      "SOP Produksi",
      "Jahit / Finishing Dasar",
      "Pengemasan / Packing",
      "Pemorsian Rapi",
    ],
    icon: "scissors",
  },
  {
    id: "qc",
    title: "Quality Control (QC)",
    summary:
      "Cek visual kerapian, sortir cacat, dan hitung jumlah sebelum serah terima.",
    skills: [
      "Cek Visual Kerapian",
      "Pengecekan Jahitan",
      "Sortir Barang",
      "Hitung Jumlah",
    ],
    icon: "check",
  },
  {
    id: "shift",
    title: "Kerja Shift & Kolaborasi",
    summary:
      "Adaptif dengan jam operasional padat dan komunikasi cepat di lapangan.",
    skills: [
      "Kerja Shift",
      "Target Harian",
      "Kerja Tim Lini",
      "Serah Terima Tugas",
    ],
    icon: "clock",
  },
];

// Urutan terbaru di atas; nama MBG & Pabrik Jahit Baju Universitas Pamulang berasal dari cerita user.
// Detail posisi, periode, dan rincian tugas ditandai isMockDetail: true hingga dikonfirmasi.
export const experiences: ExperienceItem[] = [
  {
    id: "exp-mbg",
    type: "work",
    role: "Staf Operasional & Pengemasan [MOCK]",
    organization: "MBG (Makan Bergizi Gratis)",
    division: "Dapur Produksi / Pemorsian & Packing [MOCK]",
    period: "2024 – 2025 [MOCK]",
    location: "Tangerang Selatan [MOCK]",
    summary:
      "Mendukung kelancaran persiapan, penataan, dan pengemasan harian dengan mengutamakan kebersihan dan ketepatan waktu distribusi.",
    dailyTasks: [
      "Membantu penyiapan area kerja dan peralatan sebelum jam produksi dimulai.",
      "Melakukan pemorsian dan pengemasan sesuai standar takaran dan instruksi tim.",
      "Memastikan kebersihan meja kerja dan penataan ulang area selesai jam kerja.",
    ],
    standards: ["Higienitas", "SOP Harian", "5R / 5S", "Ketepatan Waktu"],
    // Foto stok publik sementara dari Pexels (ilustrasi — ganti dengan dokumentasi asli)
    imageUrl:
      "https://images.pexels.com/photos/30635719/pexels-photo-30635719.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt:
      "Ilustrasi sementara tumpukan wadah makanan siap saji berisi nasi, sayur, dan lauk",
    isMockImage: true,
    isMockDetail: true,
  },
  {
    id: "exp-unpam-garment",
    type: "work",
    role: "Operator Produksi / Finishing [MOCK]",
    organization: "Pabrik Jahit Baju Universitas Pamulang",
    division: "Lini Jahit, Finishing & QC [MOCK]",
    period: "2022 – 2024 [MOCK]",
    location: "Pamulang, Tangerang Selatan [MOCK]",
    summary:
      "Terlibat dalam alur pengerjaan pakaian/seragam mulai dari perapihan hasil jahit, pemeriksaan kualitas dasar, hingga pengemasan akhir.",
    dailyTasks: [
      "Membantu proses pengerjaan/finishing pakaian sesuai alur produksi harian.",
      "Memeriksa kerapian jahitan, benang sisa, dan kesesuaian ukuran sebelum dikemas.",
      "Menyusun, melipat, dan menghitung jumlah baju per bundel sebelum serah terima.",
    ],
    standards: ["K3 Dasar", "Quality Control", "Packing", "Target Harian"],
    // Foto stok publik sementara dari Pexels (ilustrasi — ganti dengan dokumentasi asli)
    imageUrl:
      "https://images.pexels.com/photos/9983579/pexels-photo-9983579.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt:
      "Ilustrasi sementara tangan mengarahkan kain pada mesin jahit",
    imagePosition: "object-[center_62%]",
    isMockImage: true,
    isMockDetail: true,
  },
  {
    id: "edu-smk",
    type: "education",
    role: "Pendidikan Menengah [MOCK]",
    organization: "SMK Contoh Pamulang",
    division: "Program Keahlian [MOCK]",
    period: "2019 – 2022 [MOCK]",
    location: "Tangerang Selatan [MOCK]",
    summary:
      "Menyelesaikan pendidikan menengah sebagai bekal kedisiplinan, keterampilan praktis, dan kesiapan memasuki lingkungan kerja.",
    dailyTasks: [
      "Mengikuti praktik dasar kerapian kerja, keselamatan, dan kerja kelompok.",
    ],
    standards: ["Disiplin", "Kerja Tim"],
    // Foto stok publik sementara dari Pexels (ilustrasi — ganti dengan dokumentasi asli)
    imageUrl:
      "https://images.pexels.com/photos/256491/pexels-photo-256491.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt:
      "Ilustrasi sementara barisan meja dan kursi kayu di ruang kelas",
    isMockImage: true,
    isMockDetail: true,
  },
];

// Urutan terbaru di atas (2025 -> 2024 -> 2023). Seluruh item masih isMock: true.
export const certificates: CertificateItem[] = [
  {
    id: "cert-hygiene",
    title: "Higienitas & Sanitasi Area Pengolahan",
    issuer: "Briefing Standar Operasional",
    year: "2025",
    category: "Higienitas",
    description:
      "Contoh data sertifikat dasar kebersihan diri, sanitasi meja kerja, serta alur pengemasan bersih di dapur produksi massal.",
    imageUrl:
      "https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt:
      "Ilustrasi buku/dokumen sertifikat berwarna krem di atas meja kayu",
    isMock: true,
  },
  {
    id: "cert-k3",
    title: "Pengenalan K3 Dasar Lingkungan Kerja",
    issuer: "Pelatihan Internal",
    year: "2024",
    category: "Keselamatan Kerja",
    description:
      "Contoh data sertifikat pelatihan pengenalan keselamatan dan kesehatan kerja (K3), penggunaan APD dasar, dan pencegahan risiko ringan di area produksi.",
    imageUrl:
      "https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt:
      "Ilustrasi buku/dokumen sertifikat berwarna krem di atas meja kayu",
    isMock: true,
  },
  {
    id: "cert-5r",
    title: "Penerapan Budaya Kerja 5R / 5S",
    issuer: "Workshop Operasional",
    year: "2024",
    category: "Kerapian & Produktivitas",
    description:
      "Contoh data sertifikat praktik Ringkas, Rapi, Resik, Rawat, dan Rajin untuk menjaga efisiensi serta kenyamanan area kerja harian.",
    imageUrl:
      "https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt:
      "Ilustrasi buku/dokumen sertifikat berwarna krem di atas meja kayu",
    isMock: true,
  },
  {
    id: "cert-qc",
    title: "Dasar Pemeriksaan Kualitas (QC) Garmen",
    issuer: "Pelatihan Lini Produksi",
    year: "2023",
    category: "Quality Control",
    description:
      "Contoh data sertifikat pengecekan visual kerapian jahitan, pemisahan produk sesuai standar, dan pencatatan jumlah hasil.",
    imageUrl:
      "https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt:
      "Ilustrasi buku/dokumen sertifikat berwarna krem di atas meja kayu",
    isMock: true,
  },
];

export const contact = {
  // [MOCK] Seluruh kontak di bawah ini hanya placeholder
  email: "fitri.contoh@example.com",
  whatsappLabel: "0812-0000-0000 (contoh)",
  whatsappHref: "https://wa.me/6281200000000",
  location: profile.location,
  shiftReadiness: profile.shiftReadiness,
  cvUrl: null as string | null,
  cvNotice:
    "File CV PDF belum diunggah (masih memakai data contoh). Nanti bisa diarahkan langsung ke file PDF asli di folder public/.",
};
