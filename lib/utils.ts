import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with clsx for conditional class application.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a phone number for wa.me link
 */
export function formatWhatsAppLink(phone: string, message?: string): string {
  const cleaned = phone.replace(/[^0-9]/g, "");
  const international = cleaned.startsWith("0") ? `62${cleaned.slice(1)}` : cleaned;
  const base = `https://wa.me/${international}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Site configuration — single source of truth for personal info & structured proof
 */
export const siteConfig = {
  name: "Abudan",
  title: "Abudan — Full-Stack Web & Mobile Engineer",
  description:
    "Full-Stack Web & Mobile Engineer (React, TypeScript, Node.js, Laravel, Flutter) yang membangun aplikasi teruji dengan automated testing, CI/CD, dan AI-assisted engineering.",
  tagline:
    "Saya Abudan — Full-Stack Web & Mobile Engineer (React, TypeScript, Laravel, Flutter). Menggabungkan kecepatan AI-assisted engineering dengan disiplin automated testing, CI/CD, dan craft antarmuka.",
  roles: [
    "Full-Stack Web & Mobile Engineer",
    "AI-Assisted Software Engineer",
    "React, TypeScript, Laravel & Flutter",
    "Automated Testing & CI/CD Builder",
  ],
  location: "Jakarta, Indonesia",
  shortLocation: "Jakarta, ID",
  locationNote: "Remote, Hybrid & WFO Jakarta",
  email: "abudanoffice@gmail.com",
  phoneDisplay: "+62 857-1006-3824",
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
  proofHighlights: [
    { value: "IEEE YESIST12", label: "Grand Finalist 2026" },
    { value: "94 / 94", label: "Flutter Automated Tests" },
    { value: "npm CLI", label: "env-sync-checker OSS" },
    { value: "3.95 / 4.00", label: "GPA · S1 Informatika" },
  ],
  flagshipOrder: ["subwise", "forum-diskusi-app", "riso-shorts-skills", "env-sync-checker"] as const,
  flagshipProofs: {
    subwise: "94/94 Automated Tests · 0 Warnings · 1:1 Figma Design System",
    "forum-diskusi-app":
      "4-Layer Tests (Unit, Integration, Component, Cypress E2E) · Protected Main",
    "riso-shorts-skills": "3-Skill Modular Architecture · Script QA ≥80/100 · FFmpeg -14 LUFS",
    "env-sync-checker": "Published on npm · Zero-Install npx · 100% Passing Vitest Suite",
  } as Record<string, string>,
  capabilities: [
    {
      index: "01",
      title: "Web & Full-Stack Systems",
      focus: "Arsitektur modular, API design & performa",
      stack: [
        "React 19",
        "Next.js 16",
        "TypeScript",
        "Node.js",
        "Express",
        "Laravel 11",
        "MySQL",
        "Tailwind CSS v4",
      ],
      proofLinks: [
        { label: "Forum Diskusi (CI/CD)", href: "/projects/forum-diskusi-app" },
        { label: "LapangIn (Docker)", href: "/projects/lapangin" },
        { label: "Jasaku Marketplace", href: "/projects/jasaku" },
      ],
    },
    {
      index: "02",
      title: "Mobile & Offline-First Craft",
      focus: "Clean Architecture, animasi 60fps & Figma 1:1",
      stack: [
        "Flutter 3.29",
        "Dart",
        "Riverpod 2",
        "Drift SQLite",
        "GoRouter",
        "CustomPainter",
        "Figma Design System",
      ],
      proofLinks: [
        { label: "SubWise (94/94 tests, 0 warnings)", href: "/projects/subwise" },
        { label: "NutriScan (IEEE YESIST12)", href: "/#track-record" },
      ],
    },
    {
      index: "03",
      title: "Testing, CI/CD & Infrastructure",
      focus: "Rilis deterministik & gerbang kualitas otomatis",
      stack: [
        "Vitest",
        "React Testing Library",
        "Cypress E2E",
        "PHPUnit 11",
        "Flutter Test",
        "GitHub Actions",
        "Docker",
        "Fedora Linux",
      ],
      proofLinks: [
        { label: "Forum Diskusi (4-Layer QA)", href: "/projects/forum-diskusi-app" },
        { label: "env-sync-checker (npm CLI)", href: "/projects/env-sync-checker" },
      ],
    },
    {
      index: "04",
      title: "AI-Assisted Engineering",
      focus: "Agentic workflow terstruktur & verifikasi kode",
      stack: [
        "Modular Agent Skills",
        "Automated QA Gates",
        "Prompt Architecture for SDLC",
        "LLM API Integration",
        "Code Review",
      ],
      proofLinks: [
        { label: "Riso Shorts Studio (3-Skill Plugin)", href: "/projects/riso-shorts-skills" },
        { label: "NusantaraLens AI", href: "/projects/nusantaralens" },
      ],
    },
  ],
  about: {
    heading: "Dari infrastruktur jaringan ke produk digital end-to-end.",
    paragraphs: [
      "Perjalanan teknis saya dimulai dari jaringan komputer—instalasi LAN/WLAN, konfigurasi Mikrotik, sertifikasi BNSP Level II, hingga magang sebagai teknisi jaringan. Kebiasaan melihat sistem secara utuh dari infrastruktur hingga antarmuka terbawa sampai sekarang.",
      "Saat ini saya menempuh S1 Informatika di Universitas Nusa Mandiri (IPK 3.95/4.00) dan merupakan lulusan Coding Camp by DBS Foundation 2026. Fokus saya sederhana: membangun produk web, mobile, dan developer tools yang cepat dibuat dengan bantuan AI, namun tetap terjaga kualitasnya lewat automated testing dan code review ketat.",
    ],
    facts: [
      { label: "BAHASA", value: "Indonesia (Native) · English (Tech)" },
      { label: "ENVIRONMENT", value: "Fedora Linux · Docker · Git" },
      { label: "KETERSEDIAAN", value: "Remote, Hybrid & WFO Jakarta" },
    ],
  },
  experience: [
    {
      company: "IEEE YESIST12 2026 (International Competition)",
      position: "Grand Finalist & Main Presenter",
      type: "International Competition",
      location: "BSI Convention Centre, Jakarta",
      startDate: "Okt 2026",
      endDate: "Okt 2026",
      description:
        "Terpilih sebagai Grand Finalist dari 2.000+ tim global di kategori Special Track. Menjadi Main English Presenter untuk memaparkan NutriScan (aplikasi pengenalan nutrisi berbasis AI, Flutter & Firebase) di hadapan juri internasional.",
      techStack: ["Flutter", "Firebase", "AI Vision", "Technical Pitching"],
    },
    {
      company: "NusantaraLens (Coding Camp by DBS Foundation)",
      position: "Full-Stack Web Developer",
      type: "Capstone · Project-Based",
      location: "Jakarta, Indonesia",
      startDate: "Feb 2026",
      endDate: "Jul 2026",
      description:
        "Merancang antarmuka utama dan fitur Asisten AI interaktif menggunakan React & Vite, memperbaiki bug memory leak pada chat real-time dengan custom hooks, serta integrasi API bersama tim Node.js.",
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
        "Membangun dashboard admin responsif untuk absensi, riwayat aktivitas, penilaian perilaku, dan sistem reward mahasiswa dengan React & Tailwind CSS di bawah tenggat kompetisi ketat.",
      techStack: ["React", "Tailwind CSS", "Dashboard UX"],
    },
    {
      company: "Universitas Azzahra",
      position: "Teknisi Jaringan (Magang)",
      type: "Internship",
      location: "Jakarta, Indonesia",
      startDate: "Feb 2023",
      endDate: "Mar 2023",
      description:
        "Instalasi infrastruktur LAN/WLAN di ruang kelas dan laboratorium kampus, pengecekan konektivitas rutin, konfigurasi dasar Mikrotik, serta dokumentasi operasional harian tim IT.",
      techStack: ["LAN/WLAN", "Mikrotik", "Troubleshooting", "BNSP Lv. II"],
    },
  ],
  education: [
    {
      institution: "Universitas Nusa Mandiri",
      degree: "S1 Informatika · Rekayasa Perangkat Lunak",
      startYear: "2024",
      endYear: "2027 (Estimasi)",
      highlight: "GPA 3.95 / 4.00",
      description:
        "Fokus pada pengembangan aplikasi full-stack, automated testing, open-source tooling, serta kompetisi inovasi teknologi internasional.",
    },
    {
      institution: "SMK Jakarta Timur 1",
      degree: "Teknik Komputer dan Jaringan",
      startYear: "2021",
      endYear: "2024",
      highlight: "BNSP Level II",
      description:
        "Fondasi infrastruktur jaringan komputer, instalasi LAN/WLAN, konfigurasi Mikrotik, dan troubleshooting sistem operasional.",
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
