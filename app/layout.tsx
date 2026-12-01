import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/shared/theme-provider";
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
  metadataBase: new URL("https://portfolio-abudan.vercel.app"),
  title: {
    default: "Abudan — Full-Stack Web & Mobile Engineer",
    template: "%s | Abudan",
  },
  description:
    "Portfolio Abudan — Full-Stack Web & Mobile Engineer (React, TypeScript, Node.js, Laravel, Flutter) dengan fokus pada automated testing, CI/CD, dan AI-assisted engineering.",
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
  authors: [{ name: "Abudan" }],
  creator: "Abudan",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Abudan Portfolio",
    title: "Abudan — Full-Stack Web & Mobile Engineer",
    description:
      "Full-Stack Web & Mobile Engineer (React, TypeScript, Node.js, Laravel, Flutter) dengan disiplin automated testing, CI/CD, dan AI-assisted engineering.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abudan — Full-Stack Web & Mobile Engineer",
    description:
      "Full-Stack Web & Mobile Engineer (React, TypeScript, Node.js, Laravel, Flutter) dengan disiplin automated testing, CI/CD, dan AI-assisted engineering.",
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
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col antialiased">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
