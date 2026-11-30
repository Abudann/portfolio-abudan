import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with clsx for conditional class application.
 * Resolves conflicts between Tailwind classes automatically.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a phone number for wa.me link
 */
export function formatWhatsAppLink(phone: string, message?: string): string {
  const cleaned = phone.replace(/[^0-9]/g, "");
  // Convert Indonesian local format to international
  const international = cleaned.startsWith("0") ? `62${cleaned.slice(1)}` : cleaned;
  const base = `https://wa.me/${international}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Site configuration — single source of truth for personal info
 */
export const siteConfig = {
  name: "Abudan",
  title: "Abudan — Full-Stack Developer & AI-Assisted Engineer",
  description:
    "Full-Stack Web & Mobile Developer (React, TypeScript, Node.js, Laravel, Flutter) yang membangun aplikasi teruji dengan AI-assisted engineering, automated testing, dan CI/CD.",
  tagline:
    "Membangun aplikasi web, mobile, dan developer tools end-to-end — dari React, Node.js, dan Laravel hingga Flutter — dengan disiplin automated testing, CI/CD, dan AI-assisted engineering.",
  roles: [
    "Full-Stack Web & Mobile Developer",
    "AI-Assisted Software Engineer",
    "React, TypeScript, Laravel & Flutter",
    "Automated Testing & CI/CD Builder",
  ],
  location: "Jakarta, Indonesia",
  locationNote: "Terbuka untuk kerja remote, hybrid, & WFO Jakarta",
  email: "abudanoffice@gmail.com",
  availableForWork: true,
  social: {
    github: "https://github.com/Abudann",
    linkedin: "https://www.linkedin.com/in/abudan-abudan-1551a32a0",
    email: "mailto:abudanoffice@gmail.com",
    whatsapp: formatWhatsAppLink(
      "0857-1006-3824",
      "Halo Abudan, saya tertarik untuk berdiskusi tentang project atau peluang kerja."
    ),
  },
  stats: {
    projectsCompleted: 9,
    yearsLearning: 3,
    techStackMastered: 18,
  },
  about: {
    story: `Perjalanan saya di dunia teknologi dimulai dari infrastruktur jaringan komputer — instalasi LAN/WLAN, konfigurasi Mikrotik, sertifikasi BNSP Level II, hingga magang sebagai teknisi jaringan. Dari sana saya terbiasa melihat sistem secara menyeluruh: dari lapisan infrastruktur hingga antarmuka pengguna.

Kini saya menempuh S1 Informatika di Universitas Nusa Mandiri (IPK 3.95/4.00) dan merupakan lulusan Coding Camp by DBS Foundation 2026. Saya aktif membangun produk nyata lintas platform — mulai dari web app React/TypeScript lengkap dengan Cypress E2E & CI/CD, sistem reservasi Laravel + Docker, aplikasi mobile Flutter offline-first (94 automated tests), CLI tool open-source di npm, hingga custom AI agent workflow. Saya juga berkesempatan menjadi Grand Finalist & Main Presenter di kompetisi internasional IEEE YESIST12 2026.`,
    vision:
      "Menjadi software engineer yang mampu merancang, membangun, menguji, dan merilis produk digital end-to-end secara andal — menggabungkan kecepatan AI-assisted engineering dengan disiplin rekayasa perangkat lunak.",
    mission: [
      "Membangun aplikasi lintas stack (React/TypeScript, Node.js, Laravel, Flutter) yang teruji otomatis melalui unit, integration, hingga E2E testing.",
      "Mengembangkan alur kerja AI-assisted development yang terstruktur lengkap dengan code review, debugging mandiri, dan QA gate otomatis.",
      "Membuktikan kompetensi lewat produk nyata yang live, terukur, dan berdampak, bukan sekadar daftar teori.",
    ],
    funFacts: [
      "Memulai karier teknis dari dunia jaringan komputer (BNSP Level II) sebelum beralih penuh ke software engineering.",
      "Menggunakan Linux (Fedora) sebagai sistem operasi harian untuk development, Docker, dan otomasi workflow.",
      "Menjadikan olahraga rutin sebagai bagian tetap dari jadwal harian, sama disiplinnya dengan menulis test & coding.",
    ],
    hobbies: ["Eksplorasi AI & developer tools", "Gaming", "Olahraga rutin"],
    languages: [
      { name: "Bahasa Indonesia", level: "Penutur Asli" },
      { name: "English", level: "Intermediate (Technical Docs & Presentations)" },
    ],
  },
  experience: [
    {
      company: "IEEE YESIST12 2026 (International Competition)",
      position: "Grand Finalist & Main Presenter",
      type: "International",
      location: "BSI Convention Centre, Jakarta",
      startDate: "Oct 2026",
      endDate: "Oct 2026",
      description:
        "Terpilih sebagai Grand Finalist dari 2.000+ tim peserta global pada kategori Special Track inovasi teknologi.",
      responsibilities: [
        "Dipercaya sebagai Main English Presenter untuk memaparkan NutriScan (aplikasi pengenalan nutrisi makanan berbasis AI, Flutter & Firebase) di hadapan juri internasional",
        "Berkolaborasi dengan tim riset mahasiswa untuk menyempurnakan alur aplikasi dan kualitas demo teknis saat Grand Finale",
      ],
      techStack: ["Flutter", "Firebase", "AI Vision", "Technical Pitching"],
    },
    {
      company: "NusantaraLens (Coding Camp Capstone)",
      position: "Full-Stack Web Developer",
      type: "Project-Based",
      location: "Jakarta, Indonesia",
      startDate: "Feb 2026",
      endDate: "Jul 2026",
      description:
        "Mengembangkan aplikasi web NusantaraLens yang mengintegrasikan fitur Asisten AI interaktif dengan fokus pada UI/UX dan performa.",
      responsibilities: [
        "Merancang dan mengimplementasikan komponen front-end utama (Navbar, Hero, AI Assistant) menggunakan React dan Vite",
        "Mendiagnosis dan menyelesaikan bug state/memory leak pada fitur chat real-time dengan custom React hooks",
        "Berkolaborasi dalam tim untuk integrasi API antara front-end dan back-end Node.js",
      ],
      techStack: ["React", "Vite", "Node.js", "AI Assistant"],
    },
    {
      company: "Proyek UniQuest (Lomba PIKMI)",
      position: "Admin Dashboard Developer",
      type: "Competition",
      location: "Universitas Nusa Mandiri, Jakarta",
      startDate: "Nov 2024",
      endDate: "Nov 2024",
      description:
        "Mengembangkan UniQuest, platform untuk absensi, riwayat aktivitas, penilaian perilaku, dan sistem reward mahasiswa.",
      responsibilities: [
        "Membangun dashboard admin responsif menggunakan React.js dan Tailwind CSS",
        "Bekerja sama dalam tim lintas peran dengan pembagian tugas front-end dan back-end",
      ],
      techStack: ["React", "Tailwind CSS"],
    },
    {
      company: "Universitas Azzahra",
      position: "Teknisi Jaringan (Magang)",
      type: "Internship",
      location: "Jakarta, Indonesia",
      startDate: "Feb 2023",
      endDate: "Mar 2023",
      description:
        "Menginstalasi infrastruktur jaringan dan melakukan troubleshooting perangkat jaringan di lingkungan kampus.",
      responsibilities: [
        "Menginstalasi kabel LAN dan perangkat jaringan di ruang kelas serta laboratorium",
        "Melakukan pengecekan konektivitas rutin dan troubleshooting perangkat jaringan",
        "Membantu tim IT menyusun dokumentasi konfigurasi dasar dan laporan operasional harian",
      ],
      techStack: ["LAN/WLAN", "Mikrotik", "Troubleshooting"],
    },
  ],
  education: [
    {
      institution: "Universitas Nusa Mandiri",
      degree: "S1 Informatika",
      focus: "Rekayasa Perangkat Lunak",
      startYear: "2024",
      endYear: "2027 (Estimasi)",
      gpa: "3.95/4.00",
      description:
        "Aktif dalam pengembangan aplikasi full-stack, automated testing, open-source tooling, serta kompetisi inovasi teknologi internasional.",
    },
    {
      institution: "SMK Jakarta Timur 1",
      degree: "Teknik Komputer dan Jaringan",
      focus: "Jaringan Komputer",
      startYear: "2021",
      endYear: "2024",
      description:
        "Fokus pada jaringan komputer, instalasi infrastruktur, konfigurasi Mikrotik, dan troubleshooting sistem operasional.",
    },
  ],
  certificates: [
    {
      title: "Coding Camp by DBS Foundation — Full-Stack Web Developer",
      issuer: "DBS Foundation × Dicoding",
      date: "Feb – Jul 2026",
      credentialId: "Generasi Mandiri",
      credentialUrl: "",
    },
    {
      title: "Belajar Fundamental Back-End dengan JavaScript",
      issuer: "Dicoding Academy",
      date: "07 Juni 2026",
      credentialId: "1RXYWJR4KZVM",
      credentialUrl: "https://dicoding.com/certificates/1RXYWJR4KZVM",
    },
    {
      title: "Belajar Fundamental Aplikasi Web dengan React",
      issuer: "Dicoding Academy",
      date: "17 April 2026",
      credentialId: "JMZVO42NRXN9",
      credentialUrl: "https://dicoding.com/certificates/JMZVO42NRXN9",
    },
    {
      title: "Belajar Membuat Aplikasi Web dengan React",
      issuer: "Dicoding Academy",
      date: "09 April 2026",
      credentialId: "L4PQ91GGOPO1",
      credentialUrl: "https://dicoding.com/certificates/L4PQ91GGOPO1",
    },
    {
      title: "Belajar Dasar Cloud dan Gen AI di AWS",
      issuer: "Dicoding Academy",
      date: "16 Februari 2026",
      credentialId: "L4PQ9M9NOPO1",
      credentialUrl: "https://dicoding.com/certificates/L4PQ9M9NOPO1",
    },
    {
      title: "Sertifikat Kompetensi Level II — Teknik Komputer & Jaringan",
      issuer: "BNSP (LSP SMKN 7 Jakarta)",
      date: "Mei 2024",
      credentialId: "Level II TKJ",
      credentialUrl: "",
    },
  ],
} as const;
