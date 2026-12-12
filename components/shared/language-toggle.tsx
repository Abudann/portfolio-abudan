"use client";

import { useLanguage } from "./language-provider";

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label={locale === "id" ? "Pilih bahasa" : "Select language"}
      className="border-border-default bg-surface inline-flex h-9 items-center rounded-[6px] border p-0.5 font-mono text-[11px] font-medium"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`h-full cursor-pointer rounded-[4px] px-2 transition-colors duration-150 ${
          locale === "en"
            ? "bg-accent-primary text-accent-primary-fg"
            : "text-ink-muted hover:text-ink-primary"
        }`}
        title="English"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("id")}
        aria-pressed={locale === "id"}
        className={`h-full cursor-pointer rounded-[4px] px-2 transition-colors duration-150 ${
          locale === "id"
            ? "bg-accent-primary text-accent-primary-fg"
            : "text-ink-muted hover:text-ink-primary"
        }`}
        title="Bahasa Indonesia"
      >
        ID
      </button>
    </div>
  );
}
