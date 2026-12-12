import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export type Locale = "en" | "id";

export const DEFAULT_LOCALE: Locale = "en";
export const SITE_URL = "https://www.abudan.my.id";
export const SITE_DOMAIN = "www.abudan.my.id";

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
 * Active CV PDF URL and filename based on selected locale
 */
export function getCvUrl(locale: Locale): string {
  return locale === "id" ? "/cv/Abudan_CV_ID.pdf" : "/cv/Abudan_CV_EN.pdf";
}

export function getCvFilename(locale: Locale): string {
  return locale === "id" ? "Abudan_CV_ID.pdf" : "Abudan_CV_EN.pdf";
}

/**
 * Site configuration — single source of truth for identity, URLs & ordering
 */
export const siteConfig = {
  name: "Abudan",
  url: SITE_URL,
  domain: SITE_DOMAIN,
  title: "Abudan — Full-Stack Web & Mobile Engineer",
  description:
    "Portfolio of Abudan — Full-Stack Web & Mobile Engineer (React, TypeScript, Node.js, Laravel, Flutter) focused on automated testing, CI/CD, and AI-assisted engineering.",
  location: "Jakarta, Indonesia",
  shortLocation: "Jakarta, ID",
  email: "abudanoffice@gmail.com",
  phone: "0857-1006-3824",
  phoneDisplay: "+62 857-1006-3824",
  availableForWork: true,
  social: {
    github: "https://github.com/Abudann",
    linkedin: "https://www.linkedin.com/in/abudan-abudan-1551a32a0",
    email: "mailto:abudanoffice@gmail.com",
    whatsapp: formatWhatsAppLink(
      "0857-1006-3824",
      "Hi Abudan, I would like to discuss a project or role opportunity."
    ),
    whatsappByLocale: {
      en: formatWhatsAppLink(
        "0857-1006-3824",
        "Hi Abudan, I would like to discuss a project or role opportunity."
      ),
      id: formatWhatsAppLink(
        "0857-1006-3824",
        "Halo Abudan, saya tertarik untuk berdiskusi tentang project atau peluang kerja."
      ),
    },
  },
  flagshipOrder: ["subwise", "forum-diskusi-app", "riso-shorts-skills", "env-sync-checker"] as const,
} as const;
