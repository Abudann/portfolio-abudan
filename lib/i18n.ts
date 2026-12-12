import type { Locale } from "@/lib/utils";

export interface ProofHighlight {
  value: string;
  label: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  focus: string;
  stack: string[];
  proofLinks: { label: string; href: string }[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  type: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  techStack: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  startYear: string;
  endYear: string;
  highlight: string;
  description: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl: string;
}

export interface Dictionary {
  common: {
    skipToContent: string;
    backToTop: string;
    themeToLight: string;
    themeToDark: string;
    themeLightTitle: string;
    themeDarkTitle: string;
    openMenu: string;
    closeMenu: string;
    navMenuLabel: string;
    downloadCv: string;
    cvNavLabel: string;
  };
  nav: {
    work: string;
    capabilities: string;
    trackRecord: string;
    about: string;
    contact: string;
  };
  footer: {
    work: string;
    capabilities: string;
    trackRecord: string;
    about: string;
    privacy: string;
  };
  hero: {
    availableBadge: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    tagline: string;
    primaryCta: string;
    secondaryCta: string;
    portraitAlt: string;
    portraitCaptionLeft: string;
    proofHighlights: ProofHighlight[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allCategoryLabel: string;
    categoryLabels: Record<string, string>;
    archiveHeadingDefault: (count: number) => string;
    archiveHeadingFiltered: (categoryLabel: string, count: number) => string;
    filterAriaLabel: string;
    emptyCategory: string;
    moreArchiveLabel: (count: number) => string;
    viewAllGithub: string;
    proofPrefix: string;
    readCaseStudy: string;
    detailsShort: string;
    flagshipProofs: Record<string, string>;
    videoPreviewBadge: (count: number) => string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    provenIn: string;
    items: CapabilityItem[];
  };
  trackRecord: {
    eyebrow: string;
    title: string;
    subtitle: string;
    educationHeading: string;
    certificationsHeading: (count: number) => string;
    verify: string;
    certified: string;
    experience: ExperienceItem[];
    education: EducationItem[];
    certificates: CertificateItem[];
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    imageAlt: string;
    imageCaption: string;
    facts: { label: string; value: string }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    pitch: string;
    whatsappSuffix: string;
    resumeLabel: string;
    resumeValue: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    turnstileNotice: string;
    turnstileRequiredError: string;
    submitError: string;
    sending: string;
    sendMessage: string;
  };
  projectDetail: {
    backToWork: string;
    liveDemo: string;
    sourceCode: string;
    specRole: string;
    specTimeline: string;
    specQuality: string;
    specStack: string;
    problemEyebrow: string;
    problemHeading: string;
    solutionEyebrow: string;
    solutionHeading: string;
    featuresEyebrow: string;
    featuresHeading: string;
    challengeEyebrow: string;
    challengeHeading: string;
    takeawayLabel: string;
    nextCaseStudyAria: string;
    nextCaseStudyLabel: string;
    readNext: string;
    statusLabels: Record<"Completed" | "In Progress" | "Maintained", string>;
  };
  gallery: {
    eyebrow: string;
    eyebrowMobile: string;
    enlarge: string;
    closeLightbox: string;
    previousImage: string;
    nextImage: string;
    fullscreenAria: (title: string) => string;
    viewFullscreenAria: (title: string, index: number) => string;
  };
  videoShowcase: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    playEpisode: (episode: string, title: string) => string;
    playingBadge: string;
    allModeLabel: string;
    formatNote: string;
  };
  privacy: {
    backHome: string;
    eyebrow: (year: number) => string;
    title: string;
    sections: {
      introTitle: string;
      introBody: string;
      collectionTitle: string;
      collectionBody: string;
      collectionItems: string[];
      thirdPartyTitle: string;
      thirdPartyTurnstilePrefix: string;
      thirdPartyTurnstileName: string;
      thirdPartyTurnstileSuffix: string;
      thirdPartyVercel: string;
      retentionTitle: string;
      retentionBody: string;
      contactTitle: string;
      contactPrefix: string;
      contactSuffix: string;
    };
  };
  notFound: {
    eyebrow: string;
    title: string;
    description: string;
    backHome: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    common: {
      skipToContent: "Skip to main content",
      backToTop: "Back to top",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      themeLightTitle: "Light mode",
      themeDarkTitle: "Dark mode",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      navMenuLabel: "Navigation menu",
      downloadCv: "Download CV (PDF)",
      cvNavLabel: "CV",
    },
    nav: {
      work: "Work",
      capabilities: "Capabilities",
      trackRecord: "Track Record",
      about: "About",
      contact: "Contact",
    },
    footer: {
      work: "Work",
      capabilities: "Capabilities",
      trackRecord: "Track Record",
      about: "About",
      privacy: "Privacy Policy",
    },
    hero: {
      availableBadge: "Open for Full-Time & Freelance · Jakarta / Remote",
      headlinePrefix: "Building web & mobile products ",
      headlineAccent: "proven",
      headlineSuffix: " to production.",
      tagline:
        "I'm Abudan — a Full-Stack Web & Mobile Engineer (React, TypeScript, Laravel, Flutter). I pair the speed of AI-assisted engineering with the discipline of automated testing, CI/CD, and intentional interface craft.",
      primaryCta: "View Selected Work",
      secondaryCta: "Download CV (PDF)",
      portraitAlt: "Abudan — Full-Stack Web & Mobile Engineer",
      portraitCaptionLeft: "Abudan · Full-Stack & Mobile",
      proofHighlights: [
        { value: "IEEE YESIST12", label: "Grand Finalist 2026" },
        { value: "94 / 94", label: "Flutter Automated Tests" },
        { value: "npm CLI", label: "env-sync-checker OSS" },
        { value: "3.95 / 4.00", label: "GPA · B.Sc. Informatics" },
      ],
    },
    projects: {
      eyebrow: "01 / Selected Work",
      title: "Selected Work & Case Studies",
      subtitle:
        "Four flagship case studies backed by real engineering evidence, followed by the full project archive across web, mobile, and developer tools.",
      allCategoryLabel: "All",
      categoryLabels: {
        All: "All",
        "Web App": "Web App",
        "Mobile App": "Mobile App",
        "CLI & AI Tools": "CLI & AI Tools",
        Marketplace: "Marketplace",
        Dashboard: "Dashboard",
      },
      archiveHeadingDefault: (count) => `More Project Archive (${count})`,
      archiveHeadingFiltered: (categoryLabel, count) => `Filter: ${categoryLabel} (${count})`,
      filterAriaLabel: "Filter projects by category",
      emptyCategory: "No projects in this category yet.",
      moreArchiveLabel: (count) => `+${count} More Archive:`,
      viewAllGithub: "View All on GitHub",
      proofPrefix: "PROOF:",
      readCaseStudy: "Read Case Study",
      detailsShort: "Details →",
      flagshipProofs: {
        subwise: "94/94 Automated Tests · 0 Warnings · 1:1 Figma Design System",
        "forum-diskusi-app":
          "4-Layer Tests (Unit, Integration, Component, Cypress E2E) · Protected Main",
        "riso-shorts-skills":
          "3-Skill Modular Pipeline · 6 Rendered 9:16 Episodes · Script QA ≥80/100",
        "env-sync-checker": "Published on npm · Zero-Install npx · 100% Passing Vitest Suite",
      },
      videoPreviewBadge: (count) => `${count} Rendered Shorts · 9:16 Showcase`,
    },
    skills: {
      eyebrow: "02 / Capabilities & Approach",
      title: "Evidence-Backed Technical Capabilities",
      subtitle:
        "No arbitrary progress bars—every capability connects directly to shipped systems and public repositories.",
      provenIn: "Proven in",
      items: [
        {
          index: "01",
          title: "Web & Full-Stack Systems",
          focus: "Modular architecture, API design & performance",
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
          focus: "Clean Architecture, 60fps animation & 1:1 Figma fidelity",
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
          focus: "Deterministic releases & automated quality gates",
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
          focus: "Structured agentic workflows & code verification",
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
    },
    trackRecord: {
      eyebrow: "03 / Track Record",
      title: "Experience, Education & Credentials",
      subtitle:
        "A scannable chronological record—from network infrastructure roots to international technology competitions.",
      educationHeading: "Formal Education",
      certificationsHeading: (count) => `Selected Certifications (${count})`,
      verify: "Verify",
      certified: "Certified",
      experience: [
        {
          company: "IEEE YESIST12 2026 (International Competition)",
          position: "Grand Finalist & Main Presenter",
          type: "International Competition",
          location: "BSI Convention Centre, Jakarta",
          startDate: "Oct 2026",
          endDate: "Oct 2026",
          description:
            "Selected as a Grand Finalist out of 2,000+ global teams in the Special Track category. Served as Main English Presenter pitching NutriScan (an AI-powered nutrition recognition app built with Flutter & Firebase) before international judges.",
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
            "Designed the core user interface and interactive AI Assistant using React & Vite, resolved real-time chat memory leaks with custom hooks, and coordinated API contracts with the Node.js backend team.",
          techStack: ["React", "Vite", "Node.js", "AI Assistant"],
        },
        {
          company: "UniQuest Project (PIKMI Competition)",
          position: "Admin Dashboard Developer",
          type: "Competition",
          location: "Universitas Nusa Mandiri, Jakarta",
          startDate: "Nov 2024",
          endDate: "Nov 2024",
          description:
            "Built a responsive admin dashboard for student attendance, activity history, behavioral scoring, and reward tracking with React & Tailwind CSS under a tight competition deadline.",
          techStack: ["React", "Tailwind CSS", "Dashboard UX"],
        },
        {
          company: "Universitas Azzahra",
          position: "Network Technician (Intern)",
          type: "Internship",
          location: "Jakarta, Indonesia",
          startDate: "Feb 2023",
          endDate: "Mar 2023",
          description:
            "Installed LAN/WLAN infrastructure across campus classrooms and labs, ran routine connectivity diagnostics, handled baseline Mikrotik configuration, and maintained daily IT operations documentation.",
          techStack: ["LAN/WLAN", "Mikrotik", "Troubleshooting", "BNSP Lv. II"],
        },
      ],
      education: [
        {
          institution: "Universitas Nusa Mandiri",
          degree: "B.Sc. in Informatics · Software Engineering",
          startYear: "2024",
          endYear: "2027 (Expected)",
          highlight: "GPA 3.95 / 4.00",
          description:
            "Focused on full-stack application engineering, automated testing, open-source developer tooling, and international technology innovation competitions.",
        },
        {
          institution: "SMK Jakarta Timur 1",
          degree: "Computer and Network Engineering",
          startYear: "2021",
          endYear: "2024",
          highlight: "BNSP Level II",
          description:
            "Foundational computer networking, LAN/WLAN deployment, Mikrotik configuration, and operational systems troubleshooting.",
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
          title: "Back-End Development Fundamentals with JavaScript",
          issuer: "Dicoding Academy",
          date: "Jun 07, 2026",
          credentialId: "1RXYWJR4KZVM",
          credentialUrl: "https://dicoding.com/certificates/1RXYWJR4KZVM",
        },
        {
          title: "Web Application Fundamentals with React",
          issuer: "Dicoding Academy",
          date: "Apr 17, 2026",
          credentialId: "JMZVO42NRXN9",
          credentialUrl: "https://dicoding.com/certificates/JMZVO42NRXN9",
        },
        {
          title: "Building Web Applications with React",
          issuer: "Dicoding Academy",
          date: "Apr 09, 2026",
          credentialId: "L4PQ91GGOPO1",
          credentialUrl: "https://dicoding.com/certificates/L4PQ91GGOPO1",
        },
        {
          title: "Cloud & Generative AI Fundamentals on AWS",
          issuer: "Dicoding Academy",
          date: "Feb 16, 2026",
          credentialId: "L4PQ9M9NOPO1",
          credentialUrl: "https://dicoding.com/certificates/L4PQ9M9NOPO1",
        },
        {
          title: "Level II Competency Certificate — Computer & Network Engineering",
          issuer: "BNSP (LSP SMKN 7 Jakarta)",
          date: "May 2024",
          credentialId: "Level II TKJ",
          credentialUrl: "",
        },
      ],
    },
    about: {
      eyebrow: "04 / About Me",
      heading: "From network infrastructure to end-to-end digital products.",
      paragraphs: [
        "My technical journey started at the network layer—installing LAN/WLAN systems, configuring Mikrotik routers, earning a BNSP Level II certification, and interning as a network technician. That habit of seeing systems holistically from infrastructure up to the interface still shapes how I engineer software today.",
        "I am currently pursuing a B.Sc. in Informatics at Universitas Nusa Mandiri (GPA 3.95/4.00) and graduated from Coding Camp by DBS Foundation 2026. My focus is straightforward: shipping web, mobile, and developer tools rapidly with AI-assisted workflows while upholding strict quality through automated testing and thorough code review.",
      ],
      imageAlt: "Abudan developing software on Fedora Linux",
      imageCaption: "Fedora Linux Daily Driver · Jakarta, Indonesia",
      facts: [
        { label: "LANGUAGES", value: "Indonesian (Native) · English (Tech)" },
        { label: "ENVIRONMENT", value: "Fedora Linux · Docker · Git" },
        { label: "AVAILABILITY", value: "Remote, Hybrid & Jakarta On-Site" },
      ],
    },
    contact: {
      eyebrow: "05 / Contact",
      heading: "Let's build something solid together.",
      pitch:
        "Looking for a Full-Stack or Flutter Engineer for your team, or need an engineering partner to take a web/mobile product from zero to release? Send a note using the form or reach out directly.",
      whatsappSuffix: "Direct Chat",
      resumeLabel: "RESUME",
      resumeValue: "Download CV (PDF)",
      successTitle: "Message Sent",
      successBody: "Thank you for reaching out. I will get back to you as soon as possible.",
      sendAnother: "Send Another Message",
      nameLabel: "Name",
      namePlaceholder: "Your full name or company",
      emailLabel: "Email",
      emailPlaceholder: "name@company.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "Full-Time Role / Freelance Project / Collaboration",
      messageLabel: "Message",
      messagePlaceholder: "Briefly share the role, scope, or project you'd like to discuss...",
      turnstileNotice: "Protected by Cloudflare Turnstile",
      turnstileRequiredError: "Please complete the Cloudflare Turnstile security verification first.",
      submitError: "Failed to send message. Please try again or reach out via email/WhatsApp.",
      sending: "Sending...",
      sendMessage: "Send Message",
    },
    projectDetail: {
      backToWork: "Back to Selected Work",
      liveDemo: "Live Demo",
      sourceCode: "Source Code",
      specRole: "Role",
      specTimeline: "Timeline",
      specQuality: "Quality / Status",
      specStack: "Core Stack",
      problemEyebrow: "01 / Context & Problem",
      problemHeading: "Problem Statement",
      solutionEyebrow: "02 / Approach & Solution",
      solutionHeading: "Engineered Architecture",
      featuresEyebrow: "03 / Key Features & Architecture",
      featuresHeading: "Implementation Scope",
      challengeEyebrow: "04 / Technical Challenge & Engineering Takeaway",
      challengeHeading: "Core Challenge",
      takeawayLabel: "Takeaway:",
      nextCaseStudyAria: "Next case study",
      nextCaseStudyLabel: "Next Case Study",
      readNext: "Read Next",
      statusLabels: {
        Completed: "Completed",
        "In Progress": "In Progress",
        Maintained: "Maintained",
      },
    },
    gallery: {
      eyebrow: "05 / Interface Gallery & Visual Details",
      eyebrowMobile: "05 / Authentic Flutter App Interface Gallery",
      enlarge: "Enlarge",
      closeLightbox: "Close image gallery",
      previousImage: "Previous image",
      nextImage: "Next image",
      fullscreenAria: (title) => `${title} — Fullscreen image view`,
      viewFullscreenAria: (title, index) => `View ${title} Screenshot ${index} in fullscreen`,
    },
    videoShowcase: {
      eyebrow: "05 / Rendered Video Showcase (9:16 Vertical)",
      heading: "Episodes 01–06 Produced Locally by the Pipeline",
      subtitle:
        "Every vertical short below was scripted through riso-story-architect, passed script_qa.py, rendered 100% locally in React Remotion (2D) or Three.js (2.5D Diorama), and mastered to -14 LUFS with FFmpeg.",
      playEpisode: (episode, title) => `Play ${episode}: ${title}`,
      playingBadge: "Playing",
      allModeLabel: "All",
      formatNote: "Web-optimized 540×960 H.264 · Click any episode to stream",
    },
    privacy: {
      backHome: "Back to Home",
      eyebrow: (year) => `Legal · Last updated ${year}`,
      title: "Privacy Policy",
      sections: {
        introTitle: "1. Introduction",
        introBody:
          "Welcome to my personal portfolio website (Abudan). I respect your privacy and am committed to protecting any personal data you may provide while visiting this site.",
        collectionTitle: "2. Data Collection",
        collectionBody:
          "This website does not use cookies for tracking or advertising purposes. Only a lightweight preference key is stored locally in your browser for theme (light/dark) and language (EN/ID). When you submit the Contact Form, the following information is collected solely to communicate with you:",
        collectionItems: ["Your Name", "Your Email Address", "The content of your message"],
        thirdPartyTitle: "3. Third-Party Services",
        thirdPartyTurnstilePrefix:
          "To prevent spam and abuse on the contact form, this website uses ",
        thirdPartyTurnstileName: "Cloudflare Turnstile",
        thirdPartyTurnstileSuffix:
          ". Cloudflare may collect standard web log information and interaction signals with the Turnstile widget to verify whether you are a human or a bot. Please refer to Cloudflare's privacy policy for details.",
        thirdPartyVercel:
          "This website is hosted on Vercel, which may collect standard server logs and infrastructure telemetry to maintain uptime and performance.",
        retentionTitle: "4. Data Usage and Retention",
        retentionBody:
          "Any information submitted through the contact form is delivered directly to my personal email address (abudanoffice@gmail.com). It is not stored in any database on this server and is only used to reply to your inquiry.",
        contactTitle: "5. Contact Me",
        contactPrefix:
          "If you have any questions or concerns about this Privacy Policy, please contact me via email at ",
        contactSuffix: ".",
      },
    },
    notFound: {
      eyebrow: "Error 404 · Not Found",
      title: "Page Not Found",
      description:
        "Sorry, the page you are looking for may have been moved, removed, or the URL does not exist.",
      backHome: "Back to Home",
    },
  },

  id: {
    common: {
      skipToContent: "Lewati ke konten utama",
      backToTop: "Kembali ke atas",
      themeToLight: "Beralih ke mode terang",
      themeToDark: "Beralih ke mode gelap",
      themeLightTitle: "Mode terang",
      themeDarkTitle: "Mode gelap",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
      navMenuLabel: "Menu navigasi",
      downloadCv: "Unduh CV (PDF)",
      cvNavLabel: "CV",
    },
    nav: {
      work: "Karya",
      capabilities: "Kapabilitas",
      trackRecord: "Rekam Jejak",
      about: "Tentang",
      contact: "Kontak",
    },
    footer: {
      work: "Karya",
      capabilities: "Kapabilitas",
      trackRecord: "Rekam Jejak",
      about: "Tentang",
      privacy: "Kebijakan Privasi",
    },
    hero: {
      availableBadge: "Terbuka untuk Full-Time & Freelance · Jakarta / Remote",
      headlinePrefix: "Membangun produk web & mobile yang ",
      headlineAccent: "teruji",
      headlineSuffix: " hingga produksi.",
      tagline:
        "Saya Abudan — Full-Stack Web & Mobile Engineer (React, TypeScript, Laravel, Flutter). Menggabungkan kecepatan AI-assisted engineering dengan disiplin automated testing, CI/CD, dan craft antarmuka.",
      primaryCta: "Lihat Karya Pilihan",
      secondaryCta: "Unduh CV (PDF)",
      portraitAlt: "Abudan — Full-Stack Web & Mobile Engineer",
      portraitCaptionLeft: "Abudan · Full-Stack & Mobile",
      proofHighlights: [
        { value: "IEEE YESIST12", label: "Grand Finalist 2026" },
        { value: "94 / 94", label: "Flutter Automated Tests" },
        { value: "npm CLI", label: "env-sync-checker OSS" },
        { value: "3.95 / 4.00", label: "IPK · S1 Informatika" },
      ],
    },
    projects: {
      eyebrow: "01 / Selected Work",
      title: "Karya Pilihan & Studi Kasus",
      subtitle:
        "Empat studi kasus unggulan dengan bukti teknis nyata, diikuti arsip proyek lengkap lintas web, mobile, dan tools.",
      allCategoryLabel: "Semua",
      categoryLabels: {
        All: "Semua",
        "Web App": "Web App",
        "Mobile App": "Mobile App",
        "CLI & AI Tools": "CLI & AI Tools",
        Marketplace: "Marketplace",
        Dashboard: "Dashboard",
      },
      archiveHeadingDefault: (count) => `Arsip Proyek Lainnya (${count})`,
      archiveHeadingFiltered: (categoryLabel, count) => `Filter: ${categoryLabel} (${count})`,
      filterAriaLabel: "Filter proyek berdasarkan kategori",
      emptyCategory: "Belum ada proyek pada kategori ini.",
      moreArchiveLabel: (count) => `+${count} Arsip Lainnya:`,
      viewAllGithub: "Lihat Semua di GitHub",
      proofPrefix: "BUKTI:",
      readCaseStudy: "Baca Studi Kasus",
      detailsShort: "Detail →",
      flagshipProofs: {
        subwise: "94/94 Automated Tests · 0 Warnings · 1:1 Figma Design System",
        "forum-diskusi-app":
          "4-Layer Tests (Unit, Integration, Component, Cypress E2E) · Protected Main",
        "riso-shorts-skills":
          "Pipeline 3-Skill Modular · 6 Episode Render 9:16 · Script QA ≥80/100",
        "env-sync-checker": "Publikasi di npm · Zero-Install npx · 100% Lolos Vitest Suite",
      },
      videoPreviewBadge: (count) => `${count} Video Shorts · Showcase 9:16`,
    },
    skills: {
      eyebrow: "02 / Capabilities & Approach",
      title: "Kapabilitas Teknis Berbasis Bukti",
      subtitle:
        "Tanpa angka progress bar arbitrer—setiap kompetensi terhubung langsung ke sistem dan repositori nyata.",
      provenIn: "Dibuktikan di",
      items: [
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
    },
    trackRecord: {
      eyebrow: "03 / Track Record",
      title: "Pengalaman, Pendidikan & Kredensial",
      subtitle:
        "Ringkasan kronologis yang mudah dipindai—dari infrastruktur jaringan hingga kompetisi teknologi internasional.",
      educationHeading: "Pendidikan Formal",
      certificationsHeading: (count) => `Sertifikasi Terpilih (${count})`,
      verify: "Verifikasi",
      certified: "Tersertifikasi",
      experience: [
        {
          company: "IEEE YESIST12 2026 (International Competition)",
          position: "Grand Finalist & Main Presenter",
          type: "Kompetisi Internasional",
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
          type: "Kompetisi",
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
          type: "Magang",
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
          highlight: "IPK 3.95 / 4.00",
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
    },
    about: {
      eyebrow: "04 / Tentang Saya",
      heading: "Dari infrastruktur jaringan ke produk digital end-to-end.",
      paragraphs: [
        "Perjalanan teknis saya dimulai dari jaringan komputer—instalasi LAN/WLAN, konfigurasi Mikrotik, sertifikasi BNSP Level II, hingga magang sebagai teknisi jaringan. Kebiasaan melihat sistem secara utuh dari infrastruktur hingga antarmuka terbawa sampai sekarang.",
        "Saat ini saya menempuh S1 Informatika di Universitas Nusa Mandiri (IPK 3.95/4.00) dan merupakan lulusan Coding Camp by DBS Foundation 2026. Fokus saya sederhana: membangun produk web, mobile, dan developer tools yang cepat dibuat dengan bantuan AI, namun tetap terjaga kualitasnya lewat automated testing dan code review ketat.",
      ],
      imageAlt: "Abudan mengembangkan aplikasi menggunakan Fedora Linux",
      imageCaption: "Fedora Linux Daily Driver · Jakarta, Indonesia",
      facts: [
        { label: "BAHASA", value: "Indonesia (Native) · English (Tech)" },
        { label: "ENVIRONMENT", value: "Fedora Linux · Docker · Git" },
        { label: "KETERSEDIAAN", value: "Remote, Hybrid & WFO Jakarta" },
      ],
    },
    contact: {
      eyebrow: "05 / Kontak",
      heading: "Mari bangun sesuatu yang solid bersama.",
      pitch:
        "Sedang mencari Full-Stack atau Flutter Engineer untuk tim Anda, atau butuh partner membangun produk web/mobile dari nol hingga rilis? Kirim pesan lewat form di samping atau hubungi langsung.",
      whatsappSuffix: "Chat Langsung",
      resumeLabel: "RESUME",
      resumeValue: "Unduh CV (PDF)",
      successTitle: "Pesan Terkirim",
      successBody: "Terima kasih telah menghubungi. Saya akan membalas pesan Anda secepatnya.",
      sendAnother: "Kirim Pesan Lainnya",
      nameLabel: "Nama",
      namePlaceholder: "Nama lengkap atau perusahaan",
      emailLabel: "Email",
      emailPlaceholder: "nama@perusahaan.com",
      subjectLabel: "Topik",
      subjectPlaceholder: "Peluang Full-Time / Proyek Freelance / Kolaborasi",
      messageLabel: "Pesan",
      messagePlaceholder:
        "Ceritakan singkat kebutuhan peran atau proyek yang ingin didiskusikan...",
      turnstileNotice: "Dilindungi Cloudflare Turnstile",
      turnstileRequiredError:
        "Mohon selesaikan verifikasi keamanan Cloudflare Turnstile terlebih dahulu.",
      submitError:
        "Gagal mengirim pesan. Silakan coba lagi atau hubungi lewat email/WhatsApp.",
      sending: "Mengirim...",
      sendMessage: "Kirim Pesan",
    },
    projectDetail: {
      backToWork: "Kembali ke Karya Pilihan",
      liveDemo: "Live Demo",
      sourceCode: "Source Code",
      specRole: "Peran",
      specTimeline: "Timeline",
      specQuality: "Kualitas / Status",
      specStack: "Stack Utama",
      problemEyebrow: "01 / Latar Belakang & Masalah",
      problemHeading: "Konteks Permasalahan",
      solutionEyebrow: "02 / Pendekatan & Solusi",
      solutionHeading: "Arsitektur yang Dibangun",
      featuresEyebrow: "03 / Fitur & Arsitektur Utama",
      featuresHeading: "Cakupan Implementasi",
      challengeEyebrow: "04 / Tantangan Teknis & Engineering Takeaway",
      challengeHeading: "Tantangan Utama",
      takeawayLabel: "Takeaway:",
      nextCaseStudyAria: "Studi kasus berikutnya",
      nextCaseStudyLabel: "Studi Kasus Berikutnya",
      readNext: "Baca Berikutnya",
      statusLabels: {
        Completed: "Selesai",
        "In Progress": "Berjalan",
        Maintained: "Dipelihara",
      },
    },
    gallery: {
      eyebrow: "05 / Galeri Tampilan & Detail Antarmuka",
      eyebrowMobile: "05 / Galeri Antarmuka Asli Aplikasi Flutter",
      enlarge: "Perbesar",
      closeLightbox: "Tutup galeri gambar",
      previousImage: "Gambar sebelumnya",
      nextImage: "Gambar berikutnya",
      fullscreenAria: (title) => `${title} — Tampilan gambar penuh`,
      viewFullscreenAria: (title, index) => `Lihat ${title} Screenshot ${index} dalam ukuran penuh`,
    },
    videoShowcase: {
      eyebrow: "05 / Showcase Hasil Render (Vertikal 9:16)",
      heading: "Episode 01–06 Hasil Produksi Lokal Pipeline",
      subtitle:
        "Seluruh video vertikal berikut disusun naskahnya lewat riso-story-architect, lolos gerbang script_qa.py, dirender 100% lokal dengan React Remotion (2D) atau Three.js (2.5D Diorama), dan di-mastering ke -14 LUFS via FFmpeg.",
      playEpisode: (episode, title) => `Putar ${episode}: ${title}`,
      playingBadge: "Diputar",
      allModeLabel: "Semua",
      formatNote: "Optimasi web 540×960 H.264 · Klik episode mana saja untuk memutar",
    },
    privacy: {
      backHome: "Kembali ke Beranda",
      eyebrow: (year) => `Legal · Terakhir diperbarui ${year}`,
      title: "Kebijakan Privasi",
      sections: {
        introTitle: "1. Pendahuluan",
        introBody:
          "Selamat datang di situs portofolio pribadi saya (Abudan). Saya menghormati privasi Anda dan berkomitmen melindungi data pribadi apa pun yang Anda kirimkan saat mengunjungi situs ini.",
        collectionTitle: "2. Pengumpulan Data",
        collectionBody:
          "Situs ini tidak menggunakan cookie untuk pelacakan atau periklanan. Hanya preferensi ringan untuk tema (terang/gelap) dan bahasa (EN/ID) yang disimpan secara lokal di browser Anda. Saat Anda menggunakan Formulir Kontak, informasi berikut dikumpulkan khusus untuk berkomunikasi dengan Anda:",
        collectionItems: ["Nama Anda", "Alamat Email Anda", "Isi pesan yang Anda kirimkan"],
        thirdPartyTitle: "3. Layanan Pihak Ketiga",
        thirdPartyTurnstilePrefix:
          "Untuk mencegah spam dan penyalahgunaan pada formulir kontak, situs ini menggunakan ",
        thirdPartyTurnstileName: "Cloudflare Turnstile",
        thirdPartyTurnstileSuffix:
          ". Cloudflare dapat mengumpulkan log web standar dan sinyal interaksi dengan widget Turnstile untuk memverifikasi apakah Anda manusia atau bot. Silakan merujuk pada kebijakan privasi Cloudflare untuk informasi lebih lanjut.",
        thirdPartyVercel:
          "Situs ini di-hosting di Vercel, yang dapat mengumpulkan log server dasar dan telemetri infrastruktur untuk menjaga keandalan serta performa layanan.",
        retentionTitle: "4. Penggunaan & Penyimpanan Data",
        retentionBody:
          "Setiap pesan yang dikirimkan melalui formulir kontak langsung diteruskan ke alamat email pribadi saya (abudanoffice@gmail.com). Data tidak disimpan di database mana pun pada server ini dan hanya digunakan untuk membalas pertanyaan Anda.",
        contactTitle: "5. Hubungi Saya",
        contactPrefix:
          "Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini, silakan hubungi saya melalui email di ",
        contactSuffix: ".",
      },
    },
    notFound: {
      eyebrow: "Error 404 · Tidak Ditemukan",
      title: "Halaman Tidak Ditemukan",
      description:
        "Maaf, halaman yang Anda cari mungkin sudah dipindahkan, dihapus, atau alamat URL-nya tidak tersedia.",
      backHome: "Kembali ke Beranda",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
