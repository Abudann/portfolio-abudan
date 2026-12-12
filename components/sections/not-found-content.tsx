"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { useLanguage } from "@/components/shared/language-provider";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { getDictionary } from "@/lib/i18n";

export function NotFoundContent() {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);

  return (
    <div className="bg-canvas relative flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <div className="absolute top-4 right-5 flex items-center gap-2 sm:top-6 sm:right-8">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.08em] uppercase">
        {dict.notFound.eyebrow}
      </p>
      <h1 className="text-ink-primary mt-3 text-4xl font-semibold tracking-[-0.025em] sm:text-5xl">
        {dict.notFound.title}
      </h1>
      <p className="text-ink-secondary mt-4 max-w-md text-sm leading-relaxed sm:text-base">
        {dict.notFound.description}
      </p>

      <Link href="/" className={`${buttonClasses({ variant: "primary", size: "md" })} mt-8`}>
        <ArrowLeft className="h-4 w-4" />
        {dict.notFound.backHome}
      </Link>
    </div>
  );
}
