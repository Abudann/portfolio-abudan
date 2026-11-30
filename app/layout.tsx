import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/shared/theme-provider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-abudan.vercel.app"),
  title: {
    default: "Abudan — Full-Stack Developer & AI-Assisted Engineer",
    template: "%s | Abudan",
  },
  description:
    "Portfolio Abudan — Full-Stack Web & Mobile Developer (React, TypeScript, Node.js, Laravel, Flutter) dengan fokus pada AI-assisted engineering, automated testing, dan CI/CD.",
  keywords: [
    "Abudan",
    "Software Engineer",
    "Fullstack Web Developer",
    "AI-Assisted Engineering",
    "Prompt Engineer",
    "React Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Laravel Developer",
    "Flutter Developer",
    "CI/CD",
    "Portfolio",
    "Jakarta",
    "Indonesia",
  ],
  authors: [{ name: "Abudan" }],
  creator: "Abudan",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Abudan Portfolio",
    title: "Abudan — Full-Stack Developer & AI-Assisted Engineer",
    description:
      "Full-Stack Web & Mobile Developer (React, TypeScript, Node.js, Laravel, Flutter) dengan fokus pada AI-assisted engineering, automated testing, dan CI/CD.",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abudan — Full-Stack Developer & AI-Assisted Engineer",
    description:
      "Full-Stack Web & Mobile Developer (React, TypeScript, Node.js, Laravel, Flutter) dengan fokus pada AI-assisted engineering, automated testing, dan CI/CD.",
    images: ["/og-default.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col antialiased">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
