"use client";

import { useLanguage } from "./language-provider";
import { getDictionary } from "@/lib/i18n";

export function SkipLink() {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);

  return (
    <a
      href="#main-content"
      className="bg-accent-primary text-accent-primary-fg sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[6px] focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
    >
      {dict.common.skipToContent}
    </a>
  );
}
