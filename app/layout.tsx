import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { LanguageProvider } from "@/components/shared/language-provider";
import { SITE_URL, siteConfig } from "@/lib/utils";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Abudan — Full-Stack Web & Mobile Engineer",
    template: "%s | Abudan",
  },
  description: siteConfig.description,
  keywords: [
    "Abudan",
    "Software Engineer",
    "Full-Stack Web Developer",
    "Mobile Developer",
    "AI-Assisted Engineering",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Laravel Developer",
    "Flutter Developer",
    "CI/CD",
    "Automated Testing",
    "Portfolio",
    "Jakarta",
    "Indonesia",
  ],
  authors: [{ name: siteConfig.name, url: SITE_URL }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    url: SITE_URL,
    locale: "en_US",
    alternateLocale: ["id_ID"],
    siteName: "Abudan Portfolio",
    title: "Abudan — Full-Stack Web & Mobile Engineer",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Abudan — Full-Stack Web & Mobile Engineer",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: siteConfig.name,
      url: SITE_URL,
      image: `${SITE_URL}/images/abudan-yesist12-hero.webp`,
      jobTitle: "Full-Stack Web & Mobile Engineer",
      description: siteConfig.description,
      email: `mailto:${siteConfig.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jakarta",
        addressCountry: "ID",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Universitas Nusa Mandiri",
        },
        {
          "@type": "EducationalOrganization",
          name: "SMK Jakarta Timur 1",
        },
      ],
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Laravel",
        "Flutter",
        "Dart",
        "Automated Testing",
        "CI/CD",
        "Docker",
        "AI-Assisted Engineering",
      ],
      sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Abudan — Full-Stack Web & Mobile Engineer",
      description: siteConfig.description,
      inLanguage: ["en", "id"],
      author: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
