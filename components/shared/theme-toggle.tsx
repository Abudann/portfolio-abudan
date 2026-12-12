"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "./language-provider";
import { getDictionary } from "@/lib/i18n";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { locale } = useLanguage();
  const dict = getDictionary(locale);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <button
        type="button"
        className="border-border-default bg-surface flex h-9 w-9 items-center justify-center rounded-[6px] border"
        aria-label="Toggle theme"
      >
        <span className="h-4 w-4" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="border-border-default bg-surface text-ink-primary hover:border-border-strong hover:bg-subtle/60 relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] border transition-colors duration-200"
      aria-label={isDark ? dict.common.themeToLight : dict.common.themeToDark}
      title={isDark ? dict.common.themeLightTitle : dict.common.themeDarkTitle}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
